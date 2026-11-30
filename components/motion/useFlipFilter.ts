'use client';

import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { loadGsap, prefersReducedMotion } from './idle';

type FlipModule = Awaited<ReturnType<typeof loadGsap>>;
type FlipState = ReturnType<FlipModule['Flip']['getState']>;

/**
 * Filter state whose changes re-order [data-flip-id] children with GSAP Flip
 * (200 ms). Items stay in the DOM and are hidden, so all content is in the
 * server HTML. Under reduced motion the change is instant.
 */
export function useFlipFilter<T>(initial: T, container: RefObject<HTMLElement | null>) {
  const [value, setValue] = useState<T>(initial);
  const pending = useRef<{ mod: FlipModule; state: FlipState } | null>(null);

  /** Warm the module on hover/focus so the first click isn't delayed. */
  const warm = useCallback(() => {
    void loadGsap();
  }, []);

  const change = useCallback(
    async (next: T) => {
      const root = container.current;
      if (!root || prefersReducedMotion()) {
        setValue(next);
        return;
      }
      const mod = await loadGsap();
      pending.current = { mod, state: mod.Flip.getState(root.querySelectorAll('[data-flip-id]')) };
      setValue(next);
    },
    [container],
  );

  useLayoutEffect(() => {
    const job = pending.current;
    if (!job) return;
    pending.current = null;
    job.mod.Flip.from(job.state, {
      duration: 0.2,
      ease: 'power2.inOut',
      absolute: false,
      nested: true,
      onEnter: (els) => job.mod.gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.2 }),
    });
  }, [value]);

  return { value, change, warm };
}
