import Link from 'next/link';
import { Img } from '@/components/ui/Img';
import { categoryTag, type GuideItem } from '@/lib/guides';

/** Full card for the guides hub. */
export function GuideCard({ guide }: { guide: GuideItem; 'data-category'?: string; 'data-slug'?: string }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="card-lift flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-white text-ink no-underline"
    >
      <span className="card-media relative block aspect-[16/10] overflow-hidden">
        <Img photo={guide.image} sizes="(min-width: 1024px) 400px, 92vw" className="object-cover" />
      </span>
      <span className="flex flex-1 flex-col gap-2.5 p-5">
        <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-muted">
          {categoryTag(guide.category)} · {guide.minutes} MIN READ
        </span>
        <span className="font-display text-2xl leading-[1.08] font-extrabold uppercase [font-stretch:80%]">{guide.title}</span>
        <span className="text-[15px] text-body">{guide.excerpt}</span>
      </span>
    </Link>
  );
}

/** Compact row for the home page preview. */
export function GuideRow({ guide }: { guide: GuideItem }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      data-reveal
      className="grid grid-cols-[120px_1fr] items-center gap-4 rounded-[6px] border border-line bg-white p-3 text-ink no-underline transition-colors hover:border-ink"
    >
      <span className="relative block h-[90px] w-[120px] overflow-hidden rounded-[4px]">
        <Img photo={guide.image} alt="" sizes="120px" className="object-cover" />
      </span>
      <span>
        <span className="block font-mono text-[11px] font-semibold text-muted">
          {categoryTag(guide.category)} · {guide.minutes} MIN
        </span>
        <span className="mt-1.5 block text-[17px] leading-[1.3] font-bold">{guide.title}</span>
      </span>
    </Link>
  );
}
