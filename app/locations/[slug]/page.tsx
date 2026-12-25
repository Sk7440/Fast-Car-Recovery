import { notFound } from 'next/navigation';
import { LocationTemplate } from '@/components/location/LocationTemplate';
import { JsonLd } from '@/components/seo/JsonLd';
import { AREA_META_HOOK } from '@/lib/area-meta';
import { AREA_ITEMS, areaPhoto, areaPlaces, findAreaItem } from '@/lib/areas';
import { ALL_DUBAI, AREAS, type NavLink } from '@/lib/catalog';
import { areaServiceNodes, breadcrumbNode, buildGraph, faqNode, webPageNode, type Crumb } from '@/lib/schema';
import { areaDescription, areaTitle, buildMetadata } from '@/lib/seo';
import { findGuide } from '@/lib/guides';
import { SERVICE_ITEMS } from '@/lib/services';

export const dynamicParams = false;

export function generateStaticParams() {
  return AREA_ITEMS.map((a) => ({ slug: a.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const area = findAreaItem(slug);
  if (!area) return {};
  return buildMetadata({
    title: areaTitle(area.name),
    description: areaDescription(area.name, AREA_META_HOOK[area.slug]),
    path: `/locations/${slug}`,
    ogImagePath: `/locations/${slug}/opengraph-image`,
  });
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const area = findAreaItem(slug);
  if (!area) notFound();

  const path = `/locations/${area.slug}`;
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/locations' },
    { name: area.name, path },
  ];
  const description = areaDescription(area.name, AREA_META_HOOK[area.slug]);
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, areaTitle(area.name), description),
    breadcrumbNode(path, crumbs),
    ...areaServiceNodes(area, SERVICE_ITEMS),
    faqNode(path, area.faqs),
  ]);

  // Nearby areas first, then the rest, then the Dubai-wide page.
  const nearby = area.nearby.map((s) => AREAS.find((a) => a.slug === s)).filter((a) => a !== undefined);
  const rest = AREAS.filter((a) => a.slug !== area.slug && !area.nearby.includes(a.slug));
  const otherAreas: NavLink[] = [
    { href: ALL_DUBAI.href, label: 'All of Dubai' },
    ...[...nearby, ...rest].map((a) => ({ href: `/locations/${a.slug}`, label: a.name })),
  ];

  const guide = findGuide(area.guideSlug);
  const relatedLinks: NavLink[] = [
    ...area.priorityServices.flatMap((slug) => {
      const service = SERVICE_ITEMS.find((x) => x.slug === slug);
      return service ? [{ href: `/services/${service.slug}`, label: `${service.name} in ${area.name}` }] : [];
    }),
    ...nearby.slice(0, 2).map((a) => ({ href: `/locations/${a.slug}`, label: `Car recovery in ${a.name}` })),
    ...(guide ? [{ href: `/blog/${guide.slug}`, label: guide.title }] : []),
  ];

  return (
    <>
      <JsonLd data={graph} />
      <LocationTemplate
        name={area.name}
        waArea={area.name}
        crumbs={crumbs}
        intro={area.intro}
        photo={areaPhoto(area)}
        placesLead={`We collect from these spots in ${area.name} and from the streets around them. Name the nearest one when you call.`}
        places={areaPlaces(area)}
        notesIntro={`Every part of Dubai has its own quirks. These are the details that help the driver reach you quickly in ${area.name}.`}
        notes={area.accessNotes.map((n) => ({ title: n.title, body: n.body }))}
        faqs={area.faqs}
        otherAreas={otherAreas}
        relatedLinks={relatedLinks}
      />
    </>
  );
}
