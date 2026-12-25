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
  | { type: 'table'; caption: string; head: readonly [string, string]; rows: readonly (readonly [string, string])[] }
  | { type: 'link'; lead: string; text: string; href: string; label: string };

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
    title: 'Sheikh Zayed Road breakdown: what to do first',
    short: 'Sheikh Zayed Road breakdown',
    category: 'safety',
    excerpt: 'Six steps, in the right order, for one of the hardest places in Dubai to stop.',
    standfirst: 'Quick answer: get out of the live lanes, hazards on, everyone behind the barrier, then call 999 if a lane is blocked or anyone is hurt, and recovery on +971 50 164 5421 once the road is safe. The order matters more than speed.',
    minutes: 5,
    image: PHOTOS.stockSzr,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-26',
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
      { type: 'h2', id: 'why-szr', text: 'Why Sheikh Zayed Road is unforgiving' },
      { type: 'p', text: 'Sheikh Zayed Road carries fast, dense traffic past towers, interchanges and metro stations, and the hard shoulder is not a safe place to work on a car. Drivers behind you may not see a stopped vehicle until late, especially where the road curves, climbs or passes under a bridge. That is why the sequence above puts people behind the barrier before anything to do with the car itself. A flat tyre can wait. A person standing in the wrong place cannot be protected by hazard lights alone.' },
      { type: 'p', text: 'It is also a long road with similar-looking stretches. Towers repeat, exits come quickly and a pin dropped from a moving car can land on the wrong side of the highway. Direction of travel and the last interchange you passed are worth more than a rough area name, because the recovery truck has to approach you from the same direction as the traffic. If it overshoots your exit, it may have to travel a long way to turn around.' },
      { type: 'h2', id: 'still-moving', text: 'If the car is still moving' },
      { type: 'p', text: 'A car that is losing power, overheating or making a new noise gives you a choice a dead car does not. Ease off, signal early and aim for the hard shoulder or the next exit while you still have momentum. A service road, petrol station forecourt or side street is safer than the shoulder and easier for a truck to load from. Do not stop in a lane to check a warning light, and do not reverse back to an exit you have passed.' },
      { type: 'p', text: 'If the steering goes heavy or the brake pedal feels different, hold the wheel firmly and slow down in a straight line. Sudden lane changes in a sick car are how a breakdown becomes a collision. Once you are stopped, keep the wheels turned away from traffic where the shoulder allows it, and apply the parking brake before anyone gets out.' },
      { type: 'h2', id: 'passengers', text: 'Passengers, children and the heat' },
      { type: 'p', text: 'Move children and older passengers behind the barrier first, through the doors away from traffic. In summer the wait itself is a risk: shade behind the barrier is better than sitting in a car with no air conditioning, and nobody should stay in the vehicle while it is being loaded. Keep water with you if you have it, and tell dispatch if anyone in the group is unwell, very young or struggling with the heat, so that can be factored into the plan.' },
      { type: 'h2', id: 'dispatch-needs', text: 'What dispatch needs from you' },
      { type: 'table', caption: 'The details that let dispatch send the right truck to the right side of Sheikh Zayed Road first time.', head: ['Detail', 'Why it matters'], rows: [['Direction of travel', 'Towards Abu Dhabi or towards Deira and Sharjah decides the approach'], ['Last interchange or exit passed', 'Fixes your position along a long, similar-looking road'], ['Live location pin', 'Confirms the spot, checked against your direction'], ['What the car does now', 'Rolls, steers, starts, or none of those'], ['Passengers with you', 'Children, older passengers or anyone unwell changes the plan'], ['Destination', 'Garage, dealer or home address, agreed before loading']] },
      { type: 'h2', id: 'while-waiting', text: 'While you wait for the truck' },
      { type: 'p', text: 'Stay behind the barrier and keep an eye on traffic rather than on your phone. If the police attend, follow their instructions about where to stand and whether the car can be moved before recovery arrives. When the truck comes, it will position to shield the loading area as much as the shoulder allows. Wait for the driver to tell you where to stand, hand over the keys, and confirm the destination and total price before the car goes up the deck.' },
      { type: 'p', text: 'Take your valuables, documents and anything you need from the car before it is loaded, because getting back into a car on a deck at the roadside is not safe. If the car is going to a workshop, a photo of the dashboard mileage and the car’s condition before loading is a sensible habit. Then travel with the truck if there is room, or arrange your own way to the destination and meet it there.' },
    ],
    faqs: [
      { q: 'Should I call 999 or recovery first on Sheikh Zayed Road?', a: 'If anyone is hurt, a live lane is blocked or the car cannot be moved out of traffic, call 999 first. Once people are safe and the car is on the shoulder or off the road, call recovery on +971 50 164 5421 with your direction and last exit.' },
      { q: 'Can I change a flat tyre on the hard shoulder?', a: 'Only if you can do it entirely away from traffic, on firm level ground, with everyone behind the barrier. On Sheikh Zayed Road that is rarely true, so the safer choice is usually recovery to a tyre shop or a safe side street.' },
      { q: 'What location details does the driver need?', a: 'Your direction of travel, the last interchange or exit you passed, a landmark you can see and a live WhatsApp pin if you have signal. Direction matters most, because the truck must approach from the same side as the traffic.' },
      { q: 'Can passengers ride in the car while it is loaded?', a: 'No. Everyone waits behind the barrier during loading. Ask dispatch about riding in the truck cab, or arrange your own transport to the destination.' },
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
    title: 'Basement car park breakdown: tell the driver',
    short: 'Basement car park breakdown',
    category: 'parking',
    excerpt: 'Height limits, levels and building security: the details that decide the truck.',
    standfirst: 'Quick answer: send dispatch the height limit at the ramp, your level and bay number, the building name and whether the car rolls and steers. Those four details decide whether a recovery truck can reach your car underground, or whether it is fixed in place or moved up first. Call +971 50 164 5421 any hour.',
    minutes: 5,
    image: PHOTOS.camaroResidential,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-26',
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
      { type: 'h2', id: 'why-hard', text: 'Why basements are hard for recovery trucks' },
      { type: 'p', text: 'A recovery truck is taller, longer and heavier than the cars a basement was designed for. The entrance ramp sets the first limit, but it is not the only one. Ramps turn, ceilings drop under beams and pipes, pillars sit where a long vehicle wants to swing, and the turning circle that works for a saloon can be impossible for a truck with a deck. A height sign that looks generous at the entrance can still hide a low beam two levels down.' },
      { type: 'p', text: 'That is why dispatch asks questions instead of simply promising to drive in. Sending a truck that cannot fit wastes your time and can block a ramp for every other resident. The honest answer might be that the truck can reach you, that it can reach an upper level, or that the car needs help where it stands first. Each of those is a workable plan, as long as it is chosen before the truck arrives.' },
      { type: 'h2', id: 'fix-in-place', text: 'When the car is fixed where it stands' },
      { type: 'p', text: 'Many basement callouts never need the deck. A flat battery can be jump started in the bay. A flat tyre can be changed for the spare where the car sits, if there is room to work safely. Fuel can be brought down to a car that ran dry. These jobs only need a person and equipment to reach the car, not the whole truck, so a low ceiling stops mattering.' },
      { type: 'p', text: 'Tell dispatch exactly what the car does when you try to start it, and whether a tyre is flat or damaged. A clicking sound, dim dash lights, a slow crank or complete silence each point at a different fix. Guessing wastes a trip; describing the symptoms lets the right equipment come down in the lift or on foot from the entrance.' },
      { type: 'h2', id: 'move-up', text: 'When the car has to come up first' },
      { type: 'p', text: 'If the car needs a workshop and the truck cannot reach its level, the car may need to be moved to a level or area the truck can reach. A car that rolls, steers and brakes can sometimes be driven or carefully manoeuvred up. A car with a locked wheel, broken steering or no keys is a slower, more specialised job, and dispatch needs to know before anyone arrives.' },
      { type: 'p', text: 'Never push a car up a ramp by hand, and never let it roll down one hoping to stop at the bottom. Ramps are steeper than they look, and a car with no engine has heavy steering and limited brake assistance. If the car cannot be moved safely by the people on site, say so and let dispatch plan equipment for it instead.' },
      { type: 'h2', id: 'prepare', text: 'Preparing for the driver' },
      { type: 'ul', items: ['Meet the driver at the entrance if you can, or tell security exactly where to send them', 'Have the key or fob ready, including any spare if the main one is flat', 'Clear shopping, boxes or a second car blocking the bay beside yours', 'Note the destination garage before the car moves, so the quote covers the whole job', 'Keep children and pets out of the driving lanes while vehicles are moving'] },
      { type: 'p', text: 'Underground signal is often poor, so agree how you will stay in contact: a call from the ramp entrance, WhatsApp messages that send when you surface, or meeting at the security desk. A driver circling a basement looking for a bay number, while your phone shows no signal, is the most common avoidable delay in tower pickups.' },
      { type: 'h2', id: 'price', text: 'What the basement does to the price' },
      { type: 'p', text: 'Access is one of the factors in a per-job quote, alongside distance, the vehicle and the work itself. A car the truck can load at street level is a simpler job than one that must be fixed in place, moved between levels or loaded in a tight bay. Accurate details at the start are what keep the quote firm: the height photo, the level and whether the car rolls are worth more than any negotiation later.' },
    ],
    faqs: [
      { q: 'Can a recovery truck enter a basement car park in Dubai?', a: 'Sometimes. It depends on the height limit, ramp turns and ceiling clearance on your level. Send dispatch a photo of the height sign, your level and bay, and they will say honestly whether the truck can reach you or the car is helped another way.' },
      { q: 'My car will not start underground. Do I need a tow?', a: 'Not always. A flat battery can often be jump started in the bay, and a flat tyre changed for the spare where the car stands. Describe what happens when you press start so the right equipment comes to the car.' },
      { q: 'What if the truck cannot reach my level?', a: 'The car may be fixed in place, or moved to a level the truck can reach if it rolls and steers safely. A car that cannot roll needs specialised handling, so tell dispatch about locked wheels, steering or missing keys before arrival.' },
      { q: 'What should I tell building security?', a: 'That a recovery driver or truck is coming, which level and bay, and whether the barrier needs opening. Some buildings ask for the truck plate number, which dispatch can give you on the call.' },
    ],
    relatedServices: ['car-towing', 'battery-jump-start', 'roadside-assistance'],
    relatedAreas: ['business-bay', 'downtown-dubai', 'dubai-marina-jbr'],
    waContext: { issue: 'Car stuck in a basement car park' },
    metaDescription:
      'Car stuck in a Dubai basement car park? Send the height limit, level, bay and building name so dispatch knows whether a recovery truck can reach the car.',
  },
  {
    slug: 'dead-battery-dubai-heat',
    title: 'Dead battery in Dubai heat: signs and fixes',
    short: 'Dead battery in the heat',
    category: 'battery-tyres',
    excerpt: 'Why summer is hard on batteries, and what a slow crank is telling you.',
    standfirst: 'Quick answer: a slow crank, dim dash lights or clicking with no start usually means the battery, especially after hot days parked outside. Switch everything off, try once, and if it still will not start call +971 50 164 5421 for a jump start in Dubai, day or night. Heat shortens battery life, so a battery that has gone flat once should be tested soon after.',
    minutes: 5,
    image: PHOTOS.stockBattery,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-26',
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
      { type: 'h2', id: 'why-heat', text: 'Why heat kills batteries early' },
      { type: 'p', text: 'A car battery is a chemical store, and heat speeds up every reaction inside it, including the ones that wear it out. Fluid evaporates faster, plates corrode sooner and a battery that would last years in a mild climate can be finished much earlier after repeated summers of hot parking. Short trips make it worse, because the alternator never quite replaces what starting and air conditioning take out.' },
      { type: 'p', text: 'The failure often looks sudden. The car starts normally in the morning, sits in the sun all day, and clicks in the evening. Nothing about that day was special; the battery had been losing capacity for months and the hot afternoon was simply where it crossed the line. That is why a slow crank should never be ignored in summer. It is the battery asking to be tested while you still get to choose where.' },
      { type: 'h2', id: 'jump-safely', text: 'Jump starting safely' },
      { type: 'p', text: 'If you have leads and a donor car, the order matters. Both cars off, then connect the red lead to the flat battery positive terminal, the other red end to the donor positive, the black lead to the donor negative, and the last black clamp to a solid metal earth point on the dead car away from the battery. Start the donor car, then try the dead one. Remove the leads in reverse order once it is running.' },
      { type: 'p', text: 'Keep faces and hands away from the battery while connecting, never let the clamps touch each other, and do not jump a battery that is swollen, leaking, cracked or smells strongly of rotten eggs. That battery needs replacing, not charging, and forcing it can make things worse. If any of this sounds uncertain, that is exactly what a callout is for: the equipment arrives with someone who does it daily.' },
      { type: 'h2', id: 'ev-hybrid', text: 'Electric and hybrid cars' },
      { type: 'p', text: 'Electric and hybrid cars still carry a conventional low-voltage battery that wakes the car up, and it can go flat just like any other, especially after the car sits unused. The jump points and procedure differ by model and are described in the handbook. Tell dispatch the exact make and model so the right method is used, and never connect leads to anything marked as high voltage.' },
      { type: 'h2', id: 'test-replace', text: 'Test, charge or replace?' },
      { type: 'p', text: 'A jump start answers one question: can the car run? It does not answer whether the battery will start it tomorrow. After a jump, have the battery and charging system tested. A battery that holds charge and passes a load test may have been drained by lights left on or a long park. One that fails the test, is visibly old or has needed repeated jumps should be replaced before it strands you somewhere worse.' },
      { type: 'ul', items: ['Lights or accessories left on: charge fully and test before replacing', 'Slow crank getting worse over weeks: test soon, replacement is likely', 'Clicking after a recent jump: the battery is probably finished', 'Warning light while driving: charging system fault, get it checked promptly'] },
      { type: 'h2', id: 'prevention', text: 'Making the next battery last' },
      { type: 'p', text: 'Shade helps more than anything you can buy. Covered parking, even for part of the day, reduces the heat the battery soaks in. Longer drives that fully recharge it help too, as does keeping terminals clean and tight, since corrosion adds resistance exactly where the starter needs current. If the car will sit unused for a long stretch, ask a garage about a maintainer rather than letting it go completely flat, which damages a battery further.' },
      { type: 'p', text: 'And keep the number saved. A dead battery at home is an inconvenience; the same battery in a basement, at the airport or on a highway shoulder is a different day entirely. Knowing who to call, and being able to describe the symptoms, turns it back into an inconvenience.' },
    ],
    faqs: [
      { q: 'How do I know if it is the battery or the starter motor?', a: 'Dim dash lights, a slow crank or rapid clicking point at the battery. Bright steady lights with a single click or silence can mean the starter motor. Tell dispatch what you hear and see, because a jump start only fixes the battery case.' },
      { q: 'Will a jump start damage my car electronics?', a: 'Done in the right order with the right points, a jump start is a normal procedure. The risk comes from reversed leads, touching clamps or jumping a damaged battery. If you are unsure, have it done for you rather than experimenting.' },
      { q: 'How long should I drive after a jump start?', a: 'Long enough for the alternator to put meaningful charge back, then have the battery tested the same day if you can. Short hops with the air conditioning running may not recharge it, and it can fail again at the next stop.' },
      { q: 'My electric car will not wake up. Is that the main battery?', a: 'Usually it is the small low-voltage battery that powers the car systems, not the main traction battery. The jump procedure is model-specific, so give dispatch the exact make and model and follow the handbook points.' },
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
      'Quick answer: there is no single fixed price for a tow in Dubai, because no two jobs are the same. The quote follows the distance, the vehicle, the access and the work involved, and it is agreed per job before the car is loaded. Call +971 50 164 5421 with your pin, car model and destination for a quote on your exact job. Here is how each part moves the number, and how to get a quote you can trust.',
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
    title: 'Minor accident in Dubai: moving your car',
    short: 'After a minor accident',
    category: 'safety',
    excerpt: 'What to sort at the scene before a recovery truck can move the car.',
    standfirst: 'Quick answer: make the scene safe, move drivable cars out of the lanes if nobody is hurt, photograph everything, report the accident through the Dubai Police app or 901, then ask your insurer where the car should go before calling recovery on +971 50 164 5421. That order protects people first and keeps the insurance claim clean.',
    minutes: 5,
    image: PHOTOS.gClass,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-26',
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
      { type: 'link', lead: 'Official channel:', text: 'Dubai Police handle accident reports in Dubai, through their app, website and the 901 non-emergency line.', href: 'https://www.dubaipolice.gov.ae/', label: 'Dubai Police official website' },
      { type: 'h2', id: 'first-minutes', text: 'The first few minutes set the tone' },
      { type: 'p', text: 'Adrenaline makes people rush to inspect damage in live traffic. Resist that. Hazards on, check everyone in your car, and only step out where it is safe. If the cars can move and nobody is hurt, getting them out of the lanes protects everyone and keeps traffic flowing, which is what Dubai Police ask drivers to do after minor accidents. A quick photo of the positions before moving helps the report, but only if it can be taken from a safe place.' },
      { type: 'p', text: 'Stay calm with the other driver, even if you are sure they were at fault. Fault is decided through the report and the insurers, not at the roadside, and an argument helps neither. Exchange details politely, avoid admitting or assigning blame in the heat of the moment, and let the process do its work.' },
      { type: 'h2', id: 'photos', text: 'Photographs that actually help' },
      { type: 'ul', items: ['Both cars together, showing positions, lanes and direction of travel', 'Each car from all sides, with the plate readable in at least one shot', 'Close-ups of the damage on both vehicles', 'Skid marks, debris, signs or signals that show how it happened', 'The other driver licence, registration and insurance details, with permission', 'Your dashboard mileage and fuel level before the car is moved or loaded'] },
      { type: 'p', text: 'Take more than you think you need, in daylight if possible, and back them up. Photos taken at the scene are worth more than any description written later, for the police report, the insurer and the workshop estimating the repair. If a witness stopped, their name and number belong in the same set of notes.' },
      { type: 'h2', id: 'drive-or-tow', text: 'Drive it or recover it?' },
      { type: 'table', caption: 'A simple check after a minor accident. Any single item in the right-hand column means recovery, not driving.', head: ['Check', 'Recover instead if'], rows: [['Wheels and tyres', 'A wheel is bent, a tyre is cut or the car pulls to one side'], ['Steering', 'The wheel sits off-centre or the steering feels heavy or loose'], ['Fluids', 'Oil, coolant or fuel is leaking under the car'], ['Lights and warnings', 'Airbags deployed or a serious warning light stays on'], ['Bodywork', 'Panels rub a tyre or a door or bonnet will not close'], ['You', 'You are shaken, hurt or unsure; do not drive on adrenaline']] },
      { type: 'h2', id: 'loading', text: 'Loading a damaged car' },
      { type: 'p', text: 'A damaged car is loaded differently from a healthy one. A bent wheel may not roll straight, broken suspension can drop the body onto the deck edge, and leaking fluid needs containing. Tell dispatch exactly which corners are damaged and whether the car rolls and steers, so the driver arrives expecting the car you actually have. Surprises at the roadside slow everything down and can add damage to a car that is already hurt.' },
      { type: 'p', text: 'Remove valuables and documents before loading, and note anything already broken inside the car. Confirm the destination and total price before the car goes on the deck, and get the name of the place it is being taken to. If the insurer wants it at an approved workshop or an assessment yard, that instruction outranks convenience, because moving it twice helps nobody.' },
      { type: 'h2', id: 'rental', text: 'Rental, company and borrowed cars' },
      { type: 'p', text: 'If the car is rented, leased or belongs to your employer, call that company early, alongside the report. Their process may decide where the car goes and who authorises recovery, and following it protects you from paying for decisions that were theirs to make. Keep every reference number, report copy and receipt together from the first call.' },
    ],
    faqs: [
      { q: 'Do I call 999 after a minor accident in Dubai?', a: 'Call 999 if anyone is hurt, a lane is blocked or you are unsure what to do. For a minor accident with no injuries, report through the Dubai Police app or website, or call 901 for non-emergency guidance.' },
      { q: 'Should I move the cars before the police arrive?', a: 'If nobody is hurt and the cars can be driven, Dubai Police ask drivers to move them out of the traffic lanes to a safe place nearby. Photograph the positions first if you can do so safely.' },
      { q: 'Who decides where my car is taken?', a: 'Ask your insurer first; they may require an approved workshop or assessment location. Then tell recovery the destination, which wheels are damaged and whether the police report has been issued.' },
      { q: 'Can I drive home with light damage?', a: 'Only if the wheels, steering, tyres and lights are all sound, nothing leaks and no serious warning shows. Any doubt means recovery, because driving a damaged car can turn a repair into a bigger one.' },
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
    standfirst: 'Quick answer: check under the boot floor for a spare, space-saver or sealant kit, and look for run-flat markings on the tyre sidewall. Sealant can seal a small tread puncture, run-flats allow a limited drive at reduced speed, and anything worse needs recovery to a tyre shop: call +971 50 164 5421 any hour in Dubai. Never drive on a fully flat tyre.',
    minutes: 5,
    image: PHOTOS.stockTyre,
    author: AUTHOR,
    publishedAt: PUBLISHED,
    updatedAt: '2026-12-26',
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
      { type: 'h2', id: 'read-damage', text: 'Read the damage before choosing' },
      { type: 'p', text: 'Where the tyre failed decides everything. A nail or screw in the tread, with the tyre still seated on the rim, is the case sealant kits and tyre shops handle well. A cut in the sidewall, a bulge, a burst or a tyre that has come away from the rim is not repairable at the roadside, and sealant poured into it only makes the eventual cleanup worse. Look before you act, with the car safely parked and hazards on.' },
      { type: 'p', text: 'Also check the other tyres while you are there. Running over debris often damages more than one, and a second soft tyre changes the plan from a wheel change to a recovery. The pressure warning light may have been telling you about a slow leak for days, so the flat you can see might not be the only problem.' },
      { type: 'h2', id: 'using-sealant', text: 'Using a sealant kit properly' },
      { type: 'p', text: 'Follow the kit instructions exactly, because designs differ. In general the sealant goes in through the valve, the compressor inflates the tyre, and then the car is driven gently so the sealant spreads and finds the hole, before the pressure is checked again. The repair is temporary by design. The tyre still needs a tyre shop to inspect it from inside, and you must tell them sealant is in there.' },
      { type: 'p', text: 'Sealant has a shelf life, and a kit that has baked in a hot boot for years may not perform. Check the date on the bottle when you find it, not when you need it. If the tyre will not hold air after the kit, stop trying: repeated inflation attempts on a damaged tyre help nobody, and the car should be recovered instead.' },
      { type: 'h2', id: 'space-saver', text: 'Space-saver spares and their limits' },
      { type: 'p', text: 'A narrow space-saver is a get-you-to-a-tyre-shop wheel, not a normal one. Your handbook gives its speed and distance limits, and they are lower than most drivers expect. Fit it only on firm, level ground away from traffic, tighten the nuts in a star pattern, and re-check them after a short drive. Then go directly to a tyre shop rather than finishing the week on it.' },
      { type: 'h2', id: 'changing-safely', text: 'Changing a wheel safely' },
      { type: 'ul', items: ['Park on firm, level ground with hazards on and the parking brake set', 'Loosen the wheel nuts slightly before jacking the car up', 'Jack only at the points shown in the handbook', 'Never put any part of your body under a car held by a jack', 'Tighten nuts in a star pattern, lower the car, then tighten again', 'Check the spare pressure before driving away'] },
      { type: 'p', text: 'If any part of that list cannot be met where you stopped, the wheel change waits. A highway shoulder, soft sand, a slope or a tight basement bay are all places where a jack can slip or a driver can be exposed to traffic. Recovery to a tyre shop is the safer tool for those spots, and dispatch would rather hear that honestly than arrive to a car already half lifted.' },
      { type: 'h2', id: 'tyre-shop', text: 'Choosing the destination' },
      { type: 'p', text: 'Tell dispatch which tyre is damaged, what the car carries as a spare, and where you would like it taken. A tyre shop that stocks your size saves a second trip, so if you know the size from the sidewall, pass it on. The quote is agreed before loading, like any other job, and depends on distance, the vehicle and access where the car sits.' },
      { type: 'h2', id: 'prevention', text: 'Fewer flats next time' },
      { type: 'p', text: 'Most flats announce themselves slowly. A pressure warning, a tyre that needs air every week or visible cracking and worn tread are all early warnings that are cheap to act on at a tyre shop and expensive to ignore on a highway. Check pressures including the spare, replace tyres that are old even if tread remains, and know what is under your boot floor before the day you need it.' },
    ],
    faqs: [
      { q: 'Can sealant fix any flat tyre?', a: 'No. Sealant is for small punctures in the tread. Sidewall cuts, bulges, bursts or a tyre off the rim cannot be sealed safely and the car needs recovery to a tyre shop.' },
      { q: 'How far can I drive on a run-flat tyre?', a: 'Only the limited distance at reduced speed given in your handbook. Beyond that the tyre can fail and the wheel can be damaged, so treat the limit as a route to a tyre shop, not extra days of driving.' },
      { q: 'Is it safe to change a wheel where I stopped?', a: 'Only on firm, level ground away from traffic, with room to work on the safe side of the car. On a highway shoulder, slope, sand or tight bay, recovery is the safer choice.' },
      { q: 'What should I tell dispatch about a flat tyre?', a: 'Which tyre is damaged, whether you have a spare, space-saver, sealant kit or run-flats, where the car is parked and which tyre shop you want. That decides whether help fixes it in place or loads the car.' },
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
