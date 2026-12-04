/**
 * Lean lookup tables shared by server and client code.
 *
 * Client components (MobileCallBar, header links, Dispatch Helper) import only
 * this file, so it must stay small: names, slugs and WhatsApp phrases. Full page
 * content lives in lib/services.ts, lib/areas.ts and lib/guides.ts.
 */

export const SERVICE_SLUGS = [
  'car-towing-recovery',
  'roadside-assistance',
  'battery-jump-start',
  'flat-tyre-help',
  'fuel-delivery',
  'car-lockout',
  'garage-workshop',
] as const;
export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export interface ServiceRef {
  slug: ServiceSlug;
  name: string;
  /** Completes "I need … in {place}." */
  waPhrase: string;
}

export const SERVICES: readonly ServiceRef[] = [
  { slug: 'car-towing-recovery', name: 'Car Towing & Recovery', waPhrase: 'car towing and recovery' },
  { slug: 'roadside-assistance', name: 'Roadside Assistance', waPhrase: 'roadside assistance' },
  { slug: 'battery-jump-start', name: 'Battery Jump Start', waPhrase: 'a battery jump start' },
  { slug: 'flat-tyre-help', name: 'Flat Tyre Change', waPhrase: 'a flat tyre change' },
  { slug: 'fuel-delivery', name: 'Fuel Delivery', waPhrase: 'fuel delivery' },
  { slug: 'car-lockout', name: 'Car Lockout Service', waPhrase: 'car lockout service' },
  { slug: 'garage-workshop', name: 'Garage & Workshop', waPhrase: 'garage and workshop service' },
];

export const ZONES = [
  { key: 'old-dubai', label: 'Old Dubai & Deira', short: 'Old Dubai' },
  { key: 'centre', label: 'Downtown & SZR', short: 'Centre' },
  { key: 'new-dubai', label: 'New Dubai', short: 'New Dubai' },
  { key: 'east-creek', label: 'East & Creek', short: 'East & Creek' },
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

export const findService = (slug: string): ServiceRef | undefined =>
  SERVICES.find((s) => s.slug === slug);

export const findArea = (slug: string): AreaRef | undefined => AREAS.find((a) => a.slug === slug);

/** The triage symptom map from the design: what you see → which service. */
export const SYMPTOMS = [
  { key: 'start', label: 'Won’t start or just clicks', short: 'Won’t start', service: 'battery-jump-start', icon: 'bolt' },
  { key: 'warning', label: 'Warning light, smoke or overheating', short: 'Warning light', service: 'car-towing-recovery', icon: 'warning' },
  { key: 'tyre', label: 'Flat or burst tyre', short: 'Flat tyre', service: 'flat-tyre-help', icon: 'tyre' },
  { key: 'accident', label: 'I’ve had an accident', short: 'Accident', service: 'car-towing-recovery', icon: 'warning' },
  { key: 'fuel', label: 'Ran out of fuel', short: 'Out of fuel', service: 'fuel-delivery', icon: 'fuel' },
  { key: 'lockout', label: 'Keys locked inside', short: 'Locked out', service: 'car-lockout', icon: 'key' },
  { key: 'low', label: 'It’s a low or sports car', short: 'Low car', service: 'car-towing-recovery', icon: 'low' },
] as const satisfies ReadonlyArray<{
  key: string;
  label: string;
  short: string;
  service: ServiceSlug;
  icon: 'bolt' | 'warning' | 'tyre' | 'fuel' | 'key' | 'low';
}>;
export type SymptomKey = (typeof SYMPTOMS)[number]['key'];

export const VEHICLE_TYPES = [
  { key: 'sedan', label: 'Sedan / hatchback' },
  { key: 'suv', label: 'SUV / 4x4' },
  { key: 'sports', label: 'Sports / low car' },
  { key: 'pickup', label: 'Pickup / van' },
  { key: 'motorbike', label: 'Motorbike' },
  { key: 'other', label: 'Other' },
] as const;
export type VehicleKey = (typeof VEHICLE_TYPES)[number]['key'];

export const NAV_ITEMS = [
  { href: '/services', label: 'Services' },
  { href: '/areas', label: 'Areas' },
  { href: '/guides', label: 'Driver guides' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const;
