import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('mobile drawer', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) > 760, 'drawer is mobile-only');

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  const menuButton = (page: import('@playwright/test').Page) =>
    page.getByRole('button', { name: 'Open menu' });

  test('opens as a modal dialog and reports its state', async ({ page }) => {
    const button = menuButton(page);
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(button).toHaveAttribute('aria-controls', 'mobile-drawer');

    await button.click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(dialog).toHaveAttribute('id', 'mobile-drawer');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
  });

  test('covers the full viewport height and every link is reachable', async ({ page, viewport }) => {
    await menuButton(page).click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    const box = await dialog.boundingBox();
    expect(box?.y).toBe(0);
    expect(Math.round(box?.height ?? 0)).toBe(viewport?.height);
    // The drawer must not be clipped by the sticky header (backdrop-filter containing block).
    const contact = dialog.getByRole('link', { name: 'Contact', exact: true });
    await contact.scrollIntoViewIfNeeded();
    await expect(contact).toBeInViewport();
    await dialog.getByText('Services', { exact: true }).click();
    await expect(dialog.getByRole('link', { name: 'Garage & Workshop' })).toBeVisible();
    await expect(dialog.getByRole('link', { name: /WhatsApp Us/ })).toBeVisible();
  });

  test('scrolled down the page, the drawer still opens full screen', async ({ page, viewport }) => {
    await page.evaluate(() => window.scrollTo(0, 2000));
    await menuButton(page).click();
    const box = await page.getByRole('dialog', { name: 'Menu' }).boundingBox();
    expect(box?.y).toBe(0);
    expect(Math.round(box?.height ?? 0)).toBe(viewport?.height);
  });

  test('moves focus inside and traps Tab and Shift+Tab', async ({ page }) => {
    await menuButton(page).click();
    const dialog = page.getByRole('dialog', { name: 'Menu' });
    await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused();

    const focusables = await dialog.locator('a[href], button').count();
    for (let i = 0; i < focusables + 3; i += 1) {
      await page.keyboard.press('Tab');
      expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    }
    for (let i = 0; i < focusables + 3; i += 1) {
      await page.keyboard.press('Shift+Tab');
      expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
    }
  });

  test('Escape closes it and returns focus to the menu button', async ({ page }) => {
    await menuButton(page).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(menuButton(page)).toBeFocused();
    await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false');
  });

  test('the close button returns focus to the menu button', async ({ page }) => {
    await menuButton(page).click();
    await page.getByRole('button', { name: 'Close menu' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(menuButton(page)).toBeFocused();
  });

  test('locks background scroll without a layout jump', async ({ page }) => {
    const widthBefore = await page.evaluate(() => document.body.clientWidth);
    await menuButton(page).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden');
    expect(await page.evaluate(() => document.body.clientWidth)).toBe(widthBefore);
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('');
  });

  test('has no axe violations while open', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await menuButton(page).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    const results = await new AxeBuilder({ page }).include('#mobile-drawer').analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe('layout chrome', () => {
  test('call bar is in the DOM with tel: and WhatsApp links', async ({ page, viewport }) => {
    await page.goto('/');
    const bar = page.getByTestId('mobile-callbar');
    await expect(bar).toHaveCount(1);
    // Query by selector: on desktop the bar is display:none, so it has no accessible role.
    await expect(bar.locator('a[href^="tel:"]')).toHaveAttribute('href', /^tel:\+\d+$/);
    await expect(bar.locator('a[href^="https://wa.me/"]')).toHaveAttribute(
      'href',
      /^https:\/\/wa\.me\/\d+\?text=/,
    );
    if ((viewport?.width ?? 0) < 1024) {
      await expect(bar).toBeVisible();
    } else {
      await expect(bar).toBeHidden();
    }
  });

  test('skip link is the first tab stop and targets main', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute('href', '#main');
  });

  test('home page has no axe violations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
