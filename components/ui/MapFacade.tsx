'use client';

import { useState } from 'react';
import { Icon } from './Icon';

interface MapFacadeProps {
  /** Google Maps search query: "Dubai" for a service-area business. */
  query: string;
  title: string;
  note: string;
}

/**
 * Click-to-load map card. Nothing from Google loads until the visitor asks.
 * A service-area business shows the whole of Dubai, never a pin.
 */
export function MapFacade({ query, title, note }: MapFacadeProps) {
  const [loaded, setLoaded] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=10&output=embed`;
  const external = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  if (loaded) {
    return (
      <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
        <iframe
          title={`Map of ${query}, the area we cover`}
          src={src}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 size-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="map-backdrop relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 p-6 shadow-sm">
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
          Service area: {query}
        </span>
      </div>
      <div className="relative z-10 my-auto py-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/30">
          <Icon name="map" size={28} />
        </span>
        <h3 className="mt-3 text-base font-bold text-ink">{title}</h3>
        <p className="mx-auto mt-1 max-w-xs text-sm text-zinc-600">{note}</p>
        <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-zinc-600">Loading the map connects to Google Maps, which may set its own cookies.</p>
      </div>
      <div className="relative z-10 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800"
        >
          <Icon name="map" size={16} />
          Load Interactive Map
        </button>
        <a
          href={external}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:border-brand hover:text-brand"
        >
          Open in Maps App
          <Icon name="arrow" size={16} />
        </a>
      </div>
    </div>
  );
}
