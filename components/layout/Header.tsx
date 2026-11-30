import { CallButton } from '@/components/cta/CallButton';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { site } from '@/lib/site';
import { HeaderScrollWatcher } from './HeaderScrollWatcher';
import { MobileDrawer } from './MobileDrawer';
import { NavLinks } from './NavLinks';
import { RouteWhatsAppLink } from './RouteWhatsAppLink';

/** Sticky header. Never hides; gains a shadow after 8 px of scroll. */
export function Header() {
  return (
    <>
      <HeaderScrollWatcher />
      <header className="site-header sticky top-0 z-[var(--z-header)] border-b border-line bg-white">
        <div className="mx-auto flex h-[72px] max-w-[calc(1280px+2*var(--gutter))] items-center justify-between gap-6 px-[clamp(16px,4vw,48px)]">
          <Logo className="shrink-0" imageClassName="h-[clamp(30px,8vw,40px)]" />
          <nav aria-label="Main" className="hidden lg:block">
            <NavLinks />
          </nav>
          <div className="flex items-center gap-2">
            <RouteWhatsAppLink placement="header" className="btn btn-wa hidden text-[15px] lg:inline-flex">
              <Icon name="whatsapp" size={18} />
              WhatsApp
            </RouteWhatsAppLink>
            <CallButton placement="header" variant="header" label="Call now" />
            <MobileDrawer phoneDisplay={site.phone.display} />
          </div>
        </div>
      </header>
    </>
  );
}
