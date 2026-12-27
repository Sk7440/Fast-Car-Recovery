import type { MetadataRoute } from 'next';
import { AREA_ITEMS } from '@/lib/areas';
import { enforceGuard, resolveSiteEnv } from '@/lib/guard';
import { GUARD_SOURCES } from '@/lib/guard-sources';
import { GUIDES } from '@/lib/guides';
import { PRIVACY, TERMS } from '@/lib/legal';
import { absoluteUrl } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

// Launch guard, content half: every build renders the sitemap once, so a
// SITE_ENV=production build fails here if any content placeholder remains.
enforceGuard(GUARD_SOURCES, resolveSiteEnv());

/**
 * Honest lastmod dates: each date is when that page's copy actually changed.
 * Update the matching date when you edit a page; never bump a page that did
 * not change just to look fresh.
 */
const PAGES_UPDATED = '2026-12-08';
/** Homepage FAQs plus truck-wording corrections on About and All-Dubai. */
const HOME_UPDATED = '2026-12-24';
/** About/Contact trust sections and dispatch checklist added (Bundle 4). */
const ABOUT_UPDATED = '2026-12-26';
const CONTACT_UPDATED = '2026-12-26';
/** On-page pass: call-first metas, Dubai-areas retitle, services-hub FAQ. */
const ONPAGE_UPDATED = '2026-12-26';
/** GSC ranking pass: CTR metas + contextual links on home, locations, Dubai. */
const GSC_UPDATED = '2026-12-27';

const newest = (dates: readonly string[]): string => [...dates].sort().at(-1) ?? PAGES_UPDATED;

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    priority,
  });

  return [
    page('/', newest([HOME_UPDATED, GSC_UPDATED, ...SERVICE_ITEMS.map((s) => s.updatedAt)]), 1),
    page('/services', newest([ONPAGE_UPDATED, ...SERVICE_ITEMS.map((s) => s.updatedAt)]), 0.9),
    ...SERVICE_ITEMS.map((s) => page(`/services/${s.slug}`, s.updatedAt, 0.9)),
    page('/locations', newest([PAGES_UPDATED, GSC_UPDATED, ...AREA_ITEMS.map((a) => a.updatedAt)]), 0.8),
    page('/locations/dubai', GSC_UPDATED, 0.8),
    ...AREA_ITEMS.map((a) => page(`/locations/${a.slug}`, newest([PAGES_UPDATED, a.updatedAt]), 0.8)),
    page('/blog', newest(GUIDES.map((g) => g.updatedAt)), 0.6),
    ...GUIDES.map((g) => page(`/blog/${g.slug}`, g.updatedAt, 0.6)),
    page('/about', ABOUT_UPDATED, 0.5),
    page('/contact', CONTACT_UPDATED, 0.7),
    page('/privacy', PRIVACY.updatedAt, 0.2),
    page('/terms', TERMS.updatedAt, 0.2),
  ];
}
