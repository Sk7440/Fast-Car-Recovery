import { AREAS, ZONES, type AreaRef, type AreaSlug, type ServiceSlug, type ZoneKey } from './catalog';
import { PHOTOS, type SitePhoto } from './images';

/**
 * The 21 priority areas. These are SEO priorities, not the limits of the
 * service: the business covers all of Dubai.
 *
 * Anchors are public geography used for drafting; they were written from
 * public knowledge and still need a map check (verification.geography).
 * Nothing here is an operational claim until the client confirms it
 * (verification.operational).
 */

export interface AccessNote {
  label: string;
  title: string;
  body: string;
}

export interface AreaItem extends AreaRef {
  intro: string;
  anchors: readonly string[];
  /** Chips for "Where in {Area}?"; the last is always a free choice. */
  spots: readonly string[];
  accessNotes: readonly [AccessNote, AccessNote, AccessNote];
  nearby: readonly AreaSlug[];
  /** Services most relevant to this area's breakdown pattern, linked descriptively. */
  priorityServices: readonly [ServiceSlug, ServiceSlug, ServiceSlug];
  /** Driver guide most relevant to this area. */
  guideSlug: string;
  faqs: ReadonlyArray<{ q: string; a: string }>;
  heroImage?: SitePhoto;
  verification: { geography: boolean; operational: boolean; reviewedAt?: string };
  updatedAt: string;
}

type AreaContent = Omit<AreaItem, keyof AreaRef | 'verification' | 'updatedAt'>;

const UNVERIFIED = { geography: false, operational: false } as const;
/** Area copy rewritten in the 26 Dec 2026 course-application pass (Bundle 3). */
const UPDATED = '2026-12-26';

