import { expect, test } from '@playwright/test';

/** Old URL → new URL. Each must be a single permanent (308) hop to a live page. */
const REDIRECTS: readonly [string, string][] = [
  ['/areas', '/locations'],
  ['/areas/business-bay', '/locations/business-bay'],
  ['/areas/dubai-marina-jbr', '/locations/dubai-marina-jbr'],
  ['/guides', '/blog'],
  ['/guides/dead-battery-dubai-heat', '/blog/dead-battery-dubai-heat'],
  ['/services/car-towing-recovery', '/services/car-towing'],
  ['/services/flat-tyre-help', '/services/flat-tyre'],
  ['/services/garage-workshop', '/services/garage-services'],
  ['/services/flatbed-towing', '/services/flatbed-recovery'],
  ['/services/sports-low-car-recovery', '/services/car-towing'],
];

test.describe('old URLs redirect permanently', () => {
  test.skip(() => test.info().project.name !== 'desktop-1440', 'server behaviour, one project is enough');

  for (const [source, destination] of REDIRECTS) {
    test(`${source} → ${destination}`, async ({ request }) => {
      const hop = await request.get(source, { maxRedirects: 0 });
      expect(hop.status()).toBe(308);
      expect(new URL(hop.headers().location ?? '', 'http://localhost').pathname).toBe(destination);
      const final = await request.get(destination, { maxRedirects: 0 });
      expect(final.status()).toBe(200);
    });
  }

  test('accident recovery is a real page, not a redirect', async ({ request }) => {
    expect((await request.get('/services/accident-recovery', { maxRedirects: 0 })).status()).toBe(200);
  });
});
