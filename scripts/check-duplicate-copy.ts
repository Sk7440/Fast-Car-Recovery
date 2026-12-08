/**
 * Duplicate-copy guard.
 *
 * Fails when any run of 8 consecutive words on a built page also appears on
 * the reference site (fasttrackrecovery.ae), whose server-rendered HTML is
 * saved under .reference/fasttrack/. Two sites in the same city and niche
 * that share sentences risk one of them being filtered out of search.
 *
 * Visible text only: script, style, nav, footer, header, svg and noscript are
 * removed. Service names, place names, brand names and "24/7" are collapsed
 * into a single token first, so shared names alone never count as a match.
 *
 * Usage: node --experimental-strip-types scripts/check-duplicate-copy.ts
 * (run after `next build`). Exit 1 on any shared shingle. If the reference
 * folder is missing (e.g. a fresh CI checkout) it says so and exits 0 unless
 * REQUIRE_REFERENCE=1.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const SHINGLE = 8;
const ROOT = process.cwd();
const REFERENCE_DIR = join(ROOT, '.reference', 'fasttrack');
const BUILD_DIR = join(ROOT, '.next', 'server', 'app');

/** Names both sites legitimately share. Longest first so phrases win over their parts. */
const ALLOWLIST: readonly string[] = [
  // Brands
  'fast track recovery',
  'fast car recovery',
  // Services
  'car towing & recovery',
  'car towing and recovery',
  'flatbed recovery dubai',
  'flatbed recovery',
  'accident recovery dubai',
  'accident recovery',
  'motorcycle recovery dubai',
  'motorcycle recovery',
  'roadside assistance',
  'battery jump start',
  'flat tyre change',
  'fuel delivery',
  'car lockout service',
  'garage & workshop',
  'car towing',
  'car recovery',
  // Places and roads
  'dubai silicon oasis',
  'dubai creek harbour',
  'dubai festival city',
  'downtown dubai',
  'business bay',
  'sheikh zayed road',
  'al khail road',
  'mohammed bin zayed road',
  'dubai marina',
  'al barsha',
  'al jaddaf',
  'al mankhool',
  'al mizhar',
  'nad al sheba',
  'emirates hills',
  'dubai hills',
  'bur dubai',
  'trade centre',
  'jumeirah',
  'mirdif',
  'deira',
  'jbr',
  'jlt',
  'jvc',
  'e11',
  'e44',
  'e311',
  'dubai',
  '24/7',
];

const escape = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ALLOW_RE = new RegExp(`\\b(?:${ALLOWLIST.map(escape).join('|')})(?![\\w])`, 'g');

const ENTITIES: Record<string, string> = { '&amp;': '&', '&nbsp;': ' ', '&#x27;': "'", '&#39;': "'", '&quot;': '"', '&lt;': '<', '&gt;': '>', '&rsquo;': "'", '&lsquo;': "'" };

export function visibleText(html: string): string {
  const body = html.slice(Math.max(0, html.indexOf('<body')));
  return body
    .replace(/<(script|style|nav|footer|header|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[#\w]+;/g, (e) => ENTITIES[e] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalise(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(ALLOW_RE, ' § ')
    .replace(/[^\p{L}\p{N}§'/\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    // Collapse runs of allowlisted tokens into one.
    .filter((word, i, all) => !(word === '§' && all[i - 1] === '§'));
}

export function shingles(words: readonly string[], size = SHINGLE): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i + size <= words.length; i += 1) {
    const run = words.slice(i, i + size);
    // A run made mostly of allowlisted names says nothing about copied prose.
    if (run.filter((w) => w === '§').length > size / 2) continue;
    out.add(run.join(' '));
  }
  return out;
}

function* htmlFiles(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith('.html') && !name.startsWith('_')) yield path;
  }
}

function main(): void {
  if (!existsSync(REFERENCE_DIR)) {
    const message = `[duplicate-copy] ${relative(ROOT, REFERENCE_DIR)} not found; save the reference HTML first (see the redesign skill, step 1).`;
    if (process.env.REQUIRE_REFERENCE === '1') {
      console.error(message);
      process.exit(1);
    }
    console.warn(`${message} Skipping.`);
    return;
  }
  if (!existsSync(BUILD_DIR)) {
    console.error('[duplicate-copy] .next/server/app not found; run `next build` first.');
    process.exit(1);
  }

  const reference = new Set<string>();
  for (const file of htmlFiles(REFERENCE_DIR)) {
    for (const s of shingles(normalise(visibleText(readFileSync(file, 'utf8'))))) reference.add(s);
  }

  const hits = new Map<string, Set<string>>();
  let pages = 0;
  for (const file of htmlFiles(BUILD_DIR)) {
    pages += 1;
    const page = relative(BUILD_DIR, file).replace(/\\/g, '/');
    for (const s of shingles(normalise(visibleText(readFileSync(file, 'utf8'))))) {
      if (!reference.has(s)) continue;
      const pagesForShingle = hits.get(s) ?? new Set<string>();
      pagesForShingle.add(page);
      hits.set(s, pagesForShingle);
    }
  }

  if (hits.size === 0) {
    console.log(`[duplicate-copy] ${pages} pages checked against ${reference.size} reference shingles: no shared ${SHINGLE}-word runs.`);
    return;
  }
  const lines = [...hits].map(([s, where]) => `  • "${s}"  (${[...where].slice(0, 3).join(', ')}${where.size > 3 ? ', …' : ''})`);
  console.error(`[duplicate-copy] ${hits.size} ${SHINGLE}-word run(s) shared with the reference site:\n${lines.join('\n')}`);
  process.exit(1);
}

if (process.argv[1]?.endsWith('check-duplicate-copy.ts')) main();
