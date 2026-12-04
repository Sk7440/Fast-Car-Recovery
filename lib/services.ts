import { SERVICES, type ServiceRef, type ServiceSlug } from './catalog';
import type { PolicyGated } from './claims';
import { PHOTOS, type SitePhoto } from './images';

export interface ServiceStep extends PolicyGated {
  title: string;
  body: string;
}

export interface Faq extends PolicyGated {
  q: string;
  a: string;
}

export interface ServiceItem extends ServiceRef {
  /** H1 reads "{h1Name} in Dubai". */
  h1Name: string;
  tag: string;
  /** One line for cards and the home index. */
  summary: string;
  /** Hero lead; carries the primary keyword naturally. */
  intro: string;
  whenHeading: string;
  when: readonly string[];
  /** "Tell us: …" line for the triage card. */
  ask: string;
  whatToTellUs: readonly string[];
  steps: readonly ServiceStep[];
  limits: readonly string[];
  faqs: readonly Faq[];
  photo: SitePhoto;
  /** Real job photos for "Recently on our deck"; empty when none fit. */
  recentJobs: readonly SitePhoto[];
  /** Safety line shown above everything else (lockout). */
  safetyNote?: string;
  related: readonly ServiceSlug[];
  metaTitle: string;
  metaDescription: string;
  /** Internal keyword mapping only; never emitted as a meta tag. */
  keywords: { primary: string; secondary: readonly string[] };
  updatedAt: string;
}

