import Link from 'next/link';
import type { ReactNode } from 'react';
import type { ServiceIcon } from '@/lib/catalog';
import type { WhatsAppContext } from '@/lib/contact';
import type { SitePhoto } from '@/lib/images';
import { CtaPair } from './CtaButtons';
import { Icon, type IconName } from './Icon';
import { Img } from './Img';

export const CONTAINER = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';

const SERVICE_ICON: Record<ServiceIcon, IconName> = {
  truck: 'truck',
  flatbed: 'flatbed',
  crash: 'crash',
  bike: 'bike',
  wrench: 'wrench',
  bolt: 'bolt',
  tyre: 'tyre',
  fuel: 'fuel',
  key: 'key',
  garage: 'garage',
};

export const serviceIconName = (icon: ServiceIcon): IconName => SERVICE_ICON[icon];

interface SectionProps {
  children: ReactNode;
  tone?: 'white' | 'zinc' | 'sky';
  id?: string;
  labelledBy?: string;
  className?: string;
  /** Inner container class; defaults to the 7xl container. */
  inner?: string;
}

const TONES = { white: 'bg-white', zinc: 'bg-zinc-50', sky: 'bg-[#eef6fc]' } as const;

export function Section({ children, tone = 'white', id, labelledBy, className = 'py-16 lg:py-24', inner = CONTAINER }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${id ? 'scroll-mt-24' : ''} ${TONES[tone]} ${className}`}>
      <div className={inner}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm font-semibold tracking-widest text-brand uppercase ${className}`}>{children}</p>;
}

interface HeadingProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  center?: boolean;
}

export function SectionHeading({ id, eyebrow, title, lead, className = 'max-w-2xl', center = false }: HeadingProps) {
  return (
    <div className={`${className} ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 id={id} className={`${eyebrow ? 'mt-2' : ''} text-3xl font-extrabold tracking-tight text-ink sm:text-4xl`}>
        {title}
      </h2>
      {lead ? <p className="mt-4 text-lg leading-relaxed text-zinc-600">{lead}</p> : null}
    </div>
  );
}

export function IconTile({ name, size = 'md', solid = false }: { name: IconName; size?: 'sm' | 'md' | 'lg'; solid?: boolean }) {
  const box = size === 'lg' ? 'h-14 w-14 rounded-2xl' : size === 'sm' ? 'h-10 w-10 rounded-xl' : 'h-12 w-12 rounded-xl';
  const tone = solid ? 'bg-brand text-white' : 'bg-brand-tint text-brand';
  return (
    <span className={`flex shrink-0 items-center justify-center ${box} ${tone}`}>
      <Icon name={name} size={size === 'lg' ? 28 : size === 'sm' ? 20 : 24} />
    </span>
  );
}

interface ServiceCardProps {
  href: string;
  icon: ServiceIcon;
  title: string;
  summary: string;
  featured?: boolean;
  compact?: boolean;
  headingLevel?: 'h2' | 'h3';
  cta?: string;
}

export function ServiceCard({ href, icon, title, summary, featured = false, compact = false, headingLevel = 'h3', cta = 'Learn more' }: ServiceCardProps) {
  const Heading = headingLevel;
  const shell = featured
    ? 'bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand-dark'
    : 'border border-zinc-200 bg-white hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg';
  return (
    <Link href={href} className={`group flex flex-col rounded-2xl p-6 transition-all ${shell}`}>
      <span
        className={`flex items-center justify-center rounded-xl ${compact ? 'h-11 w-11' : 'h-12 w-12'} ${featured ? 'bg-white/15 text-white' : 'bg-brand-tint text-brand'}`}
      >
        <Icon name={serviceIconName(icon)} size={compact ? 22 : 24} />
      </span>
      <Heading className={`${compact ? 'mt-4 text-base' : 'mt-5 text-lg'} font-bold ${featured ? 'text-white' : 'text-ink'}`}>{title}</Heading>
      <p className={`mt-2 flex-1 text-sm leading-relaxed ${featured ? 'text-white' : 'text-zinc-600'}`}>{summary}</p>
      <span className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${featured ? 'text-white' : 'text-brand'}`}>
        {cta}
        <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function AreaChip({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-brand hover:bg-brand-tint hover:text-brand"
    >
      <Icon name="pin" size={16} className="text-brand" />
      {label}
    </Link>
  );
}

interface PhotoProps {
  photo: SitePhoto;
  sizes: string;
  priority?: boolean;
  aspect?: string;
  className?: string;
  imgClassName?: string;
}

/** Rounded photo, as used in heroes. */
export function RoundedPhoto({ photo, sizes, priority = false, aspect = 'aspect-[4/3]', className = '', imgClassName = 'object-cover' }: PhotoProps) {
  return (
    <div className={`relative ${aspect} overflow-hidden rounded-2xl bg-zinc-100 shadow-xl ring-1 ring-zinc-900/5 ${className}`}>
      <Img photo={photo} sizes={sizes} priority={priority} quality={priority ? 60 : 75} className={imgClassName} />
    </div>
  );
}

/** Photo with an offset sky panel behind it and two orange corner accents. */
export function AccentPhoto({ photo, sizes, className = '' }: Omit<PhotoProps, 'priority'>) {
  return (
    <div className={`relative min-w-0 p-3 sm:p-4 ${className}`}>
      <div aria-hidden="true" className="absolute inset-3 translate-x-2 translate-y-2 rounded-[28px] border border-navy-ink/10 bg-sky-2 sm:inset-4" />
      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-zinc-100 shadow-xl ring-1 ring-zinc-900/5">
        <Img photo={photo} sizes={sizes} className="object-cover" />
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-16 w-16 rounded-tr-[24px] border-t-4 border-r-4 border-accent sm:top-4 sm:right-4" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-16 w-16 rounded-bl-[24px] border-b-4 border-l-4 border-accent sm:bottom-4 sm:left-4" />
    </div>
  );
}

interface CtaBandProps {
  title: string;
  lead: string;
  footnote?: string;
  context?: WhatsAppContext;
}

export function CtaBand({ title, lead, footnote, context }: CtaBandProps) {
  return (
    <section className="bg-brand" aria-labelledby="cta-band-h">
      <div className={`${CONTAINER} py-14 text-center lg:py-20`}>
        <h2 id="cta-band-h" className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white">{lead}</p>
        <CtaPair placement="cta-band" context={context} tone="white" className="mt-8 justify-center" />
        {footnote ? <p className="mt-6 text-sm font-medium text-white">{footnote}</p> : null}
      </div>
    </section>
  );
}

/** Small pill with a pulsing green dot, for "open now" style badges. */
export function LiveDot({ label = 'Open now' }: { label?: string }) {
  return (
    <span role="img" aria-label={label} className="relative flex h-2.5 w-2.5 shrink-0">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-60 motion-reduce:animate-none" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
    </span>
  );
}
