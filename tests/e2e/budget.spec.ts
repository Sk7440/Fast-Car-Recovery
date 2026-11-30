import { gzipSync } from 'node:zlib';
import { expect, test } from '@playwright/test';
import { SAMPLE_ROUTES } from './helpers';

const BUDGET_KB = 150;

/**
 * First-load JS per route: every <script src> in the server HTML, gzipped.
 * GSAP and Motion's feature bundle load later and must not appear here.
 */
test('first-load JavaScript stays within 150 KB gzipped on every template', async ({ request }) => {
  test.skip(test.info().project.name !== 'desktop-1440', 'one run is enough');
  const report: Record<string, number> = {};
  const cache = new Map<string, number>();
  for (const [name, path] of Object.entries(SAMPLE_ROUTES)) {
    const html = await (await request.get(path)).text();
    // noModule scripts (legacy polyfills) are never downloaded by modern browsers.
    const srcs = [...new Set([...html.matchAll(/<script([^>]+)>/g)].map((m) => m[1]).filter((attrs) => !/nomodule/i.test(attrs)).map((attrs) => /src="([^"]+)"/.exec(attrs)?.[1]).filter((s): s is string => Boolean(s)))];
    let total = 0;
    for (const src of srcs) {
      if (!cache.has(src)) {
        const body = await (await request.get(src)).body();
        cache.set(src, gzipSync(body, { level: 9 }).length);
      }
      total += cache.get(src)!;
    }
    report[name] = Math.round(total / 102.4) / 10;
    const bodies = await Promise.all(srcs.map(async (s) => (await request.get(s)).text()));
    expect(bodies.some((b) => b.includes('ScrollTrigger') || b.includes('GreenSock')), `${name}: GSAP in first load`).toBe(false);
  }
  test.info().annotations.push({ type: 'first-load-js-kb', description: JSON.stringify(report) });
  console.log('First-load JS (KB gzip):', report);
  for (const [name, kb] of Object.entries(report)) expect(kb, name).toBeLessThanOrEqual(BUDGET_KB);
});
