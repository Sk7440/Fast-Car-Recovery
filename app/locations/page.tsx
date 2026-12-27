import Link from 'next/link';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, IconTile, Section } from '@/components/ui/Blocks';
import { CtaPair } from '@/components/ui/CtaButtons';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Img } from '@/components/ui/Img';
import { AREA_ITEMS, areaPhoto, zoneLabel } from '@/lib/areas';
import type { SitePhoto } from '@/lib/images';
import { PHOTOS } from '@/lib/images';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

export const metadata = buildMetadata({ ...PAGE_META.locations, path: '/locations' });

const FEATURES: readonly { icon: IconName; title: string; body: string }[] = [
  { icon: 'road', title: 'Highways and city streets', body: 'Sheikh Zayed Road, Al Khail Road, the E311 and the busy roads between them. Tell us your direction and last exit and we come in on the right side.' },
  { icon: 'route', title: 'Moves between areas', body: 'Breakdown in one district, garage in another? We carry the car across town to wherever it needs to be.' },
  { icon: 'car', title: 'Every kind of vehicle', body: 'Daily drivers, family SUVs, vans, low sports cars, EVs and motorcycles, wherever in Dubai they stop.' },
];

function AreaCard({ href, name, eyebrow, photo }: { href: string; name: string; eyebrow: string; photo: SitePhoto }) {
  return (
    <Link href={href} className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Img photo={photo} alt="" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
        <span className="absolute bottom-4 left-4 flex items-center gap-2 text-lg font-bold text-white">
          <Icon name="pin" size={18} />
          {name}
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold tracking-wider text-brand uppercase">{eyebrow}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-medium text-zinc-600">Towing and roadside help</span>
          <Icon name="arrow" size={18} className="text-brand transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}

export default function LocationsPage() {
  const path = '/locations';
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Areas', path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [webPageNode(path, PAGE_META.locations.title, PAGE_META.locations.description), breadcrumbNode(path, crumbs)]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="bg-white" aria-labelledby="locations-h1">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pb-16">
          <h1 id="locations-h1" className="max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Car Recovery Wherever You Are in Dubai
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            We cover the whole city. The pages below collect local tips for the areas where we work most, from parking quirks
            to the best place to wait. Your area is not listed? We still come to you.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600">
            Start with{' '}
            <Link href="/locations/dubai" className="font-semibold text-brand underline-offset-4 hover:underline">
              car towing across all of Dubai
            </Link>
            , or go straight to{' '}
            <Link href="/services/accident-recovery" className="font-semibold text-brand underline-offset-4 hover:underline">
              accident recovery after a collision
            </Link>{' '}
            and{' '}
            <Link href="/services/flatbed-recovery" className="font-semibold text-brand underline-offset-4 hover:underline">
              flatbed recovery for cars that should not roll
            </Link>
            . Drivers in the east can see{' '}
            <Link href="/locations/al-mizhar" className="font-semibold text-brand underline-offset-4 hover:underline">
              car recovery in Al Mizhar
            </Link>
            .
          </p>
          <CtaPair placement="locations-hero" className="mt-8" />
        </div>
      </section>

      <Section tone="zinc" className="py-14 lg:py-20">
        <h2 className="sr-only">Areas we serve</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AreaCard href="/locations/dubai" name="All of Dubai" eyebrow="City-wide coverage" photo={PHOTOS.isuzuTruck} />
          {AREA_ITEMS.map((a) => (
            <AreaCard key={a.slug} href={`/locations/${a.slug}`} name={a.name} eyebrow={zoneLabel(a.zone)} photo={areaPhoto(a)} />
          ))}
        </div>
      </Section>

      <Section labelledBy="reach-h">
        <h2 id="reach-h" className="sr-only">
          How we cover the city
        </h2>
        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-zinc-200 p-8 shadow-xs">
              <IconTile name={f.icon} />
              <h3 className="mt-5 text-xl font-bold text-ink">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="Wherever you have stopped, send us your pin" lead="Call or WhatsApp and we send the nearest available truck." />
    </>
  );
}
