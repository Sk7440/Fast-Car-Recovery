import { SITE_PUBLIC } from './site-public';

/**
 * Single source of truth for every business fact on the site.
 *
 * The client fills this file in. Until then:
 *  - strings that the client must supply contain "[CLIENT: …]" or use the
 *    reserved placeholder phone/domain, and
 *  - business claims are wrapped in `Claim<T>` with `confirmed: false`.
 *
 * Development and preview builds render the design's assumed values so the
 * approved design can be reviewed. `SITE_ENV=production next build` refuses to
 * run while anything here is unconfirmed (see lib/guard.ts).
 */

export interface Claim<T> {
  /** The value the site renders. */
  value: T;
  /** True only once the client has confirmed it in writing. */
  confirmed: boolean;
  /** What the client needs to confirm. Shown in the guard report. */
  ask: string;
}

export interface OpeningHours {
  days: Array<'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'>;
  opens: string; // "08:00"
  closes: string; // "22:00"
}

export interface SiteAddress {
  streetAddress: string;
  locality: 'Dubai';
  region: 'Dubai';
  countryCode: 'AE';
  lat?: number;
  lng?: number;
}

export interface SiteConfig {
  name: string;
  legalName?: string;
  /** Canonical origin, no trailing slash. */
  url: string;
  locale: 'en-AE';
  phone: {
    /** As printed on the page, e.g. "050 000 0000". */
    display: string;
    /** E.164, e.g. "+971500000000". */
    e164: string;
    /** Digits only, country code first, e.g. "971500000000". */
    whatsappDigits: string;
  };
  email: string;
  serviceAreaBusiness: Claim<boolean>;
  address?: SiteAddress;
  hours: {
    twentyFourSeven: Claim<boolean>;
    /** Used only when twentyFourSeven is false. */
    spec?: OpeningHours[];
  };
  coverage: {
    summary: string;
    notes: Claim<string[]>;
  };
  policies: {
    priceAgreedBeforeLoading: Claim<boolean>;
    photosBeforeLoading: Claim<boolean>;
    sayIfWeCant: Claim<boolean>;
    customerChoosesGarage: Claim<boolean>;
    customerCanRideAlong: Claim<boolean>;
  };
  vehicles: {
    motorbikes: Claim<boolean>;
    vans: Claim<boolean>;
    maxWeightKg: Claim<number | null>;
    minGroundClearanceMm: Claim<number | null>;
    deckLengthM: Claim<number | null>;
  };
  company: {
    ownerName: Claim<string | null>;
    since: Claim<number | null>;
    trucks: Claim<number | null>;
    tradeLicence: Claim<string | null>;
    baseArea: Claim<string | null>;
    insurance: Claim<string | null>;
    paymentMethods: Claim<string[]>;
  };
  /** Byline for guides until the client names a person. */
  author: { name: string; role: string };
  brand: {
    logo: string;
    logoOnDark: string;
    logoMono: string;
    symbol: string;
    /** Intrinsic size of the horizontal logo SVGs. */
    logoSize: { width: number; height: number };
    ogTemplateBg: string;
    signedOff: Claim<boolean>;
  };
  social: {
    googleBusinessProfile?: string;
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    /** Live, claimed directory profile (verified 2026-12-27). */
    brownbook?: string;
    /** Live, verified directory profile (verified 2026-12-28). */
    hotfrog?: string;
    /** Live directory listing (published 2026-12-28). */
    yallamotor?: string;
    /** Live classified listing (confirmed live 2026-12-28). */
    dubizzle?: string;
  };
  analytics: { ga4Id?: string };
  verification: { google?: string; bing?: string };
}

/** Reserved placeholders. The guard looks for every one of these. */
export const PLACEHOLDER = {
  phonePrefix: '+9715000000',
  domain: 'example.ae',
  marker: '[CLIENT',
} as const;

