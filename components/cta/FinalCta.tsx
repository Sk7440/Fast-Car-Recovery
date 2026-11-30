import type { WhatsAppContext } from '@/lib/contact';
import { Chevron } from '@/components/ui/Chevron';
import { CallButton } from './CallButton';
import { WhatsAppButton } from './WhatsAppButton';

interface FinalCtaProps {
  heading?: string;
  context?: WhatsAppContext;
  placement?: string;
}

/** The yellow closing band with the looping chevron marquee. */
export function FinalCta({ heading = 'Stuck right now?', context = {}, placement = 'final_cta' }: FinalCtaProps) {
  return (
    <section aria-labelledby="final-cta-h" className="on-signal bg-signal">
      <Chevron height={14} drift />
      <div className="container-site flex flex-wrap items-center justify-between gap-8 py-[clamp(48px,6vw,88px)]">
        <h2 id="final-cta-h" className="h-display m-0 text-[clamp(44px,6vw,88px)] text-ink">
          {heading}
        </h2>
        <div className="flex flex-wrap gap-3">
          <CallButton placement={placement} variant="dark" service={context.service} area={context.area} />
          <WhatsAppButton placement={placement} context={context} className="min-h-16 px-6 text-lg" />
        </div>
      </div>
    </section>
  );
}
