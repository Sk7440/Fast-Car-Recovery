'use client';

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Shared, cached dynamic import of the GSAP module (loaded on first use, never at page load). */
let gsapModule: Promise<typeof import('./gsap')> | null = null;
export const loadGsap = (): Promise<typeof import('./gsap')> => {
  gsapModule ??= import('./gsap');
  return gsapModule;
};
