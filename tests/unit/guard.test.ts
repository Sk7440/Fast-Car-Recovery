import { describe, expect, test, vi } from 'vitest';
import { enforceGuard, LaunchBlockedError, scanSources, scanValue } from '@/lib/guard';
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
    expect(issues).toEqual([{ path: 's.open', reason: 'not confirmed: Is it 24/7?' }]);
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

  test('passes silently when nothing is missing', () => {
    const warn = vi.fn();
    expect(enforceGuard([{ name: 'ok', value: { a: 'fine' } }], 'production', warn)).toEqual([]);
    expect(warn).not.toHaveBeenCalled();
  });
});

describe('current site config', () => {
  test('is still blocked for launch until the client fills it in', () => {
    const paths = scanSources(GUARD_SOURCES).map((i) => i.path);
    expect(paths).not.toContain('site.phone.e164');
    expect(paths).toContain('site.hours.twentyFourSeven');
  });
});
