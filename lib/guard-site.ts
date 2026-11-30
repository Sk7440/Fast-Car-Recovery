import type { GuardSource } from './guard';
import { site } from './site';

/** Config-only guard sources; safe to import from next.config.ts. */
export const SITE_GUARD_SOURCES: readonly GuardSource[] = [{ name: 'site', value: site }];
