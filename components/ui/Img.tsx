import type { StaticImageData } from 'next/image';
import { imgAttrs, type ImgOptions } from '@/lib/img';
import { PlainImg } from './PlainImg';

interface ImgProps extends ImgOptions {
  photo: { src: StaticImageData; alt: string };
  className?: string;
}

/** Server component: optimised responsive image with zero client JS. */
export function Img({ photo, className = '', ...options }: ImgProps) {
  return <PlainImg attrs={imgAttrs(photo, options)} className={className} />;
}
