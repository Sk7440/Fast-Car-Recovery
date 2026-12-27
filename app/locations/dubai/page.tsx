import { LocationTemplate } from '@/components/location/LocationTemplate';
import { JsonLd } from '@/components/seo/JsonLd';
import { ALSO_COVERED } from '@/lib/areas';
import { AREAS } from '@/lib/catalog';
import { PHOTOS } from '@/lib/images';
import { breadcrumbNode, buildGraph, faqNode, webPageNode, type Crumb } from '@/lib/schema';
import { buildMetadata, PAGE_META } from '@/lib/seo';
import { SERVICE_ITEMS } from '@/lib/services';

export const metadata = buildMetadata({ ...PAGE_META.dubai, path: '/locations/dubai' });

const NOTES = [
  {
    title: 'On the highways',
    body: 'On Sheikh Zayed Road, Al Khail Road or the E311, get behind the barrier if you can do it safely. Send your direction of travel and the last exit or interchange you passed, so the truck can join on the correct side.',
  },
  {
    title: 'In towers and malls',
    body: 'Underground car parks are common across the city. Tell us the level, the bay number if there is one and the height limit shown at the ramp. If our truck cannot get in, we plan a way out with you before anyone sets off.',
  },
  {
    title: 'In gated and villa communities',
    body: 'Many communities ask visitors to register at the gate. Let security know a recovery truck is coming, or share the name we should give, and the driver will not be held up at the barrier.',
  },
];

const FAQS = [
  { q: 'Is there anywhere in Dubai you do not go?', a: 'We cover the whole of Dubai. For Hatta, remote desert roads or a trip to another emirate, ask dispatch first and we will tell you honestly.' },
  { q: 'My area is not on your list. Can you still come?', a: 'Yes. The areas on this site are just the places we visit most. Send your pin from anywhere in Dubai.' },
  { q: 'What is the most useful thing to send?', a: 'A live location pin from your phone. It saves time compared with describing landmarks, especially on highways.' },
  { q: 'Can you take my car from one side of Dubai to the other?', a: 'Yes. Cross-city transfers, for example from the Marina to a garage in Al Quoz, are routine for us.' },
];

export default function DubaiPage() {
  const path = '/locations/dubai';
  const crumbs: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Areas', path: '/locations' },
    { name: 'All Dubai Areas', path },
  ];
  const graph = buildGraph(SERVICE_ITEMS, [
    webPageNode(path, PAGE_META.dubai.title, PAGE_META.dubai.description),
    breadcrumbNode(path, crumbs),
    faqNode(path, FAQS),
  ]);
  const places = [...AREAS.map((a) => a.name), ...ALSO_COVERED];

  return (
    <>
      <JsonLd data={graph} />
      <LocationTemplate
        name="All of Dubai"
        waArea="Dubai"
        crumbs={crumbs}
        intro="Our recovery truck is not tied to one district. From the Creek to the Marina and out to the newer communities along the E311, we go where the car is. Share your location and we send the truck to you."
        photo={PHOTOS.camaroResidential}
        placesLead="A sample of the districts, communities and roads we work in. If yours is missing, it is still covered."
        places={places}
        notesIntro="Dubai mixes fast highways, deep basements and gated streets. A few details make every pickup smoother."
        notes={NOTES}
        faqs={FAQS}
        otherAreas={AREAS.map((a) => ({ href: `/locations/${a.slug}`, label: a.name }))}
        relatedLinks={[
          { href: '/services/accident-recovery', label: 'Accident recovery after a collision in Dubai' },
          { href: '/services/flatbed-recovery', label: 'Flatbed recovery for automatics, 4x4s and EVs' },
          { href: '/locations/al-mizhar', label: 'Car recovery and towing in Al Mizhar' },
          { href: '/locations', label: 'All Dubai areas we cover, near you' },
        ]}
      />
    </>
  );
}