const ref = (slug: ServiceSlug): ServiceRef => {
  const found = SERVICES.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown service ${slug}`);
  return found;
};

const PRICE_STEP: ServiceStep = {
  title: 'You hear the total',
  body: 'Before anything is loaded or fitted, dispatch gives you the full price. If something changes on site, you hear it first.',
  requires: 'priceAgreedBeforeLoading',
};

export const SERVICE_ITEMS: readonly ServiceItem[] = [
  {
    ...ref('car-towing-recovery'),
    h1Name: 'Car towing & recovery',
    tag: 'Vehicle recovery',
    summary: 'Transport for a car that cannot be driven safely.',
    intro:
      'Car towing and recovery in Dubai for vehicles that cannot be driven safely. Tell us where the car is and where it needs to go.',
    whenHeading: 'When you need car towing and recovery',
    when: [
      'Engine failure, overheating or a gearbox that won’t engage',
      'Damage to a wheel, suspension or steering after a knock',
      'Automatic, 4x4 and electric cars that shouldn’t be towed on their wheels',
      'Sports and lowered cars that need a gentle ramp angle',
      'Moving a car that isn’t registered or insured to drive',
      'Taking a car to the dealer or a workshop for repair',
    ],
    ask: 'whether the car rolls, steers and brakes, and where it should go.',
    whatToTellUs: ['Does it roll and steer?', 'Where it is (pin or landmark)', 'Parking level, if indoors', 'Where it’s going'],
    steps: [
      { title: 'You call or send your pin', body: 'Tell us whether the car rolls and steers, the parking level if it’s indoors, and where it’s going.' },
      PRICE_STEP,
      { title: 'Photos, then loading', body: 'We photograph the car before it goes on the deck, then winch it up and strap each wheel.', requires: 'photosBeforeLoading' },
      { title: 'Delivered where you chose', body: 'Home, garage or dealer. We hand over the keys or leave them where you told us.' },
    ],
    limits: [
      'If a basement ramp is too low for the truck, we say so before we set off.',
      'Very heavy vehicles: give us the model so dispatch can check the deck can take it.',
    ],
    faqs: [
      { q: 'My car is in a basement. Can you reach it?', a: 'Send the level and the height limit printed at the entrance ramp. If the truck can’t fit, we tell you before dispatch and talk through the options.' },
      { q: 'Do I need to be with the car?', a: 'It’s easiest if you are. If you can’t be, tell us who will hand over the keys at each end.' },
      { q: 'Can you take the car to my garage or dealer?', a: 'Yes. Tell us the destination when you call so dispatch can confirm the trip.' },
    ],
    photo: PHOTOS.rangeRoverDay,
    recentJobs: [PHOTOS.gClass, PHOTOS.camaroResidential, PHOTOS.gmcSierra],
    related: ['roadside-assistance', 'battery-jump-start', 'flat-tyre-help', 'garage-workshop'],
    metaTitle: 'Car Towing & Recovery in Dubai',
    metaDescription:
      'Car towing and recovery in Dubai for vehicles that cannot be driven safely. Tell us where the car is and its destination to arrange transport.',
    keywords: { primary: 'car towing and recovery Dubai', secondary: ['car recovery Dubai', 'tow truck Dubai', 'vehicle recovery Dubai'] },
    updatedAt: '2026-12-04',
  },
  {
    ...ref('roadside-assistance'),
    h1Name: 'Roadside assistance',
    tag: 'Breakdown support',
    summary: 'Help when your car stops or develops a problem.',
    intro:
      'Roadside assistance in Dubai when your car stops, will not start or develops a problem on the road. Describe what happened and dispatch can help determine the next step.',
    whenHeading: 'When you need roadside assistance',
    when: [
      'The car has stopped and you are unsure what help it needs',
      'A dashboard warning light has appeared',
      'The engine is overheating or making an unusual noise',
      'You have a flat tyre or have run out of fuel',
      'The car will not start where it is parked',
      'You need help deciding whether the car is safe to drive',
    ],
    ask: 'what happened, the car model and your location.',
    whatToTellUs: ['What happened?', 'Make and model', 'Where the car is (pin or landmark)', 'Any warning lights or unusual sounds'],
    steps: [
      { title: 'Get to a safe place', body: 'If anyone is hurt or the car is in a live lane, call 999 first. Move away from traffic if it is safe to do so.' },
      { title: 'Describe the problem', body: 'Tell dispatch what the car is doing, where you are and whether it can be driven safely.' },
      PRICE_STEP,
      { title: 'Choose the next step', body: 'Dispatch can arrange the relevant roadside service or discuss recovery if the car cannot be driven.' },
    ],
    limits: [
      'For an emergency or immediate danger, contact the relevant emergency service first.',
      'If the car is unsafe to drive, do not continue driving it.',
    ],
    faqs: [
      { q: 'What should I tell dispatch?', a: 'Describe the symptoms, share your location and tell us whether the car can still move.' },
      { q: 'What if the car cannot be driven?', a: 'Tell dispatch what has happened and where you want the car taken. They can discuss recovery with you.' },
      { q: 'What if I am in an unsafe place?', a: 'Call 999 if anyone is hurt or there is immediate danger. Move to a safe place only if you can do so safely.' },
    ],
    photo: PHOTOS.isuzuTruck,
    recentJobs: [],
    related: ['car-towing-recovery', 'battery-jump-start', 'flat-tyre-help', 'fuel-delivery'],
    metaTitle: 'Roadside Assistance in Dubai',
    metaDescription:
      'Roadside assistance in Dubai for breakdowns, warning lights and other car problems. Share your location and symptoms to discuss the right next step.',
    keywords: { primary: 'roadside assistance Dubai', secondary: ['roadside breakdown help Dubai', 'car breakdown assistance Dubai'] },
    updatedAt: '2026-12-04',
  },
  {
    ...ref('battery-jump-start'),
    h1Name: 'Battery jump start',
    tag: 'On the spot',
    summary: 'Clicking, a dead dash or an engine that will not start.',
    intro:
      'A battery jump start in Dubai for a car that clicks, cranks slowly or shows nothing on the dash. If it still won’t start, dispatch can discuss recovery.',
    whenHeading: 'When you need a jump start',
    when: [
      'The car clicks when you turn the key or press start',
      'The dashboard is dark or flickers',
      'The engine turns over slowly and won’t catch',
      'Lights or a charger were left on overnight',
      'The car has stood unused for weeks in the heat',
      'The battery warning light came on while driving',
    ],
    ask: 'the make, and whether the dash lights come on.',
    whatToTellUs: ['Make and model', 'Do the dash lights come on?', 'Where the car is parked', 'Parking level, if indoors'],
    steps: [
      { title: 'Describe what happens', body: 'Clicking, a slow crank or total silence each point to something different. Tell dispatch what you hear.' },
      PRICE_STEP,
      { title: 'Jump start on site', body: 'The driver connects the booster, starts the car and checks it keeps running before leaving.' },
      { title: 'If it won’t start', body: 'Some faults aren’t the battery. Dispatch can discuss recovery to a garage you choose.' },
    ],
    limits: [
      'A jump start gets the car going; it doesn’t fix a battery that is failing.',
      'Hybrid and electric cars have their own procedures; tell us the model first.',
    ],
    faqs: [
      { q: 'How do I know it’s the battery?', a: 'Clicking, a dim or dead dash and a slow crank usually point to the battery. If the dash is bright but nothing turns, it may be the starter instead.' },
      { q: 'Can you jump a car in a basement car park?', a: 'Usually, yes. Send the level and the bay number so the driver can find the car quickly.' },
      { q: 'Should I drive straight away after a jump?', a: 'Drive for a while to let the alternator recharge the battery, and have it tested soon. A battery that went flat in the heat often goes again.' },
    ],
    photo: PHOTOS.stockBattery,
    recentJobs: [],
    related: ['car-towing-recovery', 'flat-tyre-help', 'fuel-delivery', 'car-lockout'],
    metaTitle: 'Battery Jump Start in Dubai',
    metaDescription:
      'Battery jump start in Dubai when your car clicks, cranks slowly or will not start. If a jump does not work, ask dispatch about vehicle recovery.',
    keywords: { primary: 'battery jump start Dubai', secondary: ['car battery dead Dubai', 'car won’t start Dubai'] },
    updatedAt: '2026-12-04',
  },
  {
    ...ref('flat-tyre-help'),
    h1Name: 'Flat tyre change',
    tag: 'On the spot',
    summary: 'A spare fitted, or recovery to a tyre shop.',
    intro:
      'Flat tyre change in Dubai: we fit your spare where it’s safe to work. No usable spare, or a run-flat that has given up? We can take the car to a tyre shop.',
    whenHeading: 'When you need a flat tyre change',
    when: [
      'A puncture has left the tyre flat or soft',
      'A tyre has burst on the road',
      'The spare is there but the wheel nuts won’t move',
      'You don’t have the locking wheel nut key to hand',
      'The car has a run-flat tyre that has been driven too far',
      'There is no spare and the car can’t be driven',
    ],
    ask: 'whether you have a spare and the locking wheel nut key.',
    whatToTellUs: ['Do you have a usable spare?', 'Locking wheel nut key?', 'Which tyre is flat', 'Where the car is'],
    steps: [
      { title: 'Get somewhere safe', body: 'On a highway, stay behind the barrier. Never change a wheel on the traffic side of a live road.' },
      { title: 'Tell us about the spare', body: 'A spare, a space-saver or none at all decides whether we fit it or take the car to a tyre shop.' },
      PRICE_STEP,
      { title: 'Fitted or towed', body: 'We fit the spare where it’s safe to work, or load the car and take it to the tyre shop you choose.' },
    ],
    limits: [
      'We don’t repair tyres at the roadside; we fit your spare or take the car to a tyre shop.',
      'If the car is in a live lane, the police come first.',
    ],
    faqs: [
      { q: 'I don’t have a spare. What happens?', a: 'The car goes on the flatbed to a tyre shop of your choice. Many newer cars only carry a sealant kit, which won’t fix a sidewall cut.' },
      { q: 'I can’t find the locking wheel nut key.', a: 'Check the glovebox, the boot floor and the spare wheel well. If it isn’t there, the car may need to go to a tyre shop on the flatbed.' },
      { q: 'Can I drive on a run-flat tyre?', a: 'Only for a short, limited distance at reduced speed; your handbook gives the figures. If you’ve gone past that, don’t drive further.' },
    ],
    photo: PHOTOS.stockTyre,
    recentJobs: [],
    related: ['car-towing-recovery', 'battery-jump-start', 'fuel-delivery', 'roadside-assistance'],
    metaTitle: 'Flat Tyre Change in Dubai',
    metaDescription:
      'Flat tyre change in Dubai: we fit your spare where it is safe, or take the car to a tyre shop when it cannot be driven. Tell us where you are.',
    keywords: { primary: 'flat tyre change Dubai', secondary: ['flat tyre roadside help Dubai', 'spare tyre fitting Dubai'] },
    updatedAt: '2026-12-04',
  },
  {
    ...ref('fuel-delivery'),
    h1Name: 'Fuel delivery',
    tag: 'On the spot',
    summary: 'Enough fuel to reach the next station.',
    intro:
      'Emergency fuel delivery in Dubai: enough petrol or diesel to get you to the nearest station. Tell us which fuel the car takes and which way you were heading.',
    whenHeading: 'When you need fuel brought to you',
    when: [
      'The car has run out of petrol or diesel',
      'The fuel light came on and the car stalled before a station',
      'You’re stuck on a highway shoulder with an empty tank',
      'The gauge is faulty and the tank is emptier than it showed',
      'The car has stood for a long time and the tank is dry',
      'You aren’t sure it’s fuel and want someone to check',
    ],
    ask: 'petrol or diesel, and which direction you were driving.',
    whatToTellUs: ['Petrol or diesel?', 'Your direction of travel', 'The last exit or landmark you passed', 'Make and model'],
    steps: [
      { title: 'Stay safe while you wait', body: 'Hazards on. On a highway, everyone waits behind the barrier, not beside the car.' },
      { title: 'Tell us the fuel type', body: 'Petrol or diesel, and the grade if it matters for your car. Wrong fuel causes bigger problems.' },
      PRICE_STEP,
      { title: 'Fuel added', body: 'We add enough to get you to the next station, then check the car starts before we leave.' },
    ],
    limits: [
      'We bring enough to reach a station, not a full tank.',
      'If you put the wrong fuel in, don’t start the engine; the car needs to go to a garage on the flatbed.',
    ],
    faqs: [
      { q: 'I put the wrong fuel in. Can you help?', a: 'Don’t start the engine or turn the key to on. The tank needs draining at a garage, so the car goes on the flatbed.' },
      { q: 'The car still won’t start after the fuel.', a: 'Diesel engines in particular can need the fuel system primed. If it still won’t run, we can arrange a flatbed.' },
      { q: 'Can you bring fuel to a highway shoulder?', a: 'Yes, once you’re safely behind the barrier. Give us your direction and the last exit you passed.' },
    ],
    photo: PHOTOS.stockSzr,
    recentJobs: [],
    related: ['battery-jump-start', 'flat-tyre-help', 'car-towing-recovery', 'car-lockout'],
    metaTitle: 'Fuel Delivery in Dubai',
    metaDescription:
      'Emergency fuel delivery in Dubai when you run out of petrol or diesel. Enough fuel brought to reach the nearest station, including on highway shoulders.',
    keywords: { primary: 'fuel delivery Dubai', secondary: ['ran out of petrol Dubai', 'emergency fuel Dubai'] },
    updatedAt: '2026-12-04',
  },
  {
    ...ref('car-lockout'),
    h1Name: 'Car lockout service',
    tag: 'On the spot',
    summary: 'Keys inside and the doors locked.',
    intro:
      'Car lockout service in Dubai when the keys are inside and the doors are shut. Tell us the make and model and where the keys are, and we’ll talk you through what happens next.',
    whenHeading: 'When you’re locked out',
    when: [
      'The keys are visible inside the locked car',
      'The car locked itself with the key in the cabin',
      'The key fob battery has died and the doors won’t open',
      'The keys are locked in the boot',
      'A door lock has jammed and the car won’t open',
      'The key is lost and the car needs moving to a dealer',
    ],
    ask: 'the make and model, and where the keys are.',
    whatToTellUs: ['Make and model', 'Where the keys are', 'Proof the car is yours', 'Where the car is parked'],
    steps: [
      { title: 'Child or pet inside? Call 999 first', body: 'If a child or pet is inside, call 999 first. Heat inside a closed car rises fast.' },
      { title: 'Tell us the car and the keys', body: 'Make, model and where the keys are help us decide the right approach before the driver arrives.' },
      PRICE_STEP,
      { title: 'Opened, or taken to the dealer', body: 'Where we can open the car safely, we do. If not, the car goes on the flatbed to the dealer for a new key.' },
    ],
    limits: [
      'We need to see proof that the car is yours before opening it.',
      'Some cars can only be opened safely by the dealer; we tell you if that’s the case.',
    ],
    faqs: [
      { q: 'What proof of ownership do you need?', a: 'The registration card (mulkiya) or other documents showing the car is yours. If they’re locked inside, we can check them once the car is open.' },
      { q: 'Will opening the car damage it?', a: 'We only open a car where it can be done without damage. If that isn’t possible for your model, we say so and offer to take it to the dealer.' },
      { q: 'I’ve lost the key completely.', a: 'Opening the door won’t start the car without a key. The car goes on the flatbed to the dealer or a key specialist you choose.' },
    ],
    safetyNote: 'If a child or pet is inside, call 999 first.',
    photo: PHOTOS.stockLockout,
    recentJobs: [],
    related: ['battery-jump-start', 'car-towing-recovery', 'fuel-delivery', 'flat-tyre-help'],
    metaTitle: 'Car Lockout Service in Dubai',
    metaDescription:
      'Car lockout service in Dubai when your keys are locked inside. Tell us the make and model; if a child or pet is inside, call 999 first, then call us.',
    keywords: { primary: 'car lockout Dubai', secondary: ['keys locked in car Dubai'] },
    updatedAt: '2026-12-04',
  },
  {
    ...ref('garage-workshop'),
    h1Name: 'Garage & workshop',
    tag: 'Repairs & servicing',
    summary: 'Help arranging repairs or servicing through a workshop.',
    intro:
      'Garage and workshop support in Dubai for vehicle repairs and servicing. Tell us what the car needs and where you would like the work done.',
    whenHeading: 'When you need garage or workshop support',
    when: [
      'The car needs repairs after a breakdown',
      'A warning light needs to be checked by a mechanic',
      'You need routine vehicle servicing',
      'The car needs a tyre or battery replacement',
      'You need to arrange a visit to a garage or workshop',
      'You need recovery to a garage after a fault',
    ],
    ask: 'what work the car needs and your preferred workshop or area.',
    whatToTellUs: ['Make and model', 'What needs attention', 'Your preferred garage or area', 'Whether the car can be driven'],
    steps: [
      { title: 'Tell us what the car needs', body: 'Describe the repair or service, the vehicle and its current condition.' },
      { title: 'Share your preferred location', body: 'Tell dispatch which garage or area suits you so the next step can be discussed.' },
      PRICE_STEP,
      { title: 'Arrange the workshop visit', body: 'Confirm the workshop and how the vehicle will get there before any work begins.' },
    ],
    limits: [
      'Mechanical repairs and servicing are carried out by a garage or workshop, not at the roadside.',
      'If the car cannot be driven safely, tell dispatch so recovery can be discussed.',
    ],
    faqs: [
      { q: 'Can you help me arrange a garage visit?', a: 'Tell dispatch what work the car needs and where you would like it taken, and they can discuss the available next steps.' },
      { q: 'Can the car be recovered to a workshop?', a: 'Yes. Share the workshop location and tell dispatch whether the car rolls and steers.' },
      { q: 'Do you carry out mechanical repairs at the roadside?', a: 'No. Mechanical repairs and servicing are done at a garage or workshop.' },
    ],
    photo: PHOTOS.gmcSierra,
    recentJobs: [],
    related: ['car-towing-recovery', 'roadside-assistance', 'battery-jump-start', 'flat-tyre-help'],
    metaTitle: 'Garage & Workshop Support in Dubai',
    metaDescription:
      'Garage and workshop support in Dubai for vehicle repairs and servicing. Share what the car needs and your preferred location to discuss arrangements.',
    keywords: { primary: 'garage and workshop Dubai', secondary: ['car repair garage Dubai', 'vehicle servicing Dubai'] },
    updatedAt: '2026-12-04',
  },
];

export const findServiceItem = (slug: string): ServiceItem | undefined =>
  SERVICE_ITEMS.find((s) => s.slug === slug);

export const getServiceItem = (slug: ServiceSlug): ServiceItem => {
  const item = findServiceItem(slug);
  if (!item) throw new Error(`Missing service ${slug}`);
  return item;
};
