import { AREA_ITEMS } from './areas';
import type { GuardSource } from './guard';
import { GUIDES } from './guides';
import { PRIVACY, TERMS } from './legal';
import { SERVICE_ITEMS } from './services';
import { SITE_GUARD_SOURCES } from './guard-site';

/**
 * Everything the launch guard inspects: config plus all content data.
 * Photo fields are dropped; static image data holds no copy.
 *
 * next.config.ts checks SITE_GUARD_SOURCES before the build starts (it can't
 * import image modules); app/sitemap.ts checks GUARD_SOURCES during the build.
 */
const PHOTO_KEYS = new Set(['photo', 'image', 'heroImage', 'recentJobs']);

const textOnly = <T extends object>(items: readonly T[]) =>
  items.map((item) => Object.fromEntries(Object.entries(item).filter(([key]) => !PHOTO_KEYS.has(key))));

export const GUARD_SOURCES: readonly GuardSource[] = [
  ...SITE_GUARD_SOURCES,
  { name: 'services', value: textOnly(SERVICE_ITEMS) },
  { name: 'areas', value: textOnly(AREA_ITEMS) },
  { name: 'guides', value: textOnly(GUIDES) },
  { name: 'legal.privacy', value: PRIVACY },
  { name: 'legal.terms', value: TERMS },
];
