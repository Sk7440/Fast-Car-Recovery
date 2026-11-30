'use client';

import type { ImgAttrs } from '@/lib/img';
import { PlainImg } from '@/components/ui/PlainImg';
import { useState } from 'react';

export interface GalleryPhoto {
  attrs: ImgAttrs;
  thumb: ImgAttrs;
  alt: string;
  caption: string;
}

/** "White Isuzu, yellow deck": main photo plus four thumbnail buttons. */
export function TruckGallery({ photos }: { photos: readonly GalleryPhoto[] }) {
  const [index, setIndex] = useState(0);
  const main = photos[index] ?? photos[0];

  return (
    <div>
      <figure className="m-0">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-asphalt">
          <PlainImg key={main.caption} attrs={main.attrs} className="fade-in object-cover" />
        </div>
        <figcaption className="mt-2.5 font-mono text-xs font-semibold tracking-[0.05em] text-fog" aria-live="polite">
          {main.caption}
        </figcaption>
      </figure>
      <div role="group" aria-label="Choose a photo" className="mt-4 grid grid-cols-4 gap-2.5">
        {photos.map((photo, i) => (
          <button
            key={photo.caption}
            type="button"
            aria-pressed={i === index}
            aria-label={`Show photo: ${photo.alt}`}
            onClick={() => setIndex(i)}
            className={`relative aspect-square cursor-pointer overflow-hidden rounded-[6px] border-[3px] bg-asphalt p-0 ${
              i === index ? 'border-signal' : 'border-transparent'
            }`}
          >
            <PlainImg attrs={photo.thumb} className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
