import { expect, test } from '@playwright/test';
import { AREA_SLUGS, SERVICE_SLUGS } from '../../lib/catalog';
import { sitemapPaths } from './helpers';

const STATIC_ROUTES = ['/', '/services', '/areas', '/guides', '/about', '/contact', '/privacy', '/terms'];

test('sitemap lists every page: 8 static, 7 services, 21 areas, 6 guides', async ({ request }) => {
  const paths = await sitemapPaths(request);
  expect(paths).toHaveLength(42);
  for (const route of STATIC_ROUTES) expect(paths).toContain(route);
  for (const slug of SERVICE_SLUGS) expect(paths).toContain(`/services/${slug}`);
  for (const slug of AREA_SLUGS) expect(paths).toContain(`/areas/${slug}`);
  expect(paths.filter((p) => p.startsWith('/guides/'))).toHaveLength(6);
});

test('services hub lists only the seven requested services', async ({ page }) => {
  await page.goto('/services');
  const serviceLinks = page.locator('section[aria-labelledby="all-h"] a[href^="/services/"]');
  await expect(serviceLinks).toHaveCount(7);
  for (const name of [
    'Car Towing & Recovery',
    'Roadside Assistance',
    'Battery Jump Start',
    'Flat Tyre Change',
    'Fuel Delivery',
    'Car Lockout Service',
    'Garage & Workshop',
  ]) {
    await expect(serviceLinks.getByText(name, { exact: true })).toBeVisible();
  }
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

for (const path of ['/services/not-a-service', '/areas/not-an-area', '/guides/not-a-guide', '/no-such-page']) {
  test(`unknown slug ${path} returns a real 404 with Call and WhatsApp`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main a[href^="tel:"]').first()).toBeVisible();
    await expect(page.locator('main a[href^="https://wa.me/"]').first()).toBeVisible();
  });
}

test('retired service URLs permanently redirect to the replacement service pages', async ({ request }) => {
  const redirects = [
    ['/services/flatbed-towing', '/services/car-towing-recovery'],
    ['/services/accident-recovery', '/services/roadside-assistance'],
    ['/services/sports-low-car-recovery', '/services/car-towing-recovery'],
  ];
  for (const [source, destination] of redirects) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status(), source).toBe(308);
    expect(new URL(response.headers().location ?? '', 'http://localhost').pathname).toBe(destination);
  }
});

test('robots, llms.txt and the manifest are served', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Allow: \//);
  expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/);
  const llms = await request.get('/llms.txt');
  expect(llms.headers()['content-type']).toContain('text/plain');
  const text = await llms.text();
  expect(text).toContain('## Services');
  expect(text).toContain('## Not offered');
  expect(text).toContain('All of Dubai');
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.theme_color).toBe('#121417');
});

test('OG images render as 1200×630 PNGs', async ({ request }) => {
  for (const path of ['/opengraph-image', '/services/car-towing-recovery/opengraph-image', '/areas/jlt/opengraph-image']) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()['content-type']).toBe('image/png');
    const buf = await res.body();
    expect(buf.readUInt32BE(16)).toBe(1200);
    expect(buf.readUInt32BE(20)).toBe(630);
  }
});
