import { describe, expect, test } from 'vitest';
import { serializeJsonLd } from '@/components/seo/JsonLd';
import { AREA_ITEMS } from '@/lib/areas';
import { GUIDES } from '@/lib/guides';
import {
  areaServiceNodes,
  articleNode,
  breadcrumbNode,
  buildGraph,
  businessNode,
  faqNode,
  ids,
  sameAs,
  serviceNode,
  webPageNode,
} from '@/lib/schema';
import { absoluteUrl, areaTitle } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

type Node = Record<string, unknown>;
const asNode = (value: unknown) => value as Node;

describe('business node', () => {
  const business = asNode(businessNode(SERVICE_ITEMS));

  test('is an AutomotiveBusiness with a stable @id', () => {
    expect(business['@type']).toBe('AutomotiveBusiness');
    expect(business['@id']).toBe(`${absoluteUrl('/')}/#business`);
    expect(business.telephone).toBe(site.phone.e164);
  });

  test('serves Dubai as a whole: the city and the emirate', () => {
    expect(business.areaServed).toEqual([
      { '@type': 'City', name: 'Dubai' },
      { '@type': 'AdministrativeArea', name: 'Emirate of Dubai' },
    ]);
  });

  test('emits confirmed 24/7 hours and never an address for a service-area business', () => {
    expect(business.openingHoursSpecification).toEqual([
      expect.objectContaining({ opens: '00:00', closes: '23:59' }),
    ]);
    expect(business.address).toBeUndefined();
  });

  test('lists all 10 services by @id in its offer catalogue', () => {
    const catalog = asNode(business.hasOfferCatalog);
    const items = catalog.itemListElement as Node[];
    expect(items).toHaveLength(10);
    expect(items.map((o) => asNode(o.itemOffered)['@id'])).toEqual(SERVICE_ITEMS.map((s) => ids.service(s.slug)));
  });

  test('emits a truthful contact point, no price', () => {
    expect(business.contactPoint).toEqual(
      expect.objectContaining({ '@type': 'ContactPoint', telephone: site.phone.e164, areaServed: 'AE' }),
    );
    expect(business.priceRange).toBeUndefined();
  });

  test('never emits reviews or ratings', () => {
    expect(business.review).toBeUndefined();
    expect(business.aggregateRating).toBeUndefined();
  });
});

describe('sameAs', () => {
  test('lists only real claimed profiles, and never includes WhatsApp', () => {
    expect(sameAs()).toEqual([
      'https://www.brownbook.net/business/56508363/fast-car-recovery',
      'https://www.hotfrog.ae/company/AaK7pu9WcF6n1PILXk7GOQ/fast-car-recovery/dubai/auto-related-services',
      'https://uae.yallamotor.com/car-services/roadside-assistance-recovery/car-roadside-assistance-recovery-provided-by-fast-car-recovery-2913',
      'https://dubai.dubizzle.com/community/auto-services/roadside-assistance/2026/12/26/247-car-recovery-towing-in-dubai-fast-car--2-750---81b7c988115d4fbdbe44bb2a0c9d34fb/',
    ]);
    expect(sameAs().join(' ')).not.toMatch(/wa\.me|whatsapp/i);
  });
});

describe('page graph', () => {
  const service = SERVICE_ITEMS[0];
  const path = `/services/${service.slug}`;
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, service.metaTitle, service.metaDescription),
    breadcrumbNode(path, [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.name, path },
    ]),
    serviceNode(service),
    faqNode(path, service.faqs),
  ]);
  const nodes = graph['@graph'] as unknown as Node[];

  test('has one @graph with the business and website first', () => {
    expect(graph['@context']).toBe('https://schema.org');
    expect(nodes[0]['@type']).toBe('AutomotiveBusiness');
    expect(nodes[1]['@type']).toBe('WebSite');
  });

  test('every @id reference points at a node in the same graph', () => {
    const defined = new Set(nodes.map((n) => n['@id']).filter(Boolean));
    const refs = JSON.stringify(graph).match(/"@id":"[^"]+"/g) ?? [];
    for (const ref of refs) expect(defined.has(ref.slice(7, -1)) || ref.includes('#service')).toBe(true);
  });

  test('the service is provided by the business and serves Dubai', () => {
    const node = nodes.find((n) => n['@type'] === 'Service');
    expect(asNode(node?.provider)['@id']).toBe(ids.business());
    expect(node?.areaServed).toEqual({ '@type': 'City', name: 'Dubai' });
  });

  test('breadcrumb positions start at 1 and use absolute URLs', () => {
    const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList')?.itemListElement as Node[];
    expect(crumbs.map((c) => c.position)).toEqual([1, 2, 3]);
    expect(crumbs.every((c) => String(c.item).startsWith('https://'))).toBe(true);
  });

  test('FAQPage mirrors the visible questions', () => {
    const faq = nodes.find((n) => n['@type'] === 'FAQPage');
    expect((faq?.mainEntity as Node[]).map((q) => q.name)).toEqual(service.faqs.map((f) => f.q));
  });
});

describe('area services', () => {
  test('one Service per service, served in "{Area}, Dubai" contained in Dubai', () => {
    const area = AREA_ITEMS.find((a) => a.slug === 'business-bay')!;
    const nodes = areaServiceNodes(area, SERVICE_ITEMS) as unknown as Node[];
    expect(nodes).toHaveLength(10);
    expect(nodes[0].areaServed).toEqual({
      '@type': 'Place',
      name: 'Business Bay, Dubai',
      containedInPlace: { '@type': 'City', name: 'Dubai' },
    });
  });
});

describe('article', () => {
  test('has an accountable author and both dates', () => {
    const article = asNode(articleNode(GUIDES[0]));
    expect(asNode(article.author).name).toBe(site.author.name);
    expect(article.datePublished).toBeTruthy();
    expect(article.dateModified).toBeTruthy();
  });
});

describe('serializeJsonLd', () => {
  test('escapes characters that could close the script tag', () => {
    const out = serializeJsonLd({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Thing', name: '</script><b>&' }] });
    expect(out).not.toContain('</script>');
    expect(out).toContain('\\u003c/script\\u003e');
    expect(JSON.parse(out)['@graph'][0].name).toBe('</script><b>&');
  });
});

describe('titles', () => {
  test('area titles drop "Recovery" from the tail only when too long', () => {
    expect(areaTitle('JLT')).toBe('Car Towing JLT | 24/7 Recovery');
    expect(areaTitle('Dubai Silicon Oasis')).toBe('Car Towing Dubai Silicon Oasis | 24/7');
  });

  test('canonicals are absolute with no trailing slash', () => {
    expect(absoluteUrl('/services/')).toBe(`${site.url}/services`);
    expect(absoluteUrl('/')).toBe(site.url);
  });
});
