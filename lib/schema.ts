import type {
  AdministrativeArea,
  Article,
  AutomotiveBusiness,
  BreadcrumbList,
  City,
  FAQPage,
  Graph,
  OpeningHoursSpecification,
  Place,
  Service,
  Thing,
  WebPage,
  WebSite,
} from 'schema-dts';
import type { AreaItem } from './areas';
import type { GuideItem } from './guides';
import { PHOTOS } from './images';
import { absoluteUrl } from './seo';
import type { ServiceItem } from './services';
import { site } from './site';

export interface Crumb {
  name: string;
  path: string;
}

export const ids = {
  business: () => `${absoluteUrl('/')}/#business`,
  website: () => `${absoluteUrl('/')}/#website`,
  webpage: (path: string) => `${absoluteUrl(path)}#webpage`,
  breadcrumb: (path: string) => `${absoluteUrl(path)}#breadcrumb`,
  service: (slug: string) => `${absoluteUrl(`/services/${slug}`)}#service`,
  areaService: (areaSlug: string, serviceSlug: string) => `${absoluteUrl(`/locations/${areaSlug}`)}#service-${serviceSlug}`,
  faq: (path: string) => `${absoluteUrl(path)}#faq`,
  article: (path: string) => `${absoluteUrl(path)}#article`,
};

const DUBAI_CITY: City = { '@type': 'City', name: 'Dubai' };
const DUBAI_EMIRATE: AdministrativeArea = { '@type': 'AdministrativeArea', name: 'Emirate of Dubai' };

const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;

function openingHours(): OpeningHoursSpecification[] | undefined {
  // Only emit hours the client has confirmed.
  if (!site.hours.twentyFourSeven.confirmed) return undefined;
  if (site.hours.twentyFourSeven.value) {
    return [{ '@type': 'OpeningHoursSpecification', dayOfWeek: [...ALL_DAYS], opens: '00:00', closes: '23:59' }];
  }
  return site.hours.spec?.map((spec) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: spec.days,
    opens: spec.opens,
    closes: spec.closes,
  }));
}

/** Only real profile URLs; never a WhatsApp link. */
export function sameAs(): string[] {
  return Object.values(site.social).filter(
    (url): url is string => typeof url === 'string' && /^https:\/\//.test(url) && !/wa\.me|whatsapp/i.test(url),
  );
}

export function businessNode(services: readonly ServiceItem[]): AutomotiveBusiness {
  const hours = openingHours();
  const links = sameAs();
  const showAddress = site.serviceAreaBusiness.confirmed && !site.serviceAreaBusiness.value && site.address;
  return {
    '@type': 'AutomotiveBusiness',
    '@id': ids.business(),
    name: site.name,
    ...(site.legalName ? { legalName: site.legalName } : {}),
    url: absoluteUrl('/'),
    telephone: site.phone.e164,
    email: site.email,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.phone.e164,
      contactType: 'customer service',
      areaServed: 'AE',
      availableLanguage: ['en-AE'],
    },
    image: absoluteUrl(PHOTOS.isuzuTruck.path),
    logo: absoluteUrl(site.brand.logo),
    areaServed: [DUBAI_CITY, DUBAI_EMIRATE],
    ...(hours ? { openingHoursSpecification: hours } : {}),
    ...(showAddress && site.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address.streetAddress,
            addressLocality: site.address.locality,
            addressRegion: site.address.region,
            addressCountry: site.address.countryCode,
          },
        }
      : {}),
    ...(links.length ? { sameAs: links } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Recovery and roadside services',
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@id': ids.service(service.slug) },
      })),
    },
  };
}

export function websiteNode(): WebSite {
  return {
    '@type': 'WebSite',
    '@id': ids.website(),
    url: absoluteUrl('/'),
    name: site.name,
    inLanguage: 'en-AE',
    publisher: { '@id': ids.business() },
  };
}

export function webPageNode(path: string, name: string, description: string, hasBreadcrumb = true): WebPage {
  return {
    '@type': 'WebPage',
    '@id': ids.webpage(path),
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: 'en-AE',
    isPartOf: { '@id': ids.website() },
    about: { '@id': ids.business() },
    ...(hasBreadcrumb ? { breadcrumb: { '@id': ids.breadcrumb(path) } } : {}),
  };
}

export function breadcrumbNode(path: string, crumbs: readonly Crumb[]): BreadcrumbList {
  return {
    '@type': 'BreadcrumbList',
    '@id': ids.breadcrumb(path),
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function serviceNode(service: ServiceItem): Service {
  return {
    '@type': 'Service',
    '@id': ids.service(service.slug),
    name: service.h1,
    serviceType: service.name,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    image: absoluteUrl(service.photo.path),
    provider: { '@id': ids.business() },
    areaServed: DUBAI_CITY,
  };
}

export function areaServiceNodes(area: Pick<AreaItem, 'slug' | 'name'>, services: readonly ServiceItem[]): Service[] {
  const place: Place = {
    '@type': 'Place',
    name: `${area.name}, Dubai`,
    containedInPlace: DUBAI_CITY,
  };
  return services.map((service) => ({
    '@type': 'Service',
    '@id': ids.areaService(area.slug, service.slug),
    name: `${service.name} in ${area.name}`,
    serviceType: service.name,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { '@id': ids.business() },
    areaServed: place,
  }));
}

/** Only for FAQs that are visible on the same page. */
export function faqNode(path: string, faqs: ReadonlyArray<{ q: string; a: string }>): FAQPage {
  return {
    '@type': 'FAQPage',
    '@id': ids.faq(path),
    isPartOf: { '@id': ids.webpage(path) },
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

export function articleNode(guide: GuideItem): Article {
  const path = `/blog/${guide.slug}`;
  return {
    '@type': 'Article',
    '@id': ids.article(path),
    headline: guide.title,
    description: guide.metaDescription,
    image: absoluteUrl(guide.image.path),
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: 'en-AE',
    author: { '@type': 'Organization', name: guide.author.name, url: absoluteUrl('/about') },
    publisher: { '@id': ids.business() },
    mainEntityOfPage: { '@id': ids.webpage(path) },
  };
}

/** One @graph per page. The business and website nodes are always present. */
export function buildGraph(services: readonly ServiceItem[], nodes: readonly Thing[]): Graph {
  return {
    '@context': 'https://schema.org',
    '@graph': [businessNode(services), websiteNode(), ...nodes],
  };
}
