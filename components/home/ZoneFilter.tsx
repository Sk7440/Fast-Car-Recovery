'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { AREAS, ZONES, type ZoneKey } from '@/lib/catalog';
import { useFlipFilter } from '@/components/motion/useFlipFilter';

type ZoneChoice = ZoneKey | 'all';

/** Home "All of Dubai" section: zone buttons filter the 21 priority-area tiles (Flip). */
export function ZoneFilter() {
  const gridRef = useRef<HTMLUListElement>(null);
  const { value: zone, change, warm } = useFlipFilter<ZoneChoice>('all', gridRef);
  const options: ReadonlyArray<{ key: ZoneChoice; label: string; count: number }> = [
    { key: 'all', label: 'All priority areas', count: AREAS.length },
    ...ZONES.map((z) => ({ key: z.key, label: z.label, count: AREAS.filter((a) => a.zone === z.key).length })),
  ];

  return (
    <div className="flex flex-wrap gap-[clamp(32px,5vw,72px)]">
      <div className="min-w-0 flex-[1_1_320px]">
        <div role="group" aria-label="Filter areas by zone" className="flex max-w-[420px] flex-col gap-1.5" onPointerEnter={warm} onFocus={warm}>
          {options.map((o) => {
            const on = zone === o.key;
            return (
              <button
                key={o.key}
                type="button"
                aria-pressed={on}
                aria-controls="zone-grid"
                onClick={() => void change(o.key)}
                className={`flex min-h-[52px] cursor-pointer items-center justify-between rounded-[6px] border-[1.5px] px-4 text-left font-bold ${
                  on ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink'
                }`}
              >
                <span>{o.label}</span>
                <span className="font-mono text-[13px] font-semibold">{o.count}</span>
              </button>
            );
          })}
        </div>
      </div>
      <ul id="zone-grid" ref={gridRef} className="m-0 grid min-w-0 flex-[1_1_520px] list-none auto-rows-min grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-2.5 p-0">
        {AREAS.map((area) => (
          <li key={area.slug} data-flip-id={area.slug} data-reveal hidden={zone !== 'all' && area.zone !== zone}>
            <Link
              href={`/areas/${area.slug}`}
              className="flex min-h-14 items-center justify-between gap-2 rounded-[6px] border border-line bg-concrete px-4 font-semibold text-ink no-underline transition-colors hover:border-ink"
            >
              <span>{area.name}</span>
              <span className="font-mono text-[11px] font-semibold text-muted">
                {ZONES.find((z) => z.key === area.zone)?.short.toUpperCase()}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
