import { telHref, whatsappHref, WA_LINK_PROPS, type WhatsAppContext } from '@/lib/contact';
import { SITE_PUBLIC as site } from '@/lib/site-public';
import { Icon } from './Icon';

const SHAPE =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold whitespace-nowrap shadow-sm transition-all hover:shadow-md active:translate-y-px';

const CALL_TONES = {
  brand: 'bg-brand text-white hover:bg-brand-dark',
  white: 'bg-white text-brand hover:bg-zinc-100',
} as const;

interface CallButtonProps {
  placement: string;
  tone?: keyof typeof CALL_TONES;
  /** Show the number in the label ("Call 050 …") instead of "Call Now". */
  showNumber?: boolean;
  className?: string;
}

export function CallButton({ placement, tone = 'brand', showNumber = true, className = '' }: CallButtonProps) {
  return (
    <a
      href={telHref()}
      data-track="call"
      data-placement={placement}
      className={`${SHAPE} ${CALL_TONES[tone]} ${className}`}
    >
      <Icon name="phone" size={18} className="shrink-0" />
      <span>{showNumber ? `Call ${site.phone.display}` : 'Call Now'}</span>
    </a>
  );
}

interface WhatsAppButtonProps {
  placement: string;
  context?: WhatsAppContext;
  label?: string;
  className?: string;
}

/** Solid WhatsApp button. #15803d on white text passes WCAG AA (the reference green does not). */
export function WhatsAppButton({ placement, context, label = 'WhatsApp Us', className = '' }: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappHref(context)}
      {...WA_LINK_PROPS}
      data-track="whatsapp"
      data-placement={placement}
      data-service={context?.service}
      data-area={context?.area}
      className={`${SHAPE} bg-wa text-white hover:bg-wa-dark ${className}`}
    >
      <Icon name="whatsapp" size={18} className="shrink-0" />
      <span>{label}</span>
    </a>
  );
}

interface CtaPairProps {
  placement: string;
  context?: WhatsAppContext;
  tone?: keyof typeof CALL_TONES;
  className?: string;
}

export function CtaPair({ placement, context, tone = 'brand', className = '' }: CtaPairProps) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <CallButton placement={placement} tone={tone} />
      <WhatsAppButton placement={placement} context={context} />
    </div>
  );
}
