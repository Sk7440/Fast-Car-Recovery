import { policy } from './claims';
import { site } from './site';
import type { Faq } from './services';

/** Home page "Straight answers". Answers adapt to confirmed policies and coverage notes. */
export function homeFaqs(): Faq[] {
  const notes = site.coverage.notes.value;
  const outside =
    notes.length > 0
      ? `We cover all of Dubai. ${notes.join(' ')}`
      : 'We cover all of Dubai. For anywhere else, call and dispatch will tell you honestly.';

  const cost = policy('priceAgreedBeforeLoading')
    ? 'It depends on distance, the vehicle and how easy it is to reach. Send your pin and destination and you get the total before we load, with nothing added at the end.'
    : 'It depends on distance, the vehicle and how easy it is to reach. Send your pin and destination and dispatch will give you a price.';

  return [
    { q: 'How much does recovery cost?', a: cost },
    {
      q: 'Can you get a car out of a basement car park?',
      a: 'Tell us the level and the height limit on the entrance sign. If our truck can’t fit, we’ll say so before dispatch and explain the options.',
    },
    {
      q: 'Do you take sports cars and low cars?',
      a: 'Yes. Mention the ride height when you call so the driver can plan the ramp angle and soft straps.',
    },
    {
      q: 'Where can you take my car?',
      a: 'Home, your garage, the dealer or a workshop you choose, anywhere in Dubai.',
    },
    { q: 'Do you work outside Dubai?', a: outside },
  ];
}
