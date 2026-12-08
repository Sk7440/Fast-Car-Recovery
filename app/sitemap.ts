import type { MetadataRoute } from 'next';
import { AREA_ITEMS } from '@/lib/areas';
import { enforceGuard, resolveSiteEnv } from '@/lib/guard';
import { GUARD_SOURCES } from '@/lib/guard-sources';
import { GUIDES } from '@/lib/guides';
import { absoluteUrl } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

// Launch guard, content half: every build renders the sitemap once, so a
// SITE_ENV=production build fails here if any content placeholder remains.
enforceGuard(GUARD_SOURCES, resolveSiteEnv());

/** Date the static pages' copy last changed. Update when you edit them. */
const PAGES_UPDATED = '2026-12-08';

const newest = (dates: readonly string[]): string => [...dates].sort().at(-1) ?? PAGES_UPDATED;

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    priority,
  });

  return [
    page('/', newest([PAGES_UPDATED, ...SERVICE_ITEMS.map((s) => s.updatedAt)]), 1),
    page('/services', newest(SERVICE_ITEMS.map((s) => s.updatedAt)), 0.9),
    ...SERVICE_ITEMS.map((s) => page(`/services/${s.slug}`, s.updatedAt, 0.9)),
    page('/locations', newest([PAGES_UPDATED, ...AREA_ITEMS.map((a) => a.updatedAt)]), 0.8),
    page('/locations/dubai', PAGES_UPDATED, 0.8),
    ...AREA_ITEMS.map((a) => page(`/locations/${a.slug}`, newest([PAGES_UPDATED, a.updatedAt]), 0.8)),
    page('/blog', newest(GUIDES.map((g) => g.updatedAt)), 0.6),
    ...GUIDES.map((g) => page(`/blog/${g.slug}`, g.updatedAt, 0.6)),
    page('/about', PAGES_UPDATED, 0.5),
    page('/contact', PAGES_UPDATED, 0.7),
    page('/privacy', PAGES_UPDATED, 0.2),
    page('/terms', PAGES_UPDATED, 0.2),
  ];
}
