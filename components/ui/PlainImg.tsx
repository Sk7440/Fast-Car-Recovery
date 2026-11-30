import type { ImgAttrs } from '@/lib/img';

/** Plain <img> from precomputed getImageProps attributes. Safe in client components. */
export function PlainImg({ attrs, className = '', draggable }: { attrs: ImgAttrs; className?: string; draggable?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- attrs come from getImageProps and include alt
  return <img {...attrs} draggable={draggable} className={className} />;
}
