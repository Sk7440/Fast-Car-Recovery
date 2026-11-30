'use client';

import type { ImgAttrs } from '@/lib/img';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { PlainImg } from '@/components/ui/PlainImg';

export interface ServiceIndexItem {
  slug: string;
  name: string;
  summary: string;
  photo: { attrs: ImgAttrs; caption: string };
}

/** "Seven jobs. One number." Rows link to each service; hover or focus swaps the photo. */
export function ServiceIndex({ items }: { items: readonly ServiceIndexItem[] }) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];

  return (
    <div className="flex flex-wrap gap-[clamp(32px,5vw,72px)]">
      <ul className="m-0 min-w-0 flex-[1_1_560px] list-none border-t-2 border-ink p-0">
        {items.map((item, i) => (
          <li key={item.slug} data-reveal className="border-b border-line">
            <Link
              href={`/services/${item.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`grid grid-cols-[48px_1fr_28px] items-center gap-4 px-2 py-5 text-ink no-underline transition-colors hover:bg-concrete focus-visible:bg-concrete ${
                active === i ? 'desk:bg-concrete' : ''
              }`}
            >
              <span className="font-mono text-[13px] font-semibold text-muted">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block font-display text-[clamp(22px,2.2vw,30px)] leading-[1.05] font-extrabold uppercase [font-stretch:80%]">
                  {item.name}
                </span>
                <span className="mt-1.5 block text-[15px] text-muted">{item.summary}</span>
              </span>
              <Icon name="arrow" size={24} />
            </Link>
          </li>
        ))}
      </ul>
      <figure className="m-0 hidden min-w-0 flex-[1_1_400px] flex-col gap-3 self-stretch desk:flex" aria-hidden="true">
        <div className="relative min-h-[520px] flex-1 overflow-hidden rounded-[6px] bg-ink">
          <PlainImg key={current.slug} attrs={current.photo.attrs} className="fade-in object-cover" />
        </div>
        <figcaption className="font-mono text-xs font-semibold tracking-[0.05em] text-muted">{current.photo.caption}</figcaption>
      </figure>
    </div>
  );
}
