import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Icon } from '@/components/ui/Icon';
import { AREAS, SERVICES } from '@/lib/catalog';
import { hoursLabel } from '@/lib/claims';
import { telHref, whatsappHref, WA_LINK_PROPS } from '@/lib/contact';
import { GUIDES } from '@/lib/guides';
import { site } from '@/lib/site';

const BOTTOM_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/locations', label: 'Areas' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/llms.txt', label: 'LLMS Info' },
] as const;

const HEADING = 'text-sm font-semibold tracking-wider text-white uppercase';
const LINK = 'text-zinc-400 hover:text-white';

/** Dark footer: brand and contact, services, areas, guides, coverage and hours. No street address. */
export function Footer() {
  return (
    <footer className="bg-ink text-zinc-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <Logo tone="dark" imageClassName="h-11" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              Car towing, recovery and roadside help for drivers anywhere in Dubai.
            </p>
            <div className="mt-5 space-y-3 text-sm">
              <a href={telHref()} data-track="call" data-placement="footer" className="flex min-h-6 items-center gap-2.5 hover:text-white">
                <Icon name="phone" size={16} className="text-brand" />
                {site.phone.display}
              </a>
              <a href={whatsappHref()} {...WA_LINK_PROPS} data-track="whatsapp" data-placement="footer" className="flex min-h-6 items-center gap-2.5 hover:text-white">
                <Icon name="whatsapp" size={16} className="text-[#22b85a]" />
                WhatsApp {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="flex min-h-6 items-center gap-2.5 break-all hover:text-white">
                <Icon name="mail" size={16} className="text-zinc-400" />
                {site.email}
              </a>
            </div>
          </div>

          <div>
            <h2 className={HEADING}>Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link prefetch={false} href={`/services/${s.slug}`} className={LINK}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={HEADING}>Areas We Cover</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link prefetch={false} href="/locations/dubai" className={LINK}>
                  Towing across all of Dubai
                </Link>
              </li>
              {AREAS.slice(0, 10).map((a) => (
                <li key={a.slug}>
                  <Link prefetch={false} href={`/locations/${a.slug}`} className={LINK}>
                    Towing in {a.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link prefetch={false} href="/locations" className="font-semibold text-white hover:underline">
                  See every area page
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={HEADING}>Driver Guides</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link prefetch={false} href={`/blog/${g.slug}`} className={LINK}>
                    {g.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={HEADING}>Service Area</h2>
            <p className="mt-4 flex items-start gap-2.5 text-sm text-zinc-400">
              <Icon name="pin" size={16} className="mt-0.5 shrink-0 text-brand" />
              <span>{site.coverage.summary}. We travel to you; there is no walk-in office.</span>
            </p>
            <h2 className={`${HEADING} mt-8`}>Hours</h2>
            <p className="mt-4 flex items-start gap-2.5 text-sm text-zinc-400">
              <Icon name="clock" size={16} className="mt-0.5 shrink-0 text-brand" />
              <span>{hoursLabel()}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            {BOTTOM_LINKS.map((l) => (
              <Link prefetch={false} key={l.href} href={l.href} className="inline-flex min-h-6 items-center hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
