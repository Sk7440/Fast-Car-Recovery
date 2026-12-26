import Link from 'next/link';
import { BlogCard } from '@/components/blog/BlogCard';
import { HomeHero } from '@/components/home/HomeHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { AccentPhoto, AreaChip, CtaBand, IconTile, Section, SectionHeading, ServiceCard } from '@/components/ui/Blocks';
import { ContactRows } from '@/components/ui/ContactRows';
import { CallButton, CtaPair } from '@/components/ui/CtaButtons';
import { Faq } from '@/components/ui/Faq';
import { Icon, type IconName } from '@/components/ui/Icon';
import { MapFacade } from '@/components/ui/MapFacade';
import { AREAS, ALL_DUBAI } from '@/lib/catalog';
import { allowed } from '@/lib/claims';
import { homeAnswers, homeFaqs } from '@/lib/faqs';
import { GUIDES } from '@/lib/guides';
import { PHOTOS } from '@/lib/images';
import { buildGraph, faqNode, webPageNode } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

export const metadata = buildMetadata({ ...PAGE_META.home, path: '/' });

interface Feature {
  icon: IconName;
  title: string;
  body: string;
}

const TRUST: readonly Feature[] = [
  { icon: 'clock', title: 'Open day and night', body: 'Calls and WhatsApp answered at any hour' },
  { icon: 'map', title: 'All of Dubai', body: 'Old town, new districts and every highway' },
  { icon: 'car', title: 'Most vehicle types', body: 'Saloons, SUVs, vans, low cars and bikes' },
  { icon: 'chat', title: 'Straight answers', body: 'You hear the plan before the truck leaves' },
];

const VEHICLES: readonly { icon: IconName; label: string }[] = [
  { icon: 'car', label: 'Saloons' },
  { icon: 'suv', label: 'SUVs & 4x4s' },
  { icon: 'low', label: 'Sports cars' },
  { icon: 'van', label: 'Vans & pickups' },
  { icon: 'bike', label: 'Motorcycles' },
  { icon: 'bolt', label: 'EVs & hybrids' },
];

const OPTIONS: readonly Feature[] = [
  { icon: 'flatbed', title: 'Carried to a workshop', body: 'If the car cannot be driven, it rides on the deck to the garage, dealer or home address you choose.' },
  { icon: 'wrench', title: 'Fix it where it stands', body: 'Flat batteries, punctures and empty tanks can often be sorted at the roadside, with no tow needed.' },
  { icon: 'parking', title: 'Basements and car parks', body: 'Send the height limit from the ramp sign and we check the truck fits before it sets off.' },
  { icon: 'route', title: 'Planned transfers', body: 'Cars going to a buyer, body shop or storage can be booked ahead at a time that suits you.' },
];

const WHY: readonly Feature[] = [
  { icon: 'chat', title: 'One conversation, one plan', body: 'Tell dispatch what happened and you hear exactly what will be sent and where the car will go.' },
  { icon: 'shield', title: 'Careful loading', body: 'Wheel straps, a gentle ramp angle and a driver who takes the time to do it properly.' },
  { icon: 'pin', title: 'Your choice of destination', body: 'Home, a dealer, your own workshop or storage. We take the car where you decide.' },
  { icon: 'clock', title: 'No closing time', body: 'Breakdowns do not keep office hours, and neither do we. Weekends and holidays included.' },
];

const STEPS: readonly Feature[] = [
  { icon: 'phone', title: 'Call or message', body: 'Phone or WhatsApp us. A map pin, the car model and a quick description are all we need to start.' },
  { icon: 'truck', title: 'We send help', body: 'Dispatch works out whether the job needs the recovery truck or a roadside kit, then sends the driver to you.' },
  { icon: 'check-circle', title: 'Sorted on the spot or delivered', body: 'We fix the problem where the car stands, or load it and deliver it to the address you chose.' },
];

const HANDLING: readonly Feature[] = [
  { icon: 'low', title: 'Low and lowered cars', body: 'Tell us the model and ride height. We plan the approach so splitters, sills and exhausts clear the deck.' },
  { icon: 'bolt', title: 'Electric and hybrid cars', body: 'EVs travel with every wheel on the deck, so the motor never turns while the car is moving.' },
  { icon: 'bike', title: 'Motorcycles and scooters', body: 'Bikes ride upright with soft straps on the frame, never laid on their side.' },
];

