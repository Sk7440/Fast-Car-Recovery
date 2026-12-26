import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { AREA_MENU, SERVICE_MENU, type NavLink } from '@/lib/catalog';
import { telHref, whatsappHref, WA_LINK_PROPS } from '@/lib/contact';

const DRAWER_ID = 'mobile-drawer';

const TOP_LINKS: readonly NavLink[] = [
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
            <Link prefetch={false} href={item.href} className="block rounded-lg px-3 py-2.5 text-[15px] text-zinc-700 hover:bg-brand-tint hover:text-brand-dark">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Menu button in the header. ChromeScript opens the panel below. */
export function MobileDrawerButton() {
  return (
    <button
      type="button"
      aria-expanded="false"
      aria-controls={DRAWER_ID}
      aria-label="Open menu"
      data-drawer-open=""
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink lg:hidden"
    >
      <Icon name="menu" size={24} />
    </button>
  );
}

/**
 * Modal drawer panel, server-rendered hidden at the root of <body> (the
 * sticky header's backdrop-filter would clip a fixed descendant). ChromeScript
 * traps focus, locks scroll, and closes on Escape, overlay or close button,
 * returning focus to the menu button. No React hydration ships for it.
 */
export function MobileDrawerPanel({ phoneDisplay }: { phoneDisplay: string }) {
  return (
    <div className="fixed inset-0 z-[60] lg:hidden" data-drawer="" hidden>
      <div aria-hidden="true" className="absolute inset-0 bg-ink/60" data-drawer-overlay="" />
      <div
        id={DRAWER_ID}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-drawer-title"
        className="absolute inset-y-0 right-0 flex w-[min(24rem,88vw)] flex-col overflow-y-auto bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3">
          <p id="mobile-drawer-title" className="text-base font-bold text-ink">
            Menu
          </p>
          <button
            type="button"
            aria-label="Close menu"
            data-drawer-close=""
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink"
          >
            <Icon name="close" size={22} />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-5">
          <Link prefetch={false} href="/" className="flex min-h-12 items-center border-b border-zinc-200 text-base font-semibold text-ink">
            Home
          </Link>
          <SubList title="Services" hub={{ href: '/services', label: 'All services' }} items={SERVICE_MENU} />
          <SubList title="Areas" hub={{ href: '/locations', label: 'All locations' }} items={AREA_MENU} />
          {TOP_LINKS.map((link) => (
            <Link prefetch={false} key={link.href} href={link.href} className="flex min-h-12 items-center border-b border-zinc-200 text-base font-semibold text-ink">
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
            href={whatsappHref()}
            {...WA_LINK_PROPS}
            data-track="whatsapp"
            data-placement="drawer"
            data-wa-context=""
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wa px-6 text-base font-semibold text-white hover:bg-wa-dark"
          >
            <Icon name="whatsapp" size={18} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}
