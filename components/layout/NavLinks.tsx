'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS } from '@/lib/catalog';

export const isActivePath = (pathname: string | null, href: string): boolean =>
  pathname === href || (pathname ?? '').startsWith(`${href}/`);

/** Desktop primary navigation with the yellow active underline. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1">
      {NAV_ITEMS.map((item) => {
        const active = isActivePath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex h-[72px] items-center border-b-[3px] px-3.5 text-[15px] font-semibold text-ink no-underline transition-colors hover:border-line ${
                active ? 'border-signal hover:border-signal' : 'border-transparent'
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
