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
    ...ref('flatbed-towing'),
    h1Name: 'Flatbed towing',
    tag: 'Most requested',
    summary: 'Car can’t be driven, or shouldn’t be.',
    intro:
      'When a car can’t be driven, or shouldn’t be, our flatbed towing in Dubai puts it on the deck with all four wheels off the road. We take it home, to your garage or to the dealer, anywhere in Dubai.',
    whenHeading: 'When you need a flatbed',
    when: [
      'Engine failure, overheating or a gearbox that won’t engage',
      'Damage to a wheel, suspension or steering after a knock',
      'Automatic, 4x4 and electric cars that shouldn’t be towed on their wheels',
      'Sports and lowered cars that need a gentle ramp angle',
      'Moving a car that isn’t registered or insured to drive',
      'Taking a car to the dealer or a workshop for repair',
    ],
    ask: 'whether it rolls, steers and brakes, and where it should go.',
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
      { q: 'Is a flatbed better than a tow on two wheels?', a: 'For automatics, 4x4s, electric cars and anything damaged, yes. Nothing turns on the road, so the drivetrain and tyres are spared.' },
    ],
    photo: PHOTOS.rangeRoverDay,
    recentJobs: [PHOTOS.gClass, PHOTOS.camaroResidential, PHOTOS.gmcSierra],
    related: ['accident-recovery', 'sports-low-car-recovery', 'battery-jump-start', 'flat-tyre-help'],
    metaTitle: 'Flatbed Towing in Dubai',
    metaDescription:
      'Flatbed towing in Dubai for cars that can’t or shouldn’t be driven. All four wheels on the deck, taken to your home, garage or dealer anywhere in Dubai.',
    keywords: { primary: 'flatbed towing Dubai', secondary: ['flatbed recovery Dubai', 'tow truck Dubai', 'SUV towing Dubai'] },
    updatedAt: '2026-11-30',
  },
  {
    ...ref('accident-recovery'),
    h1Name: 'Accident recovery',
    tag: 'Damaged vehicles',
    summary: 'From the scene to your garage, dealer or home.',
    intro:
      'Accident recovery in Dubai, once the scene is safe and the police have cleared the car to move. We load the damaged car on the flatbed and take it to the garage, dealer or home you choose.',
    whenHeading: 'When you need accident recovery',
    when: [
      'The car was in a collision and can’t be driven safely',
      'A wheel, axle or the steering is bent or pushed out of line',
      'Fluid is leaking, or there is a burning smell after the impact',
      'Airbags have gone off and the car shouldn’t move under its own power',
      'Your insurer has told you where the car needs to go',
      'The car was left at the roadside and has to be collected later',
    ],
    ask: 'whether police have attended and which wheels are damaged.',
    whatToTellUs: ['Has the police report been issued?', 'Which wheels or corners are damaged', 'Where the car is now', 'The garage or insurer’s destination'],
    steps: [
      { title: 'Make the scene safe first', body: 'If anyone is hurt or the car is in a live lane, call 999 before anything else. We come once the road is safe.' },
      { title: 'Tell us about the damage', body: 'Which wheels still turn, whether it steers, and where the car is going. A photo on WhatsApp helps.' },
      PRICE_STEP,
      { title: 'Loaded and delivered', body: 'Damaged cars are winched slowly and strapped at the wheels, then taken where you or your insurer chose.' },
    ],
    limits: [
      'We move the car after the police have dealt with the scene, never before.',
      'Cars with a locked wheel may need extra time to load; tell us when you call.',
    ],
    faqs: [
      { q: 'Do I need a police report before you can move the car?', a: 'In the UAE a police report is normally needed for any accident, and your insurer will ask for it. Get that sorted first; we can collect as soon as the car is cleared to move.' },
      { q: 'Can you take the car to the garage my insurer chose?', a: 'Yes. Give us the garage name or location and we take it there, anywhere in Dubai.' },
      { q: 'The car has a wheel that won’t turn. Can you still load it?', a: 'Usually, yes. Tell us which wheel when you call so the driver comes ready to winch it carefully.' },
    ],
    photo: PHOTOS.gClass,
    recentJobs: [PHOTOS.gClass, PHOTOS.rangeRoverNight, PHOTOS.bmwX5],
    related: ['flatbed-towing', 'sports-low-car-recovery', 'car-lockout', 'flat-tyre-help'],
    metaTitle: 'Accident Recovery in Dubai',
    metaDescription:
      'Accident recovery in Dubai once the scene is safe and police have cleared the car. Damaged cars winched onto our flatbed and taken to the garage you choose.',
    keywords: { primary: 'accident recovery Dubai', secondary: ['car accident towing Dubai', 'damaged car transport Dubai'] },
    updatedAt: '2026-11-30',
  },
  {
    ...ref('sports-low-car-recovery'),
    h1Name: 'Sports & low car recovery',
    tag: 'Low clearance',
    summary: 'Low bumpers loaded with ramps and soft straps.',
    intro:
      'Sports car recovery in Dubai for low bumpers, splitters and wide wheels. We load slowly, with a gentle ramp angle and soft straps, so nothing scrapes on the way up the deck.',
    whenHeading: 'When a low car needs moving',
    when: [
      'A sports or lowered car has broken down and can’t be driven',
      'The front splitter or bumper sits close to the ground',
      'Air suspension has dropped and won’t lift',
      'The car is going to a specialist workshop or a dealer',
      'You want a car moved without adding miles to it',
      'Wide or expensive wheels that shouldn’t be strapped through the spokes',
    ],
    ask: 'the model and roughly how low it sits.',
    whatToTellUs: ['Make and model', 'Roughly how low the front sits', 'Whether it rolls and steers', 'Where it’s going'],
    steps: [
      { title: 'Tell us the model', body: 'The make, model and ride height help the driver plan the ramp angle and the straps before arriving.' },
      PRICE_STEP,
      { title: 'Slow, careful loading', body: 'The deck is lowered, the car is winched slowly and strapped at the wheels, not through the spokes.' },
      { title: 'Delivered where you chose', body: 'Home, the dealer or a specialist workshop anywhere in Dubai.' },
    ],
    limits: [
      'Tell us if the car sits very low; dispatch will confirm it can be loaded without contact.',
      'Some cars need to be in transport mode or have the air suspension raised first.',
    ],
    faqs: [
      { q: 'Will the car scrape on the ramp?', a: 'We lower the deck and load slowly to keep the angle gentle. Tell us how low the car sits so the driver can plan for it.' },
      { q: 'Do you strap through the wheels?', a: 'We use soft straps at the wheels and avoid running straps through the spokes or over the bodywork.' },
      { q: 'Can you take a supercar to the dealer?', a: 'Yes. Give us the dealer’s workshop address and any handover instructions they have given you.' },
    ],
    photo: PHOTOS.camaroLow,
    recentJobs: [PHOTOS.camaroLow, PHOTOS.camaroResidential, PHOTOS.rangeRoverDay],
    related: ['flatbed-towing', 'accident-recovery', 'battery-jump-start', 'car-lockout'],
    metaTitle: 'Sports & Low Car Recovery in Dubai',
    metaDescription:
      'Sports car recovery in Dubai for low and lowered cars. Gentle ramp angle and soft wheel straps, taken to your home, dealer or specialist workshop in Dubai.',
    keywords: { primary: 'sports car recovery Dubai', secondary: ['low car towing Dubai', 'luxury car towing Dubai', 'supercar flatbed Dubai'] },
    updatedAt: '2026-11-30',
  },
  {
    ...ref('battery-jump-start'),
    h1Name: 'Battery jump start',
    tag: 'On the spot',
    summary: 'Clicking, dead dash, nothing happens.',
    intro:
      'A battery jump start in Dubai for a car that clicks, cranks slowly or shows nothing on the dash. If it still won’t start after the jump, the same call can arrange a flatbed.',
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
      { title: 'If it won’t start', body: 'Some faults aren’t the battery. We can arrange a flatbed to take the car to a garage you choose.' },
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
    related: ['flatbed-towing', 'flat-tyre-help', 'fuel-delivery', 'car-lockout'],
    metaTitle: 'Battery Jump Start in Dubai',
    metaDescription:
      'Battery jump start in Dubai when your car clicks, cranks slowly or won’t start at all. If the jump doesn’t work, the same call arranges a flatbed tow.',
    keywords: { primary: 'battery jump start Dubai', secondary: ['car battery dead Dubai', 'car won’t start Dubai'] },
    updatedAt: '2026-11-30',
  },
  {
    ...ref('flat-tyre-help'),
    h1Name: 'Flat tyre help',
    tag: 'On the spot',
    summary: 'Spare fitted, or the car taken to a tyre shop.',
    intro:
      'Flat tyre help in Dubai: we fit your spare where it’s safe to work. No usable spare, or a run-flat that has given up? The car goes on the flatbed to a tyre shop instead.',
    whenHeading: 'When you need tyre help',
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
    related: ['flatbed-towing', 'battery-jump-start', 'fuel-delivery', 'accident-recovery'],
    metaTitle: 'Flat Tyre Help in Dubai',
    metaDescription:
      'Flat tyre help in Dubai: your spare fitted where it’s safe to work, or the car taken to a tyre shop on our flatbed when there is no usable spare tyre.',
    keywords: { primary: 'flat tyre help Dubai', secondary: ['puncture roadside help Dubai', 'spare tyre fitting Dubai'] },
    updatedAt: '2026-11-30',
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
    related: ['battery-jump-start', 'flat-tyre-help', 'flatbed-towing', 'car-lockout'],
    metaTitle: 'Fuel Delivery in Dubai',
    metaDescription:
      'Emergency fuel delivery in Dubai when you run out of petrol or diesel. Enough fuel brought to reach the nearest station, including on highway shoulders.',
    keywords: { primary: 'fuel delivery Dubai', secondary: ['ran out of petrol Dubai', 'emergency fuel Dubai'] },
    updatedAt: '2026-11-30',
  },
  {
    ...ref('car-lockout'),
    h1Name: 'Car lockout help',
    tag: 'On the spot',
    summary: 'Keys inside and the doors locked.',
    intro:
      'Car lockout help in Dubai when the keys are inside and the doors are shut. Tell us the make and model and where the keys are, and we’ll talk you through what happens next.',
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
    related: ['battery-jump-start', 'flatbed-towing', 'fuel-delivery', 'flat-tyre-help'],
    metaTitle: 'Car Lockout Help in Dubai',
    metaDescription:
      'Car lockout help in Dubai when your keys are locked inside. Tell us the make and model; if a child or pet is inside, call 999 first, then call us.',
    keywords: { primary: 'car lockout Dubai', secondary: ['keys locked in car Dubai'] },
    updatedAt: '2026-11-30',
  },
];

export const findServiceItem = (slug: string): ServiceItem | undefined =>
  SERVICE_ITEMS.find((s) => s.slug === slug);

export const getServiceItem = (slug: ServiceSlug): ServiceItem => {
  const item = findServiceItem(slug);
  if (!item) throw new Error(`Missing service ${slug}`);
  return item;
};
