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
  | { type: 'dont'; title: string; items: readonly string[] }
  | { type: 'table'; caption: string; head: readonly [string, string]; rows: readonly (readonly [string, string])[] };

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
  /** Visible FAQs under the article; also emitted as FAQ schema. */
  faqs?: readonly { q: string; a: string }[];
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
    relatedServices: ['car-towing', 'fuel-delivery', 'flat-tyre'],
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
    standfirst: 'Most Dubai towers park cars underground. Four details help dispatch work out whether a recovery truck can reach yours.',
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
    relatedServices: ['car-towing', 'battery-jump-start', 'roadside-assistance'],
    relatedAreas: ['business-bay', 'downtown-dubai', 'dubai-marina-jbr'],
    waContext: { issue: 'Car stuck in a basement car park' },
    metaDescription:
      'Car stuck in a Dubai basement car park? Send the height limit, level, bay and building name so dispatch knows whether a recovery truck can reach the car.',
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
    relatedServices: ['battery-jump-start', 'car-towing'],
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
    standfirst:
      'Quick answer: there is no single fixed price for a tow in Dubai, because no two jobs are the same. The quote follows the distance, the vehicle, the access and the work involved, and it is agreed per job before the car is loaded. Here is how each part moves the number, and how to get a quote you can trust.',
    minutes: 5,
    image: PHOTOS.rangeRoverDay,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-26',
    blocks: [
      { type: 'h2', id: 'no-fixed-price', text: 'Why there is no fixed price list' },
      { type: 'p', text: 'A short move across one neighbourhood and a cross-city recovery from a highway shoulder are both called a tow, but they are very different amounts of work. One takes a driver and a truck for a short round trip. The other can mean a long drive to reach you, careful loading in a difficult spot, and a long carry to the garage. A single published price would either overcharge the easy jobs or fall apart on the hard ones, so honest recovery services quote per job instead.' },
      { type: 'p', text: 'That does not mean the price should be a surprise. With the right details, dispatch can quote for your exact job on the call, before the truck sets off. The sections below explain what goes into that quote, so you can see why two quotes for what sounds like the same tow can differ, and what to tell dispatch so your quote is accurate the first time.' },
      { type: 'h2', id: 'distance', text: 'Distance: both legs of the trip' },
      { type: 'p', text: 'Distance is usually the biggest part of the price, and it has two legs. The first is the carry itself, from where the car sits to where it is going. The second is the drive to reach you, because the truck starts from wherever it finished its last job. A car two streets from the garage is a smaller job than the same car carried from one end of Dubai to the other.' },
      { type: 'p', text: 'This is why an exact destination matters more than a rough area. Telling dispatch the garage name, a map pin or a building name lets them measure the real trip instead of guessing. If you have not chosen a garage yet, say so. The quote can be given for the likely options, and you can decide before anything is loaded.' },
      { type: 'h2', id: 'vehicle', text: 'The vehicle: size, weight and condition' },
      { type: 'p', text: 'A small saloon and a large SUV do not load the same way. Size and weight decide which truck is sent and how much deck the car takes. Condition matters just as much. A car that rolls, steers and brakes can be driven or winched on smoothly. A car with a locked wheel, broken steering, no keys or damage underneath needs slower, more careful work, and sometimes extra equipment.' },
      { type: 'p', text: 'The drivetrain counts too. Automatics, four-wheel-drives, electric and hybrid cars should travel with every wheel off the road, which means a flatbed rather than a lift-and-roll tow. Low sports cars need a gentler loading angle so the front splitter and sills clear the ramp. None of this is a reason for a vague price. It is a reason to give dispatch the make and model, so the right truck comes first time.' },
      { type: 'h2', id: 'access', text: 'Access: where the car is sitting' },
      { type: 'p', text: 'A car on a quiet street with room around it is the simplest job there is. The same car three levels underground, in a tight tower car park, on a highway hard shoulder or on soft sand takes longer and needs more care. Basement height limits can decide whether the truck can reach the car at all, which is why the height sign at the ramp entrance is worth a photo.' },
      { type: 'p', text: 'Access at the drop-off end counts as well. A workshop with a yard is easy. A villa driveway on a narrow street, a dealer with a busy forecourt or a building that needs security clearance all add time. When you call, describe both ends of the trip honestly. Surprises at either end are what turn a firm quote into an argument.' },
      { type: 'h2', id: 'job', text: 'The job itself: fix, carry, or both' },
      { type: 'p', text: 'Not every call ends with a car on a deck. A jump start, a spare wheel fitted or a can of fuel is a shorter job than a full recovery, and it is priced as one. The honest question to ask is what happens if the fix does not work. If a jump start fails and the car then needs carrying to a garage, you should know how that changes the price before the driver starts, not after.' },
      { type: 'p', text: 'Accident recovery sits at the other end. Damaged wheels, leaking fluids, a police report to wait for or a car held in a yard all add work before the carry even begins. That is not padding. It is the difference between loading a healthy car and moving one that has to be handled slowly so the damage does not get worse.' },
      { type: 'h2', id: 'time', text: 'Time of day and availability' },
      { type: 'p', text: 'Recovery runs around the clock, including nights, weekends and public holidays, and a call at three in the morning is a different job from one in the middle of the working day. How far the nearest available truck has to travel also plays a part. You cannot control either of these, but you are entitled to hear the full price that follows from them before you agree to anything.' },
      { type: 'h2', id: 'factors-table', text: 'The price factors at a glance' },
      {
        type: 'table',
        caption: 'What moves a towing quote up or down in Dubai. Prices are quoted per job, so there are no fixed amounts to list.',
        head: ['Factor', 'What dispatch is weighing'],
        rows: [
          ['Distance to reach you', 'How far the truck travels before the job even starts'],
          ['Carry distance', 'Pickup point to the exact drop-off address'],
          ['Vehicle size and weight', 'Small saloon, large SUV, pickup or van, and which truck it needs'],
          ['Vehicle condition', 'Rolls and steers, or locked wheels, no keys and damage underneath'],
          ['Drivetrain and ride height', 'Automatics, 4x4s, EVs and low cars that need a flatbed and a gentle angle'],
          ['Access at pickup', 'Street, basement level, highway shoulder, tight car park or sand'],
          ['Access at drop-off', 'Workshop yard, villa driveway, dealer forecourt or building security'],
          ['The job itself', 'Roadside fix, full carry, or a fix that may turn into a carry'],
          ['Accident complications', 'Damage, leaks, police paperwork or a yard release'],
          ['Time of day', 'Nights, weekends and public holidays, and truck availability'],
        ],
      },
      { type: 'h2', id: 'get-a-quote', text: 'How to get an accurate quote' },
      { type: 'p', text: 'A good quote takes a short call or a WhatsApp message with the right details. Send these five things and dispatch can price the real job instead of a guess:' },
      { type: 'ul', items: ['A map pin for the car, plus the parking level and height limit if it is underground', 'The make and model, and whether it rolls, steers and has keys', 'What happened: breakdown, puncture, flat battery, accident or locked keys', 'The exact destination: garage name, dealer, home address or a pin', 'Anything unusual: leaking fluid, a locked wheel, a low splitter, no spare'] },
      { type: 'p', text: 'Then ask the one question that protects you: what is the total price, agreed before loading, and how do I pay? Cash or online payment, before or after the job, should be confirmed on the same call. If the answer is vague, ask again. A service that will not name its price before the car goes on the deck is telling you something.' },
      { type: 'note', lead: 'Comparing quotes?', text: 'Compare the total for the same job: same pickup, same destination, same truck type. A low number that grows on arrival is not cheaper than a firm quote given on the call.' },
      { type: 'dont', title: 'Don’t', items: ['Accept a price with no destination agreed', 'Let the car be loaded before the total is confirmed', 'Hide damage or access problems to get a lower quote; they surface on site anyway'] },
    ],
    faqs: [
      { q: 'How much does car recovery cost in Dubai?', a: 'It depends on the job: the distance, the vehicle, the access and the work involved. That is why quotes are given per job. Send your pin, the car model and the destination, and dispatch quotes for that exact trip before the truck sets off.' },
      { q: 'Why will nobody give me a fixed price list?', a: 'Because a short neighbourhood move and a cross-city accident recovery are different amounts of work. A single list price would overcharge easy jobs or collapse on hard ones. A per-job quote, agreed before loading, is the honest version.' },
      { q: 'When do I find out the total price?', a: 'On the call, before anything is loaded, once dispatch has your pin, the car model and the destination. Confirm the total and how you will pay before the car goes on the deck.' },
      { q: 'Does a roadside fix cost the same as a tow?', a: 'No. A jump start, a spare wheel or fuel is a shorter job than carrying the car. Ask what happens to the price if the fix does not work and the car needs a garage after all.' },
      { q: 'How can I keep the price down honestly?', a: 'Give exact details first time, choose a destination before the truck arrives, and have the keys and access ready. Accurate information prevents wasted trips, which is where extra cost creeps in.' },
    ],
    relatedServices: ['car-towing', 'flatbed-recovery', 'roadside-assistance', 'garage-services'],
    relatedAreas: ['business-bay', 'deira', 'jvc', 'sheikh-zayed-road'],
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
      { type: 'p', text: 'Not if a wheel is bent, the steering pulls, fluid is leaking, a warning light is on or the airbags have gone off. Those cars should be recovered rather than driven.' },
      { type: 'h2', id: 'move', text: 'Arranging the recovery' },
      { type: 'p', text: 'Ask your insurer where the car should go before calling recovery. Then tell the recovery service which wheels are damaged, whether the police report has been issued, and the destination.' },
    ],
    relatedServices: ['accident-recovery', 'car-towing', 'roadside-assistance'],
    relatedAreas: ['sheikh-zayed-road', 'deira', 'business-bay'],
    waContext: { service: 'accident recovery' },
    metaDescription:
      'After a minor accident in Dubai: make the scene safe, report it, collect details and decide whether the car can be driven or needs recovery.',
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
      { type: 'h2', id: 'flatbed', text: 'When the car needs to be towed' },
      { type: 'p', text: 'No spare, no usable sealant, or a run-flat driven too far: the car can be taken to a tyre shop. Tell the recovery service which tyre is damaged and where you would like the car taken.' },
      { type: 'dont', title: 'Don’t', items: ['Drive on a flat tyre to reach a shop', 'Jack the car up on soft sand or a slope', 'Change a wheel on the traffic side of a live road'] },
    ],
    relatedServices: ['flat-tyre', 'car-towing'],
    relatedAreas: ['jvc', 'al-barsha', 'mirdif'],
    waContext: { service: 'help with a flat tyre', issue: 'Flat tyre, no spare' },
    metaDescription:
      'Flat tyre in Dubai and no spare wheel? What sealant kits and run-flat tyres can and can’t do, and when to arrange a safe recovery to a tyre shop.',
  },
];

export const findGuide = (slug: string): GuideItem | undefined => GUIDES.find((g) => g.slug === slug);

export const categoryTag = (category: GuideCategory): string =>
  GUIDE_CATEGORIES.find((c) => c.key === category)?.tag ?? category.toUpperCase();