const CONTENT: Record<AreaSlug, AreaContent> = {
  'bur-dubai': {
    intro:
      'Car recovery in Bur Dubai, Dubai, runs 24 hours a day — call or WhatsApp +971 50 164 5421 with your pin and nearest landmark. Around Al Fahidi, Khalid Bin Al Waleed Road and the Creek-side souks, one-way lanes and paid-parking streets decide where the truck can load, so naming a wider side road helps. Flat batteries and cars boxed in by evening parking are everyday jobs here.',
    anchors: ['Khalid Bin Al Waleed Road', 'Al Fahidi', 'Creek side'],
    spots: ['Al Fahidi', 'Khalid Bin Al Waleed Road', 'Creek side', 'Near BurJuman', 'Somewhere else'],
    accessNotes: [
      { label: '01 · NARROW LANES', title: 'Pick a loading spot', body: 'Many lanes around the old quarter are one-way and lined with parked cars. If you can, name a wider road nearby where the recovery truck can pull in.' },
      { label: '02 · PAID PARKING', title: 'Read the zone sign', body: 'Most streets here are paid parking. The zone code on the nearest parking sign pins down your street faster than a shop name.' },
      { label: '03 · KHALID BIN AL WALEED RD', title: 'Wait on the pavement', body: 'If the car stops on Khalid Bin Al Waleed Road, switch on the hazards and wait on the pavement rather than beside the car.' },
    ],
    nearby: ['al-mankhool', 'deira', 'al-jaddaf', 'trade-centre'],
    priorityServices: ['battery-jump-start', 'flat-tyre', 'car-towing'],
    guideSlug: 'dead-battery-dubai-heat',
    faqs: [
      { q: 'Can the recovery truck get into the lanes near Al Fahidi?', a: 'Some of the old lanes are too tight for a recovery truck. Dispatch will suggest the closest road it can reach and work out the rest with you.' },
      { q: 'Can you collect from a building car park in Bur Dubai?', a: 'Yes, when the entrance is tall enough for the truck. Send the height shown at the entrance.' },
      { q: 'Will you deliver my car to a workshop over in Deira?', a: 'Yes. Give us the garage name when you call and we plan the crossing.' },
    ],
  },
  'al-mankhool': {
    intro:
      'Car recovery in Al Mankhool, Dubai, answers 24 hours a day on +971 50 164 5421, by call or WhatsApp. Mid-rise blocks around Al Mankhool Road, a short walk from BurJuman, mean most pickups start in covered building parking or on side streets lined with parked cars. Send the building name, parking level and ramp height so dispatch can judge access before setting off.',
    anchors: ['Al Mankhool Road', 'BurJuman'],
    spots: ['Al Mankhool Road', 'Near BurJuman', 'Apartment building', 'Side street', 'Somewhere else'],
    accessNotes: [
      { label: '01 · BUILDING PARKING', title: 'Check the ramp height', body: 'Older apartment blocks often have low covered parking. A photo of the height sign, or of the ramp itself, settles whether the truck can get in.' },
      { label: '02 · BOXED IN', title: 'Say who is blocking you', body: 'Side streets fill up in the evening. If the car is boxed in, tell us so the driver isn’t surprised on arrival.' },
      { label: '03 · AL MANKHOOL ROAD', title: 'Side street if it rolls', body: 'If the car still moves, a quieter side street is safer than the main road for loading.' },
    ],
    nearby: ['bur-dubai', 'trade-centre', 'deira', 'jumeirah'],
    priorityServices: ['battery-jump-start', 'car-lockout', 'car-towing'],
    guideSlug: 'basement-car-park-breakdown',
    faqs: [
      { q: 'My car is in covered parking under my building. Can you get it out?', a: 'Send the height limit and the level. When the truck can’t fit, the car may first need to come up to street level.' },
      { q: 'I don’t know the building number.', a: 'After your first WhatsApp message, share your live location. The driver can find you from that.' },
      { q: 'Can you take the car to my dealer?', a: 'Yes, wherever the dealer is in Dubai. Tell us the branch.' },
    ],
  },
  deira: {
    intro:
      'Deira, Dubai car recovery is available 24 hours a day: phone or WhatsApp +971 50 164 5421 and say which side of the Creek you are on. From Baniyas Road souks through Al Rigga, traffic funnels onto the Al Maktoum and Garhoud bridges, so loading usually works better from a side street or car park. Bridge stops, hotel car parks and no-starts near the souks are common calls.',
    anchors: ['Al Rigga', 'Baniyas Road', 'Al Maktoum Bridge', 'Garhoud Bridge'],
    spots: ['Al Rigga', 'Baniyas Road', 'Al Maktoum Bridge', 'Garhoud Bridge', 'Somewhere else'],
    accessNotes: [
      { label: '01 · THE BRIDGES', title: 'Say which end', body: 'Stopped on or near the Al Maktoum or Garhoud bridge? Tell us the direction you were crossing and which end you are closer to.' },
      { label: '02 · AL RIGGA', title: 'Hotel and mall car parks', body: 'Around Al Rigga, plenty of cars give up in hotel or mall parking. Note the entrance you used and the level.' },
      { label: '03 · BANIYAS ROAD', title: 'Busy kerbs by the Creek', body: 'Loading bays along Baniyas Road are often full of trade vehicles. A nearby side street or car park is usually easier for loading.' },
    ],
    nearby: ['bur-dubai', 'dubai-festival-city', 'al-mankhool', 'mirdif'],
    priorityServices: ['accident-recovery', 'car-towing', 'battery-jump-start'],
    guideSlug: 'minor-accident-moving-your-car',
    faqs: [
      { q: 'The car has stopped on one of the bridges. What do I do?', a: 'In a live lane, call 999 first. Once the police have made it safe, call us with your direction of travel.' },
      { q: 'Can you collect from a car park near the souks?', a: 'If its entrance is tall enough for the truck, yes. Send the car park name and the height limit.' },
      { q: 'Can you take my car from Deira to a workshop in Al Quoz?', a: 'Yes. Tell us the workshop name and check it will be open when the car arrives.' },
    ],
  },
  'downtown-dubai': {
    intro:
      'For car recovery in Downtown Dubai, Dubai, call or WhatsApp +971 50 164 5421 at any hour — cover runs 24 hours a day. Towers around Sheikh Mohammed bin Rashid Boulevard and Financial Centre Road park cars several basement levels down, so the tower name, level, bay and height limit matter more than a street address. Valet handovers and flat batteries after long office days are frequent here.',
    anchors: ['Sheikh Mohammed bin Rashid Boulevard', 'Financial Centre Road', 'Tower basements'],
    spots: ['The Boulevard', 'Financial Centre Road', 'Tower basement', 'Mall car park', 'Somewhere else'],
    accessNotes: [
      { label: '01 · DEEP BASEMENTS', title: 'Note the level and bay', body: 'Basements here can go down several floors. The level, bay number and zone letter or colour save the driver a long search.' },
      { label: '02 · THE BOULEVARD', title: 'Don’t stop on the loop', body: 'The boulevard is a busy one-way loop. If the car still moves, pull into a side road or a building drop-off before you call.' },
      { label: '03 · VALET & SECURITY', title: 'Tell building security', body: 'Many towers manage access through security or valet. Let them know a recovery truck is coming so the barrier can be opened.' },
    ],
    nearby: ['business-bay', 'trade-centre', 'sheikh-zayed-road', 'al-jaddaf'],
    priorityServices: ['flatbed-recovery', 'battery-jump-start', 'car-lockout'],
    guideSlug: 'basement-car-park-breakdown',
    faqs: [
      { q: 'The car is three levels down. Can a recovery truck reach it?', a: 'It depends on the ramp height and turning space. Send a photo of the height sign; if the truck can’t go down, we talk through getting the car up to a level it can reach.' },
      { q: 'Can I arrange collection while I’m at work?', a: 'Yes, as long as someone can hand over the keys and building security expects us.' },
      { q: 'The valet has my keys. Can you collect from them?', a: 'Yes. Give us the valet desk and a contact name, and we coordinate the handover.' },
    ],
  },
  'business-bay': {
    intro:
      'Business Bay, Dubai car recovery, 24 hours a day: call +971 50 164 5421 or WhatsApp your building name and parking level. Office and residential towers line Marasi Drive along the canal, with Al Khail Road (E44) on the district edge and Bay Avenue between them. Basement height limits, security barriers and drop-off lanes shape most pickups, alongside no-starts after work.',
    anchors: ['Al Khail Road (E44)', 'Marasi Drive', 'Bay Avenue', 'Dubai Canal'],
    spots: ['Marasi Drive', 'Al Khail Road (E44)', 'Bay Avenue', 'Dubai Canal boardwalk', 'Tower basement'],
    accessNotes: [
      { label: '01 · TOWER CAR PARKS', title: 'Send the height limit', body: 'The maximum height is usually printed at the top of the ramp. A photo of it shows straight away whether the recovery truck fits or the car must come up first.' },
      { label: '02 · BUILDING ACCESS', title: 'Tell security we’re coming', body: 'Some buildings ask for the recovery truck’s plate before opening the barrier. Let the concierge know and we share it once a truck is assigned.' },
      { label: '03 · AL KHAIL ROAD (E44)', title: 'Barrier first, then call', body: 'Stopped on the E44? Switch on hazards and get behind the barrier. Then send your direction and the last exit you passed.' },
    ],
    nearby: ['downtown-dubai', 'trade-centre', 'al-jaddaf', 'sheikh-zayed-road'],
    priorityServices: ['flatbed-recovery', 'battery-jump-start', 'car-towing'],
    guideSlug: 'basement-car-park-breakdown',
    faqs: [
      { q: 'Can you collect from a tower basement in Business Bay?', a: 'Often, yes. Send the level and the height limit and we confirm before setting off.' },
      { q: 'Can you take my car to a workshop in Al Quoz?', a: 'Yes, or anywhere else in Dubai. The workshop name helps us price the full trip.' },
      { q: 'I’m not with the car. Can you still collect it?', a: 'Tell us who will hand over the keys, whether that’s valet, the concierge or a colleague, and we arrange it with them.' },
    ],
    heroImage: PHOTOS.camaroResidential,
  },
  'trade-centre': {
    intro:
      'Car recovery near Trade Centre, Dubai, is on call 24 hours a day — ring or WhatsApp +971 50 164 5421 and say whether you are on Sheikh Zayed Road, a service road or in a car park. The Dubai World Trade Centre halls bring event-day closures and heavy traffic to the towers around them. Exhibition car park no-starts and service-road loading are the usual jobs.',
    anchors: ['Dubai World Trade Centre', 'Sheikh Zayed Road'],
    spots: ['Exhibition halls', 'Service road', 'Sheikh Zayed Road', 'Office tower', 'Somewhere else'],
    accessNotes: [
      { label: '01 · EVENT DAYS', title: 'Expect closures', body: 'During large exhibitions, some roads and car park entrances near the halls are closed or controlled. Tell us which gate you can reach.' },
      { label: '02 · SERVICE ROADS', title: 'Use the service road', body: 'If the car still rolls, the parallel service roads are far safer for loading than the main carriageway.' },
      { label: '03 · SHEIKH ZAYED ROAD', title: 'Direction matters', body: 'On the main road, say whether you were heading towards Abu Dhabi or towards Deira, and the last interchange you passed.' },
    ],
    nearby: ['sheikh-zayed-road', 'downtown-dubai', 'al-mankhool', 'business-bay'],
    priorityServices: ['roadside-assistance', 'battery-jump-start', 'fuel-delivery'],
    guideSlug: 'sheikh-zayed-road-breakdown-what-to-do',
    faqs: [
      { q: 'My car broke down in the exhibition car park.', a: 'Send the car park name, the zone and the nearest hall number. When entry is controlled, you may need to meet the driver at the gate.' },
      { q: 'Can you reach me on the service road by the towers?', a: 'Yes. Service roads are the easiest place to load here; give us the nearest tower name.' },
      { q: 'Do you work during big events at the Trade Centre?', a: 'Yes, though closures can slow access. Dispatch tells you honestly how it looks when you call.' },
    ],
  },
  'sheikh-zayed-road': {
    intro:
      'Car recovery on Sheikh Zayed Road, Dubai, runs 24 hours a day — get behind the barrier, then call or WhatsApp +971 50 164 5421 with your direction and last interchange. The E11 carries many lanes each way past numbered interchanges, so that direction-and-interchange pair locates you better than a district name. Hard-shoulder stops, fuel run-outs and accident moves are typical here.',
    anchors: ['E11', 'Numbered interchanges'],
    spots: ['Towards Abu Dhabi', 'Towards Deira / Sharjah', 'Service road', 'Interchange slip road', 'Somewhere else'],
    accessNotes: [
      { label: '01 · SAFETY', title: 'Behind the barrier', body: 'Everyone out by the doors away from traffic and behind the safety barrier. Don’t wait inside the car on the hard shoulder.' },
      { label: '02 · YOUR POSITION', title: 'Interchange and direction', body: 'Interchanges are numbered along the road. The last number you passed and your direction locate you far better than a district name.' },
      { label: '03 · LIVE LANES', title: 'Stopped in a lane? Call 999', body: 'If the car stopped in a live lane and you can’t move it, call 999 first. Recovery comes after the police have made the lane safe.' },
    ],
    nearby: ['trade-centre', 'downtown-dubai', 'al-barsha', 'jlt'],
    priorityServices: ['accident-recovery', 'flatbed-recovery', 'fuel-delivery'],
    guideSlug: 'sheikh-zayed-road-breakdown-what-to-do',
    faqs: [
      { q: 'Can you pick up from the hard shoulder?', a: 'Yes, once you are safely behind the barrier. Send your direction, the last interchange and a landmark you can see.' },
      { q: 'I don’t know which interchange I passed.', a: 'Share your live location on WhatsApp, or name a tower, metro station or bridge in view.' },
      { q: 'Can you take the car off the highway to my home?', a: 'Yes, to any address in Dubai. Tell us the destination when you call.' },
    ],
  },
  'dubai-marina-jbr': {
    intro:
      'Dubai Marina and JBR, Dubai car recovery answers 24 hours a day on +971 50 164 5421 — call or WhatsApp with your tower name and parking level. Towers crowd the marina water and The Walk at JBR, with Al Sufouh Road behind them and residents parking several levels underground. Weekend drop-off traffic, basement height limits and valet handovers are the regular complications.',
    anchors: ['Al Sufouh Road', 'The Walk, JBR', 'Marina Walk', 'Dubai Marina Mall'],
    spots: ['Marina Walk', 'The Walk, JBR', 'Dubai Marina Mall', 'Al Sufouh Road', 'Marina basement'],
    accessNotes: [
      { label: '01 · MARINA BASEMENTS', title: 'Measure twice', body: 'Basement entrances here vary a lot in height. Send the figure from the sign at the ramp; it decides whether the truck can go in.' },
      { label: '02 · THE WALK', title: 'Weekend crowds', body: 'Around The Walk, traffic is slow and loading spots are scarce at weekends. A building’s service entrance is often the better pickup point.' },
      { label: '03 · AL SUFOUH ROAD', title: 'Use a side road', body: 'If the car fails on Al Sufouh Road, try to turn into a side road or a building entrance before calling.' },
    ],
    nearby: ['jlt', 'al-barsha', 'emirates-hills', 'jumeirah'],
    priorityServices: ['flatbed-recovery', 'battery-jump-start', 'car-lockout'],
    guideSlug: 'basement-car-park-breakdown',
    faqs: [
      { q: 'Can you get to a car parked under a Marina tower?', a: 'If the ramp height allows it. Send the tower name, level and height limit, and dispatch confirms first.' },
      { q: 'Where should the truck stop at JBR?', a: 'Tell us your building and we suggest a service or drop-off entrance rather than The Walk itself.' },
      { q: 'My building’s security won’t let trucks in. What now?', a: 'Ask them where recovery vehicles usually load. We can meet you there if the car can be moved to it.' },
    ],
  },
  jlt: {
    intro:
      'Car recovery in JLT, Dubai, 24 hours a day: give your cluster letter first when you WhatsApp or call +971 50 164 5421. Lettered clusters ring the lakes beside Sheikh Zayed Road, and most cars sit in podium or basement car parks rather than on the street. Cluster, tower, level and bay together get the driver to the right ramp without circling.',
    anchors: ['Clusters A–Z', 'E11 access'],
    spots: ['Cluster A–H', 'Cluster I–P', 'Cluster Q–Z', 'Podium parking', 'Somewhere else'],
    accessNotes: [
      { label: '01 · CLUSTERS', title: 'Say the cluster letter', body: 'JLT is organised in clusters labelled with letters. “Cluster D, B1” gets the driver to you faster than a tower name alone.' },
      { label: '02 · PODIUM PARKING', title: 'Podium or basement?', body: 'Some towers park on podium levels above ground, others below. Tell us which, and the height limit at the entrance.' },
      { label: '03 · E11 ACCESS', title: 'Leaving Sheikh Zayed Road', body: 'If the car fails on the slip road into JLT, put the hazards on and get clear of the traffic. Tell us which exit you took.' },
    ],
    nearby: ['dubai-marina-jbr', 'emirates-hills', 'al-barsha', 'jvc'],
    priorityServices: ['battery-jump-start', 'flat-tyre', 'roadside-assistance'],
    guideSlug: 'dead-battery-dubai-heat',
    faqs: [
      { q: 'Which details help the driver find me in JLT?', a: 'The cluster letter, the tower name, the parking level and the bay number.' },
      { q: 'Can you jump-start a car on a podium level?', a: 'Usually, yes. Send the level and bay; if it still won’t start, we can arrange recovery.' },
      { q: 'Can you collect from JLT and drop at a garage in Al Barsha?', a: 'Yes. Tell us the garage name and its opening hours.' },
    ],
  },
  jumeirah: {
    intro:
      'Jumeirah, Dubai car recovery, 24 hours a day — WhatsApp your villa number or nearest landmark to +971 50 164 5421, or phone dispatch. Low-rise villas and beach streets sit between Jumeirah Beach Road and Al Wasl Road, so most pickups happen at a gate, on a residential street or by a beach car park. Flat tyres after beach trips and driveway no-starts are common.',
    anchors: ['Jumeirah Beach Road', 'Al Wasl Road'],
    spots: ['Jumeirah Beach Road', 'Al Wasl Road', 'Villa street', 'Beach car park', 'Somewhere else'],
    accessNotes: [
      { label: '01 · VILLA DRIVEWAYS', title: 'Clear the gate', body: 'If the car is inside a villa compound, make sure the gate opens wide enough and that nothing is parked across it.' },
      { label: '02 · BEACH ROAD', title: 'Beach traffic', body: 'Afternoons and weekends bring slow traffic and full kerbs along the beach road. A side street makes loading easier.' },
      { label: '03 · AL WASL ROAD', title: 'Pull off if you can', body: 'On Al Wasl Road, turn into a side street before stopping if the car still moves.' },
    ],
    nearby: ['al-mankhool', 'al-barsha', 'downtown-dubai', 'trade-centre'],
    priorityServices: ['flat-tyre', 'battery-jump-start', 'flatbed-recovery'],
    guideSlug: 'flat-tyre-no-spare',
    faqs: [
      { q: 'Can a recovery truck load from inside a villa compound?', a: 'Often, if the gate is wide enough and the driveway is level. Mention any slope or tight turn.' },
      { q: 'My car has stopped near a beach car park.', a: 'Send the beach or car park name and your live location; beach car parks are hard to describe.' },
      { q: 'Can you take my car from Jumeirah to the dealer?', a: 'Yes, wherever the dealer’s workshop is.' },
    ],
  },
  'al-barsha': {
    intro:
      'For car recovery in Al Barsha, Dubai, call or WhatsApp +971 50 164 5421 any time — help runs 24 hours a day. Numbered sub-districts spread from Mall of the Emirates to the villa streets behind it, so your sub-district number plus a landmark pins the spot. Mall car park batteries, locked keys and villa-street collections make up most calls.',
    anchors: ['Al Barsha 1–3', 'Mall of the Emirates'],
    spots: ['Al Barsha 1', 'Al Barsha 2', 'Al Barsha 3', 'Mall of the Emirates', 'Somewhere else'],
    accessNotes: [
      { label: '01 · SUB-DISTRICTS', title: 'Which Al Barsha?', body: 'Al Barsha 1, 2 and 3 are separate areas. Tell us which one, plus a nearby school, mosque or shop.' },
      { label: '02 · MALL PARKING', title: 'Zone, level, entrance', body: 'Mall of the Emirates has large car parks. Note the zone, the level and the entrance you used.' },
      { label: '03 · VILLA STREETS', title: 'Room to load', body: 'Villa streets usually have space for the recovery truck, but check that no cars are parked across your gate.' },
    ],
    nearby: ['jlt', 'jumeirah', 'dubai-hills', 'sheikh-zayed-road'],
    priorityServices: ['battery-jump-start', 'car-lockout', 'car-towing'],
    guideSlug: 'dead-battery-dubai-heat',
    faqs: [
      { q: 'My car won’t start in the mall car park.', a: 'Send the zone and level. Many no-start problems are batteries, which can often be jumped where the car stands.' },
      { q: 'Can you reach a villa in Al Barsha 3?', a: 'Yes. Share your location pin on WhatsApp after the first message.' },
      { q: 'Can you take the car to a workshop in Al Quoz?', a: 'Yes. Al Quoz is next door; tell us the workshop name.' },
    ],
  },
  jvc: {
    intro:
      'JVC, Dubai car recovery, 24 hours a day: WhatsApp your district number and building name to +971 50 164 5421, or call dispatch. Numbered districts ring the circle between Hessa Street and Al Khail Road, and the circular roads make verbal directions unreliable. Basement and podium parking, new-build roadworks and morning no-starts are what dispatch hears about most.',
    anchors: ['Hessa Street', 'Al Khail Road'],
    spots: ['Hessa Street side', 'Al Khail Road side', 'Apartment building', 'Villa street', 'Somewhere else'],
    accessNotes: [
      { label: '01 · DISTRICTS', title: 'Give the district number', body: 'JVC is split into numbered districts. Say yours, and the building name, so the driver takes the right turn off the circle.' },
      { label: '02 · NEW BUILDS', title: 'Roadworks change access', body: 'New buildings and roadworks change access often. If your usual entrance is closed, tell us which one is open.' },
      { label: '03 · MAIN ROADS', title: 'Coming off Hessa Street', body: 'If the car fails on Hessa Street or Al Khail Road, get to the shoulder, switch on hazards and note the last exit.' },
    ],
    nearby: ['dubai-hills', 'al-barsha', 'jlt', 'emirates-hills'],
    priorityServices: ['battery-jump-start', 'flat-tyre', 'fuel-delivery'],
    guideSlug: 'flat-tyre-no-spare',
    faqs: [
      { q: 'Directions in JVC are confusing. What should I send?', a: 'Your district number, building name and a live location pin. That is usually enough.' },
      { q: 'Can you get into my building’s basement in JVC?', a: 'When the ramp height allows. Send a photo of the height sign.' },
      { q: 'Could my car go to a workshop in Dubai Investments Park?', a: 'Yes. Tell us the garage and when it opens.' },
    ],
  },
  'emirates-hills': {
    intro:
      'Car recovery in Emirates Hills, Dubai, 24 hours a day — WhatsApp or call +971 50 164 5421, then warn the gate a truck is coming. This gated villa community checks visitors at security, so authorising the visit in advance is the step that saves waiting. Wide internal roads and driveways usually leave room to load, including low sports cars with the right ramp angle.',
    anchors: ['Gated villa community', 'Gate pass and security'],
    spots: ['Main gate', 'Villa driveway', 'Community road', 'Somewhere else'],
    accessNotes: [
      { label: '01 · GATE PASS', title: 'Authorise the truck', body: 'Security will usually ask who the truck is visiting. Call the gate or register the visit before the driver arrives.' },
      { label: '02 · DRIVEWAYS', title: 'Check the slope', body: 'Steep or decorated driveways can be tricky for low cars. Tell us if the car is low and the driveway slopes.' },
      { label: '03 · HOUSE STAFF', title: 'Who hands over the keys?', body: 'If you won’t be home, tell us which member of staff or neighbour will meet the driver.' },
    ],
    nearby: ['jlt', 'dubai-marina-jbr', 'jvc', 'dubai-hills'],
    priorityServices: ['flatbed-recovery', 'battery-jump-start', 'car-towing'],
    guideSlug: 'car-towing-cost-dubai',
    faqs: [
      { q: 'Will security let a recovery truck in?', a: 'Usually, once a resident authorises the visit. Give us your villa number and tell the gate in advance.' },
      { q: 'Can you collect a car while I’m travelling?', a: 'Yes, if someone can hand over the keys and security has approved the visit.' },
      { q: 'Can you move a supercar from Emirates Hills to the dealer?', a: 'Yes. Mention the model and ride height so the right straps and ramp angle are ready.' },
    ],
  },
  'dubai-hills': {
    intro:
      'Dubai Hills, Dubai car recovery, 24 hours a day: WhatsApp your cluster, building or mall zone to +971 50 164 5421, or call. Villa communities and apartments sit between Al Khail Road and Umm Suqeim Street, with Dubai Hills Mall and its multi-level car parks in the middle. Gated-cluster approvals and mall no-starts are the two patterns dispatch plans around.',
    anchors: ['Al Khail Road', 'Umm Suqeim Street', 'Dubai Hills Mall'],
    spots: ['Dubai Hills Mall', 'Villa cluster', 'Apartment building', 'Umm Suqeim Street', 'Somewhere else'],
    accessNotes: [
      { label: '01 · GATED CLUSTERS', title: 'Approve the visit', body: 'Some villa clusters have their own gates. Register the truck with security or give us a contact who can let it in.' },
      { label: '02 · DUBAI HILLS MALL', title: 'Zone and level', body: 'The mall car parks are big. Send the zone, the level and the nearest entrance.' },
      { label: '03 · UMM SUQEIM STREET', title: 'Stop where it’s safe', body: 'If the car fails on Umm Suqeim Street or Al Khail Road, get onto the shoulder and note the last junction.' },
    ],
    nearby: ['al-barsha', 'jvc', 'emirates-hills', 'nad-al-sheba'],
    priorityServices: ['battery-jump-start', 'car-lockout', 'flat-tyre'],
    guideSlug: 'dead-battery-dubai-heat',
    faqs: [
      { q: 'My car broke down in Dubai Hills Mall car park.', a: 'Send the zone, level and entrance. A flat battery can often be jumped right there.' },
      { q: 'Do I need to arrange access to my villa cluster?', a: 'If your cluster is gated, yes. Let security know a recovery truck is on its way.' },
      { q: 'Does my car have to stay near Dubai Hills?', a: 'No. We deliver it to any garage in Dubai.' },
    ],
  },
  mirdif: {
    intro:
      'Car recovery in Mirdif, Dubai, 24 hours a day: send a villa number or location pin by WhatsApp to +971 50 164 5421, or ring dispatch. Algeria Road and Tripoli Street cross this villa district near the airport, with City Centre Mirdif at one edge. Residential streets usually leave room for the truck, and home no-starts plus mall car park batteries are everyday work.',
    anchors: ['Algeria Road', 'Tripoli Street', 'City Centre Mirdif'],
    spots: ['City Centre Mirdif', 'Algeria Road', 'Tripoli Street', 'Villa street', 'Somewhere else'],
    accessNotes: [
      { label: '01 · VILLA STREETS', title: 'Mark your gate', body: 'Many streets look alike. Share a live location pin and give us the villa number painted on the wall.' },
      { label: '02 · CITY CENTRE MIRDIF', title: 'Car park details', body: 'In the mall car park, send the level, the zone and the entrance nearest your car.' },
      { label: '03 · TRIPOLI STREET', title: 'Busy main road', body: 'If the car stops on Tripoli Street or Algeria Road, get it to the shoulder if you can and wait clear of traffic.' },
    ],
    nearby: ['al-mizhar', 'deira', 'dubai-festival-city', 'dubai-silicon-oasis'],
    priorityServices: ['battery-jump-start', 'flat-tyre', 'car-towing'],
    guideSlug: 'dead-battery-dubai-heat',
    faqs: [
      { q: 'Can you load from outside my villa in Mirdif?', a: 'Usually, yes. Make sure nothing is parked across your gate.' },
      { q: 'My car won’t start at City Centre Mirdif.', a: 'Send the zone and level. A dead battery can often be jumped in the bay.' },
      { q: 'Can you take the car from Mirdif to a dealer in Deira?', a: 'Yes. Tell us which dealer branch.' },
    ],
  },
  'al-mizhar': {
    intro:
      'Al Mizhar, Dubai car recovery, 24 hours a day: send your section number and a live pin to +971 50 164 5421 on WhatsApp, or call. Numbered villa sections near Al Khawaneej Road have wide but lookalike streets, so the pin matters more than a street name. Driveway jump-starts and quiet-street collections are the typical jobs in this part of east Dubai.',
    anchors: ['Al Mizhar 1–4', 'Al Khawaneej Road'],
    spots: ['Al Mizhar 1', 'Al Mizhar 2', 'Al Mizhar 3–4', 'Al Khawaneej Road', 'Somewhere else'],
    accessNotes: [
      { label: '01 · SECTIONS', title: 'Al Mizhar 1 to 4', body: 'Tell us which section you are in. The streets repeat similar patterns and a section number narrows it down.' },
      { label: '02 · LOCATION PIN', title: 'Share your pin', body: 'A WhatsApp location pin is the most reliable way to guide the driver to a villa here.' },
      { label: '03 · AL KHAWANEEJ ROAD', title: 'Shoulder, then call', body: 'If you stop on Al Khawaneej Road, switch on hazards and get the car onto the shoulder if it still rolls.' },
    ],
    nearby: ['mirdif', 'deira', 'dubai-silicon-oasis'],
    priorityServices: ['battery-jump-start', 'fuel-delivery', 'roadside-assistance'],
    guideSlug: 'dead-battery-dubai-heat',
    faqs: [
      { q: 'The driver can’t find my villa.', a: 'Send a live location pin on WhatsApp and keep your phone on.' },
      { q: 'Can you jump-start my car at home in Al Mizhar?', a: 'Yes. Tell us the make and whether the dash lights come on.' },
      { q: 'Can you take my car to a workshop in Al Qusais?', a: 'Yes, or to any other workshop you choose.' },
    ],
  },
  'dubai-festival-city': {
    intro:
      'Car recovery in Dubai Festival City, Dubai, 24 hours a day: WhatsApp +971 50 164 5421 or call dispatch at any hour. Festival City Mall, hotels and residential towers sit on the Creek near the Garhoud Bridge approaches. Mall car park zones, hotel entrances and bridge-approach stops are where pickups usually happen, so say which of those you are in.',
    anchors: ['Festival City Mall', 'Garhoud Bridge side'],
    spots: ['Festival City Mall', 'Hotel entrance', 'Residential tower', 'Garhoud Bridge approach', 'Somewhere else'],
    accessNotes: [
      { label: '01 · MALL CAR PARKS', title: 'Zone and entrance', body: 'Festival City Mall’s car parks are spread out. Note the zone letter or colour and the nearest entrance.' },
      { label: '02 · BRIDGE APPROACH', title: 'Towards or away?', body: 'On the approach roads, tell us whether you were heading towards the Garhoud Bridge or away from it.' },
      { label: '03 · HOTELS', title: 'Ask the concierge', body: 'At a hotel, the concierge can often tell the driver where trucks are allowed to stop.' },
    ],
    nearby: ['deira', 'al-jaddaf', 'dubai-creek-harbour', 'mirdif'],
    priorityServices: ['battery-jump-start', 'car-lockout', 'accident-recovery'],
    guideSlug: 'basement-car-park-breakdown',
    faqs: [
      { q: 'My car is in the Festival City Mall car park.', a: 'Send the zone, level and entrance. If it’s a flat battery, we may be able to jump it there.' },
      { q: 'Can you collect from a hotel entrance?', a: 'Yes. Let the hotel know a recovery truck is due so it can be waved through.' },
      { q: 'Can you take my car across the Creek?', a: 'Yes, to either side and beyond.' },
    ],
  },
  'al-jaddaf': {
    intro:
      'Car recovery in Al Jaddaf, Dubai, runs 24 hours a day — phone or WhatsApp +971 50 164 5421 with the building or hotel name. Culture Village and the waterfront line this Creek-side district, where new towers keep opening and construction still moves access roads. Basement height limits and finding the open entrance are the details dispatch asks about first.',
    anchors: ['Culture Village', 'Al Jaddaf waterfront'],
    spots: ['Culture Village', 'Waterfront', 'Hotel', 'New tower', 'Somewhere else'],
    accessNotes: [
      { label: '01 · NEW BUILDINGS', title: 'Which entrance is open?', body: 'With work still going on, some access roads close or move. Tell us the entrance you used.' },
      { label: '02 · WATERFRONT', title: 'Narrow promenade roads', body: 'Roads near the waterfront are narrow in places. A building’s service entrance may suit the truck better.' },
      { label: '03 · CULTURE VILLAGE', title: 'Name the building', body: 'In Culture Village, the building or hotel name is more useful to the driver than the street.' },
    ],
    nearby: ['dubai-creek-harbour', 'dubai-festival-city', 'business-bay', 'bur-dubai'],
    priorityServices: ['flatbed-recovery', 'battery-jump-start', 'car-towing'],
    guideSlug: 'basement-car-park-breakdown',
    faqs: [
      { q: 'Can you collect from a new tower in Al Jaddaf?', a: 'Yes, if the car park entrance is tall enough. Send the height limit.' },
      { q: 'The road to my building is closed.', a: 'Tell us the nearest open road or entrance and we meet you there.' },
      { q: 'Can you take my car to Business Bay?', a: 'Yes. Tell us the building or garage there.' },
    ],
  },
  'dubai-creek-harbour': {
    intro:
      'Dubai Creek Harbour, Dubai car recovery, 24 hours a day: send your tower name and access road by WhatsApp to +971 50 164 5421, or call. Newer residential towers stand beside the Ras Al Khor wildlife sanctuary, reached from Ras Al Khor Road. Underground parking and shifting construction entrances shape most collections, along with stops on the busy approach road.',
    anchors: ['Ras Al Khor Road'],
    spots: ['Residential tower', 'Creek promenade', 'Ras Al Khor Road', 'Somewhere else'],
    accessNotes: [
      { label: '01 · BASEMENTS', title: 'Height and level', body: 'Residential towers here mostly park underground. Send the level and the height limit sign.' },
      { label: '02 · ACCESS ROADS', title: 'Routes change', body: 'With building work continuing, entrances can move. Tell us the road you came in on.' },
      { label: '03 · RAS AL KHOR ROAD', title: 'Busy approach', body: 'If the car stops on Ras Al Khor Road, get to the shoulder, put the hazards on and note the last exit.' },
    ],
    nearby: ['al-jaddaf', 'dubai-festival-city', 'nad-al-sheba'],
    priorityServices: ['battery-jump-start', 'flatbed-recovery', 'roadside-assistance'],
    guideSlug: 'basement-car-park-breakdown',
    faqs: [
      { q: 'Can you collect from a Creek Harbour basement?', a: 'If the ramp allows. A photo of the height sign settles it.' },
      { q: 'I’m on Ras Al Khor Road and the car has stopped.', a: 'In a live lane, call 999 first. Otherwise get behind a barrier and send your direction.' },
      { q: 'Can you take my car to the dealer from here?', a: 'Yes. Tell us which dealer and branch.' },
    ],
  },
  'nad-al-sheba': {
    intro:
      'Car recovery in Nad Al Sheba, Dubai, is available 24 hours a day: WhatsApp your section number or Meydan building to +971 50 164 5421, or call. Numbered villa sections sit beside the Meydan racecourse and its towers, so villa gates and basement car parks are the two pickup settings. Race-night traffic around Meydan is the one timing detail worth mentioning.',
    anchors: ['Meydan', 'Nad Al Sheba 1–4'],
    spots: ['Nad Al Sheba villas', 'Meydan', 'Apartment building', 'Somewhere else'],
    accessNotes: [
      { label: '01 · SECTIONS', title: 'Nad Al Sheba 1 to 4', body: 'Give the section number and a location pin; villa streets here can look alike.' },
      { label: '02 · MEYDAN', title: 'Event traffic', body: 'On race nights and big events around Meydan, roads get busy and some entrances are controlled.' },
      { label: '03 · VILLA GATES', title: 'Gate and driveway', body: 'Make sure the gate opens fully and nothing is blocking it before the truck arrives.' },
    ],
    nearby: ['dubai-creek-harbour', 'dubai-hills', 'business-bay', 'dubai-silicon-oasis'],
    priorityServices: ['flatbed-recovery', 'battery-jump-start', 'motorcycle-recovery'],
    guideSlug: 'car-towing-cost-dubai',
    faqs: [
      { q: 'Can you reach a villa in Nad Al Sheba?', a: 'Yes. Send your section number and a live location pin.' },
      { q: 'My car is in a Meydan building car park.', a: 'Send the building, the level and the height limit.' },
      { q: 'Can you collect during a big event at Meydan?', a: 'Yes, but traffic can slow access. Dispatch tells you what to expect when you call.' },
    ],
  },
  'dubai-silicon-oasis': {
    intro:
      'Dubai Silicon Oasis, Dubai car recovery: WhatsApp or call +971 50 164 5421, 24 hours a day, and name your building. Offices, apartments and villas fill the district, with Sheikh Mohammed bin Zayed Road (E311) along one side. Barrier-gated car parks, internal-road speed bumps and E311 shoulder stops are the situations dispatch plans for here.',
    anchors: ['Sheikh Mohammed bin Zayed Road (E311)'],
    spots: ['Office building', 'Apartment building', 'Villa', 'E311', 'Somewhere else'],
    accessNotes: [
      { label: '01 · E311', title: 'Behind the barrier', body: 'On Sheikh Mohammed bin Zayed Road, get everyone out on the side away from traffic and behind the barrier, then call.' },
      { label: '02 · BUILDING CAR PARKS', title: 'Barrier gates', body: 'Many buildings use barrier gates. Give us the building name and ask security to open the barrier.' },
      { label: '03 · INTERNAL ROADS', title: 'Speed bumps and low cars', body: 'Speed bumps on internal roads are hard on very low cars. Tell us if your car sits low.' },
    ],
    nearby: ['mirdif', 'nad-al-sheba', 'al-mizhar'],
    priorityServices: ['fuel-delivery', 'accident-recovery', 'battery-jump-start'],
    guideSlug: 'sheikh-zayed-road-breakdown-what-to-do',
    faqs: [
      { q: 'I’m on the E311 near Silicon Oasis.', a: 'Get behind the barrier, then send your direction and the last exit you passed.' },
      { q: 'Can you collect from an office car park in Silicon Oasis?', a: 'Yes, if the entrance height allows. Let building security know we are coming.' },
      { q: 'Do you deliver to workshops in Ras Al Khor?', a: 'Yes, or anywhere else you choose.' },
    ],
  },
};

