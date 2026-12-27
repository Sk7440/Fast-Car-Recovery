/**
 * Permanent (308) redirects from previous / mistyped URL schemes.
 * Each one goes straight to its final URL, so there are no chains.
 * Guide aliases below were seen returning 404 live on 2026-12-27;
 * the real guide slugs are the destinations.
 */
export const REDIRECTS = [
  { source: '/areas', destination: '/locations', permanent: true },
  { source: '/areas/:slug', destination: '/locations/:slug', permanent: true },
  { source: '/guides', destination: '/blog', permanent: true },
  { source: '/guides/:slug', destination: '/blog/:slug', permanent: true },
  { source: '/services/car-towing-recovery', destination: '/services/car-towing', permanent: true },
  { source: '/services/flat-tyre-help', destination: '/services/flat-tyre', permanent: true },
  { source: '/services/garage-workshop', destination: '/services/garage-services', permanent: true },
  { source: '/services/flatbed-towing', destination: '/services/flatbed-recovery', permanent: true },
  { source: '/services/sports-low-car-recovery', destination: '/services/car-towing', permanent: true },
  { source: '/blog/car-wont-start-checks', destination: '/blog/car-wont-start-dubai-checks', permanent: true },
  { source: '/blog/flatbed-vs-tow-truck', destination: '/blog/flatbed-vs-wheel-lift-towing', permanent: true },
  { source: '/blog/keys-locked-in-car', destination: '/blog/keys-locked-in-car-dubai', permanent: true },
  { source: '/blog/ev-towing-dubai', destination: '/blog/ev-hybrid-towing-safely', permanent: true },
] as const;
