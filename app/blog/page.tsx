import { BlogCard } from '@/components/blog/BlogCard';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, Section } from '@/components/ui/Blocks';
import { GUIDES } from '@/lib/guides';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

export const metadata = buildMetadata({ ...PAGE_META.blog, path: '/blog' });

export default function BlogPage() {
  const path = '/blog';
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [webPageNode(path, PAGE_META.blog.title, PAGE_META.blog.description), breadcrumbNode(path, crumbs)]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="bg-white" aria-labelledby="blog-h1">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8">
          <h1 id="blog-h1" className="max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Driver Guides for Dubai Roads
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            Short, practical reads written by our dispatch team: what to do in the first few minutes after a breakdown,
            how to stay safe on a busy road, and how to make the call for help go smoothly.
          </p>
        </div>
      </section>

      <Section tone="zinc" className="py-14 lg:py-20">
        <h2 className="sr-only">All guides</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <BlogCard key={g.slug} guide={g} />
          ))}
        </div>
      </Section>

      <CtaBand title="Reading this at the roadside?" lead="Skip the article. Call or WhatsApp us with your location and we will help right now." />
    </>
  );
}
