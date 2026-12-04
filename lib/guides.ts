import type { AreaSlug, ServiceSlug } from './catalog';
import { PHOTOS, type SitePhoto } from './images';
import { site } from './site';

/**
 * Driver guides as typed blocks (no MDX runtime; llms.txt and JSON-LD read the
 * same data). Conservative safety content; emergency numbers are the public
 * UAE ones (999 police, 998 ambulance, 901 Dubai Police non-emergency).
 */

export type GuideCategory = 'safety' | 'parking' | 'battery-tyres' | 'costs';

export const GUIDE_CATEGORIES: ReadonlyArray<{ key: GuideCategory; label: string; tag: string }> = [
  { key: 'safety', label: 'Safety', tag: 'SAFETY' },
  { key: 'parking', label: 'Parking', tag: 'PARKING' },
  { key: 'battery-tyres', label: 'Battery & tyres', tag: 'BATTERY & TYRES' },
  { key: 'costs', label: 'Costs', tag: 'COSTS' },
];

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'ul'; items: readonly string[] }
  | { type: 'note'; lead: string; text: string }
  | { type: 'dont'; title: string; items: readonly string[] };

export interface GuideItem {
  slug: string;
  title: string;
  /** Short label for breadcrumbs. */
  short: string;
  category: GuideCategory;
  excerpt: string;
  /** Lead paragraph under the H1. */
  standfirst: string;
  minutes: number;
  image: SitePhoto;
  author: { name: string; role: string };
  reviewedBy?: string;
  publishedAt: string;
  updatedAt: string;
  blocks: readonly GuideBlock[];
  /** Interactive "at the roadside now?" checklist, when the guide has one. */
  checklist?: readonly string[];
  relatedServices: readonly ServiceSlug[];
  relatedAreas: readonly AreaSlug[];
  /** WhatsApp context for this guide's CTA. */
  waContext?: { service?: string; area?: string; issue?: string };
  metaDescription: string;
}

const AUTHOR = site.author;
const PUBLISHED = '2026-11-30';

