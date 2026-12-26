import { getImageProps, type StaticImageData } from 'next/image';
import { preload } from 'react-dom';

/**
 * Server-side image props. `getImageProps` gives the same optimised srcset,
 * sizes, AVIF/WebP and blur placeholder as <Image>, but renders as a plain
 * <img>, so no image component JavaScript ships to the browser. Client
 * components receive these attributes as serialisable props.
 */
export type ImgAttrs = ReturnType<typeof getImageProps>['props'];

export interface ImgOptions {
  sizes: string;
  /** Cover a positioned parent (default) instead of intrinsic size. */
  fill?: boolean;
  /** The LCP image: eager, high priority and preloaded in <head>. */
  priority?: boolean;
  eager?: boolean;
  blur?: boolean;
  /** Override the photo's alt, e.g. "" when the image is decorative here. */
  alt?: string;
  /** Must be listed in images.qualities (next.config.ts). */
  quality?: 20 | 30 | 40 | 50 | 60 | 75;
}

export function imgAttrs(photo: { src: StaticImageData; alt: string }, options: ImgOptions): ImgAttrs {
  const { props } = getImageProps({
    src: photo.src,
    alt: options.alt ?? photo.alt,
    sizes: options.sizes,
    fill: options.fill ?? true,
    // No blur placeholders: every photo sits in an aspect-ratio box (no CLS),
    // and each blur data URL costs ~600 bytes in HTML and again in RSC.
    placeholder: 'empty',
    loading: options.priority || options.eager ? 'eager' : 'lazy',
    fetchPriority: options.priority ? 'high' : undefined,
    quality: options.quality ?? 75,
  });
  // Trim the srcset ladder: 9 widths per photo, repeated in HTML and RSC,
  // is ~1KB per image. 640 is the mobile LCP step (~380px slot at DPR
  // 1.75 needs 665px; 640 is visually identical and ~17% fewer bytes
  // than 720). 1920 dropped: sources are <=1400px wide.
  if (props.srcSet) {
    const keep = new Set(options.priority ? [480, 640, 1080, 1440] : [480, 720, 1080]);
    props.srcSet = props.srcSet
      .split(', ')
      .filter((entry) => keep.has(Number(entry.split(' ').pop()?.replace('w', ''))))
      .join(', ');
  }
  if (options.priority && props.srcSet) {
    preload(props.src, { as: 'image', imageSrcSet: props.srcSet, imageSizes: props.sizes, fetchPriority: 'high' });
  }
  return props;
}