export default function HomePage() {
  const answers = homeAnswers();
  const faqs = allowed(homeFaqs());
  const graph = buildGraph(SERVICE_ITEMS, [webPageNode('/', PAGE_META.home.title, PAGE_META.home.description, false), faqNode('/', [...Object.values(answers), ...faqs])]);

  return (
    <>
      <JsonLd data={graph} />
      <HomeHero />

      <Section className="py-16 lg:py-20" labelledBy="intro-h">
        <h2 id="intro-h" className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {answers.service.q}
        </h2>
        <p className="mt-5 max-w-4xl text-lg leading-relaxed text-zinc-600">
          {answers.service.a}
        </p>
      </Section>

      <section className="border-y border-zinc-200 bg-zinc-50" aria-label="Why drivers call us">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST.map((item) => (
            <li key={item.title} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tint text-brand">
                <Icon name={item.icon} size={22} />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{item.title}</p>
                <p className="text-xs text-zinc-600">{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Section labelledBy="about-h">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <SectionHeading
              id="about-h"
              eyebrow="Who we are"
              title="A Dubai recovery team that keeps things simple"
              className="max-w-none"
            />
            <p className="mt-5 text-lg leading-relaxed text-zinc-600">
              We are a small recovery business that works across the city, not from a shop front. When you contact us, you
              speak to the people who plan the job, so the advice you get is about your car and where it is.
            </p>
            <p className="mt-4 leading-relaxed text-zinc-600">
              Some days that means a battery boost outside a villa in Mirdif; other nights it means carrying a low sports car
              out of a tower basement in Business Bay. Either way, the aim is the same: a calm job, done with care.
            </p>
            <h3 className="mt-6 text-lg font-bold text-ink">Vehicles we assist</h3>
            <ul aria-label="Vehicle types" className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {VEHICLES.map((v) => (
                <li key={v.label} className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-2xl bg-sky-2 px-3 py-4 text-center">
                  <Icon name={v.icon} size={28} className="text-navy-ink" />
                  <span className="text-sm font-bold text-navy-ink">{v.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <AccentPhoto photo={PHOTOS.rangeRoverNight} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </Section>

      <Section id="services" labelledBy="services-h">
        <SectionHeading
          id="services-h"
          eyebrow="What we do"
          title="Ten ways we get you moving again"
          lead="Pick the problem that matches yours. Each service page explains what happens next and what to tell us."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_ITEMS.map((service, index) => (
            <ServiceCard
              key={service.slug}
              href={`/services/${service.slug}`}
              icon={service.icon}
              title={service.name}
              summary={service.summary}
              featured={index === 0}
              cta={`About ${service.name.toLowerCase()}`}
            />
          ))}
        </div>
        <p className="mt-8 text-lg leading-relaxed text-zinc-600">
          Not sure which one fits? See{' '}
          <Link href="/services" className="font-semibold text-brand underline-offset-4 hover:underline">
            all 24/7 car recovery and roadside services in Dubai
          </Link>{' '}
          and pick by the problem in front of you.
        </p>
        <div className="mt-12">
          <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{answers.flatbed.q}</h3>
          <p className="mt-4 max-w-4xl text-lg leading-relaxed text-zinc-600">{answers.flatbed.a}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OPTIONS.map((o) => (
              <article key={o.title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                <IconTile name={o.icon} size="sm" />
                <h4 className="mt-4 text-base leading-snug font-bold text-ink">{o.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{o.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="why" tone="zinc" labelledBy="why-h" inner="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-tint px-3.5 py-1.5 text-sm font-semibold text-brand-dark">
            <Icon name="shield" size={16} />
            How we work
          </span>
          <h2 id="why-h" className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Why drivers in Dubai keep our number saved
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            Nobody plans a breakdown. What helps is a clear voice on the phone and a driver who treats the car as if it were
            their own.
          </p>
          <CallButton placement="why" className="mt-7" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-md">
              <IconTile name={w.icon} />
              <h3 className="mt-4 text-lg font-bold text-ink">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{w.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="coverage" labelledBy="coverage-h" inner="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <AccentPhoto photo={PHOTOS.stockSzr} sizes="(min-width: 1024px) 45vw, 100vw" className="order-last lg:order-first" />
        <div>
          <h2 id="coverage-h" className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {answers.coverage.q}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600">{answers.coverage.a}</p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            <li>
              <AreaChip href={ALL_DUBAI.href} label="All of Dubai" />
            </li>
            {AREAS.map((a) => (
              <li key={a.slug}>
                <AreaChip href={`/locations/${a.slug}`} label={a.name} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="zinc" labelledBy="steps-h">
        <SectionHeading id="steps-h" eyebrow="Three steps" title={answers.process.q} lead={answers.process.a} className="max-w-4xl" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
              <span aria-hidden="true" className="absolute top-2 -right-2 text-7xl font-black text-brand/10">
                {index + 1}
              </span>
              <IconTile name={step.icon} solid />
              <h3 className="mt-5 text-xl font-bold text-ink">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="cost-h">
        <SectionHeading id="cost-h" eyebrow="Prices" title={answers.cost.q} lead={answers.cost.a} className="max-w-4xl" />
        <Link href="/blog/car-towing-cost-dubai" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">
          What decides the price of a tow
          <Icon name="arrow" size={16} />
        </Link>
      </Section>

      {/* Testimonials render only once real, consented reviews exist in the data. None yet. */}

      <Section id="vehicle-handling" labelledBy="handling-h">
        <SectionHeading
          id="handling-h"
          eyebrow="Special care"
          title={answers.handling.q}
          lead={answers.handling.a}
          className="max-w-4xl"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {HANDLING.map((h) => (
            <article key={h.title} className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
              <IconTile name={h.icon} />
              <h3 className="mt-5 text-lg font-bold text-ink">{h.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">{h.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="contact" tone="zinc" labelledBy="contact-h">
        <SectionHeading id="contact-h" eyebrow="Get in touch" title="Talk to dispatch whenever you need us" />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <ContactRows />
            <CtaPair placement="home-contact" />
          </div>
          <MapFacade query="Dubai" title="We cover the whole of Dubai" note="No office to visit. Our recovery truck comes to wherever your car is." />
        </div>
      </Section>

      <Section labelledBy="faq-h" inner="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="faq-h" eyebrow="Questions" title="Things drivers often ask us" center className="max-w-none" />
        <Faq items={faqs} className="mt-10" />
      </Section>

      <Section tone="zinc" labelledBy="blog-h">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading id="blog-h" eyebrow="Driver guides" title="Read before you need us" />
          <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">
            All guides
            <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {GUIDES.slice(0, 3).map((g) => (
            <BlogCard key={g.slug} guide={g} />
          ))}
        </div>
      </Section>

      <CtaBand
        title="Stuck right now? Let’s get you moving."
        lead="Call or send a WhatsApp with your location. Dispatch is awake, whatever the time."
        footnote="Towing, recovery and roadside help across Dubai."
      />
    </>
  );
}
