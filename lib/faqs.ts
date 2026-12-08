import { hoursLabel, policy } from './claims';
import type { Faq } from './services';
import { site } from './site';

/** Home page FAQ. Answers adapt to confirmed policies, hours and coverage notes. */
export function homeFaqs(): Faq[] {
  const notes = site.coverage.notes.value;
  const outside =
    notes.length > 0
      ? `Our home ground is the whole of Dubai. ${notes.join(' ')}`
      : 'Our home ground is the whole of Dubai. For trips beyond it, call and dispatch will tell you honestly whether we can help.';

  const cost = policy('priceAgreedBeforeLoading')
    ? 'It depends on the distance, the vehicle and how easy it is to reach. Send your pin and destination and you get the full price before anything is loaded.'
    : 'It depends on the distance, the vehicle and how easy it is to reach. Send your pin and destination and dispatch will quote for the job.';

  const payment = site.company.paymentMethods.confirmed
    ? `We accept ${site.company.paymentMethods.value.join(' or ').toLowerCase()}, before or after the job.`
    : 'Dispatch confirms the payment options when you book.';

  return [
    { q: 'Are you really open around the clock?', a: `Yes. Dispatch answers calls and WhatsApp messages ${hoursLabel().toLowerCase()}.` },
    { q: 'How quickly can a truck reach me?', a: 'It depends on traffic and where our nearest truck is when you call. We send the nearest available truck and keep you posted by phone or WhatsApp.' },
    { q: 'Which parts of Dubai do you cover?', a: 'All of it, from Deira and Bur Dubai to the Marina, the villa communities and the highways in between. The areas listed on this site are just some of the places we work most.' },
    { q: 'How much does car recovery cost?', a: cost },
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
