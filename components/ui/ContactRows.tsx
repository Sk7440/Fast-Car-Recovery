import { hoursLabel } from '@/lib/claims';
import { telHref, whatsappHref, WA_LINK_PROPS } from '@/lib/contact';
import { site } from '@/lib/site';
import { IconTile } from './Blocks';

/** Phone, WhatsApp, service area, hours and email, each with an icon tile. No street address: we come to you. */
export function ContactRows({ boxed = false }: { boxed?: boolean }) {
  const label = 'text-sm font-semibold text-zinc-600';
  return (
    <ul className={`space-y-5 ${boxed ? 'rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8' : ''}`}>
      <li className="flex items-start gap-4">
        <IconTile name="phone" size="sm" />
        <div>
          <p className={label}>Phone</p>
          <a href={telHref()} data-track="call" data-placement="contact-rows" className="text-lg font-bold text-ink hover:text-brand">
            {site.phone.display}
          </a>
        </div>
      </li>
      <li className="flex items-start gap-4">
        <IconTile name="whatsapp" size="sm" />
        <div>
          <p className={label}>WhatsApp</p>
          <a
            href={whatsappHref()}
            {...WA_LINK_PROPS}
            data-track="whatsapp"
            data-placement="contact-rows"
            className="text-lg font-bold text-ink hover:text-brand"
          >
            Message {site.phone.display}
          </a>
        </div>
      </li>
      <li className="flex items-start gap-4">
        <IconTile name="pin" size="sm" />
        <div>
          <p className={label}>Service area</p>
          <p className="text-[15px] text-ink">{site.coverage.summary}. We come to you; there is no office to visit.</p>
        </div>
      </li>
      <li className="flex items-start gap-4">
        <IconTile name="clock" size="sm" />
        <div>
          <p className={label}>Hours</p>
          <p className="text-[15px] text-ink">{hoursLabel()}</p>
        </div>
      </li>
      <li className="flex items-start gap-4">
        <IconTile name="mail" size="sm" />
        <div>
          <p className={label}>Email (not for urgent jobs)</p>
          <a href={`mailto:${site.email}`} className="break-all text-[15px] text-ink hover:text-brand">
            {site.email}
          </a>
        </div>
      </li>
    </ul>
  );
}