export const GUIDES: readonly GuideItem[] = [
  {
    slug: 'sheikh-zayed-road-breakdown-what-to-do',
    title: 'Broken down on Sheikh Zayed Road: what to do first',
    short: 'Sheikh Zayed Road breakdown',
    category: 'safety',
    excerpt: 'Six steps, in the right order, for one of the hardest places in Dubai to stop.',
    standfirst: 'The order matters. Get people safe, then make the car visible, then call. Everything else can wait.',
    minutes: 4,
    image: PHOTOS.stockSzr,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    blocks: [
      { type: 'note', lead: 'Stopped in a live lane, or is anyone hurt?', text: 'Call 999 first. Recovery comes after the police have made the road safe.' },
      { type: 'h2', id: 'lanes', text: '1. Get out of the live lanes' },
      { type: 'p', text: 'If the car is still moving, signal early, slow down gradually and pull onto the hard shoulder, or take the next exit if you can reach it. Every metre away from moving traffic counts.' },
      { type: 'h2', id: 'hazards', text: '2. Hazards on' },
      { type: 'p', text: 'Switch on your hazard lights straight away, and keep your sidelights on after dark so the car can be seen from a distance.' },
      { type: 'h2', id: 'barrier', text: '3. Everyone out, behind the barrier' },
      { type: 'p', text: 'Leave by the doors away from traffic and get everyone behind the safety barrier, not between the car and the road. In summer, look for shade, but stay behind the barrier.' },
      { type: 'h2', id: 'triangle', text: '4. Warning triangle, if it is safe' },
      { type: 'p', text: 'Place it well behind the car only if you can do it without stepping into a lane. If you can’t, skip it.' },
      { type: 'h2', id: 'position', text: '5. Work out exactly where you are' },
      { type: 'p', text: '“Sheikh Zayed Road” covers a long stretch. The driver needs:' },
      { type: 'ul', items: ['Your direction: towards Abu Dhabi or towards Deira and Sharjah', 'The last interchange or exit you passed', 'A landmark you can see, such as a tower, bridge or metro station', 'Your live location on WhatsApp, if your phone has signal'] },
      { type: 'h2', id: 'call', text: '6. Call recovery and ask the price' },
      { type: 'p', text: 'Describe what happened and whether the car still rolls. Before anyone loads it, ask for the total price and confirm where it is going.' },
      { type: 'dont', title: 'Don’t', items: ['Change a tyre or open the bonnet on the traffic side', 'Try to push the car along the hard shoulder', 'Stand behind or in front of the car while you wait'] },
    ],
    checklist: ['Off the live lanes', 'Hazards on', 'Everyone behind the barrier', 'Triangle out (if safe)', 'Direction and last exit noted', 'Called recovery'],
    relatedServices: ['car-towing-recovery', 'fuel-delivery', 'flat-tyre-help'],
    relatedAreas: ['sheikh-zayed-road', 'trade-centre', 'jlt'],
    waContext: { area: 'Sheikh Zayed Road', issue: 'Broken down. Direction: … Last exit passed: …' },
    metaDescription:
      'Broken down on Sheikh Zayed Road? Six safety steps in the right order: leave the lanes, hazards on, get behind the barrier, then call recovery in Dubai.',
  },
  {
    slug: 'basement-car-park-breakdown',
    title: 'Stuck in a basement car park: what to tell the driver',
    short: 'Basement car park breakdown',
    category: 'parking',
    excerpt: 'Height limits, levels and building security: the details that decide the truck.',
    standfirst: 'Most Dubai towers park cars underground. Four details decide whether a flatbed can reach yours, and they take a minute to collect.',
    minutes: 3,
    image: PHOTOS.camaroResidential,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    blocks: [
      { type: 'h2', id: 'height', text: 'The height limit' },
      { type: 'p', text: 'Look for the maximum height sign at the top of the entrance ramp, often on a hanging bar. Take a photo and send it. That single number tells dispatch whether the recovery truck can drive down.' },
      { type: 'h2', id: 'level', text: 'The level and the bay' },
      { type: 'p', text: 'Write down the level (B1, B2, P3 and so on), the bay number and any zone letter or colour. Deep basements are easy to get lost in, and the driver may be walking from the entrance.' },
      { type: 'h2', id: 'security', text: 'Building security' },
      { type: 'p', text: 'Tell security or the concierge that a recovery truck is coming. Some buildings want the truck’s plate number, and the barrier may need to be opened from the control room.' },
      { type: 'h2', id: 'does-it-roll', text: 'Does the car roll?' },
      { type: 'p', text: 'If the truck can’t reach the car, a car that rolls and steers may be moved up to a level the truck can reach. Say whether the wheels turn and the steering is free.' },
      { type: 'ul', items: ['Height limit photo', 'Level, bay number and zone', 'Building name and the entrance you used', 'Whether the car rolls and steers'] },
      { type: 'note', lead: 'Smell fuel or see smoke?', text: 'Leave the car park and call 997 for the fire service. Don’t try to start the car again.' },
    ],
    relatedServices: ['car-towing-recovery', 'battery-jump-start', 'roadside-assistance'],
    relatedAreas: ['business-bay', 'downtown-dubai', 'dubai-marina-jbr'],
    waContext: { issue: 'Car stuck in a basement car park' },
    metaDescription:
      'Car stuck in a Dubai basement car park? Send the height limit, level, bay and building name so dispatch knows whether a flatbed can reach the car.',
  },
  {
    slug: 'dead-battery-dubai-heat',
    title: 'Dead battery in the heat: signs, fixes and when to call',
    short: 'Dead battery in the heat',
    category: 'battery-tyres',
    excerpt: 'Why summer is hard on batteries, and what a slow crank is telling you.',
    standfirst: 'Heat speeds up the chemistry inside a car battery and shortens its life. In a Dubai summer, a battery that seemed fine can fail with little warning.',
    minutes: 3,
    image: PHOTOS.stockBattery,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    blocks: [
      { type: 'h2', id: 'signs', text: 'Signs the battery is going' },
      { type: 'ul', items: ['The engine turns over slowly before it catches', 'Dash lights dim when you press start', 'A clicking sound and no crank at all', 'The battery warning light comes on while driving', 'The car needed a jump recently'] },
      { type: 'h2', id: 'not-battery', text: 'When it isn’t the battery' },
      { type: 'p', text: 'If the dash lights are bright and steady but nothing turns, the starter motor may be the problem. If the car starts and then dies, think fuel or the alternator. A jump start won’t fix either, and the car may need a garage.' },
      { type: 'h2', id: 'what-to-do', text: 'What to do now' },
      { type: 'p', text: 'Switch off lights, air conditioning and chargers, then try once more. Repeated attempts drain what is left. If it still won’t start, call for a jump start and say what you hear when you press start.' },
      { type: 'h2', id: 'after', text: 'After a jump start' },
      { type: 'p', text: 'Drive for a while so the alternator can recharge the battery, and have it tested soon. A battery that has gone flat once in the heat is likely to do it again.' },
      { type: 'note', lead: 'Never leave a child or a pet in the car', text: 'Not even for a minute while you wait. Cabin temperatures in summer rise dangerously fast.' },
    ],
    relatedServices: ['battery-jump-start', 'car-towing-recovery'],
    relatedAreas: ['al-barsha', 'mirdif', 'jlt'],
    waContext: { service: 'a battery jump start', issue: 'Car won’t start' },
    metaDescription:
      'Dead car battery in the Dubai heat? The warning signs, how to tell if it is really the battery, what to do now and what to expect after a jump start.',
  },
  {
    slug: 'car-towing-cost-dubai',
    title: 'What decides the price of a tow in Dubai',
    short: 'Price of a tow',
    category: 'costs',
    excerpt: 'Distance, vehicle, access and the job, and the one question to ask before loading.',
    standfirst: 'Two tows are rarely the same job, which is why most recovery services quote per call. Here is what goes into the number.',
    minutes: 4,
    image: PHOTOS.rangeRoverDay,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    blocks: [
      { type: 'h2', id: 'distance', text: 'Distance' },
      { type: 'p', text: 'The distance from where the car is to where it is going makes up much of the cost. Give an exact destination, not just an area, so the quote is accurate.' },
      { type: 'h2', id: 'vehicle', text: 'The vehicle' },
      { type: 'p', text: 'Size and weight matter, and so does whether the car rolls, steers and brakes. A car with a locked wheel or no steering takes longer to load.' },
      { type: 'h2', id: 'access', text: 'Access' },
      { type: 'p', text: 'A car on a quiet street is simpler than one three levels underground, on a highway shoulder or on sand. Low-clearance cars need more care on the ramp.' },
      { type: 'h2', id: 'job', text: 'The job itself' },
      { type: 'p', text: 'A jump start or fuel delivery is a shorter job than a full accident recovery. Some roadside jobs end in a tow anyway if the fix doesn’t work, so ask what happens in that case.' },
      { type: 'h2', id: 'ask', text: 'The question to ask before loading' },
      { type: 'p', text: 'Ask for the total price, including any extras, before the car goes on the deck. Confirm where it is going and how you will pay. If the answer is vague, ask again.' },
      { type: 'ul', items: ['Exact pickup point and destination', 'Make, model and whether it rolls', 'Parking level or highway position', 'The total price, agreed before loading'] },
    ],
    relatedServices: ['car-towing-recovery', 'roadside-assistance', 'garage-workshop'],
    relatedAreas: ['business-bay', 'deira', 'jvc'],
    metaDescription:
      'What decides the cost of car towing in Dubai: distance, vehicle, access and the job itself, plus the one question to ask before your car is loaded.',
  },
  {
    slug: 'minor-accident-moving-your-car',
    title: 'After a minor accident: moving your car the right way',
    short: 'After a minor accident',
    category: 'safety',
    excerpt: 'What to sort at the scene before a recovery truck can move the car.',
    standfirst: 'Nobody is hurt, but the car is damaged. Here is the order to do things in, so the car can be moved safely and your insurance claim isn’t held up.',
    minutes: 5,
    image: PHOTOS.gClass,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    blocks: [
      { type: 'note', lead: 'Anyone hurt, or a car in a live lane?', text: 'Call 999 for the police, or 998 for an ambulance, before anything else.' },
      { type: 'h2', id: 'safe', text: 'Make the scene safe' },
      { type: 'p', text: 'Hazards on. If the cars can be driven and nobody is hurt, Dubai Police ask drivers in minor accidents to move them out of the traffic lanes to a safe place nearby. Take photos of the positions first if you can do it safely.' },
      { type: 'h2', id: 'report', text: 'Report it' },
      { type: 'p', text: 'Minor accidents can usually be reported through the Dubai Police app, or by calling 901 for non-emergencies. You will need the report for any insurance claim and for repairs.' },
      { type: 'h2', id: 'details', text: 'Swap details and take photos' },
      { type: 'ul', items: ['Photos of both cars, the damage and the plates', 'The other driver’s name, phone number and insurer', 'Where and when it happened', 'Any witness contact details'] },
      { type: 'h2', id: 'drive', text: 'Should you drive it?' },
      { type: 'p', text: 'Not if a wheel is bent, the steering pulls, fluid is leaking, a warning light is on or the airbags have gone off. Those cars should go on a flatbed.' },
      { type: 'h2', id: 'move', text: 'Arranging the recovery' },
      { type: 'p', text: 'Ask your insurer where the car should go before calling recovery. Then tell the recovery service which wheels are damaged, whether the police report has been issued, and the destination.' },
    ],
    relatedServices: ['car-towing-recovery', 'roadside-assistance'],
    relatedAreas: ['sheikh-zayed-road', 'deira', 'business-bay'],
    waContext: { service: 'accident recovery' },
    metaDescription:
      'After a minor accident in Dubai: make the scene safe, report it, collect details and decide whether the car can be driven or needs a flatbed recovery.',
  },
  {
    slug: 'flat-tyre-no-spare',
    title: 'Flat tyre with no spare: your options',
    short: 'Flat tyre, no spare',
    category: 'battery-tyres',
    excerpt: 'Sealant kits, run-flats and when the car simply has to go on the deck.',
    standfirst: 'More and more cars leave the factory without a spare wheel. If yours has gone flat, these are your real options.',
    minutes: 3,
    image: PHOTOS.stockTyre,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: PUBLISHED,
    blocks: [
      { type: 'h2', id: 'check', text: 'Check what you actually have' },
      { type: 'p', text: 'Look under the boot floor. You may find a full spare, a narrow space-saver, a sealant kit with a small compressor, or nothing at all. Run-flat tyres are marked on the sidewall.' },
      { type: 'h2', id: 'sealant', text: 'Sealant kits' },
      { type: 'p', text: 'A sealant kit can get you moving after a small puncture in the tread. It won’t fix a cut in the sidewall, a burst tyre or a tyre that has come off the rim.' },
      { type: 'h2', id: 'run-flat', text: 'Run-flat tyres' },
      { type: 'p', text: 'Run-flats let you drive a limited distance at reduced speed; your handbook gives the figures. Past that, the tyre can fail and the car should not be driven.' },
      { type: 'h2', id: 'flatbed', text: 'When the car has to go on the deck' },
      { type: 'p', text: 'No spare, no usable sealant, or a run-flat driven too far: the car goes on a flatbed to a tyre shop. Tell the recovery service which tyre is damaged and where you would like the car taken.' },
      { type: 'dont', title: 'Don’t', items: ['Drive on a flat tyre to reach a shop', 'Jack the car up on soft sand or a slope', 'Change a wheel on the traffic side of a live road'] },
    ],
    relatedServices: ['flat-tyre-help', 'car-towing-recovery'],
    relatedAreas: ['jvc', 'al-barsha', 'mirdif'],
    waContext: { service: 'help with a flat tyre', issue: 'Flat tyre, no spare' },
    metaDescription:
      'Flat tyre in Dubai and no spare wheel? What sealant kits and run-flat tyres can and can’t do, and when the car needs to go on a flatbed to a tyre shop.',
  },
];

export const findGuide = (slug: string): GuideItem | undefined => GUIDES.find((g) => g.slug === slug);

export const categoryTag = (category: GuideCategory): string =>
  GUIDE_CATEGORIES.find((c) => c.key === category)?.tag ?? category.toUpperCase();
