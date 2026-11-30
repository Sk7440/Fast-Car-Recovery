'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState, type ComponentType } from 'react';

const INTENT_EVENTS = ['scroll', 'wheel', 'pointerdown', 'touchstart', 'keydown'] as const;

/**
 * Mounted once in the layout.
 *  - Imports the GSAP scroll module on the visitor's first scroll, touch,
 *    click or key press. Scroll animations only matter once someone scrolls,
 *    and this keeps GSAP off the main thread during page load entirely
 *    (no impact on LCP or Total Blocking Time).
 *  - Pauses looping CSS animations ([data-loop]) while they are off-screen.
 */
export function MotionLoader() {
  const pathname = usePathname();
  const [Animations, setAnimations] = useState<ComponentType | null>(null);

  useEffect(() => {
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      for (const type of INTENT_EVENTS) window.removeEventListener(type, load);
      void import('./ScrollAnimations').then((mod) => setAnimations(() => mod.default));
    };
    for (const type of INTENT_EVENTS) window.addEventListener(type, load, { passive: true, once: true });
    return () => {
      for (const type of INTENT_EVENTS) window.removeEventListener(type, load);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const loops = document.querySelectorAll<HTMLElement>('[data-loop]');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
    loops.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return Animations ? <Animations key={pathname} /> : null;
}
