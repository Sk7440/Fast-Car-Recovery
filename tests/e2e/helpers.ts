import type { APIRequestContext, Page, TestInfo } from '@playwright/test';

/** Every route, read from the generated sitemap so the list can't drift. */
export async function sitemapPaths(request: APIRequestContext): Promise<string[]> {
  const xml = await (await request.get('/sitemap.xml')).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => {
    const path = new URL(loc).pathname;
    return path === '' ? '/' : path;
  });
}

/** Static list for parametrised tests (kept in sync by routes.spec's sitemap check). */
export const SAMPLE_ROUTES = {
  home: '/',
  servicesHub: '/services',
  service: '/services/car-towing',
  locationsHub: '/locations',
  allDubai: '/locations/dubai',
  location: '/locations/business-bay',
  blogHub: '/blog',
  post: '/blog/sheikh-zayed-road-breakdown-what-to-do',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
} as const;

export const isMobile = (info: TestInfo): boolean => (info.project.use.viewport?.width ?? 0) <= 760;
export const isProject = (info: TestInfo, name: string): boolean => info.project.name === name;

/** Scroll top to bottom so lazy content and scroll-triggered code run. */
export async function scrollThrough(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let y = 0; y <= document.documentElement.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
  });
}
