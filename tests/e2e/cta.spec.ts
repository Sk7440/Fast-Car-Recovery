import { expect, test } from '@playwright/test';
import { isMobile, sitemapPaths } from './helpers';

test('every tel: and WhatsApp link is well formed on every page', async ({ page, request }) => {
  test.skip(test.info().project.name !== 'desktop-1440', 'markup is identical across viewports');
  test.setTimeout(120_000);
  const problems: string[] = [];
  for (const path of await sitemapPaths(request)) {
    await page.goto(path);
    const tels = await page.locator('a[href^="tel:"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    const was = await page.locator('a[href*="wa.me"]').evaluateAll((as) =>
      as.map((a) => ({ href: a.getAttribute('href'), target: a.getAttribute('target'), rel: a.getAttribute('rel') })),
    );
    if (tels.length === 0) problems.push(`${path}: no tel: link`);
    if (was.length === 0) problems.push(`${path}: no WhatsApp link`);
    for (const href of tels) if (!/^tel:\+\d{8,15}$/.test(href ?? '')) problems.push(`${path}: bad tel ${href}`);
    for (const wa of was) {
      if (!/^https:\/\/wa\.me\/\d{8,15}\?text=/.test(wa.href ?? '')) problems.push(`${path}: bad WhatsApp ${wa.href}`);
      if (wa.target !== '_blank' || !wa.rel?.includes('noopener')) problems.push(`${path}: WhatsApp link missing target/rel`);
      if (wa.href?.includes('+')) problems.push(`${path}: WhatsApp text encoded with +`);
    }
  }
  expect(problems).toEqual([]);
});

const waText = (href: string | null) => new URL(href ?? 'https://x').searchParams.get('text') ?? '';

test('service and area pages put the service or area into the WhatsApp text', async ({ page }) => {
  await page.goto('/services/car-towing-recovery');
  expect(waText(await page.locator('[data-hero-ctas] a[href*="wa.me"]').getAttribute('href'))).toContain('I need car towing and recovery in Dubai');

  await page.goto('/areas/business-bay');
  expect(waText(await page.locator('[data-hero-ctas] a[href*="wa.me"]').getAttribute('href'))).toContain('in Business Bay');
  const combined = page.getByRole('link', { name: 'Car Towing & Recovery in Business Bay', exact: true });
  expect(waText(await combined.getAttribute('href'))).toBe('Hi Fast Car Recovery, I need car towing and recovery in Business Bay.');

  // The layout chrome (call bar / header) follows the route as well.
  const chrome = page.locator('[data-placement="mobile_bar"][href*="wa.me"], [data-placement="header"][href*="wa.me"]').first();
  expect(waText(await chrome.getAttribute('href'))).toContain('Business Bay');
});

test('the mobile call bar never covers the footer’s last link', async ({ page }) => {
  test.skip(!isMobile(test.info()), 'call bar is mobile-only');
  for (const path of ['/', '/services/car-towing-recovery', '/areas/jlt', '/contact']) {
    await page.goto(path);
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    const bar = page.getByTestId('mobile-callbar');
    await expect(bar).toBeVisible();
    const lastLink = page.locator('footer a').last();
    const [linkBox, barBox] = await Promise.all([lastLink.boundingBox(), bar.boundingBox()]);
    expect(linkBox && barBox, path).toBeTruthy();
    expect(linkBox!.y + linkBox!.height, path).toBeLessThanOrEqual(barBox!.y + 1);
  }
});

test('the call bar waits for the hero CTAs to scroll away, then slides up', async ({ page }) => {
  test.skip(!isMobile(test.info()), 'call bar is mobile-only');
  await page.goto('/');
  const bar = page.getByTestId('mobile-callbar');
  await expect(bar).toHaveAttribute('data-hidden', 'true');
  await page.evaluate(() => window.scrollTo({ top: 1600, behavior: 'instant' }));
  await expect(bar).toHaveAttribute('data-hidden', 'false');
  // Pages without a hero show it immediately.
  await page.goto('/privacy');
  await expect(bar).toBeInViewport();
});
