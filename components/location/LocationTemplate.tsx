import Link from 'next/link';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { AreaChip, CtaBand, RoundedPhoto, Section, SectionHeading, serviceIconName } from '@/components/ui/Blocks';
import { CtaPair } from '@/components/ui/CtaButtons';
import { Faq } from '@/components/ui/Faq';
import { Icon } from '@/components/ui/Icon';
import type { NavLink } from '@/lib/catalog';
import { whatsappHref, WA_LINK_PROPS } from '@/lib/contact';
import type { SitePhoto } from '@/lib/images';
import type { Crumb } from '@/lib/schema';
import { SERVICE_ITEMS } from '@/lib/services';

export interface LocationNote {
  title: string;
  body: string;
}

export interface LocationTemplateProps {
  /** Display name, e.g. "Business Bay" or "All of Dubai". */
  name: string;
  /** Name used in the WhatsApp message. */
  waArea: string;
  crumbs: readonly Crumb[];
  intro: string;
  photo: SitePhoto;
  placesLead: string;
  places: readonly string[];
  notesIntro: string;
  notes: readonly LocationNote[];
  faqs: ReadonlyArray<{ q: string; a: string }>;
  otherAreas: readonly NavLink[];
  /** Descriptive links to priority services, neighbouring areas and a guide. */
  relatedLinks?: readonly NavLink[];
}

function AreaServiceCard({ slug, area }: { slug: string; area: string }) {
  const service = SERVICE_ITEMS.find((s) => s.slug === slug);
  if (!service) return null;
  return (
    <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand">
        <Icon name={serviceIconName(service.icon)} size={22} />
      </span>
      <h3 className="mt-4 text-base font-bold text-ink">
        <Link href={`/services/${service.slug}`} className="hover:text-brand">
          {service.name}
        </Link>
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-zinc-600">{service.summary}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
        <Link href={`/services/${service.slug}`} className="inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold text-brand">
          About {service.name.toLowerCase()}
          <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
        <a
          href={whatsappHref({ service: service.waPhrase, area })}
          {...WA_LINK_PROPS}
          data-track="whatsapp"
          data-placement="area-service-card"
          data-service={service.waPhrase}
          data-area={area}
          className="inline-flex min-h-8 items-center gap-1 text-sm font-semibold text-wa hover:underline"
          aria-label={`WhatsApp us about ${service.name.toLowerCase()} in ${area}`}
        >
          <Icon name="whatsapp" size={15} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export function LocationTemplate(props: LocationTemplateProps) {
  const { name, waArea, crumbs, intro, photo, placesLead, places, notesIntro, notes, faqs, otherAreas, relatedLinks } = props;
  const context = { area: waArea };

  return (
    <>
      <section className="bg-white" aria-labelledby="location-h1">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 pb-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-semibold text-brand-dark">
              <Icon name="pin" size={16} />
              Serving {name}
            </span>
            <h1 id="location-h1" className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-balance text-ink sm:text-5xl">
              Car Towing & Recovery in <span className="text-brand">{name}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">{intro}</p>
            <CtaPair placement="location-hero" context={context} className="mt-8" />
          </div>
          <RoundedPhoto photo={photo} sizes="(min-width: 1024px) 45vw, calc(100vw - 2rem)" priority />
        </div>
      </section>

      <Section tone="zinc" labelledBy="places-h">
        <SectionHeading id="places-h" title={`Places we reach in ${name}`} lead={placesLead} />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => (
            <li key={p} className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4">
              <Icon name="pin" size={18} className="shrink-0 text-brand" />
              <span className="text-[15px] font-medium text-zinc-700">{p}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="local-h" inner="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold tracking-wider text-brand uppercase">Local know-how</p>
        <h2 id="local-h" className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          24/7 breakdown help in {name}
        </h2>
        <p className="mt-6 text-base leading-relaxed text-zinc-700">{notesIntro}</p>
        <div className="mt-6 space-y-6">
          {notes.map((n) => (
            <div key={n.title}>
              <h3 className="text-lg font-bold text-ink">{n.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-zinc-700">{n.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="zinc" labelledBy="area-services-h">
        <SectionHeading id="area-services-h" title={`What we do in ${name}`} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_ITEMS.map((s) => (
            <AreaServiceCard key={s.slug} slug={s.slug} area={waArea} />
          ))}
        </div>
      </Section>

      {faqs.length > 0 ? (
        <Section labelledBy="faq-h" inner="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="faq-h" title={`Questions from drivers in ${name}`} className="max-w-none" />
          <Faq items={faqs} />
        </Section>
      ) : null}


      {relatedLinks && relatedLinks.length > 0 ? (
        <Section inner="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8" labelledBy="related-h">
          <h2 id="related-h" className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Helpful next steps in {name}
          </h2>
          <ul className="mt-5 space-y-2.5">
            {relatedLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-8 items-center gap-1.5 font-semibold text-brand hover:underline">
                  {l.label}
                  <Icon name="arrow" size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section tone="zinc" labelledBy="other-areas-h">
        <SectionHeading id="other-areas-h" title="Elsewhere in Dubai" lead="We work across the whole city. These are some of the other places we visit most." />
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {otherAreas.map((a) => (
            <li key={a.href}>
              <AreaChip href={a.href} label={a.label} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title={`Broken down in ${name}?`}
        lead="Send your pin on WhatsApp or call us. We send the nearest available truck."
        context={context}
      />
    </>
  );
}
