import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CallButton } from '@/components/cta/CallButton';
import { WhatsAppButton } from '@/components/cta/WhatsAppButton';
import { GuideBody } from '@/components/guide/GuideBody';
import { RoadsideChecklist } from '@/components/guide/RoadsideChecklist';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Chevron } from '@/components/ui/Chevron';
import { Photo } from '@/components/ui/Photo';
import { getAreaItem } from '@/lib/areas';
import { categoryTag, findGuide, GUIDES } from '@/lib/guides';
import { articleNode, breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { getServiceItem, SERVICE_ITEMS } from '@/lib/services';

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.title,
    description: guide.metaDescription,
    path: `/guides/${slug}`,
    ogImagePath: `/guides/${slug}/opengraph-image`,
    ogType: 'article',
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Dubai' }).format(new Date(iso));

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Driver guides', path: '/guides' },
    { name: guide.short, path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, guide.title, guide.metaDescription),
    breadcrumbNode(path, crumbs),
    articleNode(guide),
  ]);
  const context = guide.waContext ?? {};

  return (
    <>
      <JsonLd data={graph} />
      <article>
        <header className="container-site pt-[clamp(28px,4vw,56px)] pb-8">
          <Breadcrumbs crumbs={crumbs} />
          <p className="label mb-4 text-muted">
            {categoryTag(guide.category)} guide · {guide.minutes} min read
          </p>
          <h1 className="h-display m-0 max-w-[980px] text-[clamp(42px,5.6vw,84px)] leading-[0.92]">{guide.title}</h1>
          <p className="mt-5 mb-0 max-w-[680px] text-[clamp(18px,1.5vw,21px)] leading-normal text-body">{guide.standfirst}</p>
          <p className="mt-5 mb-0 text-sm text-muted">
            By {guide.author.name}
            {guide.reviewedBy ? ` · Reviewed by ${guide.reviewedBy}` : ''} · Published{' '}
            <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt)}</time> · Updated{' '}
            <time dateTime={guide.updatedAt}>{formatDate(guide.updatedAt)}</time>
          </p>
        </header>

        <div className="container-site">
          <Photo photo={guide.image} ratio="21/8" caption={false} preload sizes="(min-width: 1376px) 1280px, 94vw" />
        </div>

        <div className="container-site pt-[clamp(40px,5vw,72px)] pb-[clamp(56px,6vw,96px)]">
          <div className="flex flex-wrap items-start gap-[clamp(32px,5vw,72px)]">
            <div className="min-w-0 max-w-[760px] flex-[999_1_560px] text-lg leading-[1.7] text-[#22262B]">
              <GuideBody blocks={guide.blocks} />
            </div>

            <aside aria-label="Help and related pages" className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
              <div className="overflow-hidden rounded-[8px] border-2 border-ink bg-white">
                <Chevron height={8} />
                <div className="p-[22px]">
                  <p className="h-display m-0 text-2xl leading-none [font-stretch:75%]">
                    {guide.checklist ? 'At the roadside now?' : 'Need help now?'}
                  </p>
                  {guide.checklist ? (
                    <>
                      <p className="mt-2 mb-3.5 text-sm text-muted">Tick each step as you go.</p>
                      <RoadsideChecklist steps={guide.checklist} />
                    </>
                  ) : (
                    <p className="mt-2 mb-0 text-sm text-muted">Dispatch can talk you through it on the phone.</p>
                  )}
                  <CallButton placement="guide_aside" variant="block" className="mt-4" />
                  <WhatsAppButton placement="guide_aside" variant="block" context={context} label="WhatsApp my location" className="mt-2.5" />
                </div>
              </div>
              <nav aria-label="Related" className="rounded-[8px] border border-line bg-white px-[22px] py-5">
                <p className="label m-0 mb-2 text-xs text-muted">Related</p>
                <ul className="m-0 list-none p-0">
                  {guide.relatedServices.map((s) => (
                    <li key={s} className="border-b border-[#EAE7E0]">
                      <Link href={`/services/${s}`} className="flex min-h-12 items-center justify-between font-bold text-ink no-underline">
                        {getServiceItem(s).name} <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                  {guide.relatedAreas.map((a) => (
                    <li key={a} className="border-b border-[#EAE7E0]">
                      <Link href={`/areas/${a}`} className="flex min-h-12 items-center justify-between font-bold text-ink no-underline">
                        Recovery in {getAreaItem(a).name} <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/guides" className="flex min-h-12 items-center justify-between font-bold text-ink no-underline">
                      More driver guides <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                </ul>
              </nav>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
