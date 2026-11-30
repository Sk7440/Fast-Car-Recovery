'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { trackAttributes } from '@/lib/analytics';
import { telHref } from '@/lib/contact';
import { routeContext } from '@/lib/route-context';
import { Icon } from '@/components/ui/Icon';
import { RouteWhatsAppLink } from './RouteWhatsAppLink';

/** Pages mark their hero CTA row with this attribute. */
export const HERO_CTA_ATTR = 'data-hero-ctas';

/**
 * Fixed mobile Call / WhatsApp bar. Always in the DOM and the tab order.
 * On pages with a hero CTA row it slides up once that row leaves the viewport;
 * elsewhere it is visible immediately.
 */
export function MobileCallBar() {
  const pathname = usePathname();
  // Keyed by path so a stale "hero visible" never hides the bar on the next page.
  const [heroOnScreen, setHeroOnScreen] = useState<{ path: string; visible: boolean } | null>(null);
  const heroVisible = heroOnScreen?.path === pathname && heroOnScreen.visible;
  const { service, area } = routeContext(pathname);

  useEffect(() => {
    const hero = document.querySelector(`[${HERO_CTA_ATTR}]`);
    if (!hero || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) =>
      setHeroOnScreen({ path: pathname, visible: entry.isIntersecting }),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <aside
      aria-label="Call or WhatsApp dispatch"
      className="callbar fixed inset-x-0 bottom-0 z-[var(--z-callbar)] grid grid-cols-[1.25fr_1fr] gap-2 border-t-[3px] border-signal bg-ink px-2 pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] desk:hidden"
      data-hidden={heroOnScreen?.path === pathname ? String(heroVisible) : 'auto'}
      data-testid="mobile-callbar"
    >
      <a
        href={telHref()}
        className="btn btn-call min-h-14 text-lg"
        {...trackAttributes('call', 'mobile_bar', { service: service?.waPhrase, area: area?.name })}
      >
        <Icon name="phone" />
        Call now
      </a>
      <RouteWhatsAppLink placement="mobile_bar" className="btn btn-wa min-h-14 text-[17px]">
        <Icon name="whatsapp" />
        WhatsApp
      </RouteWhatsAppLink>
    </aside>
  );
}
