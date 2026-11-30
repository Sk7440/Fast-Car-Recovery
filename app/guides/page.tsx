import Link from 'next/link';
import { GuideCard } from '@/components/guide/GuideCard';
import { GuideFilter } from '@/components/guide/GuideFilter';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Icon } from '@/components/ui/Icon';
import { Img } from '@/components/ui/Img';
import { categoryTag, GUIDE_CATEGORIES, GUIDES } from '@/lib/guides';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

const PATH = '/guides';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Driver guides', path: PATH },
];

export const metadata = buildMetadata({
  title: PAGE_META.guides.title,
  description: PAGE_META.guides.description,
  path: PATH,
  ogImagePath: '/opengraph-image',
});

export default function GuidesPage() {
  const [featured] = GUIDES;
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(PATH, PAGE_META.guides.title, PAGE_META.guides.description),
    breadcrumbNode(PATH, CRUMBS),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="container-site pt-[clamp(28px,4vw,56px)] pb-[clamp(32px,4vw,48px)]">
        <Breadcrumbs crumbs={CRUMBS} />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="h-display m-0 text-[clamp(46px,6.4vw,96px)]">Driver guides</h1>
          <p className="m-0 max-w-[440px] text-lg text-body">
            Short, practical reads for the moment something goes wrong on a Dubai road, and how to stop it happening again.
          </p>
        </div>
      </section>

      <section aria-label="Featured guide" className="container-site pb-[clamp(40px,5vw,64px)]">
        <Link href={`/guides/${featured.slug}`} className="card-lift flex flex-wrap overflow-hidden rounded-[8px] bg-ink text-concrete no-underline">
          <span className="relative block min-h-[340px] min-w-0 flex-[1_1_520px]">
            <Img photo={featured.image} eager sizes="(min-width: 1024px) 680px, 92vw" className="object-cover" />
          </span>
          <span className="flex min-w-0 flex-[1_1_420px] flex-col justify-center gap-4 p-[clamp(28px,4vw,48px)]">
            <span className="font-mono text-xs font-semibold tracking-[0.08em] text-signal">
              FEATURED · {categoryTag(featured.category)} · {featured.minutes} MIN READ
            </span>
            <span className="h-display text-[clamp(32px,3.6vw,50px)] leading-[0.98] [font-stretch:75%]">{featured.title}</span>
            <span className="text-[17px] text-[#C9CED4]">{featured.excerpt}</span>
            <span className="inline-flex items-center gap-2 font-bold text-signal">
              Read the guide
              <Icon name="arrow" size={18} />
            </span>
          </span>
        </Link>
      </section>

      <section aria-labelledby="all-guides-h" className="container-site pb-[clamp(56px,6vw,96px)]">
        <h2 id="all-guides-h" className="sr-only">
          All guides
        </h2>
        <GuideFilter categories={GUIDE_CATEGORIES.map((c) => ({ key: c.key, label: c.label }))}>
          {GUIDES.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} data-category={guide.category} data-slug={guide.slug} />
          ))}
        </GuideFilter>
      </section>
    </>
  );
}
