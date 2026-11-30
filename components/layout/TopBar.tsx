import { trackAttributes } from '@/lib/analytics';
import { telHref } from '@/lib/contact';
import { isAlwaysOpen, site } from '@/lib/site';
import { RouteWhatsAppLink } from './RouteWhatsAppLink';

/** Desktop-only dispatch status line above the sticky header. */
export function TopBar() {
  const status = isAlwaysOpen()
    ? `Dispatch open 24/7 · ${site.coverage.summary}`
    : `Dispatch line · ${site.coverage.summary}`;

  return (
    <aside aria-label="Dispatch line" className="hidden bg-ink text-concrete desk:block">
      <div className="container-site flex h-10 items-center justify-between font-mono text-[13px] leading-none font-medium tracking-[0.03em]">
        <p className="m-0 inline-flex items-center gap-2.5">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-signal" />
          {status}
        </p>
        <p className="m-0 inline-flex gap-6">
          <a
            href={telHref()}
            className="text-concrete no-underline hover:underline"
            {...trackAttributes('call', 'top_bar')}
          >
            Call {site.phone.display}
          </a>
          <RouteWhatsAppLink placement="top_bar" className="text-concrete no-underline hover:underline">
            WhatsApp
          </RouteWhatsAppLink>
        </p>
      </div>
    </aside>
  );
}
