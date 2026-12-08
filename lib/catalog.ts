/**
 * Lean lookup tables shared by server and client code.
 *
 * Client components (header menus, the mobile call bar, the WhatsApp form)
 * import only this file, so it stays small: names, slugs and WhatsApp
 * phrases. Full page content lives in lib/services.ts, lib/areas.ts and
 * lib/guides.ts.
 */

export const SERVICE_SLUGS = [
  'car-towing',
  'flatbed-recovery',
  'accident-recovery',
  'motorcycle-recovery',
  'roadside-assistance',
  'battery-jump-start',
  'flat-tyre',
  'fuel-delivery',
  'car-lockout',
  'garage-services',
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export type ServiceIcon = 'truck' | 'flatbed' | 'crash' | 'bike' | 'wrench' | 'bolt' | 'tyre' | 'fuel' | 'key' | 'garage';

export interface ServiceRef {
  slug: ServiceSlug;
  name: string;
  icon: ServiceIcon;
  /** Completes "I need … in {place}." */
  waPhrase: string;
}

export const SERVICES: readonly ServiceRef[] = [
  { slug: 'car-towing', name: 'Car Towing & Recovery', icon: 'truck', waPhrase: 'car towing and recovery' },
  { slug: 'flatbed-recovery', name: 'Flatbed Recovery', icon: 'flatbed', waPhrase: 'a flatbed recovery truck' },
  { slug: 'accident-recovery', name: 'Accident Recovery', icon: 'crash', waPhrase: 'accident recovery' },
  { slug: 'motorcycle-recovery', name: 'Motorcycle Recovery', icon: 'bike', waPhrase: 'motorcycle recovery' },
  { slug: 'roadside-assistance', name: 'Roadside Assistance', icon: 'wrench', waPhrase: 'roadside assistance' },
  { slug: 'battery-jump-start', name: 'Battery Jump Start', icon: 'bolt', waPhrase: 'a battery jump start' },
  { slug: 'flat-tyre', name: 'Flat Tyre Change', icon: 'tyre', waPhrase: 'a flat tyre change' },
  { slug: 'fuel-delivery', name: 'Fuel Delivery', icon: 'fuel', waPhrase: 'fuel delivery' },
  { slug: 'car-lockout', name: 'Car Lockout Service', icon: 'key', waPhrase: 'help with a car lockout' },
  { slug: 'garage-services', name: 'Garage & Workshop', icon: 'garage', waPhrase: 'garage and workshop help' },
];

export const ZONES = [
  { key: 'old-dubai', label: 'Old Dubai & Deira' },
  { key: 'centre', label: 'Downtown & Sheikh Zayed Road' },
  { key: 'new-dubai', label: 'New Dubai' },
  { key: 'east-creek', label: 'East Dubai & the Creek' },
] as const;
export type ZoneKey = (typeof ZONES)[number]['key'];

export const AREA_SLUGS = [
  'bur-dubai',
  'al-mankhool',
  'deira',
  'downtown-dubai',
  'business-bay',
  'trade-centre',
  'sheikh-zayed-road',
  'dubai-marina-jbr',
  'jlt',
  'jumeirah',
  'al-barsha',
  'jvc',
  'emirates-hills',
  'dubai-hills',
  'mirdif',
  'al-mizhar',
  'dubai-festival-city',
  'al-jaddaf',
  'dubai-creek-harbour',
  'nad-al-sheba',
  'dubai-silicon-oasis',
] as const;
export type AreaSlug = (typeof AREA_SLUGS)[number];

export interface AreaRef {
  slug: AreaSlug;
  name: string;
  zone: ZoneKey;
}

export const AREAS: readonly AreaRef[] = [
  { slug: 'bur-dubai', name: 'Bur Dubai', zone: 'old-dubai' },
  { slug: 'al-mankhool', name: 'Al Mankhool', zone: 'old-dubai' },
  { slug: 'deira', name: 'Deira', zone: 'old-dubai' },
  { slug: 'downtown-dubai', name: 'Downtown Dubai', zone: 'centre' },
  { slug: 'business-bay', name: 'Business Bay', zone: 'centre' },
  { slug: 'trade-centre', name: 'Trade Centre', zone: 'centre' },
  { slug: 'sheikh-zayed-road', name: 'Sheikh Zayed Road', zone: 'centre' },
  { slug: 'dubai-marina-jbr', name: 'Dubai Marina & JBR', zone: 'new-dubai' },
  { slug: 'jlt', name: 'JLT', zone: 'new-dubai' },
  { slug: 'jumeirah', name: 'Jumeirah', zone: 'new-dubai' },
  { slug: 'al-barsha', name: 'Al Barsha', zone: 'new-dubai' },
  { slug: 'jvc', name: 'JVC', zone: 'new-dubai' },
  { slug: 'emirates-hills', name: 'Emirates Hills', zone: 'new-dubai' },
  { slug: 'dubai-hills', name: 'Dubai Hills', zone: 'new-dubai' },
  { slug: 'mirdif', name: 'Mirdif', zone: 'east-creek' },
  { slug: 'al-mizhar', name: 'Al Mizhar', zone: 'east-creek' },
  { slug: 'dubai-festival-city', name: 'Dubai Festival City', zone: 'east-creek' },
  { slug: 'al-jaddaf', name: 'Al Jaddaf', zone: 'east-creek' },
  { slug: 'dubai-creek-harbour', name: 'Dubai Creek Harbour', zone: 'east-creek' },
  { slug: 'nad-al-sheba', name: 'Nad Al Sheba', zone: 'east-creek' },
  { slug: 'dubai-silicon-oasis', name: 'Dubai Silicon Oasis', zone: 'east-creek' },
];

/** The "All Dubai areas" page sits beside the priority areas under /locations. */
export const ALL_DUBAI = { slug: 'dubai', name: 'All Dubai Areas', href: '/locations/dubai' } as const;

export const findService = (slug: string): ServiceRef | undefined => SERVICES.find((s) => s.slug === slug);

export const findArea = (slug: string): AreaRef | undefined => AREAS.find((a) => a.slug === slug);

export interface NavLink {
  href: string;
  label: string;
}

export const SERVICE_MENU: readonly NavLink[] = SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.name }));

export const AREA_MENU: readonly NavLink[] = [
  { href: ALL_DUBAI.href, label: ALL_DUBAI.name },
  ...AREAS.map((a) => ({ href: `/locations/${a.slug}`, label: a.name })),
];

export const VEHICLE_TYPES = ['Saloon or hatchback', 'SUV or 4x4', 'Sports or lowered car', 'Pickup or van', 'Motorcycle', 'Other'] as const;
