import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate } from '@/components/blog/BlogCard';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { AreaChip, CtaBand, ServiceCard } from '@/components/ui/Blocks';
import { CtaPair } from '@/components/ui/CtaButtons';
import { Icon } from '@/components/ui/Icon';
import { Img } from '@/components/ui/Img';
import { AREAS } from '@/lib/catalog';
import { findGuide, GUIDES, type GuideBlock } from '@/lib/guides';
import { articleNode, breadcrumbNode, buildGraph, faqNode, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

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
    path: `/blog/${slug}`,
    ogImagePath: `/blog/${slug}/opengraph-image`,
    ogType: 'article',
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

const BODY = 'text-[17px] leading-relaxed text-zinc-700';

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 id={block.id} className="mt-9 scroll-mt-28 text-2xl font-bold tracking-tight text-ink">
          {block.text}
        </h2>
      );
    case 'p':
      return <p className={`mt-5 ${BODY}`}>{block.text}</p>;
    case 'ul':
      return (
        <ul className="mt-4 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className={`flex gap-3 ${BODY}`}>
              <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              {item}
            </li>
          ))}
        </ul>
      );
    case 'note':
      return (
        <div role="note" className="mt-8 flex gap-4 rounded-2xl border border-brand/20 bg-brand-tint p-5 text-ink">
          <Icon name="warning" size={24} className="shrink-0 text-brand" />
          <p className="text-[17px] leading-relaxed">
            <strong>{block.lead}</strong> {block.text}
          </p>
        </div>
      );
    case 'table':
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-200">
          <table className="w-full text-left text-[15px] leading-relaxed">
            <caption className="px-5 pt-4 pb-2 text-left text-sm text-zinc-600">{block.caption}</caption>
            <thead>
              <tr className="bg-zinc-50">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-5 py-3 font-bold text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-zinc-200">
                  <th scope="row" className="px-5 py-3 align-top font-semibold text-ink">
                    {row[0]}
                  </th>
                  <td className="px-5 py-3 align-top text-zinc-700">{row[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'link':
      return (
        <p className={`mt-5 ${BODY}`}>
          <strong className="text-ink">{block.lead}</strong> {block.text}{' '}
          <a href={block.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline underline-offset-4">
            {block.label}
          </a>
        </p>
      );
    case 'dont':
      return (
        <section aria-label={block.title} className="mt-8 rounded-2xl bg-ink p-6 text-zinc-200 sm:p-7">
          <h3 className="text-xl font-bold tracking-tight text-white">{block.title}</h3>
          <ul className="mt-4 space-y-2.5">
            {block.items.map((item) => (
              <li key={item} className="flex gap-3 text-[17px] leading-relaxed">
                <Icon name="close" size={18} className="mt-1 shrink-0 text-red-400" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      );
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();

  const path = `/blog/${guide.slug}`;
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: guide.short, path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, guide.title, guide.metaDescription),
    breadcrumbNode(path, crumbs),
    articleNode(guide),
    ...(guide.faqs && guide.faqs.length > 0 ? [faqNode(path, guide.faqs)] : []),
  ]);
  const services = SERVICE_ITEMS.filter((s) => guide.relatedServices.includes(s.slug));
  const areas = AREAS.filter((a) => guide.relatedAreas.includes(a.slug));
  const relatedGuides = (guide.relatedGuides ?? []).map((slug) => findGuide(slug)).filter((g) => g !== undefined);
  const narrow = 'mx-auto max-w-3xl px-4 sm:px-6 lg:px-8';

  return (
    <>
      <JsonLd data={graph} />
      <article className="bg-white" aria-labelledby="article-h1">
        <Breadcrumbs crumbs={crumbs} inner={narrow} />
        <header className={`${narrow} pt-8`}>
          <div className="flex items-center gap-3 text-sm text-zinc-600">
            <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt)}</time>
            {guide.updatedAt !== guide.publishedAt ? (
              <span>
                Updated <time dateTime={guide.updatedAt}>{formatDate(guide.updatedAt)}</time>
              </span>
            ) : null}
            <span className="flex items-center gap-1">
              <Icon name="clock" size={14} />
              {guide.minutes} min read
            </span>
          </div>
          <h1 id="article-h1" className="mt-3 text-4xl leading-[1.1] font-extrabold tracking-tight text-ink sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-zinc-600">{guide.standfirst}</p>
          <p className="mt-3 text-sm text-zinc-600">
            By {guide.author.name}
            {guide.reviewedBy ? ` · Reviewed by ${guide.reviewedBy}` : ''}
          </p>
          <CtaPair placement="guide-hero" context={guide.waContext} className="mt-6" />
        </header>
        <div className="mx-auto mt-8 max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl shadow-lg ring-1 ring-zinc-900/5">
            <Img photo={guide.image} sizes="(min-width: 896px) 896px, 100vw" priority quality={60} className="object-cover" />
          </div>
        </div>
        <div className={`${narrow} py-12`}>
          <nav aria-label="In this guide" className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
            <h2 className="text-lg font-bold text-ink">In this guide</h2>
            <ol className="mt-3 space-y-2">
              {guide.blocks
                .filter((b): b is Extract<GuideBlock, { type: 'h2' }> => b.type === 'h2')
                .map((b) => (
                  <li key={b.id}>
                    <a href={`#${b.id}`} className="text-[16px] font-medium text-brand underline-offset-4 hover:underline">
                      {b.text}
                    </a>
                  </li>
                ))}
            </ol>
          </nav>
          {guide.blocks.map((block, i) => (
            <Block key={i} block={block} />
          ))}
          {guide.checklist ? (
            <section aria-labelledby="checklist-h" className="mt-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
              <h2 id="checklist-h" className="text-xl font-bold text-ink">
                At the roadside right now?
              </h2>
              <ol className="mt-4 space-y-2.5">
                {guide.checklist.map((item, i) => (
                  <li key={item} className={`flex gap-3 ${BODY}`}>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {guide.faqs && guide.faqs.length > 0 ? (
            <section aria-labelledby="guide-faq-h" className="mt-12">
              <h2 id="guide-faq-h" className="text-2xl font-bold tracking-tight text-ink">
                Common questions
              </h2>
              <div className="mt-5 space-y-6">
                {guide.faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="text-lg font-bold text-ink">{faq.q}</h3>
                    <p className={`mt-2 ${BODY}`}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {services.length > 0 ? (
            <section aria-labelledby="related-services-h" className="mt-12">
              <h2 id="related-services-h" className="text-2xl font-bold tracking-tight text-ink">
                Services that can help
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {services.map((s) => (
                  <ServiceCard key={s.slug} href={`/services/${s.slug}`} icon={s.icon} title={s.name} summary={s.summary} compact cta={`About ${s.name.toLowerCase()}`} />
                ))}
              </div>
            </section>
          ) : null}

          {relatedGuides.length > 0 ? (
            <section aria-labelledby="related-guides-h" className="mt-10">
              <h2 id="related-guides-h" className="text-2xl font-bold tracking-tight text-ink">
                Read next
              </h2>
              <ul className="mt-4 space-y-2.5">
                {relatedGuides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/blog/${g.slug}`} className="font-medium text-brand underline-offset-4 hover:underline">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {areas.length > 0 ? (
            <section aria-labelledby="related-areas-h" className="mt-10">
              <h2 id="related-areas-h" className="text-2xl font-bold tracking-tight text-ink">
                Areas mentioned
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {areas.map((a) => (
                  <li key={a.slug}>
                    <AreaChip href={`/locations/${a.slug}`} label={a.name} />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>
      <CtaBand title="Need help with this right now?" lead="Call or WhatsApp us with your location and the car model." context={guide.waContext} />
    </>
  );
}
