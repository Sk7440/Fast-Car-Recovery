import { trackAttributes } from '@/lib/analytics';
import { telHref } from '@/lib/contact';
import { site } from '@/lib/site';
import { Icon } from '@/components/ui/Icon';

export type CallVariant = 'hero' | 'header' | 'block' | 'dark' | 'bar';

interface CallButtonProps {
  placement: string;
  variant?: CallVariant;
  /** Defaults to "Call {phone}". */
  label?: string;
  service?: string;
  area?: string;
  className?: string;
}

const VARIANT_CLASS: Record<CallVariant, string> = {
  hero: 'btn btn-call btn-hero shadow-[inset_0_-3px_0_rgb(0_0_0/0.18)]',
  header: 'btn btn-call text-base',
  block: 'btn btn-call w-full min-h-14 text-lg',
  dark: 'btn btn-call-dark min-h-16 px-7 text-xl',
  bar: 'btn btn-call w-full min-h-14 text-lg',
};

/** Always yellow, always first. A plain tel: anchor that works without JS. */
export function CallButton({
  placement,
  variant = 'hero',
  label,
  service,
  area,
  className = '',
}: CallButtonProps) {
  return (
    <a
      href={telHref()}
      className={`${VARIANT_CLASS[variant]} ${className}`}
      {...trackAttributes('call', placement, { service, area })}
    >
      <Icon name="phone" size={variant === 'header' ? 18 : 22} />
      {label ?? `Call ${site.phone.display}`}
    </a>
  );
}
