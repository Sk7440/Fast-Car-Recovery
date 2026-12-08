'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { AREA_MENU, SERVICE_MENU, type NavLink } from '@/lib/catalog';

const LINK = 'text-sm font-medium text-zinc-700 transition-colors hover:text-brand';

interface MenuProps {
  id: string;
  label: string;
  href: string;
  items: readonly NavLink[];
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

/**
 * Disclosure navigation: the label is a real link to the hub page, the
 * chevron button toggles the submenu. Hover opens it for pointer users.
 * Keys: Enter/Space toggle, ArrowDown opens and focuses the first item,
 * arrows move inside, Home/End jump, Escape closes and returns focus.
 */
function Menu({ id, label, href, items, open, onOpen, onClose }: MenuProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const links = () => Array.from(listRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);

  const focusItem = (index: number) => {
    const all = links();
    if (all.length === 0) return;
    all[(index + all.length) % all.length].focus();
  };

  const onButtonKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      onOpen();
      requestAnimationFrame(() => focusItem(0));
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      onClose();
    }
  };

  const onListKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const all = links();
    const current = all.indexOf(document.activeElement as HTMLAnchorElement);
    const moves: Record<string, number> = {
      ArrowDown: current + 1,
      ArrowRight: current + 1,
      ArrowUp: current - 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: all.length - 1,
    };
    if (event.key in moves) {
      event.preventDefault();
      focusItem(moves[event.key]);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      buttonRef.current?.focus();
    }
  };

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onClose();
      }}
    >
      <Link href={href} className={`${LINK} py-2`}>
        {label}
      </Link>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${label} menu`}
        onClick={(event) => {
          if (open) return onClose();
          onOpen();
          // Keyboard activation (Enter/Space reports detail 0): move into the menu.
          if (event.detail === 0) requestAnimationFrame(() => focusItem(0));
        }}
        onKeyDown={onButtonKey}
        className="ml-0.5 inline-flex h-8 w-6 cursor-pointer items-center justify-center text-zinc-700 hover:text-brand"
      >
        <Icon name="chevron-down" size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 ${open ? '' : 'hidden'}`}>
        <div className="w-[min(30rem,90vw)] rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl ring-1 ring-zinc-900/5">
          <ul id={id} ref={listRef} onKeyDown={onListKey} className="grid grid-cols-2 gap-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-brand-tint hover:text-brand"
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
  const pathname = usePathname();
  // Remember which page a menu was opened on, so navigating closes it.
  const [state, setState] = useState<{ menu: 'services' | 'areas'; path: string } | null>(null);
  const open = state && state.path === pathname ? state.menu : null;
  const close = useCallback(() => setState(null), []);
  const setOpen = (menu: 'services' | 'areas') => setState({ menu, path: pathname });

  return (
    <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
      <Link href="/" className={LINK}>
        Home
      </Link>
      <Menu
        id="menu-services"
        label="Services"
        href="/services"
        items={SERVICE_MENU}
        open={open === 'services'}
        onOpen={() => setOpen('services')}
        onClose={close}
      />
      <Menu
        id="menu-areas"
        label="Areas"
        href="/locations"
        items={AREA_MENU}
        open={open === 'areas'}
        onOpen={() => setOpen('areas')}
        onClose={close}
      />
      <Link href="/about" className={LINK}>
        About
      </Link>
      <Link href="/blog" className={LINK}>
        Blog
      </Link>
      <Link href="/contact" className={LINK}>
        Contact
      </Link>
    </nav>
  );
}
