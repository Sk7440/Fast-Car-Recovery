import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { Img } from '@/components/ui/Img';
import type { GuideItem } from '@/lib/guides';

export const formatDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function BlogCard({ guide, headingLevel = 'h3' }: { guide: GuideItem; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const href = `/blog/${guide.slug}`;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/9] overflow-hidden">
        <Img
          photo={guide.image}
          alt=""
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-zinc-600">
          <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt)}</time>
          <span className="flex items-center gap-1">
            <Icon name="clock" size={12} />
            {guide.minutes} min read
          </span>
        </div>
        <Heading className="mt-3 text-lg leading-snug font-bold text-ink">
          <Link href={href} className="hover:text-brand">
            {guide.title}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{guide.excerpt}</p>
        <Link href={href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand" aria-label={`Read article: ${guide.title}`}>
          Read article
          <Icon name="arrow" size={16} />
        </Link>
      </div>
    </article>
  );
}
