import { expect, test } from '@playwright/test';

const ORIGIN = 'https://www.fastcarrecovery.ae';

// Domain checks are page-level, not layout-level: run them once.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'desktop-1440', 'domain checks run on one project');
});

test('canonical and og:url use the real domain', async ({ page }) => {
  for (const path of ['/', '/services', '/contact']) {
    await page.goto(path);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
    expect(canonical?.startsWith(ORIGIN), `${path} canonical ${canonical}`).toBe(true);
    expect(ogUrl?.startsWith(ORIGIN), `${path} og:url ${ogUrl}`).toBe(true);
  }
});

test('every sitemap URL is on the real domain', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const hosts = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc).origin));
  expect([...hosts]).toEqual([ORIGIN]);
});

test('robots.txt points to the real sitemap and has no Host line', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  expect(txt).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
  expect(txt).not.toMatch(/^Host:/m);
  expect(txt).not.toContain('example.ae');
});

test('JSON-LD url and @id values use the real domain', async ({ page }) => {
  await page.goto('/');
  const json = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(' ');
  expect(json).not.toContain('example.ae');
  const ids = [...json.matchAll(/"@id":"([^"]+)"/g)].map(([, id]) => id);
  const urls = [...json.matchAll(/"url":"([^"]+)"/g)].map(([, url]) => url);
  expect(ids.length).toBeGreaterThan(0);
  for (const value of [...ids, ...urls.filter((u) => u.includes('fastcarrecovery'))]) {
    expect(value.startsWith(ORIGIN), value).toBe(true);
  }
});
