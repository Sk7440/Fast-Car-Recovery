import { expect, test } from '@playwright/test';
import { AREA_SLUGS, SERVICE_SLUGS } from '../../lib/catalog';
import { sitemapPaths } from './helpers';

const STATIC_ROUTES = ['/', '/services', '/locations', '/locations/dubai', '/blog', '/about', '/contact', '/privacy', '/terms'];

test('sitemap lists every page: 9 static, 10 services, 21 areas, 10 posts', async ({ request }) => {
  const paths = await sitemapPaths(request);
  expect(paths).toHaveLength(50);
  for (const route of STATIC_ROUTES) expect(paths).toContain(route);
  for (const slug of SERVICE_SLUGS) expect(paths).toContain(`/services/${slug}`);
  for (const slug of AREA_SLUGS) expect(paths).toContain(`/locations/${slug}`);
  expect(paths.filter((p) => p.startsWith('/blog/'))).toHaveLength(10);
  expect(paths.some((p) => p.startsWith('/areas') || p.startsWith('/guides'))).toBe(false);
});

test('services hub lists all ten services in order, each with an H2', async ({ page }) => {
  await page.goto('/services');
  const headings = page.locator('main a[href^="/services/"]:has(h2)');
  await expect(headings).toHaveCount(10);
  const hrefs = await headings.evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(SERVICE_SLUGS.map((s) => `/services/${s}`));
});

test('every route returns 200, has one H1 and no horizontal overflow', async ({ page, request }) => {
  test.setTimeout(180_000);
  const paths = await sitemapPaths(request);
  const problems: string[] = [];
  for (const path of paths) {
    const response = await page.goto(path);
    if (response?.status() !== 200) problems.push(`${path}: status ${response?.status()}`);
    const h1s = await page.locator('h1').count();
    if (h1s !== 1) problems.push(`${path}: ${h1s} h1 elements`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow !== 0) problems.push(`${path}: ${overflow}px horizontal overflow`);
  }
  expect(problems).toEqual([]);
});

for (const path of ['/services/not-a-service', '/locations/not-an-area', '/blog/not-a-post', '/no-such-page']) {
  test(`unknown slug ${path} returns a real 404 with Call and WhatsApp`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main a[href^="tel:"]').first()).toBeVisible();
    await expect(page.locator('main a[href^="https://wa.me/"]').first()).toBeVisible();
  });
}

test('robots, llms.txt and the manifest are served', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Allow: \//);
  expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/);
  const llms = await request.get('/llms.txt');
  expect(llms.headers()['content-type']).toContain('text/plain');
  const text = await llms.text();
  expect(text).toContain('## Services');
  expect(text).toContain('## Not offered');
  expect(text).toContain('/locations/business-bay');
  expect(text).toContain('/blog/');
  expect(text).not.toMatch(/\/areas\/|\/guides\//);
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.theme_color).toBe('#E11924');
});

test('OG images render as 1200×630 PNGs', async ({ request }) => {
  for (const path of ['/opengraph-image', '/services/car-towing/opengraph-image', '/locations/jlt/opengraph-image', '/blog/dead-battery-dubai-heat/opengraph-image']) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()['content-type']).toBe('image/png');
    const buf = await res.body();
    expect(buf.readUInt32BE(16)).toBe(1200);
    expect(buf.readUInt32BE(20)).toBe(630);
  }
});
