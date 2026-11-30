/**
 * Placeholder guard.
 *
 * Walks the site config and content data looking for anything the client has
 * not supplied or confirmed. Development warns; `SITE_ENV=production` throws at
 * build time with a readable list (wired in next.config.ts).
 */

export interface GuardIssue {
  /** Dotted path to the offending value, e.g. "site.phone.e164". */
  path: string;
  reason: string;
}

export interface GuardSource {
  name: string;
  value: unknown;
}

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
  }));
}

/** Recursively scan any value for placeholders, unconfirmed claims and unverified items. */
export function scanValue(value: unknown, path: string): GuardIssue[] {
  if (typeof value === 'string') return scanString(value, path);
  if (Array.isArray(value)) return value.flatMap((item, i) => scanValue(item, `${path}[${i}]`));
  if (!isRecord(value)) return [];

  if (isClaim(value)) {
    const own: GuardIssue[] =
      value.confirmed === true ? [] : [{ path, reason: `not confirmed: ${String(value.ask)}` }];
    return [...own, ...scanValue(value.value, `${path}.value`)];
  }

  const verification = value.verification;
  const unverified: GuardIssue[] =
    isRecord(verification) && verification.operational === false
      ? [{ path, reason: 'verification.operational is false (client has not confirmed the facts)' }]
      : [];

  const nested = Object.entries(value).flatMap(([key, child]) =>
    key === 'verification' ? [] : scanValue(child, `${path}.${key}`),
  );
  return [...unverified, ...nested];
}

export function scanSources(sources: readonly GuardSource[]): GuardIssue[] {
  return sources.flatMap((source) => scanValue(source.value, source.name));
}

export function formatIssues(issues: readonly GuardIssue[]): string {
  const lines = issues.map((issue) => `  • ${issue.path} — ${issue.reason}`);
  return [`${issues.length} launch blocker(s) found:`, ...lines].join('\n');
}

export class LaunchBlockedError extends Error {
  constructor(readonly issues: readonly GuardIssue[]) {
    super(
      `SITE_ENV=production build refused.\n${formatIssues(issues)}\n\nFill these in lib/site.ts and lib/*.ts, then rebuild.`,
    );
    this.name = 'LaunchBlockedError';
  }
}

/**
 * Throw in production, warn otherwise. Returns the issues for callers that
 * want to report them.
 */
export function enforceGuard(
  sources: readonly GuardSource[],
  env: string | undefined,
  warn: (message: string) => void = (message) => console.warn(message),
): readonly GuardIssue[] {
  const issues = scanSources(sources);
  if (issues.length === 0) return issues;
  if (env === 'production') throw new LaunchBlockedError(issues);
  warn(`[site guard] ${formatIssues(issues)}\n(Warning only. SITE_ENV=production builds will fail.)`);
  return issues;
}
