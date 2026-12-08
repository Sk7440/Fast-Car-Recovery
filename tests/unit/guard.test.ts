import { describe, expect, test, vi } from 'vitest';
import { enforceGuard, LaunchBlockedError, resolveSiteEnv, scanSources, scanValue } from '@/lib/guard';
import { site } from '@/lib/site';
import { GUARD_SOURCES } from '@/lib/guard-sources';

const confirmedClaim = <T,>(value: T) => ({ value, confirmed: true, ask: 'x' });

describe('scanValue', () => {
  test('finds [CLIENT …] markers and TODO in nested strings', () => {
    const issues = scanValue({ a: { b: ['ok', '[CLIENT: owner]'] }, c: 'TODO later' }, 'x');
    expect(issues.map((i) => i.path)).toEqual(['x.a.b[1]', 'x.c']);
  });

  test('finds placeholder phone numbers in any format', () => {
    const paths = scanValue(
      { e164: '+971500000000', display: '050 000 0000', wa: '971500000000', real: '+971501234567' },
      'p',
    ).map((i) => i.path);
    expect(paths).toEqual(['p.e164', 'p.display', 'p.wa']);
  });

  test('finds the example.ae domain', () => {
    expect(scanValue('https://www.example.ae', 'url')).toHaveLength(1);
  });

  test('flags unconfirmed claims and passes confirmed ones', () => {
    const issues = scanValue(
      { open: { value: true, confirmed: false, ask: 'Is it 24/7?' }, price: confirmedClaim(true) },
      's',
    );
    expect(issues).toEqual([{ path: 's.open', reason: 'not confirmed: Is it 24/7?', severity: 'warning' }]);
  });

  test('scans inside a confirmed claim value too', () => {
    expect(scanValue(confirmedClaim('[CLIENT: name]'), 'c')).toHaveLength(1);
  });

  test('flags items whose operational facts are not verified', () => {
    const issues = scanValue(
      [
        { slug: 'a', verification: { geography: true, operational: false } },
        { slug: 'b', verification: { geography: true, operational: true } },
      ],
      'areas',
    );
    expect(issues.map((i) => i.path)).toEqual(['areas[0]']);
  });

  test('returns nothing for clean data', () => {
    expect(scanValue({ name: 'Fast Car Recovery', n: 3, ok: true, none: null }, 'clean')).toEqual([]);
  });
});

describe('enforceGuard', () => {
  const dirty = [{ name: 'site', value: { email: 'dispatch@example.ae' } }];

  test('throws a readable error in production', () => {
    expect(() => enforceGuard(dirty, 'production')).toThrow(LaunchBlockedError);
    expect(() => enforceGuard(dirty, 'production')).toThrow(/site\.email/);
  });

  test('only warns outside production', () => {
    const warn = vi.fn();
    const issues = enforceGuard(dirty, undefined, warn);
    expect(issues).toHaveLength(1);
    expect(warn).toHaveBeenCalledOnce();
  });

  test('unconfirmed claims warn but never block a production build', () => {
    const warn = vi.fn();
    const claims = [{ name: 'site', value: { open: { value: true, confirmed: false, ask: '24/7?' } } }];
    expect(() => enforceGuard(claims, 'production', warn)).not.toThrow();
    expect(warn).toHaveBeenCalledOnce();
  });

  test('only placeholders are listed in the production error', () => {
    const mixed = [
      { name: 'site', value: { url: 'https://www.example.ae', open: { value: true, confirmed: false, ask: 'x' } } },
    ];
    try {
      enforceGuard(mixed, 'production');
      expect.unreachable();
    } catch (error) {
      expect((error as LaunchBlockedError).issues.map((i) => i.path)).toEqual(['site.url']);
    }
  });

  test('passes silently when nothing is missing', () => {
    const warn = vi.fn();
    expect(enforceGuard([{ name: 'ok', value: { a: 'fine' } }], 'production', warn)).toEqual([]);
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('resolveSiteEnv', () => {
  test('an explicit SITE_ENV wins', () => {
    expect(resolveSiteEnv({ SITE_ENV: 'preview', VERCEL_ENV: 'production' })).toBe('preview');
  });
  test('a Vercel production deployment counts as production', () => {
    expect(resolveSiteEnv({ VERCEL_ENV: 'production' })).toBe('production');
  });
  test('Vercel previews and local builds are not production', () => {
    expect(resolveSiteEnv({ VERCEL_ENV: 'preview' })).toBeUndefined();
    expect(resolveSiteEnv({})).toBeUndefined();
  });
});

describe('current site config', () => {
  test('uses the real canonical domain', () => {
    expect(site.url).toBe('https://www.fastcarrecovery.ae');
  });

  test('has no placeholders, so a production build can run', () => {
    const blockers = scanSources(GUARD_SOURCES).filter((i) => i.severity === 'blocker');
    expect(blockers).toEqual([]);
  });
});
