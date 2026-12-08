/**
 * Launch guard.
 *
 * Walks the site config and content data looking for anything the client has
 * not supplied or confirmed. Issues come in two levels:
 *
 *  - `blocker`: a placeholder that must never reach a live page (the
 *    example.ae domain, the 050 000 0000 phone, `[CLIENT …]` or `TODO`).
 *    `SITE_ENV=production` builds throw on these.
 *  - `warning`: a business claim the client has not confirmed in writing, or
 *    an area whose operational facts are unverified. These are reported on
 *    every build but never stop a deploy; copy that depends on an
 *    unconfirmed claim is switched off in lib/claims.ts instead.
 */

export type GuardSeverity = 'blocker' | 'warning';

export interface GuardIssue {
  /** Dotted path to the offending value, e.g. "site.phone.e164". */
  path: string;
  reason: string;
  severity: GuardSeverity;
}

export interface GuardSource {
  name: string;
  value: unknown;
}

/** Strings that must never appear on a production page. Shared with scripts/check-build-output.mjs. */
export const FORBIDDEN_OUTPUT = ['example.ae', '050 000 0000', '+971500000000', '[CLIENT', 'TODO'] as const;

const STRING_MARKERS: ReadonlyArray<{ test: (s: string) => boolean; reason: string }> = [
  { test: (s) => s.includes('[CLIENT'), reason: 'contains a [CLIENT …] placeholder' },
  { test: (s) => /\bTODO\b/.test(s), reason: 'contains TODO' },
  { test: (s) => s.replace(/\s/g, '').includes('+9715000000'), reason: 'uses the placeholder phone number' },
  { test: (s) => s.replace(/\s/g, '').startsWith('9715000000'), reason: 'uses the placeholder WhatsApp number' },
  { test: (s) => /(^|[^\d])0500000000/.test(s.replace(/\s/g, '')), reason: 'uses the placeholder phone number' },
  { test: (s) => s.toLowerCase().includes('example.ae'), reason: 'uses the example.ae placeholder domain' },
];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isClaim = (value: Record<string, unknown>): boolean =>
  typeof value.confirmed === 'boolean' && typeof value.ask === 'string' && 'value' in value;

function scanString(value: string, path: string): GuardIssue[] {
  return STRING_MARKERS.filter((marker) => marker.test(value)).map((marker) => ({
    path,
    reason: `${marker.reason}: "${value.length > 60 ? `${value.slice(0, 57)}…` : value}"`,
    severity: 'blocker' as const,
  }));
}

/** Recursively scan any value for placeholders, unconfirmed claims and unverified items. */
export function scanValue(value: unknown, path: string): GuardIssue[] {
  if (typeof value === 'string') return scanString(value, path);
  if (Array.isArray(value)) return value.flatMap((item, i) => scanValue(item, `${path}[${i}]`));
  if (!isRecord(value)) return [];

  if (isClaim(value)) {
    const own: GuardIssue[] =
      value.confirmed === true
        ? []
        : [{ path, reason: `not confirmed: ${String(value.ask)}`, severity: 'warning' }];
    return [...own, ...scanValue(value.value, `${path}.value`)];
  }

  const verification = value.verification;
  const unverified: GuardIssue[] =
    isRecord(verification) && verification.operational === false
      ? [
          {
            path,
            reason: 'verification.operational is false (client has not confirmed the facts)',
            severity: 'warning',
          },
        ]
      : [];

  const nested = Object.entries(value).flatMap(([key, child]) =>
    key === 'verification' ? [] : scanValue(child, `${path}.${key}`),
  );
  return [...unverified, ...nested];
}

export function scanSources(sources: readonly GuardSource[]): GuardIssue[] {
  return sources.flatMap((source) => scanValue(source.value, source.name));
}

export function formatIssues(issues: readonly GuardIssue[], label = 'issue(s)'): string {
  const lines = issues.map((issue) => `  • ${issue.path} — ${issue.reason}`);
  return [`${issues.length} ${label} found:`, ...lines].join('\n');
}

export class LaunchBlockedError extends Error {
  constructor(readonly issues: readonly GuardIssue[]) {
    super(
      `SITE_ENV=production build refused.\n${formatIssues(issues, 'launch blocker(s)')}\n\nReplace these placeholders in lib/site.ts and lib/*.ts, then rebuild.`,
    );
    this.name = 'LaunchBlockedError';
  }
}

/**
 * Resolve the guard environment. An explicit SITE_ENV wins; otherwise a
 * Vercel production deployment counts as production, so the live site can
 * never be built without the guard.
 */
export function resolveSiteEnv(env: Record<string, string | undefined> = process.env): string | undefined {
  if (env.SITE_ENV) return env.SITE_ENV;
  return env.VERCEL_ENV === 'production' ? 'production' : undefined;
}

/**
 * Throw on blockers in production; warn about everything else. Returns all
 * issues for callers that want to report them.
 */
export function enforceGuard(
  sources: readonly GuardSource[],
  env: string | undefined,
  warn: (message: string) => void = (message) => console.warn(message),
): readonly GuardIssue[] {
  const issues = scanSources(sources);
  if (issues.length === 0) return issues;

  const blockers = issues.filter((issue) => issue.severity === 'blocker');
  if (env === 'production' && blockers.length > 0) throw new LaunchBlockedError(blockers);

  const warnings = issues.filter((issue) => issue.severity === 'warning');
  const parts = [
    blockers.length > 0 ? formatIssues(blockers, 'placeholder(s)') : '',
    warnings.length > 0 ? formatIssues(warnings, 'unconfirmed fact(s)') : '',
  ].filter(Boolean);
  warn(`[site guard] ${parts.join('\n')}\n(Placeholders fail SITE_ENV=production builds; unconfirmed facts only warn.)`);
  return issues;
}
