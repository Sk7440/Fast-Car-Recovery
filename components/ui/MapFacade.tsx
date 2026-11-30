'use client';

import { useState } from 'react';
import { Icon } from './Icon';

interface MapFacadeProps {
  /** Google Maps search query: the address, or "Dubai" for a service-area business. */
  query: string;
  /** Visible text alternative under the map. */
  label: string;
  serviceArea: boolean;
}

/**
 * Click-to-load map. Nothing from Google loads until the user asks for it.
 * A service-area business shows Dubai as a whole, never a pin.
 */
export function MapFacade({ query, label, serviceArea }: MapFacadeProps) {
  const [loaded, setLoaded] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${serviceArea ? 10 : 15}&output=embed`;
  const external = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

  return (
    <div className="flex flex-col gap-3">
      <div className="map-grid relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-[8px] border border-line">
        {loaded ? (
          <iframe
            title={serviceArea ? 'Map of Dubai, the area we cover' : `Map of ${label}`}
            src={src}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-[8px] bg-white px-6 py-5 text-center shadow-[0_8px_24px_rgb(18_20_23/0.12)]">
            <Icon name="pin" size={32} />
            <p className="m-0 font-bold">{label}</p>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="inline-flex min-h-12 cursor-pointer items-center rounded-[6px] border-[1.5px] border-ink bg-white px-4 text-[15px] font-bold text-ink"
            >
              Load map
            </button>
            <p className="m-0 max-w-[260px] text-xs text-muted">Loads Google Maps, which may set its own cookies.</p>
          </div>
        )}
      </div>
      <a href={external} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-fit items-center gap-2 font-bold text-ink">
        Open in Google Maps
        <Icon name="arrow" size={18} />
      </a>
    </div>
  );
}
