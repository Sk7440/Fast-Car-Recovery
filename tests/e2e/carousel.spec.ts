import { expect, test } from '@playwright/test';

/** The "Our truck. Our jobs." strip — the client's scroll bug must not come back. */
test.describe('jobs carousel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('jobs-track').scrollIntoViewIfNeeded();
  });

  test('uses proximity snapping, hides the scrollbar and contains overscroll', async ({ page }) => {
    const style = await page.getByTestId('jobs-track').evaluate((el) => {
      const s = getComputedStyle(el);
      return { snap: s.scrollSnapType, scrollbar: s.scrollbarWidth, overscroll: s.overscrollBehaviorX };
    });
    // Chrome serialises the default 'x proximity' as just 'x'.
    expect(style.snap).toMatch(/^x( proximity)?$/);
    expect(style.snap).not.toContain('mandatory');
    expect(style.scrollbar).toBe('none');
    expect(style.overscroll).toBe('contain');
  });

  test('a vertical wheel over the strip scrolls the page, not the strip', async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 761, 'mouse wheel is a desktop input');
    const track = page.getByTestId('jobs-track');
    await page.evaluate(() => window.scrollBy(0, -200));
    const box = await track.boundingBox();
    await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
    const before = await page.evaluate(() => window.scrollY);
    const leftBefore = await track.evaluate((el) => el.scrollLeft);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(before);
    expect(await track.evaluate((el) => el.scrollLeft)).toBe(leftBefore);
  });

  test('Previous is disabled at the start; Next moves about one card width', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); // instant scroll for a stable read
    const track = page.getByTestId('jobs-track');
    await expect(page.getByRole('button', { name: 'Previous photo' })).toBeDisabled();
    const cardWidth = await track.locator('li').first().evaluate((el) => el.getBoundingClientRect().width);
    await page.getByRole('button', { name: 'Next photo' }).click();
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(cardWidth * 0.8);
    const left = await track.evaluate((el) => el.scrollLeft);
    expect(left).toBeLessThan(cardWidth * 1.4);
    await expect(page.getByRole('button', { name: 'Previous photo' })).toBeEnabled();
  });

  test('arrow keys, Home and End move the focused strip', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const track = page.getByTestId('jobs-track');
    await track.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(100);
    await page.keyboard.press('End');
    await expect(page.getByRole('button', { name: 'Next photo' })).toBeDisabled();
    await page.keyboard.press('Home');
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBe(0);
  });

  test('loading and scrolling the section causes zero layout shift', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('jobs-track').scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    const shift = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0;
          const section = document.getElementById('jobs-h')?.closest('section');
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as Array<PerformanceEntry & { value: number; sources?: Array<{ node?: Node }> }>) {
              if (entry.sources?.some((s) => s.node && section?.contains(s.node))) total += entry.value;
            }
          }).observe({ type: 'layout-shift', buffered: true });
          setTimeout(() => resolve(total), 500);
        }),
    );
    expect(shift).toBe(0);
  });
});
