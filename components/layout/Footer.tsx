import Link from 'next/link';
import { trackAttributes } from '@/lib/analytics';
import { AREAS, SERVICES } from '@/lib/catalog';
import { telHref } from '@/lib/contact';
import { isAlwaysOpen, site } from '@/lib/site';
import { Logo } from '@/components/ui/Logo';
import { RouteWhatsAppLink } from './RouteWhatsAppLink';

const LEGAL_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/guides', label: 'Driver guides' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
] as const;

const linkClass = 'block py-[7px] text-concrete no-underline hover:underline';

export function Footer() {
  const hoursLine = isAlwaysOpen()
    ? 'Vehicle recovery and roadside assistance across all of Dubai. 24 hours a day, 7 days a week.'
    : 'Vehicle recovery and roadside assistance across all of Dubai.';
  const showAddress = !site.serviceAreaBusiness.value && site.address;

  return (
    <footer className="bg-ink px-[var(--gutter)] pt-[clamp(48px,6vw,80px)] pb-12 text-concrete">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap gap-10">
          <div className="min-w-0 flex-[1_1_260px]">
            <Logo tone="dark" imageClassName="h-11" />
            <p className="mt-5 max-w-[280px] text-[15px] leading-relaxed text-fog">{hoursLine}</p>
            <address className="mt-5 flex flex-col gap-2.5 text-[15px] not-italic">
              <a
                href={telHref()}
                className="font-display text-[22px] leading-none font-extrabold text-signal no-underline [font-stretch:80%]"
                {...trackAttributes('call', 'footer')}
              >
                {site.phone.display}
              </a>
              <RouteWhatsAppLink placement="footer" className="text-concrete">
                WhatsApp {site.phone.display}
              </RouteWhatsAppLink>
              <a href={`mailto:${site.email}`} className="text-concrete">
                {site.email}
              </a>
              {showAddress && site.address && (
                <span className="text-fog">{site.address.streetAddress}, Dubai, UAE</span>
              )}
            </address>
          </div>

          <nav aria-label="Services" className="min-w-0 flex-[1_1_200px]">
            <h2 className="label mb-4 text-xs text-fog">Services</h2>
            <ul className="m-0 flex list-none flex-col gap-0.5 p-0 text-[15px]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={linkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Areas" className="min-w-0 flex-[2_1_420px]">
            <h2 className="label mb-4 text-xs text-fog">Priority areas · we cover all of Dubai</h2>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-x-4 p-0 text-sm">
              {AREAS.map((area) => (
                <li key={area.slug}>
                  <Link href={`/areas/${area.slug}`} className={linkClass}>
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/areas" className="mt-3 inline-flex min-h-12 items-center font-bold text-signal">
              Coverage across Dubai
            </Link>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line-dark pt-6 text-sm text-fog">
          <p className="m-0">© {new Date().getFullYear()} {site.legalName ?? site.name} · Dubai, UAE</p>
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-12 items-center text-fog">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
