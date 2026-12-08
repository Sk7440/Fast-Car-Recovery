import type { Metadata } from 'next';
import { site } from './site';

/** "{Title} – Fast Car Recovery". */
export const BRAND_SUFFIX = ` – ${site.name}`;

/** Longest full title we aim for; longer area titles drop their tail. */
const TITLE_BUDGET = 62;

/** Absolute URL with no trailing slash (the home page is the bare origin). */
export function absoluteUrl(path = '/'): string {
  const clean = path === '/' ? '' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  return `${site.url.replace(/\/+$/, '')}${clean}`;
}

interface BuildMetadataInput {
  /** Title without the brand suffix. */
  title: string;
  description: string;
  path: string;
  /** Path of the page's OG image route; defaults to the root template. */
  ogImagePath?: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}

export const fullTitle = (title: string): string => `${title}${BRAND_SUFFIX}`;

/** One place that builds title, canonical, Open Graph and Twitter for every route. */
export function buildMetadata({
  title,
  description,
  path,
  ogImagePath = '/opengraph-image',
  ogType = 'website',
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const titleText = fullTitle(title);
  const url = absoluteUrl(path);
  const images = [{ url: absoluteUrl(ogImagePath), width: 1200, height: 630, alt: title }];

  return {
    title: { absolute: titleText },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      url,
      siteName: site.name,
      title: titleText,
      description,
      locale: 'en_AE',
      images,
      ...(ogType === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: titleText,
      description,
      images: images.map((i) => i.url),
    },
  };
}

/** "Car Towing {Area} | 24/7 Recovery", trimmed when the full title runs long. */
export function areaTitle(areaName: string): string {
  const long = `Car Towing ${areaName} | 24/7 Recovery`;
  return fullTitle(long).length > TITLE_BUDGET ? `Car Towing ${areaName} | 24/7` : long;
}

export const areaDescription = (areaName: string, hook: string): string =>
  `Car recovery and towing in ${areaName}, Dubai. ${hook}`;

/** Static page copy for metadata, kept with the titles so lengths can be tested. */
export const PAGE_META = {
  home: {
    title: 'Car Recovery & Towing Dubai | 24/7',
    description:
      'Car towing, recovery and roadside help anywhere in Dubai, day or night. Call or WhatsApp with your location and we send the nearest available truck.',
  },
  services: {
    title: 'Recovery & Roadside Services in Dubai',
    description:
      'Ten services across Dubai: towing, flatbed and accident recovery, motorcycles, roadside help, jump starts, tyres, fuel, lockouts and workshop support.',
  },
  locations: {
    title: 'Car Recovery Locations in Dubai | 24/7',
    description:
      'Car towing and recovery across Dubai, with local pages for 21 busy areas from Bur Dubai to Silicon Oasis. Not on the list? We still come to you anywhere.',
  },
  dubai: {
    title: 'Car Towing in All Dubai Areas | 24/7',
    description:
      'Car towing and roadside help in every part of Dubai: old town, new districts, highways and villa communities. Send us your pin and we send the nearest truck.',
  },
  blog: {
    title: 'Driver Guides & Recovery Tips Dubai',
    description:
      'Practical guides for Dubai drivers: what to do after a breakdown on Sheikh Zayed Road, in a basement car park, with a dead battery, a flat tyre or a bump.',
  },
  about: {
    title: 'About Us | Dubai Car Recovery Team',
    description:
      'Fast Car Recovery helps Dubai drivers who are stuck, with towing, recovery and roadside help around the clock. Read how we work and what we stand for.',
  },
  contact: {
    title: 'Contact Us | 24/7 Car Recovery Dubai',
    description:
      'Contact Fast Car Recovery in Dubai by phone or WhatsApp at any hour. Send your location, vehicle and destination and we arrange the right truck for you.',
  },
  privacy: {
    title: 'Privacy Notice',
    description:
      'How Fast Car Recovery handles the details you share when you call, WhatsApp or use this website, what we keep, why we keep it, and how to contact us.',
  },
  terms: {
    title: 'Terms of Service',
    description:
      'The terms that apply when Fast Car Recovery tows, recovers or helps with your vehicle in Dubai, including pricing, liability, payment and cancellations.',
  },
} as const;
