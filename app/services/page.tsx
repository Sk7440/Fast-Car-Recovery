import Link from 'next/link';
import { CallButton } from '@/components/cta/CallButton';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { ServiceTriage } from '@/components/service/ServiceTriage';
import { Chevron } from '@/components/ui/Chevron';
import { Icon } from '@/components/ui/Icon';
import { Img } from '@/components/ui/Img';
import { imgAttrs } from '@/lib/img';
import { policy } from '@/lib/claims';
import { breadcrumbNode, buildGraph, serviceNode, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

const PATH = '/services';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: PATH },
];

export const metadata = buildMetadata({
  title: PAGE_META.services.title,
  description: PAGE_META.services.description,
  path: PATH,
  ogImagePath: '/opengraph-image',
});

const PRICE_FACTORS = [
  { letter: 'A', title: 'Distance', body: 'From your pin to where the car is going.' },
  { letter: 'B', title: 'Vehicle', body: 'Size, weight, and whether it rolls and steers.' },
  { letter: 'C', title: 'Access', body: 'Basement level, height limit, sand or a tight spot.' },
  { letter: 'D', title: 'The job', body: 'A jump start is quicker than a full accident recovery.' },
];

export default function ServicesPage() {
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(PATH, PAGE_META.services.title, PAGE_META.services.description),
    breadcrumbNode(PATH, CRUMBS),
    ...SERVICE_ITEMS.map(serviceNode),
  ]);
  const priceFirst = policy('priceAgreedBeforeLoading');

  return (
    <>
      <JsonLd data={graph} />
      <section className="container-site pt-[clamp(28px,4vw,56px)] pb-[clamp(40px,5vw,64px)]">
        <Breadcrumbs crumbs={CRUMBS} />
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h1 className="h-display m-0 max-w-[820px] text-[clamp(44px,6vw,88px)] leading-[0.92]">
            Roadside assistance &amp; recovery services in Dubai
          </h1>
          <p className="m-0 max-w-[400px] text-lg text-body">
            Vehicle recovery, roadside help and workshop support from one dispatch line. Not sure which service you need?
            Describe the problem below, or call and we’ll help work it out.
          </p>
        </div>
      </section>

      <section aria-labelledby="pick-h" className="container-site pb-[clamp(56px,6vw,96px)]">
        <div className="overflow-hidden rounded-[8px] bg-ink text-concrete">
          <Chevron height={10} />
          <ServiceTriage
            phoneDisplay={site.phone.display}
            services={SERVICE_ITEMS.map((s) => ({
              slug: s.slug,
              name: s.name,
              waPhrase: s.waPhrase,
              why: s.intro.split('. ')[0] + '.',
              ask: s.ask,
              photo: imgAttrs(s.photo, { sizes: '(min-width: 1024px) 520px, 90vw' }),
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="all-h" className="border-t border-line bg-white py-[clamp(56px,6vw,96px)]">
        <div className="container-site">
          <h2 id="all-h" className="h2 m-0 mb-8">
            All services
          </h2>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5 p-0">
            {SERVICE_ITEMS.map((service, i) => (
              <li key={service.slug} data-reveal>
                <Link
                  href={`/services/${service.slug}`}
                  className="card-lift flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-concrete text-ink no-underline"
                >
                  <span className="card-media relative block aspect-[4/3] overflow-hidden">
                    <Img photo={service.photo} sizes="(min-width: 1024px) 400px, 92vw" className="object-cover" />
                  </span>
                  <span className="flex flex-1 flex-col gap-2.5 px-5 pt-5 pb-6">
                    <span className="font-mono text-xs font-semibold tracking-[0.06em] text-muted">
                      {String(i + 1).padStart(2, '0')} · {service.tag.toUpperCase()}
                    </span>
                    <span className="font-display text-[26px] leading-[1.05] font-extrabold uppercase [font-stretch:80%]">{service.name}</span>
                    <span className="text-[15px] text-body">{service.summary}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-bold">
                      See how it works
                      <Icon name="arrow" size={18} />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="price-h" className="container-site py-[clamp(56px,6vw,96px)]">
        <div className="flex flex-wrap gap-[clamp(32px,5vw,72px)]">
          <div className="min-w-0 flex-[1_1_360px]">
            <p className="label mb-3.5 text-muted">Pricing</p>
            <h2 id="price-h" className="h2 m-0 mb-4">
              What sets the price
            </h2>
            <p className="m-0 max-w-[440px] text-[17px] text-body">
              We don’t publish a flat rate because two jobs are rarely the same.
              {priceFirst ? ' You hear the total before we load, and that’s the price you pay.' : ' Dispatch gives you the price when you call.'}
            </p>
          </div>
          <ol className="m-0 grid min-w-0 flex-[1_1_560px] list-none grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-0.5 overflow-hidden rounded-[8px] border border-line bg-line p-0">
            {PRICE_FACTORS.map((f) => (
              <li key={f.letter} className="bg-white p-6">
                <p className="m-0 font-display text-[40px] leading-none font-extrabold [font-stretch:70%]" aria-hidden="true">
                  {f.letter}
                </p>
                <h3 className="mt-3 mb-1.5 text-[19px] font-bold">{f.title}</h3>
                <p className="m-0 text-[15px] text-muted">{f.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Call dispatch" className="on-signal bg-signal">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-[clamp(36px,4vw,56px)]">
          <p className="h-display m-0 text-[clamp(32px,4vw,56px)] leading-[0.95]">
            Describe it on the phone.
            <br />
            We’ll pick the right truck.
          </p>
          <CallButton placement="services_band" variant="dark" />
        </div>
      </section>
    </>
  );
}