export const site: SiteConfig = {
  name: SITE_PUBLIC.name,
  legalName: undefined,
  url: 'https://www.fastcarrecovery.ae',
  locale: 'en-AE',
  phone: { ...SITE_PUBLIC.phone },
  email: 'fastcarrecovery24@gmail.com',
  serviceAreaBusiness: {
    value: true,
    confirmed: true,
    ask: 'Public street address, or service-area business with no public address?',
  },
  address: undefined,
  hours: {
    twentyFourSeven: {
      value: true,
      confirmed: true,
      ask: 'Is dispatch really open 24 hours, 7 days, including public holidays?',
    },
  },
  coverage: {
    summary: 'All of Dubai',
    notes: {
      value: ['Trips to other emirates: ask dispatch first.'],
      confirmed: false,
      ask: 'Coverage notes for Hatta, Jebel Ali, Dubai South, Al Qudra roads and trips to other emirates.',
    },
  },
  policies: {
    priceAgreedBeforeLoading: {
      value: true,
      confirmed: false,
      ask: 'Is the total price always agreed before the car is loaded?',
    },
    photosBeforeLoading: {
      value: true,
      confirmed: false,
      ask: 'Do drivers always photograph the car before loading?',
    },
    sayIfWeCant: {
      value: true,
      confirmed: false,
      ask: 'Does dispatch always say on the first call if a job is out of reach?',
    },
    customerChoosesGarage: {
      value: true,
      confirmed: false,
      ask: 'Does the customer always choose the destination garage?',
    },
    customerCanRideAlong: {
      value: false,
      confirmed: false,
      ask: 'Can the customer ride in the truck with their car?',
    },
  },
  vehicles: {
    motorbikes: { value: true, confirmed: true, ask: 'Do you carry motorbikes?' },
    vans: { value: true, confirmed: false, ask: 'Do you carry vans and pickups?' },
    maxWeightKg: { value: null, confirmed: false, ask: 'Maximum vehicle weight on the deck (kg).' },
    minGroundClearanceMm: {
      value: null,
      confirmed: false,
      ask: 'Lowest ground clearance you can load (mm).',
    },
    deckLengthM: { value: null, confirmed: false, ask: 'Deck length (m).' },
  },
  company: {
    ownerName: { value: null, confirmed: false, ask: "Owner's name for the About page." },
    since: { value: null, confirmed: false, ask: 'Year the business started.' },
    trucks: { value: null, confirmed: false, ask: 'Number of recovery trucks.' },
    tradeLicence: { value: null, confirmed: false, ask: 'Dubai trade licence number.' },
    baseArea: { value: 'Business Bay', confirmed: true, ask: 'Area of Dubai the truck is based in.' },
    insurance: { value: null, confirmed: false, ask: 'Cargo / goods-in-transit insurance cover.' },
    paymentMethods: {
      value: ['Cash', 'Online payment'],
      confirmed: true,
      ask: 'Accepted payment methods (client: cash or online, before or after the job).',
    },
  },
  author: { name: 'Fast Car Recovery Dispatch team', role: 'Dispatch team' },
  brand: {
    logo: '/brand/fcr-logo-primary.svg',
    logoOnDark: '/brand/fcr-logo-primary-on-dark.svg',
    logoMono: '/brand/fcr-logo-black.svg',
    symbol: '/brand/fcr-symbol.svg',
    logoSize: { width: 427, height: 128 },
    ogTemplateBg: '#F4F8FC',
    signedOff: {
      value: false,
      confirmed: false,
      ask: 'Sign-off of the "Tailgate" logo (round 4).',
    },
  },
  social: {
    brownbook: 'https://www.brownbook.net/business/56508363/fast-car-recovery',
    hotfrog: 'https://www.hotfrog.ae/company/AaK7pu9WcF6n1PILXk7GOQ/fast-car-recovery/dubai/auto-related-services',
    yallamotor:
      'https://uae.yallamotor.com/car-services/roadside-assistance-recovery/car-roadside-assistance-recovery-provided-by-fast-car-recovery-2913',
    dubizzle:
      'https://dubai.dubizzle.com/community/auto-services/roadside-assistance/2026/12/26/247-car-recovery-towing-in-dubai-fast-car--2-750---81b7c988115d4fbdbe44bb2a0c9d34fb/',
  },
  analytics: { ga4Id: 'G-GGXGGR7WES' },
  verification: {},
};

/** True when dispatch is advertised as open around the clock. */
export const isAlwaysOpen = (): boolean => site.hours.twentyFourSeven.value;
