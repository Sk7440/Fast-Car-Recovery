import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, IconTile, RoundedPhoto, Section, SectionHeading, serviceIconName, ServiceCard } from '@/components/ui/Blocks';
import { CtaPair } from '@/components/ui/CtaButtons';
import { Faq } from '@/components/ui/Faq';
import { Icon } from '@/components/ui/Icon';
import { allowed } from '@/lib/claims';
import { breadcrumbNode, buildGraph, faqNode, serviceNode, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { findServiceItem, SERVICE_ITEMS } from '@/lib/services';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_ITEMS.map((s) => ({ slug: s.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = findServiceItem(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${slug}`,
    ogImagePath: `/services/${slug}/opengraph-image`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = findServiceItem(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.name, path },
  ];
  const faqs = allowed(service.faqs);
  const others = SERVICE_ITEMS.filter((s) => s.slug !== service.slug);
  const context = { service: service.waPhrase };
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, service.h1, service.metaDescription),
    breadcrumbNode(path, crumbs),
    serviceNode(service),
    faqNode(path, faqs),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="bg-white" aria-labelledby="service-h1">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 pb-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20">
          <div>
            <IconTile name={serviceIconName(service.icon)} size="lg" />
            <h1 id="service-h1" className="mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl">
              {service.h1}
            </h1>
            <p className="mt-3 text-lg font-semibold text-brand">{service.subline}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">{service.intro}</p>
            <CtaPair placement="service-hero" context={context} className="mt-8" />
          </div>
          <RoundedPhoto photo={service.photo} sizes="(min-width: 1024px) 45vw, 100vw" priority />
        </div>
      </section>

      <Section tone="zinc" labelledBy="included-h">
        <SectionHeading id="included-h" title="What you get" lead={`Here is what comes with ${service.name.toLowerCase()} from us.`} />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {service.included.map((item) => (
            <li key={item} className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white p-5">
              <Icon name="check-circle" size={20} className="mt-0.5 shrink-0 text-brand" />
              <span className="text-[15px] leading-relaxed text-zinc-700">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="py-16 lg:py-20" labelledBy="types-h">
        <SectionHeading id="types-h" title={service.typesHeading} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {service.types.map((t) => (
            <article key={t.title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <h3 className="text-lg font-bold text-ink">{t.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{t.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="zinc" labelledBy="faq-h" inner="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="faq-h" title={`${service.name}: your questions`} className="max-w-none" />
        <Faq items={faqs} />
      </Section>

      <Section labelledBy="others-h">
        <SectionHeading id="others-h" title="More ways we can help" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {others.map((s) => (
            <ServiceCard key={s.slug} href={`/services/${s.slug}`} icon={s.icon} title={s.name} summary={s.summary} compact />
          ))}
        </div>
      </Section>

      <CtaBand
        title={`Need ${service.name.toLowerCase()} now?`}
        lead="Call us or send a WhatsApp with your location and the car model, and dispatch takes it from there."
        context={context}
      />
    </>
  );
}
