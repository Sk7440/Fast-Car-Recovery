import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { SAMPLE_ROUTES, scrollThrough } from './helpers';

const templates = { ...SAMPLE_ROUTES, notFound: '/no-such-page' };

for (const [name, path] of Object.entries(templates)) {
  test(`axe: zero violations on the ${name} template`, async ({ page }) => {
    test.skip(!['mobile-390', 'desktop-1440'].includes(test.info().project.name), 'two viewports are enough for axe');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    await scrollThrough(page);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`);
    expect(summary).toEqual([]);
  });
}

test('the zone filter uses aria-pressed and filters the tiles', async ({ page }) => {
  await page.goto('/');
  const newDubai = page.getByRole('button', { name: /^New Dubai/ });
  await newDubai.click();
  await expect(newDubai).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#zone-grid li:not([hidden])')).toHaveCount(7);
});

test('the areas search never dead-ends', async ({ page }) => {
  await page.goto('/areas');
  const search = page.getByLabel('Find your area');
  await search.fill('Hatta');
  const fallback = page.getByTestId('area-fallback');
  await expect(fallback).toContainText('We cover all of Dubai');
  const href = await fallback.locator('a').getAttribute('href');
  expect(new URL(href!).searchParams.get('text')).toContain('Hatta');

  await search.fill('Al Quoz');
  await expect(fallback).toContainText('Yes, we cover Al Quoz');

  await search.fill('marina');
  await expect(fallback).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Dubai Marina & JBR/ }).first()).toBeVisible();
});
