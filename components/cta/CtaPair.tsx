import type { WhatsAppContext } from '@/lib/contact';
import { CallButton } from './CallButton';
import { WhatsAppButton } from './WhatsAppButton';

interface CtaPairProps {
  placement: string;
  context?: WhatsAppContext;
  waLabel?: string;
  /** Marks the hero CTA row so the mobile call bar can wait for it to scroll away. */
  hero?: boolean;
  className?: string;
}

/** Call (yellow) then WhatsApp (green), always in that order. */
export function CtaPair({ placement, context = {}, waLabel = 'WhatsApp us', hero = false, className = '' }: CtaPairProps) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`} {...(hero ? { 'data-hero-ctas': '' } : {})}>
      <CallButton placement={placement} service={context.service} area={context.area} />
      <WhatsAppButton placement={placement} context={context} label={waLabel} />
    </div>
  );
}
