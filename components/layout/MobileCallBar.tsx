'use client';

import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { telHref, whatsappHref, WA_LINK_PROPS } from '@/lib/contact';
import { whatsappContextForPath } from '@/lib/route-context';

/**
 * Fixed mobile WhatsApp / Call bar (below lg). <main> carries matching bottom
 * padding, so the bar never covers content. WhatsApp pre-fills the service
 * or area of the current page.
 */
export function MobileCallBar() {
  const context = whatsappContextForPath(usePathname());
  return (
    <aside
      aria-label="Call or WhatsApp us"
      data-testid="mobile-callbar"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-zinc-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden"
    >
      <a
        href={whatsappHref(context)}
        {...WA_LINK_PROPS}
        data-track="whatsapp"
        data-placement="mobile-bar"
        data-service={context.service}
        data-area={context.area}
        className="flex min-h-[53px] items-center justify-center gap-2 bg-wa py-3.5 font-semibold text-white active:bg-wa-dark"
      >
        <Icon name="whatsapp" size={20} />
        WhatsApp
      </a>
      <a
        href={telHref()}
        data-track="call"
        data-placement="mobile-bar"
        className="flex min-h-[53px] items-center justify-center gap-2 bg-brand py-3.5 font-semibold text-white active:bg-brand-dark"
      >
        <Icon name="phone" size={20} />
        Call Now
      </a>
    </aside>
  );
}
