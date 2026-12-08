import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, RoundedPhoto, Section, ServiceCard } from '@/components/ui/Blocks';
import { CtaPair } from '@/components/ui/CtaButtons';
import { Icon } from '@/components/ui/Icon';
import { telHref, whatsappHref, WA_LINK_PROPS } from '@/lib/contact';
import { PHOTOS } from '@/lib/images';
import { breadcrumbNode, buildGraph, serviceNode, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

export const metadata = buildMetadata({ ...PAGE_META.services, path: '/services' });

const REASONS = [
  'Dispatch explains what will happen before a truck is sent',
  'Every wheel strapped, and loading angles planned for low cars',
  'Your car goes where you choose: home, dealer or workshop',
  'Phone and WhatsApp answered at any hour, weekends included',
  'Coverage across the whole city and its highways',
];

export default function ServicesPage() {
  const path = '/services';
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Services', path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, PAGE_META.services.title, PAGE_META.services.description),
    breadcrumbNode(path, crumbs),
    ...SERVICE_ITEMS.map(serviceNode),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="bg-white" aria-labelledby="services-h1">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 pb-12 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-16">
          <div>
            <h1 id="services-h1" className="max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Recovery and Roadside Services in Dubai
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
              Whether the car needs carrying away or just a little help where it stands, one of these ten services will
              cover it. Choose the one that sounds like your situation, or simply call and describe what happened.
            </p>
            <CtaPair placement="services-hero" className="mt-8" />
          </div>
          <RoundedPhoto photo={PHOTOS.flatbedRecoveryTruckPickup} sizes="(min-width: 1024px) 50vw, 100vw" aspect="aspect-[16/9]" priority />
        </div>
      </section>

      <Section tone="zinc" className="py-14 lg:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_ITEMS.map((s) => (
            <ServiceCard
              key={s.slug}
              href={`/services/${s.slug}`}
              icon={s.icon}
              title={s.name}
              summary={s.summary}
              headingLevel="h2"
              cta={`About ${s.name.toLowerCase()}`}
            />
          ))}
        </div>
      </Section>

      <Section labelledBy="rely-h">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-wider text-brand uppercase">Our approach</p>
            <h2 id="rely-h" className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Why drivers rely on {site.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              A breakdown is stressful enough. We keep our side of it simple: a clear plan, careful handling and a car
              delivered where you want it.
            </p>
            <ul className="mt-6 space-y-3">
              {REASONS.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-zinc-700">
                  <Icon name="check-circle" size={18} className="mt-0.5 shrink-0 text-brand" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-8">
            <h3 className="text-xl font-bold text-ink">Not sure which service you need?</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Describe what the car is doing and where it is. Dispatch will tell you whether it can be sorted on the spot or
              needs to go on a truck.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a href={telHref()} data-track="call" data-placement="services-help" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-brand-dark">
                <Icon name="phone" size={18} />
                Call {site.phone.display}
              </a>
              <a href={whatsappHref()} {...WA_LINK_PROPS} data-track="whatsapp" data-placement="services-help" className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-base font-semibold text-zinc-800 transition-colors hover:bg-zinc-100">
                <Icon name="whatsapp" size={18} />
                Describe it on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand title="One call covers all ten services" lead="Tell us what happened and where. We work out the rest." />
    </>
  );
}
