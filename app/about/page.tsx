import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { CtaBand, IconTile, RoundedPhoto, Section, SectionHeading, ServiceCard } from '@/components/ui/Blocks';
import { CtaPair } from '@/components/ui/CtaButtons';
import type { IconName } from '@/components/ui/Icon';
import { PHOTOS } from '@/lib/images';
import { breadcrumbNode, buildGraph, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';
import { site } from '@/lib/site';

export const metadata = buildMetadata({ ...PAGE_META.about, path: '/about' });

const VALUES: readonly { icon: IconName; title: string; body: string }[] = [
  { icon: 'chat', title: 'Say it plainly', body: 'You hear what we will send, where the car is going and how you can pay before the job starts.' },
  { icon: 'shield', title: 'Handle with care', body: 'Straps on the wheels, not the bodywork. A driver who slows down for a low car or a tight ramp.' },
  { icon: 'users', title: 'Your decision', body: 'You choose the garage, the destination and the person who meets the truck. We fit around you.' },
  { icon: 'clock', title: 'Always reachable', body: 'Dispatch keeps its phone on through the night, at weekends and on public holidays.' },
];

export default function AboutPage() {
  const path = '/about';
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'About', path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [webPageNode(path, PAGE_META.about.title, PAGE_META.about.description), breadcrumbNode(path, crumbs)]);

  return (
    <>
      <JsonLd data={graph} />
      <section className="bg-white" aria-labelledby="about-h1">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 pb-14 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20">
          <div>
            <h1 id="about-h1" className="text-4xl leading-[1.05] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              About {site.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
              We are a Dubai recovery team that comes to wherever your car has stopped. No showroom, no counter, just a phone
              that is answered and a recovery truck that goes out to help.
            </p>
            <CtaPair placement="about-hero" className="mt-8" />
          </div>
          <RoundedPhoto photo={PHOTOS.isuzuTruck} sizes="(min-width: 1024px) 45vw, 100vw" priority imgClassName="object-cover object-bottom" />
        </div>
      </section>

      <Section tone="zinc" labelledBy="support-h" inner="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 id="support-h" className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          How we look after drivers
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-zinc-600">
          <p>
            Most of our calls start the same way: a driver who did not expect to be standing next to their car. The first job
            is to calm things down, work out where they are and decide what kind of help makes sense.
          </p>
          <p>
            Sometimes that is a jump start or a spare wheel and the driver is gone in minutes. Sometimes the car needs to be
            carried to a workshop on the other side of the city. Either way, we explain the plan before we act on it.
          </p>
          <p className="font-semibold text-ink">One call, one clear plan, and your car where you want it.</p>
        </div>
      </Section>

      <Section labelledBy="values-h">
        <SectionHeading id="values-h" title="What we stand for" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
              <IconTile name={v.icon} />
              <h3 className="mt-4 text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{v.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="zinc" labelledBy="what-h">
        <SectionHeading id="what-h" title="What we do" lead="Ten services, one number to call." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_ITEMS.map((s) => (
            <ServiceCard key={s.slug} href={`/services/${s.slug}`} icon={s.icon} title={s.name} summary={s.summary} compact />
          ))}
        </div>
      </Section>

      <CtaBand title="Save our number before you need it" lead="Then, when the day comes, you will know exactly who to call." />
    </>
  );
}
