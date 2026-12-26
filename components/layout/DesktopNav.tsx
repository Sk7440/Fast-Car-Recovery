import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { AREA_MENU, SERVICE_MENU, type NavLink } from '@/lib/catalog';

const LINK = 'text-sm font-medium text-zinc-700 transition-colors hover:text-brand';

interface MenuProps {
  id: string;
  label: string;
  href: string;
  items: readonly NavLink[];
}

/**
 * Disclosure navigation: the label is a real link to the hub page, the
 * chevron button toggles the submenu. Server-rendered; ChromeScript wires
 * hover, click and keyboard behaviour (Enter/Space toggle, ArrowDown opens
 * and focuses the first item, arrows move inside, Home/End jump, Escape
 * closes and returns focus) without shipping React hydration.
 */
function Menu({ id, label, href, items }: MenuProps) {
  return (
    <div className="relative flex items-center" data-menu="">
      <Link prefetch={false} href={href} className={`${LINK} py-2`}>
        {label}
      </Link>
      <button
        type="button"
        aria-expanded="false"
        aria-controls={id}
        aria-label={`${label} menu`}
        data-menu-button=""
        className="ml-0.5 inline-flex h-8 w-6 cursor-pointer items-center justify-center text-zinc-700 hover:text-brand"
      >
        <Icon name="chevron-down" size={14} className="transition-transform duration-200" />
      </button>
      <div className="absolute top-full left-1/2 z-50 hidden -translate-x-1/2 pt-3" data-menu-panel="">
        <div className="w-[min(30rem,90vw)] rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl ring-1 ring-zinc-900/5">
          <ul id={id} className="grid grid-cols-2 gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-brand-tint hover:text-brand-dark"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function DesktopNav() {
  return (
    <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
      <Link prefetch={false} href="/" className={LINK}>
        Home
      </Link>
      <Menu id="menu-services" label="Services" href="/services" items={SERVICE_MENU} />
      <Menu id="menu-areas" label="Areas" href="/locations" items={AREA_MENU} />
      <Link prefetch={false} href="/about" className={LINK}>
        About
      </Link>
      <Link prefetch={false} href="/blog" className={LINK}>
        Blog
      </Link>
      <Link prefetch={false} href="/contact" className={LINK}>
        Contact
      </Link>
    </nav>
  );
}
