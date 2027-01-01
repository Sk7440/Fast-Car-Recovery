import { SERVICES, type ServiceRef, type ServiceSlug } from './catalog';
import type { PolicyGated } from './claims';
import { PHOTOS, type SitePhoto } from './images';

/**
 * The ten services, in the order they appear everywhere on the site.
 * Copy is the client's own; facts follow lib/site.ts. No ETAs, no superlatives.
 */

export interface Faq extends PolicyGated {
  q: string;
  a: string;
}

export interface ServiceType {
  title: string;
  body: string;
}

export interface ServiceStep {
  title: string;
  body: string;
}

export interface ServiceLink {
  href: string;
  label: string;
  blurb: string;
}

export interface ServiceItem extends ServiceRef {
  /** Page H1. */
  h1: string;
  /** Red line under the H1. */
  subline: string;
  /** One line for cards. */
  summary: string;
  /** Hero lead. */
  intro: string;
  /** "What's included" checklist. */
  included: readonly string[];
  /** "Types of … we handle": four cards. */
  typesHeading: string;
  types: readonly [ServiceType, ServiceType, ServiceType, ServiceType];
  /** "How it works" numbered steps, where written. */
  steps?: readonly ServiceStep[];
  /** What moves the price up or down. No fixed prices: quotes are per job. */
  priceFactors?: readonly string[];
  /** Descriptive internal links to related services, areas and guides. */
  relatedLinks?: readonly ServiceLink[];
  faqs: readonly Faq[];
  photo: SitePhoto;
  /** Title without the brand suffix. */
  metaTitle: string;
  metaDescription: string;
  updatedAt: string;
}

