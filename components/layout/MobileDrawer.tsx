'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '@/components/ui/Icon';
import { AREA_MENU, SERVICE_MENU, type NavLink } from '@/lib/catalog';
import { telHref, whatsappHref, WA_LINK_PROPS } from '@/lib/contact';
import { whatsappContextForPath } from '@/lib/route-context';

const FOCUSABLE = 'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
const DRAWER_ID = 'mobile-drawer';

const TOP_LINKS: readonly NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

function SubList({ title, hub, items }: { title: string; hub: NavLink; items: readonly NavLink[] }) {
  return (
    <details className="group border-b border-zinc-200">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between py-3 text-base font-semibold text-ink">
        {title}
        <Icon name="chevron-down" size={18} className="text-brand transition-transform group-open:rotate-180" />
      </summary>
      <ul className="grid gap-1 pb-3">
        {[hub, ...items].map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="block rounded-lg px-3 py-2.5 text-[15px] text-zinc-700 hover:bg-brand-tint hover:text-brand">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/**
 * Menu button plus a modal drawer: focus trapped, Escape and the overlay
 * close it, focus returns to the button, background scroll locked.
 */
export function MobileDrawer({ phoneDisplay }: { phoneDisplay: string }) {
  const pathname = usePathname();
  // Remember the page the drawer opened on; navigating closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const isOpen = openedAt !== null && openedAt === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  const close = useCallback(() => {
    setOpenedAt(null);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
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
      html.style.overflow = previousOverflow;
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
        onClick={() => setOpenedAt(pathname)}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink lg:hidden"
      >
        <Icon name="menu" size={24} />
      </button>

      {/*
        Portalled to <body>: the sticky header uses backdrop-filter, which makes
        it the containing block for fixed descendants. Rendered inside it, the
        drawer was clipped to the header strip on mobile.
      */}
      {isOpen &&
        createPortal(
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div aria-hidden="true" className="absolute inset-0 bg-ink/60" onClick={close} />
          <div
            ref={panelRef}
            id={DRAWER_ID}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="absolute inset-y-0 right-0 flex w-[min(24rem,88vw)] flex-col overflow-y-auto bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3">
              <p id={titleId} className="text-base font-bold text-ink">
                Menu
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink"
              >
                <Icon name="close" size={22} />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 px-5">
              <Link href="/" className="flex min-h-12 items-center border-b border-zinc-200 text-base font-semibold text-ink">
                Home
              </Link>
              <SubList title="Services" hub={{ href: '/services', label: 'All services' }} items={SERVICE_MENU} />
              <SubList title="Areas" hub={{ href: '/locations', label: 'All locations' }} items={AREA_MENU} />
              {TOP_LINKS.slice(1).map((link) => (
                <Link key={link.href} href={link.href} className="flex min-h-12 items-center border-b border-zinc-200 text-base font-semibold text-ink">
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="grid gap-3 border-t border-zinc-200 p-5">
              <a
                href={telHref()}
                data-track="call"
                data-placement="drawer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-base font-semibold text-white hover:bg-brand-dark"
              >
                <Icon name="phone" size={18} />
                Call {phoneDisplay}
              </a>
              <a
                href={whatsappHref(whatsappContextForPath(pathname))}
                {...WA_LINK_PROPS}
                data-track="whatsapp"
                data-placement="drawer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wa px-6 text-base font-semibold text-white hover:bg-wa-dark"
              >
                <Icon name="whatsapp" size={18} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
