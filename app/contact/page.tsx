import { ContactForm } from '@/components/contact/ContactForm';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { ContactRows } from '@/components/ui/ContactRows';
import { CtaPair } from '@/components/ui/CtaButtons';
import { MapFacade } from '@/components/ui/MapFacade';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

export const metadata = buildMetadata({ ...PAGE_META.contact, path: '/contact' });

export default function ContactPage() {
  const path = '/contact';
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [webPageNode(path, PAGE_META.contact.title, PAGE_META.contact.description), breadcrumbNode(path, crumbs)]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="bg-white" aria-labelledby="contact-h1">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8">
          <h1 id="contact-h1" className="max-w-3xl text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Get in Touch With Dispatch
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            The quickest way to get help is a phone call or a WhatsApp with your location pin. If you would rather type it
            out, use the form and we will pick it up on WhatsApp.
          </p>
          <CtaPair placement="contact-hero" className="mt-8" />
        </div>
      </section>
      <section className="bg-zinc-50 py-14 lg:py-20" aria-label="Contact options">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ContactForm />
          <div className="flex flex-col gap-6">
            <ContactRows boxed />
            <MapFacade query="Dubai" title="Our service area: all of Dubai" note="We are a mobile service, so there is no office to visit. We come to your car." />
          </div>
        </div>
      </section>
      <section className="bg-white py-14 lg:py-20" aria-labelledby="dispatch-h">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 id="dispatch-h" className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            What to send dispatch
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            Five details on the call or WhatsApp let dispatch quote the real job and send the right truck first time.
            We cover Dubai 24 hours a day as a mobile service, with no office to visit. Pricing is quoted per job and
            agreed before loading; payment is cash or online, before or after the job.
          </p>
          <ol className="mt-6 space-y-2.5 text-lg leading-relaxed text-zinc-600">
            {[
              'A map pin for the car, plus the parking level and height limit if it is underground',
              'The make and model, and whether it rolls, steers and has keys',
              'What happened: breakdown, puncture, flat battery, accident or locked keys',
              'The exact destination: garage name, dealer, home address or a pin',
              'Anything unusual: leaking fluid, a locked wheel, a low splitter, no spare',
            ].map((item, i) => (
              <li key={item} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{i + 1}</span>
                {item}
              </li>
            ))}
          </ol>
          <CtaPair placement="contact-dispatch" className="mt-8" />
        </div>
      </section>
    </>
  );
}
