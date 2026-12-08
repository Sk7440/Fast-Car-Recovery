#!/usr/bin/env node
/**
 * Post-build placeholder scan.
 *
 * Reads every prerendered page, RSC payload and generated text file under
 * .next/server/app and fails if any placeholder made it into the output.
 * Runs after `next build`; only enforces in production (SITE_ENV=production,
 * or a Vercel production deployment), otherwise it reports and exits 0.
 *
 * The list mirrors FORBIDDEN_OUTPUT in lib/guard.ts.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const FORBIDDEN = ['example.ae', '050 000 0000', '+971500000000', '[CLIENT', 'TODO'];
const SCANNED = /\.(html|rsc|body|xml|txt|meta|json)$/;
const ROOT = join(process.cwd(), '.next', 'server', 'app');

const siteEnv = process.env.SITE_ENV ?? (process.env.VERCEL_ENV === 'production' ? 'production' : undefined);
const enforce = siteEnv === 'production';

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (SCANNED.test(name)) yield path;
  }
}

let files = 0;
const hits = [];
try {
  for (const file of walk(ROOT)) {
    files += 1;
    const text = readFileSync(file, 'utf8');
    for (const needle of FORBIDDEN) {
      const at = text.indexOf(needle);
      if (at !== -1) {
        hits.push(`${relative(process.cwd(), file)}: "${needle}" … ${text.slice(Math.max(0, at - 40), at + 40).replace(/\s+/g, ' ')}`);
      }
    }
  }
} catch (error) {
  console.error(`[build-output] could not read ${ROOT}: ${error.message}`);
  process.exit(enforce ? 1 : 0);
}

if (hits.length === 0) {
  console.log(`[build-output] ${files} files scanned, no placeholders.`);
  process.exit(0);
}

const report = `[build-output] ${hits.length} placeholder(s) in the build output:\n  • ${hits.join('\n  • ')}`;
if (enforce) {
  console.error(`${report}\nSITE_ENV=production build refused.`);
  process.exit(1);
}
console.warn(`${report}\n(Warning only outside production.)`);
