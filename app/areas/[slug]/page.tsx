import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaPair } from '@/components/cta/CtaPair';
import { FinalCta } from '@/components/cta/FinalCta';
import { WhatsAppButton } from '@/components/cta/WhatsAppButton';
import { SpotPicker } from '@/components/area/SpotPicker';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Chevron } from '@/components/ui/Chevron';
import { Faq } from '@/components/ui/Faq';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { AREA_META_HOOK } from '@/lib/area-meta';
import { AREA_ITEMS, findAreaItem, getAreaItem, zoneLabel } from '@/lib/areas';
import { DUBAI_WIDE_LINE } from '@/lib/claims';
import { areaServiceNodes, breadcrumbNode, buildGraph, faqNode, webPageNode, type Crumb } from '@/lib/schema';
import { areaDescription, areaTitle, buildMetadata } from '@/lib/seo';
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
    path: `/areas/${slug}`,
    ogImagePath: `/areas/${slug}/opengraph-image`,
  });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = findAreaItem(slug);
  if (!area) notFound();

  const path = `/areas/${area.slug}`;
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/areas' },
    { name: area.name, path },
  ];
  const description = areaDescription(area.name, AREA_META_HOOK[area.slug]);
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, areaTitle(area.name), description),
    breadcrumbNode(path, crumbs),
    ...areaServiceNodes(area, SERVICE_ITEMS),
    faqNode(path, area.faqs),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="container-site pt-[clamp(28px,4vw,56px)] pb-[clamp(40px,5vw,72px)]">
        <Breadcrumbs crumbs={crumbs} />
        <div className="flex flex-wrap items-center gap-[clamp(32px,5vw,64px)]">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="mb-4 inline-flex items-center gap-2.5 rounded-[4px] border border-line bg-white px-3 py-[9px] font-mono text-xs leading-none font-semibold tracking-[0.08em] uppercase">
              <Icon name="pin" size={14} />
              {zoneLabel(area.zone)} zone
            </p>
            <h1 className="h-display m-0 text-[clamp(46px,6.4vw,96px)]">
              Car recovery in
              <br />
              <span className="hl">
                <span className="hl-bar" aria-hidden="true" />
                {area.name}
              </span>
            </h1>
            <p className="mt-[22px] mb-0 max-w-[560px] text-[clamp(17px,1.4vw,19px)] text-body">{area.intro}</p>
            <CtaPair placement="area_hero" context={{ area: area.name }} waLabel={`WhatsApp from ${area.name}`} hero className="mt-7" />
          </div>
          {area.heroImage ? (
            <Photo photo={area.heroImage} ratio="5/4" preload sizes="(min-width: 1280px) 520px, (min-width: 761px) 42vw, 92vw" className="min-w-0 flex-[1_1_420px]" />
          ) : (
            <div className="min-w-0 flex-[1_1_420px] overflow-hidden rounded-[8px] bg-ink text-concrete">
              <Chevron height={10} />
              <div className="p-7">
                <p className="label m-0 mb-4 text-xs text-signal">Roads &amp; landmarks</p>
                <ul className="m-0 flex list-none flex-col gap-3 p-0">
                  {area.anchors.map((anchor) => (
                    <li key={anchor} className="flex items-center gap-3 font-display text-[26px] leading-none font-extrabold uppercase [font-stretch:78%]">
                      <Icon name="pin" size={20} className="flex-none text-signal" />
                      {anchor}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 mb-0 border-t border-line-dark pt-4 text-[15px] text-fog">{DUBAI_WIDE_LINE}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="spot" aria-labelledby="spot-h" className="container-site pb-[clamp(56px,6vw,96px)]">
        <div className="overflow-hidden rounded-[8px] bg-ink text-concrete">
          <Chevron height={10} />
          <div className="p-[clamp(24px,4vw,48px)]">
            <h2 id="spot-h" className="h2 m-0 mb-2 text-[clamp(28px,3vw,40px)]">
              Where in {area.name}?
            </h2>
            <p className="m-0 mb-6 text-fog">Two taps tell the driver exactly where to go. Or drop a pin in WhatsApp after you send.</p>
            <SpotPicker areaName={area.name} spots={area.spots} />
          </div>
        </div>
      </section>

      <section aria-labelledby="tips-h" className="border-t border-line bg-white py-[clamp(56px,6vw,96px)]">
        <div className="container-site">
          <h2 id="tips-h" className="h2 m-0 mb-8 text-[clamp(30px,3.6vw,50px)]">
            Breaking down in {area.name}
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
            {area.accessNotes.map((note, i) => (
              <article key={note.label} data-reveal className={`rounded-[8px] border-t-[6px] bg-concrete p-7 ${i % 2 ? 'border-signal' : 'border-ink'}`}>
                <p className="m-0 font-mono text-xs font-semibold text-muted">{note.label}</p>
                <h3 className="mt-3 mb-2 text-[21px] font-bold">{note.title}</h3>
                <p className="m-0 text-base text-body">{note.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-h" className="container-site py-[clamp(56px,6vw,96px)]">
        <h2 id="services-h" className="h2 m-0 mb-3 text-[clamp(30px,3.4vw,46px)]">
          Towing and roadside help in {area.name}
        </h2>
        <p className="m-0 mb-7 max-w-[620px] text-base text-body">
          Every service is available in {area.name}. The WhatsApp buttons name the service and the area for you.
        </p>
        <ul className="m-0 list-none overflow-hidden rounded-[8px] border border-line bg-white p-0">
          {SERVICE_ITEMS.map((service) => (
            <li key={service.slug} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-[#EAE7E0] px-5 py-4 last:border-b-0">
              <Link href={`/services/${service.slug}`} className="min-w-0 flex-[1_1_240px] text-ink no-underline">
                <span className="block font-display text-[22px] leading-[1.05] font-extrabold uppercase [font-stretch:80%]">{service.name}</span>
                <span className="mt-1 block text-sm text-muted">{service.summary}</span>
              </Link>
              <WhatsAppButton
                placement="area_services"
                variant="inline"
                context={{ service: service.waPhrase, area: area.name }}
                label={`${service.name} in ${area.name}`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="container-site pb-[clamp(56px,6vw,96px)]">
        <div className="flex flex-wrap gap-[clamp(32px,5vw,72px)]">
          <div className="min-w-0 flex-[1_1_560px]">
            <h2 className="h2 m-0 mb-4 text-[clamp(30px,3.4vw,46px)]">{area.name} questions</h2>
            <Faq items={area.faqs} />
          </div>
          <nav aria-label="Nearby areas" className="h-fit min-w-0 flex-[1_1_340px] rounded-[8px] border border-line bg-white p-6">
            <p className="label m-0 mb-3 text-xs text-muted">Nearby areas</p>
            <ul className="m-0 list-none p-0">
              {area.nearby.map((nearbySlug) => {
                const nearby = getAreaItem(nearbySlug);
                return (
                  <li key={nearbySlug} className="border-b border-[#EAE7E0] last:border-b-0">
                    <Link href={`/areas/${nearbySlug}`} className="flex min-h-12 items-center justify-between font-bold text-ink no-underline">
                      {nearby.name}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/areas" className="mt-4 inline-flex min-h-12 items-center gap-2 font-bold text-ink">
              Coverage across Dubai
              <Icon name="arrow" size={18} />
            </Link>
          </nav>
        </div>
      </section>

        <FinalCta heading={`Stuck in ${area.name}?`} context={{ area: area.name }} />
    </>
  );
}
