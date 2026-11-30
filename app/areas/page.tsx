import { FinalCta } from '@/components/cta/FinalCta';
import { AreaFinder } from '@/components/areas/AreaFinder';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Chevron } from '@/components/ui/Chevron';
import { Img } from '@/components/ui/Img';
import { ALSO_COVERED } from '@/lib/areas';
import { coverageNotes } from '@/lib/claims';
import { PHOTOS } from '@/lib/images';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

const PATH = '/areas';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Areas', path: PATH },
];

export const metadata = buildMetadata({
  title: PAGE_META.areas.title,
  description: PAGE_META.areas.description,
  path: PATH,
  ogImagePath: '/opengraph-image',
});

const TIPS = [
  { title: 'On a highway?', body: 'Give the road, your direction and the last exit or bridge you passed. That’s more useful to the driver than an area name.' },
  { title: 'In a car park?', body: 'Send the building name, the level and the height limit printed at the entrance ramp.' },
  { title: 'Anywhere else in Dubai?', body: 'Call or WhatsApp anyway. We cover the whole emirate, and if something is outside what we do, we say so straight away.' },
];

export default function AreasPage() {
  const notes = coverageNotes();
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(PATH, PAGE_META.areas.title, PAGE_META.areas.description),
    breadcrumbNode(PATH, CRUMBS),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="relative overflow-hidden bg-ink text-concrete">
        <Img photo={PHOTOS.stockSkyline} alt="" eager sizes="100vw" className="object-cover opacity-35" />
        <div className="container-site relative pt-[clamp(28px,4vw,56px)] pb-[clamp(48px,6vw,88px)]">
          <Breadcrumbs crumbs={CRUMBS} tone="dark" />
          <h1 className="h-display m-0 max-w-[900px] text-[clamp(46px,6.4vw,96px)]">Car recovery across Dubai</h1>
          <p className="mt-[22px] mb-0 max-w-[600px] text-[clamp(17px,1.4vw,19px)] text-[#DCE0E4]">
            Car recovery and towing anywhere in Dubai, from the old streets of Deira to the newest towers on the edge of the
            city. One dispatch line covers the whole emirate. Below are the areas we’re called to most, with local pickup tips
            for each.
          </p>
        </div>
        <Chevron height={12} className="relative" />
      </section>

      <section aria-labelledby="priority-h" className="container-site pt-[clamp(32px,4vw,56px)] pb-[clamp(56px,6vw,96px)]">
        <h2 id="priority-h" className="h2 m-0 mb-6 text-[clamp(30px,3.4vw,46px)]">
          Areas we’re called to most
        </h2>
        <AreaFinder alsoCovered={ALSO_COVERED} />
      </section>

      <section aria-labelledby="also-h" className="border-t border-line bg-white py-[clamp(48px,6vw,88px)]">
        <div className="container-site">
          <h2 id="also-h" className="h2 m-0 mb-4 text-[clamp(30px,3.4vw,46px)]">
            We also cover
          </h2>
          <p className="m-0 mb-6 max-w-[620px] text-base text-body">
            Not on the list above? We still come to you. These are some of the other Dubai communities, districts and roads
            we cover.
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-x-2 gap-y-2 p-0 text-[15px] text-body">
            {ALSO_COVERED.map((place) => (
              <li key={place} className="rounded-full bg-concrete px-3 py-1.5">
                {place}
              </li>
            ))}
          </ul>
          {notes.length > 0 && (
            <div className="mt-8 max-w-[620px] rounded-[8px] border-l-[6px] border-signal bg-concrete p-5">
              <h3 className="label m-0 mb-2 text-xs text-muted">Edge of coverage</h3>
              <ul className="m-0 flex list-none flex-col gap-1 p-0 text-base">
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section aria-label="Pickup tips" className="container-site py-[clamp(48px,6vw,88px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-8">
          {TIPS.map((tip) => (
            <div key={tip.title}>
              <h2 className="h-display m-0 mb-2.5 text-[28px] leading-[1.05] [font-stretch:78%]">{tip.title}</h2>
              <p className="m-0 text-base text-body">{tip.body}</p>
            </div>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
