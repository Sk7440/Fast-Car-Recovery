'use client';

import { Children, isValidElement, useRef, type ReactNode } from 'react';
import { useFlipFilter } from '@/components/motion/useFlipFilter';

interface GuideFilterProps {
  categories: ReadonlyArray<{ key: string; label: string }>;
  /** Server-rendered cards; each child must carry a data-category prop. */
  children: ReactNode;
}

/** Client-side topic filter over server-rendered guide cards. */
export function GuideFilter({ categories, children }: GuideFilterProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const { value: current, change, warm } = useFlipFilter<string>('all', listRef);
  const options = [{ key: 'all', label: 'All topics' }, ...categories];

  return (
    <>
      <div role="group" aria-label="Filter guides by topic" className="mb-7 flex flex-wrap gap-2" onPointerEnter={warm} onFocus={warm}>
        {options.map((o) => {
          const on = current === o.key;
          return (
            <button
              key={o.key}
              type="button"
              aria-pressed={on}
              aria-controls="guide-list"
              onClick={() => void change(o.key)}
              className={`min-h-12 cursor-pointer rounded-full border-[1.5px] px-4 text-[15px] font-semibold ${
                on ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink'
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <ul id="guide-list" ref={listRef} className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-5 p-0">
        {Children.map(children, (child) => {
          if (!isValidElement<{ 'data-category'?: string; 'data-slug'?: string }>(child)) return null;
          const category = child.props['data-category'];
          return (
            <li data-flip-id={child.props['data-slug']} hidden={current !== 'all' && category !== current}>
              {child}
            </li>
          );
        })}
      </ul>
    </>
  );
}
