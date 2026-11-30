'use client';

/**
 * The only place GSAP plugins are registered. Imported dynamically (after first
 * paint or on first interaction), so GSAP is never in the critical path.
 */
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

export { gsap, Flip, ScrollTrigger, useGSAP };

export const EASE_IN = 'power3.out';
export const EASE_SCRUB = 'power2.inOut';
