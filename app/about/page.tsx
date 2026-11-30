import Link from 'next/link';
import { CallButton } from '@/components/cta/CallButton';
import { TruckGallery } from '@/components/about/TruckGallery';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Chevron } from '@/components/ui/Chevron';
import { policy, type PolicyKey } from '@/lib/claims';
import { PHOTOS } from '@/lib/images';
import { imgAttrs } from '@/lib/img';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

const PATH = '/about';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: PATH },
];

export const metadata = buildMetadata({
  title: PAGE_META.about.title,
  description: PAGE_META.about.description,
  path: PATH,
  ogImagePath: '/opengraph-image',
});

const RULES: ReadonlyArray<{ policy: PolicyKey; title: string; body: string }> = [
  { policy: 'priceAgreedBeforeLoading', title: 'Price before the deck', body: 'You hear the total before the car is loaded. No add-ons at the other end.' },
  { policy: 'photosBeforeLoading', title: 'Photos before loading', body: 'We photograph the car first, so its condition is on record for both of us.' },
  { policy: 'sayIfWeCant', title: 'We’ll say if we can’t', body: 'Too far, too low, too heavy: you hear it on the first call, not after a long wait.' },
  { policy: 'customerChoosesGarage', title: 'Your choice of garage', body: 'We take the car where you decide. We don’t steer you to a workshop.' },
];

export default function AboutPage() {
  const { company, vehicles } = site;
  const facts = [
    { label: 'On the road since', value: company.since.value },
    { label: 'Flatbed trucks', value: company.trucks.value },
    { label: 'Dubai trade licence', value: company.tradeLicence.value },
    { label: 'Based in', value: company.baseArea.value ? `${company.baseArea.value}, Dubai` : null },
  ].filter((f) => f.value !== null && f.value !== undefined && f.value !== '');
  const rules = RULES.filter((rule) => policy(rule.policy));
  const carries = ['Cars', 'SUVs', '4x4s', ...(vehicles.vans.value ? ['pickups and vans'] : ['pickups']), ...(vehicles.motorbikes.value ? ['motorbikes'] : [])];
  const intro = company.ownerName.value
    ? `${site.name} is a Dubai flatbed recovery service run by ${company.ownerName.value}.`
    : `${site.name} is a Dubai flatbed recovery service.`;

  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(PATH, PAGE_META.about.title, PAGE_META.about.description),
    breadcrumbNode(PATH, CRUMBS),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="container-site pt-[clamp(28px,4vw,56px)] pb-[clamp(48px,6vw,88px)]">
        <Breadcrumbs crumbs={CRUMBS} />
        <div className="flex flex-wrap items-end gap-[clamp(32px,5vw,72px)]">
          <h1 className="h-display m-0 flex-[1_1_560px] text-[clamp(46px,6.4vw,96px)]">A recovery crew you can actually see</h1>
          <p className="m-0 flex-[1_1_380px] text-lg leading-relaxed text-body">
            {intro} We’d rather show you our truck and our jobs than make big claims: the job photos on this site are our own
            work.
          </p>
        </div>
      </section>

      {facts.length > 0 && (
        <section aria-label="Company facts" className="container-site pb-[clamp(48px,6vw,88px)]">
          <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-[8px] bg-white p-6">
                <dt className="label text-xs text-muted">{fact.label}</dt>
                <dd className="m-0 mt-2.5 font-display text-[34px] leading-none font-extrabold [font-stretch:75%]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-labelledby="truck-h" className="bg-ink py-[clamp(56px,6vw,96px)] text-concrete">
        <div className="container-site flex flex-wrap gap-[clamp(32px,5vw,64px)]">
          <div className="min-w-0 flex-[1_1_560px]">
            <TruckGallery
              photos={[PHOTOS.isuzuTruck, PHOTOS.jetourT2, PHOTOS.gClass, PHOTOS.rangeRoverNight].map((p) => ({
                attrs: imgAttrs(p, { sizes: '(min-width: 1024px) 680px, 92vw' }),
                thumb: imgAttrs(p, { sizes: '160px', alt: '' }),
                alt: p.alt,
                caption: p.caption,
              }))}
            />
          </div>
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="label mb-3.5 text-signal">The truck</p>
            <h2 id="truck-h" className="h2 m-0 mb-5">
              White Isuzu, yellow deck
            </h2>
            <p className="m-0 mb-6 text-[17px] text-[#C9CED4]">
              If you see it pull up, it’s us. A flatbed with a tilting deck, so every car rides with all four wheels off the
              road.
            </p>
            <dl className="m-0 grid grid-cols-[130px_1fr] gap-x-4 gap-y-3 border-t border-line-dark pt-5 text-base">
              <dt className="pt-[3px] font-mono text-xs font-semibold text-fog">TRUCK</dt>
              <dd className="m-0">Isuzu flatbed recovery truck</dd>
              <dt className="pt-[3px] font-mono text-xs font-semibold text-fog">DECK</dt>
              <dd className="m-0">
                Tilting flatbed with wheel straps
                {vehicles.deckLengthM.value ? ` · ${vehicles.deckLengthM.value} m` : ''}
              </dd>
              <dt className="pt-[3px] font-mono text-xs font-semibold text-fog">CARRIES</dt>
              <dd className="m-0">
                {carries.join(', ')}
                {vehicles.maxWeightKg.value ? ` · up to ${vehicles.maxWeightKg.value.toLocaleString('en-GB')} kg` : ''}
              </dd>
              {company.insurance.value && (
                <>
                  <dt className="pt-[3px] font-mono text-xs font-semibold text-fog">INSURANCE</dt>
                  <dd className="m-0">{company.insurance.value}</dd>
                </>
              )}
            </dl>
          </div>
        </div>
      </section>

      {rules.length > 0 && (
        <section aria-labelledby="rules-h" className="container-site py-[clamp(56px,6vw,96px)]">
          <h2 id="rules-h" className="h2 m-0 mb-8">
            {rules.length === 4 ? 'Four rules we work by' : 'Rules we work by'}
          </h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-5 p-0">
            {rules.map((rule, i) => (
              <li key={rule.policy} data-reveal className={`rounded-[8px] border-t-[6px] bg-white p-7 ${i % 2 ? 'border-ink' : 'border-signal'}`}>
                <p className="m-0 font-display text-5xl leading-none font-extrabold [font-stretch:70%]" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3.5 mb-2 text-xl font-bold">{rule.title}</h3>
                <p className="m-0 text-base text-muted">{rule.body}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section aria-label="Contact dispatch" className="on-signal bg-signal">
        <Chevron height={12} drift />
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-[clamp(40px,5vw,64px)]">
          <p className="h-display m-0 text-[clamp(34px,4.4vw,60px)] leading-[0.95]">Need us now?</p>
          <div className="flex flex-wrap gap-3">
            <CallButton placement="about_band" variant="dark" />
            <Link href="/contact" className="btn min-h-[60px] border-2 border-ink px-6 text-[17px] font-bold text-ink">
              Other ways to reach us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
