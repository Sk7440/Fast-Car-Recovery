import { describe, expect, test } from 'vitest';
import { contentSecurityPolicy, securityHeaders } from '@/lib/security';

describe('security headers', () => {
  const prod = Object.fromEntries(securityHeaders({ ga4: false, dev: false }).map((h) => [h.key, h.value]));

  test('sets HSTS, nosniff, referrer policy and permissions policy', () => {
    expect(prod['Strict-Transport-Security']).toMatch(/max-age=\d+/);
    expect(prod['X-Content-Type-Options']).toBe('nosniff');
    expect(prod['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(prod['Permissions-Policy']).toContain('geolocation=(self)');
    expect(prod['Permissions-Policy']).toContain('camera=()');
    expect(prod['Permissions-Policy']).toContain('microphone=()');
  });

  test('CSP forbids framing and allows Google Maps frames only', () => {
    const csp = prod['Content-Security-Policy'];
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain('frame-src https://www.google.com https://maps.google.com');
    expect(csp).not.toContain('unsafe-eval');
    expect(csp).not.toContain('googletagmanager');
  });

  test('GA4 domains are added only when GA4 is configured', () => {
    expect(contentSecurityPolicy({ ga4: true, dev: false })).toContain('https://www.googletagmanager.com');
  });
});