export const AREA_ITEMS: readonly AreaItem[] = AREAS.map((ref) => ({
  ...ref,
  ...CONTENT[ref.slug],
  verification: UNVERIFIED,
  updatedAt: UPDATED,
}));

export const findAreaItem = (slug: string): AreaItem | undefined =>
  AREA_ITEMS.find((a) => a.slug === slug);

export const getAreaItem = (slug: AreaSlug): AreaItem => {
  const item = findAreaItem(slug);
  if (!item) throw new Error(`Missing area ${slug}`);
  return item;
};

/** Places named on an area page ("Areas we cover in …"): pickup spots plus anchor roads, no catch-all. */
export function areaPlaces(area: AreaItem): string[] {
  const named = [...area.spots, ...area.anchors].filter((s) => !/^(somewhere else|another tower)$/i.test(s.trim()));
  return [...new Set(named)];
}

/**
 * Photo for an area card or hero. Our own job photos, rotated so neighbouring
 * cards differ. Alt text describes the photo, never the place.
 */
const AREA_PHOTO_ROTATION: readonly SitePhoto[] = [
  PHOTOS.rangeRoverDay,
  PHOTOS.isuzuTruck,
  PHOTOS.camaroResidential,
  PHOTOS.flatbedRecoveryTruckPickup,
  PHOTOS.bmwX5,
  PHOTOS.rangeRoverNight,
  PHOTOS.gmcSierra,
];

