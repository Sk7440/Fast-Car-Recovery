'use client';

import { EASE_IN, gsap, ScrollTrigger, useGSAP } from './gsap';

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

/** Only elements below the first viewport ever get a "from" state. */
const belowFold = (el: Element): boolean => el.getBoundingClientRect().top > window.innerHeight;

/** Batch fade-up for [data-reveal] groups (trust strip, cards, tiles, carousel). */
function revealBatches(): void {
  const items = gsap.utils.toArray<HTMLElement>('[data-reveal]').filter(belowFold);
  if (items.length === 0) return;
  gsap.set(items, { opacity: 0, y: 24 });
  ScrollTrigger.batch(items, {
    once: true,
    start: 'top 92%',
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.5, ease: EASE_IN, stagger: 0.06, overwrite: true }),
  });
}

/** "Three steps": a signal line draws through 01 → 03; each number fills as it's reached. */
function stepsLine(axis: 'x' | 'y'): void {
  for (const container of gsap.utils.toArray<HTMLElement>('[data-steps]')) {
    const line = container.querySelector<HTMLElement>('[data-steps-line]');
    const steps = Array.from(container.querySelectorAll<HTMLElement>('[data-step]'));
    if (!line || steps.length === 0) continue;
    container.dataset.stepsArmed = '';
    const prop = axis === 'x' ? 'scaleX' : 'scaleY';
    gsap.fromTo(
      line,
      { [prop]: 0 },
      {
        [prop]: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 75%',
          end: 'bottom 55%',
          scrub: 0.4,
          onUpdate: (self) => {
            steps.forEach((step, i) => {
              const threshold = steps.length === 1 ? 0 : i / (steps.length - 1);
              step.classList.toggle('is-filled', self.progress >= threshold - 0.02);
            });
          },
        },
      },
    );
  }
}

/** Desktop-only subtle parallax inside the carousel frames. Transform only. */
function parallax(): void {
  for (const layer of gsap.utils.toArray<HTMLElement>('[data-parallax]')) {
    gsap.fromTo(
      layer,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: layer.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }
}

export default function ScrollAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      revealBatches();
      return () => {
        document.querySelectorAll<HTMLElement>('[data-steps]').forEach((el) => delete el.dataset.stepsArmed);
      };
    });
    mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => stepsLine('y'));
    mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
      stepsLine('x');
      parallax();
    });

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
      mm.revert();
    };
  });

  return null;
}
