'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { AREAS, ZONES, type ZoneKey } from '@/lib/catalog';
import { WA_LINK_PROPS, whatsappHref } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';
import { useFlipFilter } from '@/components/motion/useFlipFilter';

type ZoneChoice = ZoneKey | 'all';

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * Areas hub search + zone filter. Every row is in the server HTML; filtering
 * only hides rows. A search that matches no priority area never dead-ends.
 */
export function AreaFinder({ alsoCovered }: { alsoCovered: readonly string[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const { value: zone, change, warm } = useFlipFilter<ZoneChoice>('all', listRef);
  const [query, setQuery] = useState('');
  const ids = useId();
  const q = normalise(query);

  const visible = AREAS.filter(
    (a) => (zone === 'all' || a.zone === zone) && (!q || normalise(a.name).includes(q) || a.slug.includes(q.replace(/ /g, '-'))),
  );
  const coveredMatch = q ? alsoCovered.find((place) => normalise(place).includes(q)) : undefined;
  const zones: ReadonlyArray<{ key: ZoneChoice; label: string }> = [{ key: 'all', label: 'All zones' }, ...ZONES];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[520px] flex-[1_1_360px]">
          <label htmlFor={`${ids}-q`} className="mb-2 block font-bold">
            Find your area
          </label>
          <div className="relative">
            <Icon name="search" className="pointer-events-none absolute top-[17px] left-4 text-muted" />
            <input
              id={`${ids}-q`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type an area, e.g. Marina"
              autoComplete="off"
              className="min-h-[54px] w-full rounded-[6px] border-[1.5px] border-ink bg-white pr-4 pl-12 text-[17px] text-ink"
            />
          </div>
        </div>
        <p role="status" className="m-0 font-mono text-[13px] font-semibold text-muted">
          SHOWING {visible.length} OF {AREAS.length} PRIORITY AREAS
        </p>
      </div>

      <div role="group" aria-label="Filter by zone" className="mb-7 flex flex-wrap gap-2" onPointerEnter={warm} onFocus={warm}>
        {zones.map((z) => {
          const on = zone === z.key;
          return (
            <button
              key={z.key}
              type="button"
              aria-pressed={on}
              aria-controls={`${ids}-list`}
              onClick={() => void change(z.key)}
              className={`min-h-12 cursor-pointer rounded-full border-[1.5px] px-4 text-[15px] font-semibold ${
                on ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink'
              }`}
            >
              {z.label}
            </button>
          );
        })}
      </div>

      <ul id={`${ids}-list`} ref={listRef} className="m-0 list-none overflow-hidden rounded-[8px] border border-line bg-white p-0" hidden={visible.length === 0}>
        {AREAS.map((area, i) => {
          const shown = visible.includes(area);
          const zoneLabel = ZONES.find((z) => z.key === area.zone)?.label.toUpperCase();
          return (
            <li
              key={area.slug}
              data-flip-id={area.slug}
              data-reveal
              hidden={!shown}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-[#EAE7E0] px-5 py-4 transition-colors hover:bg-[#FFFDF5]"
            >
              <span className="flex-[0_0_40px] font-mono text-[13px] font-semibold text-muted">{String(i + 1).padStart(2, '0')}</span>
              <Link href={`/areas/${area.slug}`} className="min-w-0 flex-[1_1_220px] text-ink no-underline">
                <span className="block font-display text-2xl leading-[1.05] font-extrabold uppercase [font-stretch:80%]">{area.name}</span>
                <span className="mt-1 block font-mono text-[11px] font-semibold tracking-[0.06em] text-muted">{zoneLabel}</span>
              </Link>
              <span className="flex flex-wrap gap-2">
                <a
                  href={whatsappHref({ area: area.name })}
                  {...WA_LINK_PROPS}
                  aria-label={`WhatsApp from here: ${area.name}`}
                  data-track="whatsapp"
                  data-placement="areas_list"
                  data-area={area.name}
                  className="btn btn-wa min-h-12 px-3.5 text-sm"
                >
                  <Icon name="whatsapp" size={18} />
                  WhatsApp from here
                </a>
                <Link href={`/areas/${area.slug}`} aria-label={`Area page: ${area.name}`} className="btn min-h-12 border-[1.5px] border-ink px-3.5 text-sm font-bold text-ink">
                  Area page
                  <Icon name="arrow" size={16} />
                </Link>
              </span>
            </li>
          );
        })}
      </ul>

      {visible.length === 0 && (
        <div className="rounded-[8px] border border-line bg-white p-7" data-testid="area-fallback">
          <p className="h-display m-0 text-2xl [font-stretch:80%]">
            {coveredMatch ? `Yes, we cover ${coveredMatch}` : 'We cover all of Dubai'}
          </p>
          <p className="mt-2 mb-4 text-muted">
            {coveredMatch
              ? 'It isn’t one of our priority area pages, but the truck comes to you all the same.'
              : `“${query.trim()}” isn’t one of our priority area pages. We cover all of Dubai — send us your location on WhatsApp.`}
          </p>
          <a
            href={whatsappHref({ area: coveredMatch ?? query.trim() })}
            {...WA_LINK_PROPS}
            data-track="whatsapp"
            data-placement="areas_search_fallback"
            className="btn btn-wa min-h-[52px] px-5"
          >
            <Icon name="whatsapp" />
            Send my location on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
