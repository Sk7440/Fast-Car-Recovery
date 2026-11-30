/**
 * Security headers (§12.5). Pure so it can be unit tested and used by
 * next.config.ts.
 *
 * script-src needs 'unsafe-inline' because every page is statically
 * prerendered: Next.js inlines its bootstrap scripts and per-request nonces
 * would force dynamic rendering. Everything else is locked to 'self'.
 */
export interface CspOptions {
  ga4: boolean;
  dev: boolean;
}

const GA_SCRIPT = ['https://www.googletagmanager.com'];
const GA_CONNECT = ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.googletagmanager.com'];
const MAP_FRAMES = ['https://www.google.com', 'https://maps.google.com'];

export function contentSecurityPolicy({ ga4, dev }: CspOptions): string {
  const directives: Record<string, string[]> = {
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-inline'", ...(dev ? ["'unsafe-eval'"] : []), ...(ga4 ? GA_SCRIPT : [])],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'blob:', ...(ga4 ? ['https://*.google-analytics.com', 'https://www.googletagmanager.com'] : [])],
    'font-src': ["'self'"],
    'connect-src': ["'self'", ...(dev ? ['ws:'] : []), ...(ga4 ? GA_CONNECT : [])],
    'frame-src': MAP_FRAMES,
    'frame-ancestors': ["'none'"],
    'form-action': ["'self'"],
    'base-uri': ["'self'"],
    'object-src': ["'none'"],
    'manifest-src': ["'self'"],
    'worker-src': ["'self'"],
  };
  // No upgrade-insecure-requests: HSTS already forces HTTPS in production, and
  // the directive would break `next start` on http://localhost.
  return Object.entries(directives)
    .map(([key, values]) => `${key} ${values.join(' ')}`)
    .join('; ');
}

export function securityHeaders(options: CspOptions): Array<{ key: string; value: string }> {
  return [
    { key: 'Content-Security-Policy', value: contentSecurityPolicy(options) },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Permissions-Policy', value: 'geolocation=(self), camera=(), microphone=(), payment=(), usb=()' },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ];
}
