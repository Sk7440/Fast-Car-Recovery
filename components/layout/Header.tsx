import { Logo } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import { hoursLabel } from '@/lib/claims';
import { telHref } from '@/lib/contact';
import { site } from '@/lib/site';
import { DesktopNav } from './DesktopNav';
import { HeaderCtas } from './HeaderCtas';
import { MobileDrawerButton } from './MobileDrawer';

/** Sticky header: navy top bar (hours + phone), then logo, nav and CTAs. */
export function Header() {
  // No backdrop-blur on the sticky bar: it forces a full-width blur
  // repaint on scroll and first paint on low-end phones, for a near-white bar.
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white">
      <div className="border-b border-white/10 bg-navy text-white">
        {/* Reserved height per width band: the hours line wraps below ~381px,
            so reserve two lines there and one above it. Font swap then cannot
            change the bar height (CLS), and wrapping prevents the 11px
            horizontal overflow whitespace-nowrap caused at 320px. */}
        <div className="mx-auto flex min-h-16 max-w-7xl flex-col items-center justify-center gap-1 px-4 py-1.5 text-center text-xs leading-4 font-semibold min-[381px]:min-h-12 sm:min-h-0 sm:flex-row sm:justify-between sm:px-6 sm:text-left lg:px-8">
          <p className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-green-400 motion-reduce:animate-none" />
            <span>
              Open now: {hoursLabel()}
            </span>
          </p>
          <a href={telHref()} data-track="call" data-placement="top-bar" className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-red-200">
            <Icon name="phone" size={14} />
            {site.phone.display}
          </a>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Logo imageClassName="h-9 lg:h-11" className="shrink-0" />
        <DesktopNav />
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <HeaderCtas />
          <MobileDrawerButton />
        </div>
      </div>
    </header>
  );
}
