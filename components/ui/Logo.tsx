import Link from 'next/link';
import { site } from '@/lib/site';

interface LogoProps {
  tone?: 'light' | 'dark';
  /** Classes for the image; set the height, width follows the aspect ratio. */
  imageClassName?: string;
  className?: string;
}

/** Home link with the logo. Paths come from site.brand so a new logo is a one-file change. */
export function Logo({ tone = 'light', imageClassName = 'h-10', className = '' }: LogoProps) {
  const { width, height } = site.brand.logoSize;
  const src = tone === 'dark' ? site.brand.logoOnDark : site.brand.logo;
  return (
    <Link href="/" aria-label={`${site.name} home`} className={`inline-flex min-h-11 items-center ${className}`}>
      {/* SVG: nothing to optimise, so a plain img avoids shipping the image component. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={site.name}
        width={width}
        height={height}
        decoding="async"
        fetchPriority="low"
        // The footer logo must not be preloaded alongside the LCP photo.
        loading={tone === 'dark' ? 'lazy' : undefined}
        className={`block w-auto ${imageClassName}`}
      />
    </Link>
  );
}