const ref = (slug: ServiceSlug): ServiceRef => {
  const found = SERVICES.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown service ${slug}`);
  return found;
};

/** Pages whose copy changed in the 26 Dec 2026 service-page passes (Bundles 1–2). */
const UPDATED_SERVICE_PASS = '2026-12-26';

/** Shared, policy-gated FAQ: only renders once the price policy is confirmed. */
const PRICE_FAQ: Faq = {
  q: 'When do I find out the price?',
  a: 'Dispatch gives you the full price on the call, before anything is loaded or fitted. If something changes on site, you hear about it first.',
  requires: 'priceAgreedBeforeLoading',
};

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    ...ref('car-towing'),
    h1: 'Car Towing & Recovery in Dubai',
    subline: 'Day or night, anywhere in Dubai',
    summary: 'Your car moved safely to a home, garage or dealer when it can no longer be driven.',
    intro:
      'Car towing in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421, send your location pin and where the car should go, and dispatch sends a recovery truck to collect it. We tow saloons, SUVs, pickups, vans and lowered cars to your home, workshop, dealer or storage, anywhere in Dubai.',
    included: [
      'Collection from the roadside, a car park, a villa driveway or a basement level',
      'Wheels strapped individually so the car stays still on the deck',
      'Delivery to the address you choose: home, workshop, dealer or storage',
      'Saloons, SUVs, pickups, vans and lowered cars',
      'Dispatch answers by phone and WhatsApp around the clock',
    ],
    typesHeading: 'Car towing jobs we take on',
    types: [
      { title: 'Engine or gearbox failure', body: 'The engine cuts out, overheats or the gearbox refuses to select a gear. We load the car and take it straight to the workshop you name.' },
      { title: 'Cars that should not be towed on their wheels', body: 'Automatics, 4x4s and electric cars can be damaged by a wheels-down tow. They travel fully on the deck instead.' },
      { title: 'Low and sports cars', body: 'Tell us the model and we plan the loading angle so the front splitter and sills clear the ramp.' },
      { title: 'Planned moves', body: 'A car going to a buyer, a body shop or long-term storage can be booked for a time that suits you.' },
    ],
    steps: [
      { title: 'Send your pin and destination', body: 'Call or WhatsApp dispatch with a map pin for the car, the make and model, what went wrong, and the address it should be taken to.' },
      { title: 'Hear the plan and the quote', body: 'Dispatch explains which truck is coming and quotes for that job, based on the distance, the vehicle and how easy it is to reach.' },
      { title: 'The car is loaded and strapped', body: 'The driver loads the car and straps each wheel so it stays still on the deck for the whole trip.' },
      { title: 'Delivered where you chose', body: 'Home, your own workshop, a dealer or storage. You pay by cash or online payment, before or after the job.' },
    ],
    priceFactors: [
      'Distance from where the car sits to the drop-off address',
      'Vehicle size and weight, from a small saloon to a large SUV or pickup',
      'Access: a basement level, a tight car park or a highway shoulder takes longer to load from',
      'The car’s condition: locked wheels, no keys or damage underneath all add work',
      'Time of day and how far the truck has to travel to reach you',
    ],
    relatedLinks: [
      { href: '/services/flatbed-recovery', label: 'Flatbed recovery for automatics, 4x4s and EVs', blurb: 'When every wheel has to ride off the road.' },
      { href: '/locations/sheikh-zayed-road', label: 'Car towing on Sheikh Zayed Road', blurb: 'What dispatch needs if you stopped on the E11.' },
      { href: '/locations/business-bay', label: 'Car towing in Business Bay', blurb: 'Tower basements, canal-side roads and tower entrances.' },
      { href: '/blog/car-towing-cost-dubai', label: 'What decides the price of a tow in Dubai', blurb: 'The four things behind every quote, explained.' },
      { href: '/blog/car-recovery-near-me-dubai', label: 'Car recovery near me in Dubai: get help fast', blurb: 'Live pin, car details and price agreed before loading.' },
      { href: '/locations/dubai', label: 'All Dubai areas we cover', blurb: 'Old town, new districts and every highway.' },
    ],
    faqs: [
      { q: 'Can you collect a car from an underground car park?', a: 'Often, yes. Send us the parking level and the height limit printed at the ramp entrance. If our truck cannot fit, we tell you before anyone sets off.' },
      { q: 'Do I have to stay with the car?', a: 'It is easiest if you do. If you cannot, tell dispatch who will hand over the keys at each end and we arrange it with them.' },
      { q: 'Which garage will you take the car to?', a: 'The one you choose. Give us the garage name or a map pin when you call and we plan the trip.' },
      { q: 'Can you tow an electric or hybrid car?', a: 'Yes. Electric and hybrid cars ride fully on the deck so the drive wheels never turn. Mention the model so the driver knows what to expect.' },
      PRICE_FAQ,
      { q: 'How do I pay?', a: 'Cash or online payment, either before or after the job. Dispatch confirms the options when you book.' },
    ],
    photo: PHOTOS.rangeRoverDay,
    metaTitle: 'Car Towing Dubai | 24/7 Car Recovery',
    metaDescription:
      'Call 050 164 5421 for car towing in Dubai, day or night. Send your location and destination and we send a recovery truck to collect your car.',
    updatedAt: UPDATED_SERVICE_PASS,
  },
  {
    ...ref('flatbed-recovery'),
    h1: 'Flatbed Recovery in Dubai',
    subline: 'All four wheels off the road',
    summary: 'A full flatbed deck for cars that must travel with every wheel off the ground.',
    intro:
      'Flatbed recovery in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421 with your location pin and the car model, and dispatch sends a flatbed truck that carries the whole car on its deck. That is the safe way to move automatics, 4x4s, electric cars, low sports cars and anything damaged underneath.',
    included: [
      'A tilting deck that lowers to the road for a gradual loading angle',
      'Four-point wheel straps rather than chains on the bodywork',
      'Photos of the car before it goes on the deck',
      'Suitable for automatics, AWD and 4x4 vehicles, EVs and hybrids',
      'Delivery to any address in Dubai, or further by arrangement',
    ],
    typesHeading: 'When a flatbed is the right truck',
    types: [
      { title: 'All-wheel-drive and 4x4 vehicles', body: 'Lifting only one axle can strain the transfer box. On a flatbed, the drivetrain stays still.' },
      { title: 'Electric and hybrid cars', body: 'Turning the drive wheels of an EV can generate current in the motor. A flatbed avoids that completely.' },
      { title: 'Prestige and collector cars', body: 'Paintwork, wheels and low bodywork are protected when the car rides on soft straps and a level deck.' },
      { title: 'Non-runners and project cars', body: 'A car with no engine, seized brakes or missing parts can still be winched on and moved.' },
    ],
    steps: [
      { title: 'Tell dispatch the model', body: 'Send a map pin, the make and model, and whether the car rolls and steers. Mention a low ride height or locked steering so the driver comes prepared.' },
      { title: 'Agree the job and the quote', body: 'Dispatch confirms the flatbed suits your car and quotes for the trip before the truck sets off.' },
      { title: 'Loaded at a gentle angle', body: 'The deck tilts down to the road, the car is winched or driven on slowly, and each wheel is strapped to the deck.' },
      { title: 'Carried to your address', body: 'Every wheel stays off the road until the car is unloaded at your home, workshop, dealer or storage.' },
    ],
    priceFactors: [
      'Distance between pickup and drop-off',
      'Vehicle size: a large SUV or pickup takes more deck than a saloon',
      'Loading difficulty: locked wheels, no keys, a low splitter or a tight basement ramp',
      'Access at both ends, including car-park height limits and narrow streets',
      'How far the flatbed travels to reach you, and the time of day',
    ],
    relatedLinks: [
      { href: '/services/car-towing', label: 'Car towing and recovery across Dubai', blurb: 'The everyday tow, when a flatbed is more than you need.' },
      { href: '/services/accident-recovery', label: 'Accident recovery after a collision', blurb: 'Damaged cars carried, not dragged, to the garage.' },
      { href: '/locations/downtown-dubai', label: 'Flatbed recovery in Downtown Dubai', blurb: 'Tower car parks and podium levels around the Boulevard.' },
      { href: '/blog/flatbed-vs-wheel-lift-towing', label: 'Flatbed or wheel-lift: which truck is safer?', blurb: 'Automatics, 4x4s, EVs and low cars explained.' },
      { href: '/blog/ev-hybrid-towing-safely', label: 'Can you tow an electric car? The safe way', blurb: 'Transport mode, the 12V battery and why all wheels stay off the road.' },
      { href: '/blog/basement-car-park-breakdown', label: 'Stuck in a basement car park: what to tell the driver', blurb: 'Height limit, level and bay details that save a wasted trip.' },
      { href: '/locations/dubai-marina-jbr', label: 'Car recovery in Dubai Marina and JBR', blurb: 'Marina towers, podium parking and tight ramps.' },
    ],
    faqs: [
      { q: 'What is the difference between a flatbed and a tow?', a: 'A traditional tow lifts one end of the car and lets the other wheels roll. A flatbed carries the entire car on the deck, which is safer for most modern cars.' },
      { q: 'Can a flatbed carry an SUV or a pickup?', a: 'Yes, most SUVs and pickups fit. For very large or heavy vehicles, tell dispatch the model so we can check the deck before we send it.' },
      { q: 'Will my car be photographed before loading?', a: 'Tell the driver if you want photos taken together before loading, and keep your own copies too.' },
      { q: 'Can the flatbed go into a basement?', a: 'It depends on the clearance at the ramp. Send the height sign and we confirm before setting off.' },
      { q: 'Can you move a car that has no keys?', a: 'If the steering is locked we may need extra equipment. Explain the situation when you call so the right gear comes with the truck.' },
    ],
    photo: PHOTOS.isuzuTruck,
    metaTitle: 'Flatbed Recovery Dubai | 24/7 Flatbed Truck',
    metaDescription:
      'Call 050 164 5421 for flatbed recovery in Dubai. Automatics, 4x4s, EVs and low cars ride with every wheel on the deck. WhatsApp your location pin.',
    updatedAt: UPDATED_SERVICE_PASS,
  },
  {
    ...ref('accident-recovery'),
    h1: 'Accident Recovery in Dubai',
    subline: 'After the police report, we take it from there',
    summary: 'Damaged cars cleared from the scene and taken to the garage or yard you choose.',
    intro:
      'Accident recovery in Dubai, 24 hours a day: once everyone is safe and the police have what they need, call or WhatsApp +971 50 164 5421 with your location pin. Dispatch sends a recovery truck, loads the damaged car carefully, and takes it to your insurer’s garage, a body shop or your home.',
    included: [
      'Loading of cars with damaged wheels, steering or suspension',
      'Debris-safe winching onto the deck',
      'Delivery to your insurer’s approved garage, a body shop or home',
      'Help planning collection from a police or impound yard',
      'Phone and WhatsApp updates while the car is on its way',
    ],
    typesHeading: 'Accident jobs we handle',
    types: [
      { title: 'Minor collisions', body: 'A dented wing or a cracked bumper can hide a bent wheel or a leaking radiator. Moving it on a deck avoids further damage.' },
      { title: 'Cars that will not roll', body: 'Locked wheels or broken suspension need careful winching. The driver takes it slowly so nothing gets worse.' },
      { title: 'Insurance garage transfers', body: 'Give us the garage name from your claim and we deliver the car there directly.' },
      { title: 'Collection after a police report', body: 'If your car was held after the incident, we can collect it once you have the release paperwork.' },
    ],
    steps: [
      { title: 'Make the scene safe first', body: 'If anyone is hurt or the road is blocked, call 999. For a minor collision, follow the police instructions before the car is moved.' },
      { title: 'Send dispatch the details', body: 'A map pin, the make and model, what damage you can see, and where the car should go: insurer garage, body shop or home.' },
      { title: 'The damaged car is loaded', body: 'Locked wheels, broken steering or leaking fluids are handled slowly on the deck so the damage does not get worse.' },
      { title: 'Delivered, with updates', body: 'Dispatch keeps you posted by phone or WhatsApp while the car is on its way to the address you chose.' },
    ],
    priceFactors: [
      'Distance from the scene or yard to the garage or home address',
      'Damage that slows loading: locked wheels, broken suspension, leaking fluids',
      'Vehicle type, from a small saloon to a large SUV',
      'Waiting or access at the scene, a police yard or an impound release',
      'Time of day and how far the truck travels to reach you',
    ],
    relatedLinks: [
      { href: '/blog/accident-car-cannot-be-driven-dubai', label: 'Car cannot be driven after a crash: recovery steps', blurb: 'Police clearance, insurer destination and loading a damaged car.' },
      { href: '/blog/minor-accident-moving-your-car', label: 'After a minor accident: moving your car the right way', blurb: 'Safety, reporting and deciding whether it can be driven.' },
      { href: '/services/flatbed-recovery', label: 'Flatbed recovery for damaged cars', blurb: 'Every wheel on the deck when the car should not roll.' },
      { href: '/services/garage-services', label: 'Garage and workshop support', blurb: 'Help arranging the repair once the car arrives.' },
      { href: '/locations/sheikh-zayed-road', label: 'Accident recovery on Sheikh Zayed Road', blurb: 'Direction, last exit and a safe place to wait.' },
      { href: '/locations/deira', label: 'Car recovery in Deira', blurb: 'Old-town streets, markets and creek-side roads.' },
    ],
    faqs: [
      { q: 'Should I call you or the police first?', a: 'If anyone is hurt or the road is blocked, call 999 first. For a minor collision, follow the police instructions, then call us to move the car.' },
      { q: 'Do I need a police report before you move the car?', a: 'In Dubai the police usually need to record an accident before the car is moved. If you are unsure, ask the officer at the scene, and tell dispatch what they said.' },
      { q: 'Can you take my car to the insurance garage?', a: 'Yes. Share the garage name or location, and the claim reference if the garage asks for it.' },
      { q: 'My car is leaking fluid. Can you still load it?', a: 'Tell dispatch what is leaking if you know. The driver checks before loading and handles it on the deck.' },
      { q: 'Can someone else meet the truck for me?', a: 'Yes. Let us know their name and number so the driver can coordinate with them.' },
    ],
    photo: PHOTOS.gClass,
    metaTitle: 'Accident Recovery Dubai | 24/7 Crash Recovery',
    metaDescription:
      'Call 050 164 5421 for accident recovery in Dubai. Damaged cars loaded safely, taken to your insurer garage, body shop or home once the scene is safe.',
    updatedAt: '2026-12-29',
  },
  {
    ...ref('motorcycle-recovery'),
    h1: 'Motorcycle Recovery in Dubai',
    subline: 'Bikes strapped upright, not laid down',
    summary: 'Bikes and scooters moved upright with straps, from a breakdown or a garage drop-off.',
    intro:
      'Motorcycle recovery in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421 with your location pin and the bike model, and dispatch sends help to load it upright and strap it securely. Sports bikes, cruisers, adventure bikes and scooters travel to your home, a dealer or a bike workshop without being laid down.',
    included: [
      'Upright loading with soft straps on the frame, not the fairings',
      'Sports bikes, cruisers, adventure bikes and scooters',
      'Collection from the roadside, a parking bay or a building basement',
      'Delivery to your home, a dealer or a bike workshop',
      'Dispatch by phone or WhatsApp at any hour',
    ],
    typesHeading: 'Motorcycle jobs we take on',
    types: [
      { title: 'Breakdowns', body: 'Electrical faults, a flat battery or a chain problem that stops the ride. The bike goes straight to your workshop.' },
      { title: 'Punctures', body: 'Most bikes do not carry a spare. We carry the bike to a tyre shop instead.' },
      { title: 'After a fall', body: 'Once the rider is safe and the police are satisfied, we collect the bike from the scene.' },
      { title: 'Dealer and service trips', body: 'Book a collection for a service, a sale or a new owner.' },
    ],
    steps: [
      { title: 'Send your pin and the bike model', body: 'Call or WhatsApp dispatch with where the bike is, what it is, and what stopped the ride: a puncture, a flat battery, a fall or a fault.' },
      { title: 'Hear the plan and the quote', body: 'Dispatch confirms the bike can be carried upright and quotes for the job, based on the distance, the bike and where it is parked.' },
      { title: 'Loaded upright and strapped', body: 'Soft straps go on the frame and solid points, not on painted fairings, so the bike stays upright for the whole trip.' },
      { title: 'Delivered to your address', body: 'Home, a dealer or your bike workshop. You pay by cash or online payment, before or after the job.' },
    ],
    priceFactors: [
      'Distance from where the bike stands to the drop-off address',
      'Bike size and weight, from a small scooter to a heavy touring bike',
      'Access: a basement level, a tight parking bay or a highway shoulder takes longer to load from',
      'The bike’s condition after a fall: bent bars, a locked wheel or leaking fuel all add care and time',
      'Time of day and how far the truck travels to reach you',
    ],
    relatedLinks: [
      { href: '/services/roadside-assistance', label: 'Roadside assistance across Dubai', blurb: 'Help on the spot first, recovery when the ride cannot continue.' },
      { href: '/services/garage-services', label: 'Garage and workshop support', blurb: 'Getting the bike to a workshop and arranging the repair.' },
      { href: '/blog/motorcycle-transport-dubai', label: 'Motorcycle transport done safely', blurb: 'Upright, strapped at solid points, never on a rope.' },
      { href: '/blog/minor-accident-moving-your-car', label: 'After a minor accident: the right order', blurb: 'Safety and reporting before anything is moved.' },
      { href: '/locations/sheikh-zayed-road', label: 'Recovery on Sheikh Zayed Road', blurb: 'Direction, last exit and a safe place to wait.' },
      { href: '/locations/jlt', label: 'Motorcycle recovery in JLT', blurb: 'Cluster car parks and lakeside roads.' },
    ],
    faqs: [
      { q: 'Do you carry heavy touring bikes?', a: 'Yes for most models. Tell dispatch the make and model so the driver brings the right straps.' },
      { q: 'Can I ride along with my bike?', a: 'Ask dispatch when you book. If a seat is not available, we agree where you will meet the truck at the drop-off point.' },
      { q: 'Will the straps mark my bike?', a: 'Straps go on the frame and solid points, not on painted panels. Point out anything delicate before we load.' },
      { q: 'Can you collect a bike from a basement car park?', a: 'Usually, yes. Bikes can often be wheeled up to street level if the truck cannot reach the parking level.' },
      { q: 'Do you move scooters and e-scooters?', a: 'Petrol scooters, yes. For electric scooters, tell us the model and we confirm.' },
    ],
    photo: PHOTOS.jetourT2,
    metaTitle: 'Motorcycle Recovery Dubai | 24/7',
    metaDescription:
      'Call 050 164 5421 for motorcycle recovery in Dubai. Sports bikes, cruisers and scooters loaded upright with soft straps. WhatsApp model and location.',
    updatedAt: UPDATED_SERVICE_PASS,
  },
  {
    ...ref('roadside-assistance'),
    h1: 'Roadside Assistance in Dubai',
    subline: 'Help at the side of the road, wherever you stop',
    summary: 'Help on the spot when the car stops, warns or will not restart, and recovery if it cannot.',
    intro:
      'Roadside assistance in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421, send your location pin and describe what the car is doing. Dispatch works out whether it can be fixed where it stands — a jump start, a spare wheel or fuel — or needs recovery to a workshop, then sends help to suit.',
    included: [
      'A driver who can jump-start, change a wheel or bring fuel on the spot',
      'An honest call on whether the car is safe to drive on',
      'Recovery to a garage when the fix cannot happen on the roadside',
      'Help on highways, city streets, car parks and residential roads',
      'Clear guidance on where to wait safely until we arrive',
    ],
    typesHeading: 'Roadside problems we help with',
    types: [
      { title: 'Warning lights', body: 'An oil or temperature light is a reason to stop. Tell us which symbol is showing and we advise before you go any further.' },
      { title: 'A car that will not restart', body: 'Clicks, a slow crank or total silence all point to different causes. A description helps us send the right help.' },
      { title: 'Punctures and blowouts', body: 'We fit your spare where it is safe to work, or take the car to a tyre shop.' },
      { title: 'Empty tank', body: 'A can of fuel, sized for the short drive to the closest pump.' },
    ],
    steps: [
      { title: 'Get safe, then send your pin', body: 'Pull as far off the road as you can, hazards on, and wait behind the barrier. Send dispatch a map pin and your direction of travel.' },
      { title: 'Describe what the car is doing', body: 'Clicks, warning lights, a puncture or an empty tank each need different help. A short description gets the right kit sent first time.' },
      { title: 'Fixed where it stands, if it can be', body: 'A jump start, your spare wheel fitted, or enough fuel to reach a pump — sorted at the roadside where it is safe to work.' },
      { title: 'Recovered if it cannot', body: 'If the car is not safe to drive on, it is loaded and taken to the garage you choose, and dispatch tells you honestly either way.' },
    ],
    priceFactors: [
      'What the job turns out to be: a jump start is a smaller job than a recovery across the city',
      'Distance the driver travels to reach you, and any tow distance after that',
      'Where you stopped: a highway shoulder or basement level takes longer to work in safely',
      'Vehicle type and access around the car',
      'Time of day, including nights, weekends and public holidays',
    ],
    relatedLinks: [
      { href: '/services/battery-jump-start', label: 'Battery jump start where the car stands', blurb: 'Clicks, a slow crank or a dead dashboard.' },
      { href: '/services/flat-tyre', label: 'Flat tyre change and puncture help', blurb: 'Your spare fitted, or a lift to a tyre shop.' },
      { href: '/services/fuel-delivery', label: 'Emergency fuel delivery', blurb: 'Enough petrol or diesel to reach the nearest station.' },
      { href: '/blog/sheikh-zayed-road-breakdown-what-to-do', label: 'Broken down on Sheikh Zayed Road: what to do first', blurb: 'Six safety steps in the right order.' },
      { href: '/locations/al-barsha', label: 'Roadside assistance in Al Barsha', blurb: 'Mall car parks, villa streets and Al Khail Road exits.' },
    ],
    faqs: [
      { q: 'Where should I wait for help?', a: 'Pull as far off the road as you can, put the hazards on and wait behind the barrier, away from traffic. Never stand between the car and moving lanes.' },
      { q: 'What should I tell dispatch?', a: 'Your location or a map pin, the make and model, what the car is doing and which way you were heading.' },
      { q: 'What if my car cannot be fixed on the spot?', a: 'We take it to the garage you choose. If you do not have one, dispatch can suggest options near you.' },
      { q: 'Do you help on highways like the E11 and E311?', a: 'Yes. On a highway, tell us your direction and the last exit you passed so the driver can approach from the right side.' },
      { q: 'I am not sure what is wrong. Can you still help?', a: 'Yes. Describe what you saw, heard or smelled before the car stopped. That is usually enough for dispatch to decide what to send.' },
      PRICE_FAQ,
    ],
    photo: PHOTOS.rangeRoverNight,
    metaTitle: 'Roadside Assistance Dubai | 24/7 Help',
    metaDescription:
      'Call 050 164 5421 for roadside assistance in Dubai: jump starts, tyres, fuel, lockouts and recovery when the car cannot be fixed where it stands.',
    updatedAt: UPDATED_SERVICE_PASS,
  },
  {
    ...ref('battery-jump-start'),
    h1: 'Battery Jump Start in Dubai',
    subline: 'Flat battery? We come with the leads',
    summary: 'A jump start where the car stands, with recovery if the battery is beyond saving.',
    intro:
      'Battery jump start in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421 with your location pin and the car model, and a driver comes to jump-start the car where it stands — at home, at work, in a mall car park or at the roadside. If it still will not start, we recover it to a garage.',
    included: [
      'A jump start at home, at work, in a mall car park or at the roadside',
      'A quick check for signs that the battery or alternator is failing',
      'Advice on whether the car is safe to drive to a garage',
      'Recovery to a workshop if the car still will not start',
      'Petrol, diesel and hybrid cars (tell us the model first)',
    ],
    typesHeading: 'Battery problems we help with',
    types: [
      { title: 'A car that only clicks', body: 'A single click when you turn the key usually means the battery cannot turn the starter. A jump often solves it.' },
      { title: 'A dead dashboard', body: 'No lights at all can mean a fully drained battery or a loose terminal. We check both.' },
      { title: 'Lights left on', body: 'Interior or headlights left on overnight will flatten most batteries. A jump and a drive normally recover it.' },
      { title: 'Repeat failures', body: 'If it keeps happening, the battery or charging system may be failing. We tell you honestly.' },
    ],
    steps: [
      { title: 'Send your pin and the model', body: 'Call or WhatsApp dispatch with where the car is, the make and model, and what happens when you turn the key or press start.' },
      { title: 'The driver comes to the car', body: 'A jump start needs the driver and the leads, not the truck at the car, so basement and mall car parks are usually fine.' },
      { title: 'Jump-started and checked', body: 'The car is started and the driver looks for signs the battery or alternator is failing, then advises whether it is safe to drive on.' },
      { title: 'Recovered if it will not start', body: 'If the jump does not work, the car can be taken to a garage or battery shop of your choice instead.' },
    ],
    priceFactors: [
      'Distance the driver travels to reach the car',
      'Where the car is parked: a basement level or a highway shoulder takes longer to reach safely',
      'Whether the car starts on the jump or needs recovery to a garage afterwards',
      'Vehicle type: hybrids and some models have their own jump points and procedure',
      'Time of day, including nights and public holidays',
    ],
    relatedLinks: [
      { href: '/blog/dead-battery-dubai-heat', label: 'Dead battery in the Dubai heat: signs and fixes', blurb: 'Slow crank, clicking, or a battery that is finished.' },
      { href: '/blog/jump-start-or-replace-battery', label: 'Jump start or replace the battery?', blurb: 'When a jump is enough, and when a test points to a new battery.' },
      { href: '/blog/car-wont-start-dubai-checks', label: 'Car will not start: read the symptoms first', blurb: 'Clicks, slow crank, or a strong crank that never fires.' },
      { href: '/services/roadside-assistance', label: 'Roadside assistance across Dubai', blurb: 'When you are not sure the battery is the problem.' },
      { href: '/services/car-towing', label: 'Car towing if the car still will not start', blurb: 'Recovery to your garage or a battery shop.' },
      { href: '/locations/jvc', label: 'Jump starts and recovery in JVC', blurb: 'Apartment car parks and villa streets in the circle.' },
      { href: '/locations/mirdif', label: 'Car recovery in Mirdif', blurb: 'Villa driveways and community car parks.' },
    ],
    faqs: [
      { q: 'How do I know it is the battery?', a: 'Clicking, a slow crank, dim lights or a blank dashboard are the usual signs. Describe what you see and hear and we advise.' },
      { q: 'Can you jump-start a hybrid?', a: 'Many hybrids have their own jump points or procedures. Give us the model and the driver comes prepared.' },
      { q: 'Should I drive straight to a garage after a jump?', a: 'If the car starts, a drive of twenty minutes or more helps recharge the battery. If any warning lights stay on, tell us.' },
      { q: 'Can you reach my car in a basement car park?', a: 'Usually, yes. A jump start does not need the truck to reach the car, just the driver and the leads.' },
      { q: 'What if the jump does not work?', a: 'We can take the car to a garage or battery shop of your choice.' },
    ],
    photo: PHOTOS.stockBattery,
    metaTitle: 'Battery Jump Start Dubai | 24/7',
    metaDescription:
      'Call 050 164 5421 for a car battery jump start in Dubai at home, work or roadside. Still will not start? We take the car to your chosen garage.',
    updatedAt: '2026-12-27',
  },
  {
    ...ref('flat-tyre'),
    h1: 'Flat Tyre Change in Dubai',
    subline: 'Your spare fitted, or a lift to a tyre shop',
    summary: 'Your spare fitted at the roadside, or the car taken to a tyre shop when there is none.',
    intro:
      'Flat tyre help in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421 with your location pin, and a driver comes to fit your spare wheel where it is safe to work. If there is no usable spare, or the wheel cannot come off at the roadside, we take the car to a tyre shop of your choice.',
    included: [
      'Fitting your spare wheel or space-saver',
      'Wheel nuts tightened in the right order and checked',
      'Help with locking wheel nuts when you have the key',
      'Recovery to a tyre shop when there is no spare or it is flat too',
      'Advice on how far and how fast you can drive on a space-saver',
    ],
    typesHeading: 'Tyre problems we help with',
    types: [
      { title: 'Slow punctures', body: 'If the tyre is losing air but still holds some, stop before it goes flat and damages the wheel.' },
      { title: 'Blowouts', body: 'After a blowout, check the wheel rim as well as the tyre. We look before fitting the spare.' },
      { title: 'No spare in the boot', body: 'Many cars carry only a repair kit. If it cannot seal the hole, the car goes to a tyre shop.' },
      { title: 'Run-flat tyres', body: 'Run-flats let you drive a short distance at low speed. When that distance is used up, we take the car the rest of the way.' },
    ],
    steps: [
      { title: 'Stop somewhere safe and send your pin', body: 'Pull as far off the road as you can, hazards on. Call or WhatsApp dispatch with your pin, the car model and which tyre is flat.' },
      { title: 'Say what spare you carry', body: 'A full spare, a space-saver, a sealant kit or nothing at all changes the job. Mention the locking wheel nut key if you have one.' },
      { title: 'Your spare fitted, or the car carried', body: 'Where it is safe to work, the driver fits your spare and tightens the nuts in the right order. With no usable spare, the car goes to a tyre shop.' },
      { title: 'Advice before you drive on', body: 'On a space-saver, follow the speed and distance printed on the wheel and get the main tyre replaced soon.' },
    ],
    priceFactors: [
      'Whether your spare can be fitted on the spot or the car needs carrying to a tyre shop, and how far that shop is',
      'Where you stopped: a highway shoulder or a basement level takes longer to work in safely',
      'Vehicle type: a large SUV wheel is a heavier lift than a small saloon wheel',
      'Complications such as a missing locking wheel nut key or a damaged rim after a blowout',
      'Time of day, including nights, weekends and public holidays',
    ],
    relatedLinks: [
      { href: '/blog/flat-tyre-no-spare', label: 'Flat tyre with no spare: your options', blurb: 'Sealant kits, run-flats and when the car goes on the deck.' },
      { href: '/services/roadside-assistance', label: 'Roadside assistance across Dubai', blurb: 'When the puncture is only part of the problem.' },
      { href: '/services/car-towing', label: 'Car towing to a tyre shop', blurb: 'When there is no spare and the car cannot be driven.' },
      { href: '/locations/al-barsha', label: 'Flat tyre help in Al Barsha', blurb: 'Mall car parks, villa streets and Al Khail Road exits.' },
      { href: '/locations/sheikh-zayed-road', label: 'Puncture help on Sheikh Zayed Road', blurb: 'Why the hard shoulder is no place for a jack.' },
    ],
    faqs: [
      { q: 'Can you repair the tyre on the spot?', a: 'We do not repair tyres at the roadside. We fit your spare or carry the car to a tyre shop.' },
      { q: 'I have no locking wheel nut key. What now?', a: 'Without the key, the wheel usually cannot come off safely at the roadside. We can take the car to a workshop that can remove it.' },
      { q: 'Is it safe to change a tyre on the hard shoulder?', a: 'It can be dangerous on a fast road. If the car is close to traffic, we may move it before working on it.' },
      { q: 'How far can I drive on a space-saver?', a: 'Follow the speed and distance printed on the wheel, usually around 80 km/h, and get the main tyre replaced soon.' },
      { q: 'Do you fit new tyres?', a: 'No. We fit your spare or take you to a tyre shop that can supply a new one.' },
    ],
    photo: PHOTOS.stockTyre,
    metaTitle: 'Flat Tyre Change Dubai | 24/7 Puncture Help',
    metaDescription:
      'Call 050 164 5421 for flat tyre help in Dubai. We fit your spare where safe, or take the car to a tyre shop when there is no usable spare wheel.',
    updatedAt: UPDATED_SERVICE_PASS,
  },
  {
    ...ref('fuel-delivery'),
    h1: 'Fuel Delivery in Dubai',
    subline: 'Enough to get you to the pump',
    summary: 'Enough petrol or diesel brought to your car to reach the nearest station.',
    intro:
      'Emergency fuel delivery in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421, tell dispatch whether the car takes petrol or diesel and send your location pin. A driver brings enough fuel to get you to the nearest station, on the highway, in the city or in a car park.',
    included: [
      'Petrol or diesel brought to your car',
      'A top-up sized for the trip to the pump, not a full tank',
      'Help restarting a diesel that needs to prime',
      'Recovery to a garage if the car still will not start',
      'Highway, city and car-park call-outs',
    ],
    typesHeading: 'Fuel situations we help with',
    types: [
      { title: 'Out of fuel on the road', body: 'Pull over as far as you can, put the hazards on and wait somewhere safe. We bring the fuel to you.' },
      { title: 'A misleading fuel gauge', body: 'Sometimes the gauge shows fuel that is not there. Tell us what it reads and we bring fuel anyway.' },
      { title: 'Diesel that will not restart', body: 'An empty diesel can draw in air. The driver helps you prime it, or recovers it if it will not run.' },
      { title: 'Wrong fuel in the tank', body: 'Do not start the engine. A car with the wrong fuel needs to go to a garage to be drained.' },
    ],
    steps: [
      { title: 'Pull over safely and send your pin', body: 'Get as far off the road as you can, hazards on, and wait somewhere safe. Call or WhatsApp dispatch with your pin.' },
      { title: 'Say petrol or diesel', body: 'The fuel type matters more than anything else. Mention if the gauge still shows fuel, or if the wrong fuel went in by mistake.' },
      { title: 'Fuel brought to the car', body: 'The driver brings a top-up sized for the trip to the pump, not a full tank, and helps if a diesel needs priming to restart.' },
      { title: 'Drive to the nearest station', body: 'Fill up properly at the pump. If the car still will not start, it can be recovered to a garage instead.' },
    ],
    priceFactors: [
      'Distance the driver travels to reach the car',
      'Where the car stopped: a highway shoulder, a basement level or a quiet residential street',
      'Whether the car restarts on the top-up or needs recovery to a garage afterwards',
      'Wrong-fuel jobs, which mean a garage trip to drain the tank rather than a top-up',
      'Time of day, including nights and public holidays',
    ],
    relatedLinks: [
      { href: '/services/roadside-assistance', label: 'Roadside assistance across Dubai', blurb: 'When you are not sure an empty tank is the whole story.' },
      { href: '/services/car-towing', label: 'Car towing if the car still will not start', blurb: 'Recovery to a garage after wrong fuel or a failed restart.' },
      { href: '/blog/car-ran-out-of-fuel-dubai', label: 'Ran out of fuel in Dubai: petrol and diesel steps', blurb: 'Stop safely, protect the engine and restart correctly.' },
      { href: '/blog/sheikh-zayed-road-breakdown-what-to-do', label: 'Broken down on Sheikh Zayed Road: what to do first', blurb: 'Six safety steps in the right order.' },
      { href: '/locations/dubai', label: 'All Dubai areas we cover', blurb: 'Old town, new districts and every highway.' },
      { href: '/locations/mirdif', label: 'Fuel delivery and recovery in Mirdif', blurb: 'Villa driveways and community car parks.' },
    ],
    faqs: [
      { q: 'How much fuel will you bring?', a: 'A few litres: enough for the drive to the closest pump, where you can fill up yourself.' },
      { q: 'I put petrol in a diesel car. Can you help?', a: 'Do not start or turn on the engine. We can take the car to a garage to drain the tank.' },
      { q: 'Do you deliver fuel to a car park?', a: 'Yes, at ground level or in a basement if the driver can reach the car on foot with the can.' },
      { q: 'My car still will not start after refuelling.', a: 'Tell the driver. Some cars need a few tries, and if it still will not run we can recover it.' },
      { q: 'Can I pay for the fuel and the call-out together?', a: 'Yes. Dispatch confirms the total and how you would like to pay.' },
    ],
    photo: PHOTOS.gmcSierra,
    metaTitle: 'Fuel Delivery Dubai | 24/7 Emergency Fuel',
    metaDescription:
      'Call 050 164 5421 for emergency fuel delivery in Dubai. Enough petrol or diesel to reach a station, brought to your car. WhatsApp pin and fuel type.',
    updatedAt: '2026-12-30',
  },
  {
    ...ref('car-lockout'),
    h1: 'Car Lockout Service in Dubai',
    subline: 'Keys inside? Keep calm and send your pin',
    summary: 'Help getting back into your car when the keys are locked inside, with proof of ownership.',
    intro:
      'Car lockout help in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421 with the make, model and your location pin, and dispatch explains the options for getting back in. Entry is only attempted where it can be done without damage, and proof of ownership is checked first. If a child or a pet is inside, call 999 first.',
    included: [
      'Advice for your make and model before anyone sets off',
      'A non-destructive entry attempt where the car allows it',
      'An ownership check before any door is opened',
      'Recovery to the dealer when only they can open the car safely',
      'Help with keys lost entirely: we move the car to the dealer',
    ],
    typesHeading: 'Lockout situations we help with',
    types: [
      { title: 'Keys on the seat', body: 'The most common lockout. We tell you whether entry without damage is realistic for your car.' },
      { title: 'Keys in the boot', body: 'Some cars lock the boot separately. It can be harder, so we discuss the options first.' },
      { title: 'Smart key not detected', body: 'A dead key fob battery can leave the car unable to sense the key. There is often a hidden mechanical key.' },
      { title: 'Lost keys', body: 'If the keys are gone, the dealer usually needs to make a new one. We take the car there.' },
    ],
    steps: [
      { title: 'Check the simple things first', body: 'A dead key fob often hides a metal key. If a child or a pet is inside, call 999 straight away, before anything else.' },
      { title: 'Send the make, model and pin', body: 'Call or WhatsApp dispatch with where the car is and where the key is: on the seat, in the boot, or lost entirely.' },
      { title: 'Hear the options honestly', body: 'Dispatch explains whether entry without damage is realistic for your car, or whether only the dealer can open it safely.' },
      { title: 'Ownership checked, then help', body: 'Something linking you to the car, such as the registration card, is checked before any door is opened. Lost keys mean a trip to the dealer.' },
    ],
    priceFactors: [
      'Distance the driver travels to reach the car',
      'The car itself: some models can be opened without damage, others are dealer-only',
      'Where the key is: on the seat is a simpler job than locked in a separate boot',
      'Whether the car then needs carrying to a dealer for a new key, and how far that is',
      'Time of day, including nights, weekends and public holidays',
    ],
    relatedLinks: [
      { href: '/services/roadside-assistance', label: 'Roadside assistance across Dubai', blurb: 'Locked out and something else wrong as well.' },
      { href: '/services/car-towing', label: 'Car towing to the dealer', blurb: 'When the keys are lost and a new one must be made.' },
      { href: '/services/battery-jump-start', label: 'Battery jump start where the car stands', blurb: 'A flat car battery can look like a key problem.' },
      { href: '/blog/keys-locked-in-car-dubai', label: 'Keys locked in your car: what to do first', blurb: 'Doors, boot, spare key, then honest options.' },
      { href: '/blog/basement-car-park-breakdown', label: 'Stuck in a basement car park: what to tell the driver', blurb: 'Level, bay and height details that save a wasted trip.' },
      { href: '/locations/downtown-dubai', label: 'Lockout help in Downtown Dubai', blurb: 'Tower car parks and podium levels around the Boulevard.' },
    ],
    faqs: [
      { q: 'A child or pet is locked inside. What should I do?', a: 'Call 999 straight away. The emergency services come first, and then call us.' },
      { q: 'Will you damage the car?', a: 'We only attempt entry where it can be done without damage. If your car cannot be opened safely, we say so and suggest the dealer.' },
      { q: 'What proof of ownership do you need?', a: 'Something that links you to the car, such as the registration card or your ID matching the registration.' },
      { q: 'Can you make a new key?', a: 'No. A new key is made by the dealer or a specialist. We can take the car to them.' },
      { q: 'My key fob is dead. Is that a lockout?', a: 'Often not. Most fobs hide a metal key. Check the fob first, and call us if it does not work.' },
    ],
    photo: PHOTOS.stockLockout,
    metaTitle: 'Car Lockout Dubai | 24/7 Locked Keys Help',
    metaDescription:
      'Keys locked in your car in Dubai? Call 050 164 5421, send make, model and location pin. Proof of ownership needed before we help open the car.',
    updatedAt: UPDATED_SERVICE_PASS,
  },
  {
    ...ref('garage-services'),
    h1: 'Garage & Workshop Support in Dubai',
    subline: 'From the roadside to the right workshop',
    summary: 'Help finding and getting to a workshop for repairs or servicing, with the car moved for you.',
    intro:
      'Garage and workshop support in Dubai, 24 hours a day: call or WhatsApp +971 50 164 5421 and dispatch helps you arrange repairs or servicing through a workshop, then moves the car there. Your choice of garage, or suggestions if you do not have one, with collection from home, work or the roadside.',
    included: [
      'Help arranging repairs or servicing through a workshop',
      'Collection from home, work or the roadside',
      'Delivery to the workshop and, by arrangement, back again',
      'Your choice of garage, or suggestions if you do not have one',
      'Updates by phone or WhatsApp while the car is moved',
    ],
    typesHeading: 'Workshop help we arrange',
    types: [
      { title: 'Breakdown repairs', body: 'After a recovery, the car goes straight to a workshop instead of waiting at the roadside.' },
      { title: 'Routine servicing', body: 'Book a collection, have the car serviced and arrange its return.' },
      { title: 'Body and paint work', body: 'Damaged panels or paint after a minor knock can go to a body shop of your choice.' },
      { title: 'Second opinions', body: 'Not sure about a quote? We can move the car to another workshop for a second look.' },
    ],
    steps: [
      { title: 'Tell dispatch what the car needs', body: 'Call or WhatsApp with the make and model, what went wrong, and whether you already have a garage in mind.' },
      { title: 'Choose the workshop', body: 'Your own garage, your insurer’s garage, or suggestions near you if you do not have one. The repair itself is the workshop’s work and quote.' },
      { title: 'The car is collected and delivered', body: 'From home, work or the roadside to the workshop, loaded and strapped like any recovery job.' },
      { title: 'Return trip by arrangement', body: 'When the workshop says the car is ready, book the trip back. Updates come by phone or WhatsApp while the car is moved.' },
    ],
    priceFactors: [
      'Distance from where the car sits to the workshop, and back again if you book the return',
      'Vehicle size and condition: a car that will not roll or steer takes longer to load',
      'Access at both ends, including office car-park height limits and building security',
      'Whether the job is one trip or a collection plus a return after the work',
      'Time of day and how far the truck travels to reach you',
    ],
    relatedLinks: [
      { href: '/services/car-towing', label: 'Car towing and recovery across Dubai', blurb: 'The trip to the workshop, when the car cannot be driven.' },
      { href: '/services/accident-recovery', label: 'Accident recovery to your insurer’s garage', blurb: 'Damaged cars delivered where the claim needs them.' },
      { href: '/blog/car-towing-cost-dubai', label: 'What decides the price of a tow in Dubai', blurb: 'The things behind every quote, explained.' },
      { href: '/blog/towing-car-to-workshop-dubai', label: 'Towing your car to a workshop: what dispatch needs', blurb: 'The details that make collection and drop-off smooth.' },
      { href: '/locations/deira', label: 'Car recovery in Deira', blurb: 'Old-town streets, markets and creek-side roads.' },
      { href: '/locations/business-bay', label: 'Car towing in Business Bay', blurb: 'Tower basements, canal-side roads and tower entrances.' },
    ],
    faqs: [
      { q: 'Do you repair cars yourselves?', a: 'Repairs and servicing are carried out by the workshop. We help arrange it and move the car there and back.' },
      { q: 'Can I choose the garage?', a: 'Always. If you do not have one in mind, dispatch can suggest options near you.' },
      { q: 'Can you return the car after the work?', a: 'Yes, by arrangement. Book the return trip when the workshop tells you the car is ready.' },
      { q: 'What if the car can still be driven?', a: 'Then you may not need us. If you are unsure whether it is safe, describe the problem and we advise.' },
      { q: 'Can you collect from my office car park?', a: 'Yes, if the entrance height allows. Let building security know a truck is coming.' },
    ],
    photo: PHOTOS.bmwX5,
    metaTitle: 'Garage & Workshop Dubai | 24/7 Transport',
    metaDescription:
      'Call 050 164 5421 for garage and workshop support in Dubai. We move your car to the workshop and back while repairs or servicing are arranged.',
    updatedAt: '2026-12-30',
  },
];

export const findServiceItem = (slug: string): ServiceItem | undefined => SERVICE_ITEMS.find((s) => s.slug === slug);

export const getServiceItem = (slug: ServiceSlug): ServiceItem => {
  const item = findServiceItem(slug);
  if (!item) throw new Error(`Missing service ${slug}`);
  return item;
};
