import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CallButton } from '@/components/cta/CallButton';
import { CtaPair } from '@/components/cta/CtaPair';
import { FinalCta } from '@/components/cta/FinalCta';
import { WhatsAppButton } from '@/components/cta/WhatsAppButton';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { SafeToDriveCheck } from '@/components/service/SafeToDriveCheck';
import { Chevron } from '@/components/ui/Chevron';
import { Faq } from '@/components/ui/Faq';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { AREAS } from '@/lib/catalog';
import { allowed, DUBAI_WIDE_LINE } from '@/lib/claims';
import { breadcrumbNode, buildGraph, faqNode, serviceNode, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { findServiceItem, getServiceItem, SERVICE_ITEMS } from '@/lib/services';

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

const sectionH2 = 'h2 m-0 mb-6 text-[clamp(30px,3.4vw,46px)]';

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
  const steps = allowed(service.steps);
  const faqs = allowed(service.faqs);
  const index = SERVICE_ITEMS.findIndex((s) => s.slug === service.slug) + 1;
  const context = { service: service.waPhrase };
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, `${service.metaTitle}`, service.metaDescription),
    breadcrumbNode(path, crumbs),
    serviceNode(service),
    faqNode(path, faqs),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="container-site pt-[clamp(28px,4vw,56px)] pb-[clamp(40px,5vw,72px)]">
        <Breadcrumbs crumbs={crumbs} />
        {service.safetyNote && (
          <p role="note" className="mb-7 flex items-start gap-3 rounded-[8px] bg-signal px-5 py-4 text-[17px] font-bold text-ink">
            <Icon name="warning" size={24} className="mt-0.5 flex-none" />
            {service.safetyNote}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-[clamp(32px,5vw,64px)]">
          <div className="min-w-0 flex-[1_1_500px]">
            <p className="label mb-4 text-muted">
              Service {String(index).padStart(2, '0')} · {service.tag}
            </p>
            <h1 className="h-display m-0 text-[clamp(46px,6.4vw,96px)]">
              {service.h1Name}
              <br />
              in Dubai
            </h1>
            <p className="mt-[22px] mb-0 max-w-[520px] text-[clamp(17px,1.4vw,19px)] text-body">{service.intro}</p>
            <CtaPair placement="service_hero" context={context} hero className="mt-7" />
            <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2">
              {[
                ['#when', 'When you need it'],
                ['#check', 'Safe to drive?'],
                ['#steps', 'On the job'],
                ['#areas', 'Across Dubai'],
                ['#faq', 'Questions'],
              ].map(([href, label]) => (
                <a key={href} href={href} className="inline-flex min-h-12 items-center rounded-full border border-line bg-white px-3.5 text-sm font-semibold text-ink no-underline hover:border-ink">
                  {label}
                </a>
              ))}
            </nav>
          </div>
          <Photo
            photo={service.photo}
            ratio="4/3"
            preload
            sizes="(min-width: 1280px) 560px, (min-width: 761px) 45vw, 92vw"
            className="min-w-0 flex-[1_1_460px]"
          >
            <Chevron height={12} className="absolute inset-x-0 bottom-0" />
          </Photo>
        </div>
      </section>

      <div className="container-site pb-[clamp(56px,6vw,96px)]">
        <div className="flex flex-wrap items-start gap-[clamp(32px,4vw,56px)]">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[clamp(48px,6vw,80px)]">
            <section id="when" aria-labelledby="when-h">
              <h2 id="when-h" className={sectionH2}>
                {service.whenHeading}
              </h2>
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-0.5 overflow-hidden rounded-[8px] border border-line bg-line p-0">
                {service.when.map((item) => (
                  <li key={item} className="flex gap-3.5 bg-white p-5">
                    <Icon name="check" size={22} className="mt-0.5 flex-none" />
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="check" aria-labelledby="check-h" className="overflow-hidden rounded-[8px] bg-ink text-concrete">
              <Chevron height={10} />
              <div className="p-[clamp(24px,3vw,40px)]">
                <h2 id="check-h" className="h2 m-0 mb-2 text-[clamp(28px,3vw,40px)]">
                  Is it safe to drive?
                </h2>
                <p className="m-0 mb-6 text-fog">Answer three questions. If any answer is yes, don’t drive it.</p>
                <SafeToDriveCheck />
              </div>
            </section>

            <section id="steps" aria-labelledby="steps-h">
              <h2 id="steps-h" className={sectionH2}>
                What happens on the job
              </h2>
              <ol className="m-0 list-none border-l-[3px] border-ink p-0">
                {steps.map((step, i) => (
                  <li key={step.title} className={`relative pl-7 ${i === steps.length - 1 ? '' : 'pb-7'}`}>
                    <span
                      aria-hidden="true"
                      className={`absolute top-0.5 -left-2.5 size-[17px] rounded-full border-[3px] border-ink ${i === steps.length - 1 ? 'bg-ink' : 'bg-signal'}`}
                    />
                    <h3 className="m-0 mb-1.5 text-[19px] font-bold">{step.title}</h3>
                    <p className="m-0 text-base text-muted">{step.body}</p>
                  </li>
                ))}
              </ol>
              {service.limits.length > 0 && (
                <div className="mt-8 rounded-[8px] border border-line bg-white p-6">
                  <h3 className="label m-0 mb-3 text-xs text-muted">Good to know</h3>
                  <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-base text-body">
                    {service.limits.map((limit) => (
                      <li key={limit}>{limit}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            <section id="areas" aria-labelledby="areas-h">
              <h2 id="areas-h" className={sectionH2}>
                {service.name} across Dubai
              </h2>
              <p className="m-0 mb-5 max-w-[620px] text-base text-body">
                {service.h1Name} is available across Dubai. {DUBAI_WIDE_LINE} Pick your area for local pickup tips and a
                WhatsApp message that already names the place.
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {AREAS.map((area) => (
                  <li key={area.slug}>
                    <Link href={`/areas/${area.slug}`} className="inline-flex min-h-12 items-center rounded-full bg-white px-3.5 text-sm font-semibold text-ink no-underline ring-1 ring-line hover:ring-ink">
                      {service.name} in {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {service.recentJobs.length > 0 && (
              <section aria-labelledby="moved-h">
                <h2 id="moved-h" className={sectionH2}>
                  Recently on our deck
                </h2>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
                  {service.recentJobs.map((photo) => (
                    <Photo key={photo.path} photo={photo} ratio="3/4" sizes="(min-width: 1024px) 260px, 45vw" />
                  ))}
                </div>
              </section>
            )}

            <section id="faq" aria-labelledby="faq-h">
              <h2 id="faq-h" className={`${sectionH2} mb-4`}>
                {service.name} questions
              </h2>
              <Faq items={faqs} />
            </section>
          </div>

          <aside aria-label={`Book ${service.name.toLowerCase()}`} className="flex min-w-0 flex-[1_1_300px] flex-col gap-5 desk:sticky desk:top-[calc(var(--header-h)+24px)]">
            <div className="overflow-hidden rounded-[8px] border-2 border-ink bg-white">
              <Chevron height={8} />
              <div className="p-6">
                <p className="h-display m-0 text-[28px] leading-none [font-stretch:75%]">Need help now?</p>
                <p className="mt-2.5 mb-[18px] text-[15px] text-muted">Have these ready and the call takes a minute:</p>
                <ul className="m-0 mb-5 pl-[18px] text-[15px] leading-[1.7]">
                  {service.whatToTellUs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <CallButton placement="service_aside" variant="block" service={service.waPhrase} />
                <WhatsAppButton placement="service_aside" variant="block" context={context} className="mt-2.5" />
              </div>
            </div>
            <nav aria-label="Related services" className="rounded-[8px] border border-line bg-white px-6 py-5">
              <p className="label m-0 mb-2 text-xs text-muted">Related services</p>
              <ul className="m-0 list-none p-0">
                {service.related.map((relatedSlug) => {
                  const related = getServiceItem(relatedSlug);
                  return (
                    <li key={relatedSlug} className="border-b border-[#EAE7E0] last:border-b-0">
                      <Link href={`/services/${relatedSlug}`} className="flex min-h-12 items-center justify-between font-semibold text-ink no-underline">
                        {related.name}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        </div>
      </div>

        <FinalCta context={context} />
    </>
  );
}
