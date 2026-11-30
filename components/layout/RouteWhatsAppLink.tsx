'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { trackAttributes } from '@/lib/analytics';
import { WA_LINK_PROPS, whatsappHref } from '@/lib/contact';
import { whatsappContextForPath } from '@/lib/route-context';

interface RouteWhatsAppLinkProps {
  placement: string;
  className?: string;
  children: ReactNode;
}

/**
 * WhatsApp link for layout chrome (top bar, header, drawer, call bar).
 * The message picks up the service or area from the current route. Pages are
 * prerendered, so the contextual href is already in the server HTML.
 */
export function RouteWhatsAppLink({ placement, className, children }: RouteWhatsAppLinkProps) {
  const context = whatsappContextForPath(usePathname());
  return (
    <a
      href={whatsappHref(context)}
      {...WA_LINK_PROPS}
      className={className}
      {...trackAttributes('whatsapp', placement, { service: context.service, area: context.area })}
    >
      {children}
    </a>
  );
}
