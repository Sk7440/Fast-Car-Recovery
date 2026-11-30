import { policy } from '@/lib/claims';

/**
 * "Three steps. No surprises." A signal line draws through 01 → 03 as the
 * section scrolls (GSAP scrub: vertical when stacked, horizontal in a row).
 * Without JS, or under reduced motion, the line and numbers are simply drawn.
 */
export function HowItWorks() {
  const price = policy('priceAgreedBeforeLoading');
  const steps = [
    { title: 'Call or WhatsApp', body: 'Tell us what happened and roughly where. If you’re on a highway, get behind the barrier first.' },
    { title: 'Send your pin', body: 'Share live location on WhatsApp, or name the nearest tower, exit or car park level.' },
    price
      ? { title: 'Agree the price, then we load', body: 'You hear the total before the car goes on the deck. We take it wherever you choose.' }
      : { title: 'We load and deliver', body: 'The car goes on the deck and we take it wherever you choose in Dubai.' },
  ];

  return (
    <section aria-labelledby="how-h" className="container-site py-[clamp(56px,7vw,104px)]">
      <p className="label mb-3.5 text-muted">How it works</p>
      <h2 id="how-h" className="h2 m-0 mb-10">
        Three steps. No surprises.
      </h2>
      <ol data-steps className="steps relative m-0 grid list-none grid-cols-1 border-ink p-0 desk:grid-cols-3 desk:border-t-2">
        <span data-steps-line aria-hidden="true" className="steps-line" />
        {steps.map((step, i) => (
          <li
            key={step.title}
            data-step
            className="relative py-7 pl-8 desk:border-l desk:border-line desk:pr-7 desk:pl-7 desk:first:border-l-0 desk:first:pl-0"
          >
            <p className="step-num m-0 font-display text-[64px] leading-none font-extrabold [font-stretch:70%]">
              {String(i + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-4 mb-2 text-[21px] font-bold">{step.title}</h3>
            <p className="m-0 text-base text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
