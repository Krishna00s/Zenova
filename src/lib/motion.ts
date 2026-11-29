'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;

export const MOTION_TOKENS = {
  duration: {
    micro: 0.2,
    reveal: 0.55,
    rule: 0.65,
    mask: 0.8,
  },
  ease: {
    editorial: 'power3.out',
    settle: 'power2.out',
  },
} as const;

export function ensureGsapRegistered() {
  if (typeof window !== 'undefined' && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
