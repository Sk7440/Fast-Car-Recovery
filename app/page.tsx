import Link from 'next/link';
import { FinalCta } from '@/components/cta/FinalCta';
import { GuideRow } from '@/components/guide/GuideCard';
import { DispatchHelper } from '@/components/home/DispatchHelper';
import { Hero } from '@/components/home/Hero';
import { HowItWorks } from '@/components/home/HowItWorks';
import { JobsCarousel } from '@/components/home/JobsCarousel';
import { ServiceIndex } from '@/components/home/ServiceIndex';
import { TrustStrip } from '@/components/home/TrustStrip';
import { ZoneFilter } from '@/components/home/ZoneFilter';
import { JsonLd } from '@/components/seo/JsonLd';
import { Faq } from '@/components/ui/Faq';
import { Icon } from '@/components/ui/Icon';
import { homeFaqs } from '@/lib/faqs';
import { imgAttrs } from '@/lib/img';
import { GUIDES } from '@/lib/guides';
import { JOB_PHOTOS } from '@/lib/jobs';
import { buildGraph, faqNode, webPageNode } from '@/lib/schema';
import { buildMetadata, homeTitle, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

export const metadata = buildMetadata({
  title: homeTitle(),
  description: PAGE_META.home.description,
  path: '/',
  ogImagePath: '/opengraph-image',
});

const PREVIEW_GUIDES = ['sheikh-zayed-road-breakdown-what-to-do', 'basement-car-park-breakdown', 'dead-battery-dubai-heat'];

export default function HomePage() {
  const faqs = homeFaqs();
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode('/', `${homeTitle()} | ${site.name}`, PAGE_META.home.description, false),
    faqNode('/', faqs),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <Hero />

      <section id="dispatch" aria-labelledby="dispatch-h" className="bg-ink py-[clamp(48px,6vw,96px)] text-concrete">
        <div className="container-site">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[720px]">
              <p className="label mb-3.5 text-signal">Dispatch helper</p>
              <h2 id="dispatch-h" className="h2 m-0">
                Tell us what happened.
                <br />
                We’ll handle the rest.
              </h2>
            </div>
            <p className="m-0 max-w-[380px] text-base text-fog">
              A few taps write your WhatsApp message for you. Nothing is sent until you press send, and you can call at any
              point.
            </p>
          </div>
            <DispatchHelper phoneDisplay={site.phone.display} motorbikes={site.vehicles.motorbikes.value} />
        </div>
      </section>

        <TrustStrip />

      <section aria-labelledby="services-h" className="bg-white py-[clamp(56px,7vw,112px)]">
        <div className="container-site">
          <p className="label mb-3.5 text-muted">Services</p>
          <h2 id="services-h" className="h2 m-0 mb-8">
            Seven jobs.
            <br />
            One number.
          </h2>
          <ServiceIndex
            items={SERVICE_ITEMS.map((s) => ({
              slug: s.slug,
              name: s.name,
              summary: s.summary,
              photo: { attrs: imgAttrs(s.photo, { sizes: '(min-width: 1024px) 480px, 1px', alt: '' }), caption: s.photo.caption },
            }))}
          />
          <Link href="/services" className="mt-6 inline-flex min-h-12 items-center gap-2 font-bold text-ink">
            Compare all services
            <Icon name="arrow" size={18} />
          </Link>
        </div>
      </section>

      <section aria-labelledby="jobs-h" className="bg-ink py-[clamp(56px,7vw,104px)] text-concrete">
        <div className="container-site mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="label mb-3.5 text-signal">From the deck</p>
            <h2 id="jobs-h" className="h2 m-0">
              Our truck. Our jobs.
              <br />
              No stock photos.
            </h2>
          </div>
          <p className="m-0 max-w-[360px] text-[15px] text-fog">
            Every photo here is a recovery we did in Dubai. Customer number plates are blurred.
          </p>
        </div>
        <JobsCarousel
          photos={JOB_PHOTOS.map((p) => ({
            attrs: imgAttrs(p, { sizes: '(min-width:1024px) 300px, 72vw' }),
            caption: p.caption,
          }))}
        />
      </section>

        <HowItWorks />

      <section aria-labelledby="areas-h" className="border-t border-line bg-white py-[clamp(56px,7vw,104px)]">
        <div className="container-site">
          <p className="label mb-3.5 text-muted">Coverage</p>
          <h2 id="areas-h" className="h2 m-0 mb-5">
            All of Dubai.
            <br />
            One dispatch line.
          </h2>
          <p className="m-0 mb-8 max-w-[560px] text-base text-muted">
            We come to you anywhere in Dubai. These are the areas we’re called to most; pick one for local pickup tips, or
            just call.
          </p>
            <ZoneFilter />
          <Link href="/areas" className="mt-6 inline-flex min-h-12 items-center gap-2 font-bold text-ink">
            Coverage across Dubai
            <Icon name="arrow" size={18} />
          </Link>
        </div>
      </section>

      <section className="container-site py-[clamp(56px,7vw,104px)]">
        <div className="flex flex-wrap gap-[clamp(32px,5vw,72px)]">
          <div className="min-w-0 flex-[1_1_560px]">
            <h2 className="h2 m-0 mb-6 text-[clamp(30px,3.4vw,46px)]">Straight answers</h2>
            <Faq items={faqs} />
          </div>
          <div className="min-w-0 flex-[1_1_380px]">
            <h2 className="h2 m-0 mb-6 text-[clamp(30px,3.4vw,46px)]">Driver guides</h2>
            <div className="flex flex-col gap-4">
              {PREVIEW_GUIDES.map((slug) => GUIDES.find((g) => g.slug === slug))
                .filter((g) => g !== undefined)
                .map((guide) => (
                  <GuideRow key={guide.slug} guide={guide} />
                ))}
            </div>
            <Link href="/guides" className="mt-5 inline-flex min-h-12 items-center gap-2 font-bold text-ink">
              All guides
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

        <FinalCta />
    </>
  );
}
