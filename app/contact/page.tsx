import Link from 'next/link';
import { ContactForm } from '@/components/contact/ContactForm';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Icon } from '@/components/ui/Icon';
import { MapFacade } from '@/components/ui/MapFacade';
import { trackAttributes } from '@/lib/analytics';
import { alwaysOpen, hoursLabel } from '@/lib/claims';
import { telHref, WA_LINK_PROPS, whatsappHref } from '@/lib/contact';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

const PATH = '/contact';
const CRUMBS: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: PATH },
];

export const metadata = buildMetadata({
  title: PAGE_META.contact.title,
  description: PAGE_META.contact.description,
  path: PATH,
  ogImagePath: '/opengraph-image',
});

const card = 'flex min-h-[220px] flex-col gap-3.5 rounded-[8px] p-7 no-underline';

export default function ContactPage() {
  const open = alwaysOpen();
  const serviceArea = site.serviceAreaBusiness.value || !site.address;
  const mapLabel = serviceArea ? 'We come to you anywhere in Dubai' : `${site.address?.streetAddress}, Dubai`;
  const payment = site.company.paymentMethods.value;
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(PATH, PAGE_META.contact.title, PAGE_META.contact.description),
    breadcrumbNode(PATH, CRUMBS),
  ]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="container-site pt-[clamp(28px,4vw,56px)] pb-[clamp(32px,4vw,48px)]">
        <Breadcrumbs crumbs={CRUMBS} />
        <h1 className="h-display m-0 text-[clamp(46px,6.4vw,96px)]">
          Reach dispatch
          <br />
          {open ? 'any time' : 'today'}
        </h1>
      </section>

      <section aria-label="Ways to reach us" className="container-site pb-[clamp(48px,6vw,80px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4" data-hero-ctas>
          <a href={telHref()} className={`${card} on-signal bg-signal text-ink`} {...trackAttributes('call', 'contact_card')}>
            <Icon name="phone" size={32} />
            <span className="font-mono text-xs font-semibold tracking-[0.08em]">{open ? 'FASTEST · 24/7' : 'FASTEST'}</span>
            <span className="font-display text-[40px] leading-none font-extrabold [font-stretch:75%]">{site.phone.display}</span>
            <span className="mt-auto text-[15px] font-semibold">Tap to call dispatch</span>
          </a>
          <a href={whatsappHref()} {...WA_LINK_PROPS} className={`${card} bg-wa text-white`} {...trackAttributes('whatsapp', 'contact_card')}>
            <Icon name="whatsapp" size={32} />
            <span className="font-mono text-xs font-semibold tracking-[0.08em]">BEST FOR SENDING YOUR PIN</span>
            <span className="font-display text-[40px] leading-none font-extrabold [font-stretch:75%]">WhatsApp</span>
            <span className="mt-auto text-[15px] font-semibold">Share live location after your first message</span>
          </a>
          <a href={`mailto:${site.email}`} className={`${card} border-[1.5px] border-ink bg-white text-ink`}>
            <Icon name="mail" size={32} />
            <span className="font-mono text-xs font-semibold tracking-[0.08em] text-muted">NOT FOR EMERGENCIES</span>
            <span className="font-display text-[28px] leading-[1.05] font-extrabold [overflow-wrap:anywhere] [font-stretch:75%]">{site.email}</span>
            <span className="mt-auto text-[15px] font-semibold">Invoices, fleet work and planned moves</span>
          </a>
        </div>
      </section>

      <section className="border-t border-line bg-white py-[clamp(48px,6vw,88px)]">
        <div className="container-site flex flex-wrap gap-[clamp(32px,5vw,72px)]">
          <ContactForm phoneDisplay={site.phone.display} telHref={telHref()} />
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-4">
            <MapFacade query={serviceArea ? 'Dubai, United Arab Emirates' : `${site.address?.streetAddress}, Dubai`} label={mapLabel} serviceArea={serviceArea} />
            <dl className="m-0 grid grid-cols-[110px_1fr] gap-x-4 gap-y-3.5 rounded-[8px] bg-concrete p-6 text-base">
              <dt className="pt-[3px] font-mono text-xs font-semibold text-muted">HOURS</dt>
              <dd className="m-0 font-semibold">{hoursLabel()}</dd>
              <dt className="pt-[3px] font-mono text-xs font-semibold text-muted">BASE</dt>
              <dd className="m-0">
                {serviceArea
                  ? `${site.company.baseArea.value ? `Based in ${site.company.baseArea.value}, Dubai. ` : ''}We come to you. This isn’t a drop-in branch.`
                  : `${site.address?.streetAddress}, Dubai, UAE. We come to you.`}
              </dd>
              <dt className="pt-[3px] font-mono text-xs font-semibold text-muted">COVERAGE</dt>
              <dd className="m-0">
                <Link href="/areas" className="font-bold text-ink">
                  All of Dubai
                </Link>
              </dd>
              {payment.length > 0 && (
                <>
                  <dt className="pt-[3px] font-mono text-xs font-semibold text-muted">PAYMENT</dt>
                  <dd className="m-0">{payment.join(', ')}</dd>
                </>
              )}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
