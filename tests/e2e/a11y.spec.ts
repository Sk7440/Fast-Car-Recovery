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

test.describe('desktop menus work from the keyboard', () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 1024, 'desktop navigation only');

  test('Enter opens Services, arrows move, Escape closes and returns focus', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: /services menu/i });
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const items = page.locator(`#${await toggle.getAttribute('aria-controls')} a`);
    await expect(items).toHaveCount(10);
    await expect(items.first()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(items.nth(1)).toBeFocused();
    await page.keyboard.press('End');
    await expect(items.last()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  });

  test('Space opens Areas with All Dubai Areas first', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: /areas menu/i });
    await toggle.focus();
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const first = page.locator(`#${await toggle.getAttribute('aria-controls')} a`).first();
    await expect(first).toHaveText(/All Dubai Areas/);
    await expect(first).toHaveAttribute('href', '/locations/dubai');
  });
});

test('the contact form needs a location, then opens WhatsApp with every field', async ({ page, context }) => {
  test.skip(test.info().project.name !== 'desktop-1440', 'one viewport is enough');
  await page.goto('/contact');
  const submit = page.getByRole('button', { name: /open whatsapp with my request/i });
  await submit.click();
  await expect(page.getByText(/where the car is, so we can/)).toBeVisible();
  await expect(page.getByLabel(/where is the car/i)).toBeFocused();

  await page.getByLabel('Your name').fill('Sam');
  await page.getByLabel('Phone number').fill('0501234567');
  await page.getByLabel(/where is the car/i).fill('JLT Cluster D');
  await page.getByLabel('What do you need?').selectOption('flat-tyre');
  await page.getByLabel('Anything else?').fill('Rear left tyre');
  const [popup] = await Promise.all([context.waitForEvent('page'), submit.click()]);
  const text = new URL(popup.url()).searchParams.get('text') ?? decodeURIComponent(popup.url());
  for (const part of ['JLT Cluster D', 'Sam', '0501234567', 'Rear left tyre']) expect(text).toContain(part);
  await popup.close();
});
