import type { NextConfig } from 'next';
import { enforceGuard, resolveSiteEnv } from './lib/guard';
import { SITE_GUARD_SOURCES } from './lib/guard-site';
import { securityHeaders } from './lib/security';
import { site } from './lib/site';

// Launch guard, config half: warns in development, throws when
// SITE_ENV=production. Content data is checked in app/sitemap.ts.
enforceGuard(SITE_GUARD_SOURCES, resolveSiteEnv());

const nextConfig: NextConfig = {
  // Cache Components is off on purpose: this is a fully static site and the
  // brief requires `dynamicParams = false`, which Cache Components removes.
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/services/flatbed-towing', destination: '/services/car-towing-recovery', permanent: true },
      { source: '/services/accident-recovery', destination: '/services/roadside-assistance', permanent: true },
      { source: '/services/sports-low-car-recovery', destination: '/services/car-towing-recovery', permanent: true },
    ];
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
    // 60 for the hero LCP photo (smaller over mobile networks), 75 elsewhere.
    qualities: [60, 75],
    // A short width ladder keeps every srcset (and the HTML / RSC payload) small.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [128, 256, 384],
  },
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
