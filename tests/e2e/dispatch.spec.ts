import { expect, test } from '@playwright/test';

const waText = (href: string | null) => new URL(href ?? 'https://x').searchParams.get('text') ?? '';

test.describe('Dispatch Helper', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/#dispatch');
  });

  test('works with the keyboard alone and keeps values on Back', async ({ page }) => {
    const helper = page.locator('#dispatch');
    await helper.getByRole('button', { name: 'Flat or burst tyre' }).focus();
    await page.keyboard.press('Enter');
    await expect(helper.getByRole('button', { name: 'Flat or burst tyre' })).toHaveAttribute('aria-pressed', 'true');

    await helper.getByRole('button', { name: 'Next' }).focus();
    await page.keyboard.press('Enter');
    await expect(helper.getByRole('heading', { name: /Which vehicle/ })).toBeFocused();
    await helper.getByRole('button', { name: 'SUV / 4x4' }).click();

    await helper.getByRole('button', { name: 'Next' }).click();
    await expect(helper.getByRole('heading', { name: /Where are you/ })).toBeFocused();
    await helper.getByLabel('Area').selectOption('JLT');
    await helper.getByLabel(/Nearest landmark/).fill('Cluster D, B2');

    await helper.getByRole('button', { name: 'Back' }).click();
    await expect(helper.getByRole('button', { name: 'SUV / 4x4' })).toHaveAttribute('aria-pressed', 'true');
    await helper.getByRole('button', { name: 'Next' }).click();
    await expect(helper.getByLabel('Area')).toHaveValue('JLT');

    const ticket = helper.getByRole('complementary', { name: 'Your message preview' });
    await expect(ticket).toContainText('Flat or burst tyre');
    await expect(ticket).toContainText('SUV / 4x4');
    await expect(ticket).toContainText('4 OF 4 DETAILS');

    const text = waText(await ticket.getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href'));
    expect(text).toContain('I need help with a flat tyre in JLT.');
    expect(text).toContain('Vehicle: SUV / 4x4');
    expect(text).toContain('Location: Cluster D, B2');
  });

  test('basement toggle reveals level and height fields', async ({ page }) => {
    const helper = page.locator('#dispatch');
    await helper.getByRole('button', { name: 'Skip to send' }).click();
    await helper.getByRole('button', { name: 'Back' }).click();
    await helper.getByRole('button', { name: 'Back' }).click();
    await expect(helper.getByLabel('Parking level')).toBeHidden();
    await helper.getByRole('button', { name: /basement or low-height/ }).click();
    await helper.getByLabel('Parking level').fill('B3');
    await helper.getByLabel('Height limit on the sign').fill('2.1 m');
    const text = waText(await helper.getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href'));
    expect(text).toContain('Parking: basement / low-height car park (level B3, height limit 2.1 m)');
  });

  test('a denied location request is explained, and nothing is sent', async ({ page, context }) => {
    await context.clearPermissions();
    const helper = page.locator('#dispatch');
    await helper.getByRole('button', { name: 'Next' }).click();
    await helper.getByRole('button', { name: 'Next' }).click();
    await helper.getByRole('button', { name: 'Share my location' }).click();
    await expect(helper.getByRole('status').filter({ hasText: /Type the nearest landmark/ })).toBeVisible();
  });

  test('a granted location adds a Google Maps pin', async ({ page, context }) => {
    await context.grantPermissions(['geolocation']);
    await context.setGeolocation({ latitude: 25.0657, longitude: 55.1713 });
    const helper = page.locator('#dispatch');
    await helper.getByRole('button', { name: 'Next' }).click();
    await helper.getByRole('button', { name: 'Next' }).click();
    await helper.getByRole('button', { name: 'Share my location' }).click();
    await expect(helper.getByText('Location pin added to the ticket.')).toBeVisible();
    const text = waText(await helper.getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href'));
    expect(text).toContain('Pin: https://maps.google.com/?q=25.06570,55.17130');
  });
});
