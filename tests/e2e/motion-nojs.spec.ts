import { expect, test } from '@playwright/test';
import { SAMPLE_ROUTES, scrollThrough } from './helpers';

test.describe('reduced motion', () => {
  test.use({ colorScheme: 'light' });

  for (const path of Object.values(SAMPLE_ROUTES)) {
    test(`everything is visible immediately on ${path}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await scrollThrough(page);
      await page.waitForTimeout(300);
      const faded = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('body *'))
          .filter((el) => !el.closest('[hidden], [aria-hidden="true"], script, style, noscript'))
          .filter((el) => !(el instanceof HTMLImageElement && el.alt === ''))
          .filter((el) => Number(getComputedStyle(el).opacity) < 1)
          .map((el) => `${el.tagName.toLowerCase()}.${el.className.toString().slice(0, 60)}`),
      );
      expect(faded).toEqual([]);
    });
  }
});

test('no content is outlined into hidden streaming segments that need JS to appear', async ({ request }) => {
  test.skip(test.info().project.name !== 'desktop-1440', 'markup is identical across viewports');
  for (const path of Object.values(SAMPLE_ROUTES)) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/<div hidden id="S:\d+"/);
  }
});

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('hero, CTAs and content are visible and links work', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('[data-hero-ctas] a[href^="tel:"]')).toBeVisible();
    await expect(page.locator('[data-hero-ctas] a[href^="https://wa.me/"]')).toBeVisible();
    await expect(page.getByRole('heading', { name: /Our truck\. Our jobs\./i })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'All of Dubai. One dispatch line.' })).toBeVisible();
    await page.locator('footer').getByRole('link', { name: 'Car Towing & Recovery' }).click();
    await expect(page).toHaveURL(/\/services\/car-towing-recovery$/);
    await expect(page.locator('h1')).toContainText(/Car towing & recovery/i);
  });

  test('FAQ answers open without JavaScript', async ({ page }) => {
    await page.goto('/services/car-lockout');
    await expect(page.getByText('If a child or pet is inside, call 999 first.').first()).toBeVisible();
    await page.getByText('What proof of ownership do you need?').click();
    await expect(page.getByText(/registration card \(mulkiya\)/)).toBeVisible();
  });
});
