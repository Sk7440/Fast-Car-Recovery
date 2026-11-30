'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/lib/catalog';
import { telHref } from '@/lib/contact';
import { trackAttributes } from '@/lib/analytics';
import { Icon } from '@/components/ui/Icon';
import { RouteWhatsAppLink } from './RouteWhatsAppLink';
import { isActivePath } from './NavLinks';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

const DRAWER_ID = 'mobile-drawer';
const LINKS = [{ href: '/', label: 'Home' }, ...NAV_ITEMS] as const;

interface MobileDrawerProps {
  phoneDisplay: string;
}

/**
 * Menu button plus a modal drawer: focus trapped, Escape closes, focus
 * returns, background scroll locked without a jump. Slide and fade are CSS
 * keyframes (off under reduced motion) — Motion would add ~50 KB to every page.
 */
export function MobileDrawer({ phoneDisplay }: MobileDrawerProps) {
  const pathname = usePathname();
  // Remember where the drawer was opened; navigating anywhere unmounts it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);
  const mounted = openedAt !== null && openedAt === pathname;
  const isOpen = mounted && !closing;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const finishClose = useCallback(() => {
    setOpenedAt(null);
    setClosing(false);
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const previous = { overflow: html.style.overflow, gutter: html.style.scrollbarGutter };
    // Keep a classic scrollbar's space while locked so the page doesn't jump
    // sideways. Overlay scrollbars (most phones) take no space, so skip it.
    if (window.innerWidth > html.clientWidth) html.style.scrollbarGutter = 'stable';
    html.style.overflow = 'hidden';

    const frame = requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !panelRef.current.contains(active);
      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      html.style.overflow = previous.overflow;
      html.style.scrollbarGutter = previous.gutter;
    };
  }, [isOpen, close]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={DRAWER_ID}
        aria-label="Open menu"
        onClick={() => {
          setClosing(false);
          setOpenedAt(pathname);
        }}
        className="inline-flex size-12 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-ink bg-white text-ink lg:hidden"
      >
        <Icon name="menu" size={22} />
      </button>

      {mounted && (
        <div className="drawer fixed inset-0 z-[var(--z-drawer)] lg:hidden" data-state={closing ? 'closing' : 'open'}>
          <div aria-hidden="true" className="drawer-overlay absolute inset-0 bg-ink/60" onClick={close} />
          <div
            ref={panelRef}
            id={DRAWER_ID}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onAnimationEnd={(event) => {
              if (closing && event.target === event.currentTarget) finishClose();
            }}
            className="drawer-panel absolute inset-y-0 right-0 flex w-[min(360px,88vw)] flex-col overflow-y-auto bg-white px-4 pt-3 pb-[calc(20px+env(safe-area-inset-bottom))] shadow-2xl"
          >
            <div className="flex min-h-14 items-center justify-between border-b-2 border-ink pb-3">
              <p id={titleId} className="label text-muted">
                Menu
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-[6px] border-[1.5px] border-ink bg-white text-ink"
              >
                <Icon name="close" size={22} />
              </button>
            </div>

            <nav aria-label="Mobile">
              <ul className="m-0 list-none p-0">
                {LINKS.map((link) => {
                  const active = link.href === '/' ? pathname === '/' : isActivePath(pathname, link.href);
                  return (
                    <li key={link.href} className="border-b border-line last:border-b-0">
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={active ? 'page' : undefined}
                        className="flex min-h-14 items-center justify-between font-display text-[22px] font-extrabold uppercase text-ink no-underline [font-stretch:78%]"
                      >
                        {link.label}
                        {active && <span aria-hidden="true" className="size-2.5 rounded-full bg-signal ring-2 ring-ink" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto flex flex-col gap-2.5 pt-6">
              <a href={telHref()} className="btn btn-call min-h-14 text-lg" {...trackAttributes('call', 'drawer')}>
                <Icon name="phone" />
                Call {phoneDisplay}
              </a>
              <RouteWhatsAppLink placement="drawer" className="btn btn-wa min-h-[52px]">
                <Icon name="whatsapp" />
                WhatsApp us
              </RouteWhatsAppLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
