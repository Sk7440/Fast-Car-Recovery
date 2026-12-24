import { hoursLabel, policy } from './claims';
import type { Faq } from './services';
import { site } from './site';

/**
 * Home page section headings phrased as questions, each with a 40 to 60 word
 * answer shown under it. They join the FAQ schema, so keep them out of homeFaqs().
 */
export function homeAnswers() {
  const quote = policy('priceAgreedBeforeLoading')
    ? 'and you get the full price before anything is loaded.'
    : 'and dispatch will quote for your job.';

  return {
    service: {
      q: 'What does a car recovery service in Dubai do?',
      a: 'A car recovery service helps when your car cannot be driven. Fast Car Recovery either fixes a simple problem at the roadside, such as a flat battery or an empty tank, or loads the car and takes it to the address you choose. We answer calls and WhatsApp at any hour, and our recovery truck travels to all of Dubai.',
    },
    flatbed: {
      q: 'Do I need a flatbed or a normal tow?',
      a: 'A flatbed is the safe choice for most cars. The whole car rides on the deck, so no wheel turns on the road. That matters for automatics, 4x4s, electric cars and damaged vehicles. If you are not sure, send us the make, the model and what happened, and dispatch will tell you what suits.',
    },
    coverage: {
      q: 'Which areas of Dubai do you cover?',
      a: 'The whole city, from the old lanes of Deira and Bur Dubai to the Marina, Jumeirah and the villa streets of Mirdif. That includes the main highways: Sheikh Zayed Road (E11), Al Khail Road (E44) and Mohammed Bin Zayed Road (E311). If your area is not listed below, send us your pin.',
    },
    process: {
      q: 'How does car recovery work?',
      a: 'Call or send a WhatsApp with a map pin, the car model and what went wrong. Dispatch explains the plan and quotes for the job. The driver then fixes the problem where the car stands, or loads it and delivers it to the address you chose. We keep you posted by phone or WhatsApp.',
    },
    cost: {
      q: 'How much does car recovery cost in Dubai?',
      a: `The price depends on four things: how far the car has to go, the type of vehicle, how easy it is to reach, and the kind of help you need. Our prices are negotiable. Send your location, car model and destination by phone or WhatsApp, ${quote}`,
    },
    handling: {
      q: 'Can you move low cars, electric cars and motorcycles?',
      a: 'Yes. We move low and lowered cars, electric cars, hybrids, motorcycles and scooters, but each one needs a little planning. Tell us the make and model, and the ride height if the car is low. The driver can then prepare the right loading angle and straps before setting off to reach you.',
    },
  } satisfies Record<string, Faq>;
}

/** Home page FAQ. Answers adapt to confirmed policies, hours and coverage notes. */
export function homeFaqs(): Faq[] {
  const notes = site.coverage.notes.value;
  const outside =
    notes.length > 0
      ? `Our home ground is the whole of Dubai. ${notes.join(' ')}`
      : 'Our home ground is the whole of Dubai. For trips beyond it, call and dispatch will tell you honestly whether we can help.';

  const payment = site.company.paymentMethods.confirmed
    ? `We accept ${site.company.paymentMethods.value.join(' or ').toLowerCase()}, before or after the job.`
    : 'Dispatch confirms the payment options when you book.';

  return [
    { q: 'Are you really open around the clock?', a: `Yes. Dispatch answers calls and WhatsApp messages ${hoursLabel().toLowerCase()}.` },
    { q: 'How quickly can a truck reach me?', a: 'It depends on traffic, how far away you are and whether the truck is on another job when you call. Dispatch tells you where things stand and keeps you posted by phone or WhatsApp.' },
    { q: 'How can I pay?', a: payment },
    { q: 'What should I send when I contact you?', a: 'A map pin or nearby landmark, the make and model, what the car is doing, and where you want it taken.' },
    { q: 'Can you get a car out of a basement car park?', a: 'Often, yes. Send the parking level and the height limit printed at the entrance. If the truck cannot fit, we say so before setting off and talk through the options.' },
    { q: 'Do you move sports cars and lowered cars?', a: 'Yes. Mention the ride height and the model so the driver can plan a gentle loading angle.' },
    { q: 'Do you carry motorcycles?', a: 'Yes. Bikes travel upright on the deck, held by soft straps on the frame.' },
    { q: 'Can you take my car to my own garage?', a: 'Yes. Home, a dealer, a workshop or storage: you choose where the car goes.' },
    { q: 'I have had an accident. What should I do first?', a: 'Make sure everyone is safe and call 999 if anyone is hurt. Follow the police instructions at the scene, then contact us to move the car.' },
    { q: 'Do you work outside Dubai?', a: outside },
    { q: 'Can I book a tow in advance?', a: 'Yes. For planned moves, such as a car going to a buyer or into storage, message us with the date and both addresses.' },
  ];
}
