import { trackAttributes } from '@/lib/analytics';
import { WA_LINK_PROPS, whatsappHref, type WhatsAppContext } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';

export type WhatsAppVariant = 'hero' | 'header' | 'block' | 'inline';

interface WhatsAppButtonProps {
  placement: string;
  variant?: WhatsAppVariant;
  label?: string;
  context?: WhatsAppContext;
  /** Accessible name when the visible label is not specific enough. */
  ariaLabel?: string;
  className?: string;
}

const VARIANT_CLASS: Record<WhatsAppVariant, string> = {
  hero: 'btn btn-wa btn-hero',
  header: 'btn btn-wa text-[15px]',
  block: 'btn btn-wa w-full min-h-[52px]',
  inline: 'btn btn-wa min-h-12 text-sm px-3.5',
};

/** Always green, always after Call. Plain anchor; opens in a new tab. */
export function WhatsAppButton({
  placement,
  variant = 'hero',
  label = 'WhatsApp us',
  context = {},
  ariaLabel,
  className = '',
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappHref(context)}
      {...WA_LINK_PROPS}
      aria-label={ariaLabel}
      className={`${VARIANT_CLASS[variant]} ${className}`}
      {...trackAttributes('whatsapp', placement, { service: context.service, area: context.area })}
    >
      <Icon name="whatsapp" size={variant === 'inline' ? 18 : 20} />
      {label}
    </a>
  );
}
