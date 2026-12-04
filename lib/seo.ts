import type { Metadata } from 'next';
import { alwaysOpen } from './claims';
import { site } from './site';

export const BRAND_SUFFIX = ` | ${site.name}`;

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

/** One place that builds title, canonical, Open Graph and Twitter for every route. */
export function buildMetadata({
  title,
  description,
  path,
  ogImagePath,
  ogType = 'website',
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const fullTitle = `${title}${BRAND_SUFFIX}`;
  const url = absoluteUrl(path);
  const images = ogImagePath ? [{ url: absoluteUrl(ogImagePath), width: 1200, height: 630, alt: title }] : undefined;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: 'en_AE',
      ...(images ? { images } : {}),
      ...(ogType === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
  };
}

/** Area titles drop ", Dubai" when the full title would run past ~65 characters. */
export function areaTitle(areaName: string): string {
  const long = `Car Recovery in ${areaName}, Dubai`;
  return `${long}${BRAND_SUFFIX}`.length > 65 ? `Car Recovery in ${areaName}` : long;
}

export const homeTitle = (): string =>
  alwaysOpen() ? 'Car Recovery & Towing in Dubai, 24/7' : 'Car Recovery & Towing in Dubai';

/** Static page copy for metadata, kept with the titles so lengths can be tested. */
export const PAGE_META = {
  home: {
    description:
      'Car towing, recovery and roadside assistance across all of Dubai. Call or WhatsApp dispatch, share your location, and we send the nearest available truck.',
  },
  services: {
    title: 'Roadside Assistance & Recovery Services in Dubai',
    description:
      'Seven services in Dubai: car towing and recovery, roadside assistance, battery jump starts, flat tyre changes, fuel delivery, car lockouts and garage support.',
  },
  areas: {
    title: 'Car Recovery Across Dubai',
    description:
      'Car recovery and towing across all of Dubai, with local pickup tips for 21 busy areas from Bur Dubai to Silicon Oasis. Not listed? We still come to you.',
  },
  guides: {
    title: 'Driver Guides',
    description:
      'Short, practical driver guides for Dubai roads: breakdowns on Sheikh Zayed Road, basement car parks, dead batteries, flat tyres, accidents and tow prices.',
  },
  about: {
    title: 'About Us',
    description:
      'Fast Car Recovery is a Dubai flatbed recovery service. Meet the truck, see our own jobs and read the rules we work by on every recovery across Dubai.',
  },
  contact: {
    title: 'Contact Dispatch',
    description:
      'Contact Fast Car Recovery dispatch in Dubai by phone or WhatsApp. Send your location, vehicle and destination, and we arrange the right truck for the job.',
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

export const areaDescription = (areaName: string, hook: string): string =>
  `Car recovery and towing in ${areaName}, Dubai. ${hook}`;
