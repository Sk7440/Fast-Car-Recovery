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
  quality?: 40 | 50 | 60 | 75;
}

export function imgAttrs(photo: { src: StaticImageData; alt: string }, options: ImgOptions): ImgAttrs {
  const { props } = getImageProps({
    src: photo.src,
    alt: options.alt ?? photo.alt,
    sizes: options.sizes,
    fill: options.fill ?? true,
    placeholder: options.blur === false ? 'empty' : 'blur',
    loading: options.priority || options.eager ? 'eager' : 'lazy',
    fetchPriority: options.priority ? 'high' : undefined,
    quality: options.quality ?? 75,
  });
  if (options.priority && props.srcSet) {
    preload(props.src, { as: 'image', imageSrcSet: props.srcSet, imageSizes: props.sizes, fetchPriority: 'high' });
  }
  return props;
}