export function areaPhoto(area: AreaItem): SitePhoto {
  if (area.heroImage) return area.heroImage;
  const index = AREA_ITEMS.findIndex((a) => a.slug === area.slug);
  return AREA_PHOTO_ROTATION[Math.max(0, index) % AREA_PHOTO_ROTATION.length];
}

export const zoneLabel = (zone: ZoneKey): string => ZONES.find((z) => z.key === zone)?.label ?? zone;

/**
 * Other Dubai communities, roads and districts we also cover. Plain text on
 * the Areas hub: no links, no pages. Edge-of-coverage places (Hatta, Jebel Ali,
 * Dubai South, Al Qudra) are deliberately left out until the client confirms.
 */
export const ALSO_COVERED: readonly string[] = [
  'Al Quoz',
  'Al Karama',
  'Oud Metha',
  'Al Satwa',
  'Al Wasl',
  'Umm Suqeim',
  'Al Safa',
  'Al Garhoud',
  'Al Qusais',
  'Al Nahda',
  'Muhaisnah',
  'Al Warqa',
  'Al Khawaneej',
  'Al Twar',
  'Hor Al Anz',
  'International City',
  'Ras Al Khor',
  'Dubai Investments Park',
  'Al Furjan',
  'Discovery Gardens',
  'Motor City',
  'Dubai Sports City',
  'Arabian Ranches',
  'Damac Hills',
  'Town Square',
  'Mudon',
  'Al Barari',
  'Palm Jumeirah',
  'Bluewaters',
  'Al Sufouh',
  'Dubai Media City',
  'Dubai Internet City',
  'Dubai Production City',
  'Al Khail Road',
];
