'use client';

import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { telHref, whatsappHref, WA_LINK_PROPS } from '@/lib/contact';
import { whatsappContextForPath } from '@/lib/route-context';

/** Header Call (blue) and WhatsApp (outlined) buttons; icon-only below sm. */
export function HeaderCtas() {
  const pathname = usePathname();
  const context = whatsappContextForPath(pathname);
  return (
    <>
      <a
        href={telHref()}
        data-track="call"
        data-placement="header"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition-colors hover:bg-blue-700 sm:h-10 sm:w-auto sm:gap-2 sm:px-4"
      >
        <Icon name="phone" size={18} />
        <span className="sr-only text-sm font-semibold sm:not-sr-only">Call Now</span>
      </a>
      <a
        href={whatsappHref(context)}
        {...WA_LINK_PROPS}
        data-track="whatsapp"
        data-placement="header"
        data-service={context.service}
        data-area={context.area}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-wa-brand bg-white text-wa-text transition-colors hover:bg-[#f0fff4] sm:h-10 sm:w-auto sm:gap-2 sm:px-4"
      >
        <Icon name="whatsapp" size={18} />
        <span className="sr-only text-sm font-semibold sm:not-sr-only">WhatsApp Us</span>
      </a>
    </>
  );
}
