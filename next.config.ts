import type { NextConfig } from 'next';
import { enforceGuard, resolveSiteEnv } from './lib/guard';
import { SITE_GUARD_SOURCES } from './lib/guard-site';
import { securityHeaders } from './lib/security';
import { site } from './lib/site';
import { REDIRECTS } from './lib/redirects';

// Launch guard, config half: warns in development, throws when
// SITE_ENV=production. Content data is checked in app/sitemap.ts.
enforceGuard(SITE_GUARD_SOURCES, resolveSiteEnv());

const nextConfig: NextConfig = {
  // Cache Components is off on purpose: this is a fully static site and the
  // brief requires `dynamicParams = false`, which Cache Components removes.
  reactStrictMode: true,
  poweredByHeader: false,
  // Explicit: `next start` (the Lighthouse CI server) gzips HTML/CSS/JS.
  // Verified 2026-12-27: home 43.8KB, CSS 9.0KB on the wire.
  compress: true,
  async redirects() {
    return [...REDIRECTS];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders({
          ga4: Boolean(site.analytics.ga4Id),
          dev: process.env.NODE_ENV !== 'production',
        }),
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // 20 for the home LCP photo, 50 for other LCP photos, 75 elsewhere.
    qualities: [20, 30, 40, 50, 60, 75],
    // A short width ladder keeps every srcset (and the HTML / RSC payload)
    // small. 720 stops a ~380px mobile hero at DPR 1.75 jumping to 828w.
    deviceSizes: [480, 640, 720, 828, 1080, 1440, 1920],
    imageSizes: [128, 256, 384],
  },
  // NOTE: experimental.inlineCss was tried for home LCP and reverted:
  // it duplicated the stylesheet in the RSC payload, growing home HTML
  // from 53KB to 82KB gzip — worse than the 9KB gzip stylesheet request.
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
