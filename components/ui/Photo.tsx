import type { ReactNode } from 'react';
import type { SitePhoto } from '@/lib/images';
import { Img } from './Img';

interface PhotoProps {
  photo: SitePhoto;
  /** CSS aspect-ratio for the frame, e.g. "4/3". The image covers it. */
  ratio: string;
  sizes: string;
  caption?: boolean;
  captionTone?: 'light' | 'dark';
  /** LCP image: preloaded with high fetch priority. */
  preload?: boolean;
  className?: string;
  imageClassName?: string;
  children?: ReactNode;
}

/** A photo in a fixed-ratio frame (zero layout shift) with a mono job-sheet caption. */
export function Photo({
  photo,
  ratio,
  sizes,
  caption = true,
  captionTone = 'light',
  preload = false,
  className = '',
  imageClassName = '',
  children,
}: PhotoProps) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="relative overflow-hidden rounded-[6px] bg-ink" style={{ aspectRatio: ratio }}>
        <Img photo={photo} sizes={sizes} priority={preload} className={`object-cover ${imageClassName}`} />
        {children}
      </div>
      {caption && photo.caption && (
        <figcaption
          className={`mt-2.5 font-mono text-xs font-semibold tracking-[0.05em] ${
            captionTone === 'dark' ? 'text-fog' : 'text-muted'
          }`}
        >
          {photo.caption}
        </figcaption>
      )}
    </figure>
  );
}
