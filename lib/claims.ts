import { site } from './site';

/**
 * Claims the copy depends on. Every component asks here instead of reading
 * site.ts directly, so a client "no" switches the wording off everywhere.
 */
export type PolicyKey = keyof typeof site.policies;

/** A policy only shapes the copy once the client has confirmed it in writing. */
export const policy = (key: PolicyKey): boolean => site.policies[key].confirmed && site.policies[key].value;

export const alwaysOpen = (): boolean => site.hours.twentyFourSeven.value;

export const coverageNotes = (): readonly string[] => site.coverage.notes.value;

/** "We send the nearest available truck" — never an ETA. */
export const DISPATCH_PROMISE = 'We send the nearest available truck.';

/** Short, reusable Dubai-wide line; the only sentence allowed on every area page. */
export const DUBAI_WIDE_LINE = 'We cover all of Dubai, not only the areas listed here.';

export function hoursLabel(): string {
  if (alwaysOpen()) return '24 hours, 7 days, including public holidays';
  const spec = site.hours.spec ?? [];
  if (spec.length === 0) return 'Call for today’s dispatch hours';
  return spec.map((s) => `${s.days.join(', ')} ${s.opens}–${s.closes}`).join(' · ');
}

/** Item type for anything that may require a policy to be true before it renders. */
export interface PolicyGated {
  requires?: PolicyKey;
}

export const allowed = <T extends PolicyGated>(items: readonly T[]): T[] =>
  items.filter((item) => !item.requires || policy(item.requires));
