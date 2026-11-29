'use client';

import React, { useEffect, useRef } from 'react';
import type gsap from 'gsap';
import { MOTION_TOKENS, prefersReducedMotion } from '@/lib/motion';

/**
 * HeroMotion: Non-blocking opening accents with deferred GSAP loading.
 * Headline, CTAs, and LCP image render at opacity: 1 immediately.
 */
export const HeroMotion: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    const timer = window.setTimeout(() => {
      import('gsap').then(({ default: gsap }) => {
        if (cancelled || !scopeRef.current) return;
        ctx = gsap.context(() => {
          const rule = scopeRef.current?.querySelector('[data-hero-rule]');
          const media = scopeRef.current?.querySelector('[data-hero-media]');
          const depths = scopeRef.current?.querySelectorAll('[data-hero-depth]');

          if (rule) {
            gsap.from(rule, {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: MOTION_TOKENS.duration.rule,
              ease: MOTION_TOKENS.ease.editorial,
              clearProps: 'transform',
            });
          }

          if (media) {
            gsap.from(media, {
              scale: 1.025,
              duration: MOTION_TOKENS.duration.mask,
              ease: MOTION_TOKENS.ease.settle,
              clearProps: 'transform',
            });
          }

          if (depths && depths.length > 0) {
            gsap.from(depths, {
              y: 18,
              duration: 0.85,
              stagger: 0.1,
              ease: MOTION_TOKENS.ease.editorial,
              clearProps: 'transform',
            });
          }
        }, scopeRef);
      });
    }, 60);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  return <div ref={scopeRef}>{children}</div>;
};

/**
 * EditorialChapterMotion: Progressive enhancement for below-the-fold sections.
 * Dynamically loads GSAP + ScrollTrigger after hydration so initial JS stays lean.
 */
export const EditorialChapterMotion: React.FC<{
  children: React.ReactNode;
  enableDesktopParallax?: boolean;
}> = ({ children, enableDesktopParallax = false }) => {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !scopeRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        mm = gsap.matchMedia(scopeRef.current);

        mm.add('(prefers-reduced-motion: no-preference)', () => {
          const rules = scopeRef.current?.querySelectorAll('[data-swiss-rule]');
          rules?.forEach((rule) => {
            gsap.from(rule, {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: MOTION_TOKENS.duration.rule,
              ease: MOTION_TOKENS.ease.editorial,
              clearProps: 'transform',
              scrollTrigger: { trigger: rule, start: 'top 88%', once: true },
            });
          });

          const masks = scopeRef.current?.querySelectorAll('[data-swiss-mask]');
          masks?.forEach((mask) => {
            const img = mask.querySelector('img');
            gsap.from(mask, {
              clipPath: 'inset(0 0 10% 0)',
              duration: MOTION_TOKENS.duration.mask,
              ease: MOTION_TOKENS.ease.editorial,
              clearProps: 'clipPath',
              scrollTrigger: { trigger: mask, start: 'top 86%', once: true },
            });
            if (img) {
              gsap.from(img, {
                scale: 1.04,
                duration: 0.9,
                ease: MOTION_TOKENS.ease.settle,
                clearProps: 'transform',
                scrollTrigger: { trigger: mask, start: 'top 86%', once: true },
              });
            }
          });

          const settles = scopeRef.current?.querySelectorAll('[data-swiss-settle]');
          settles?.forEach((el) => {
            gsap.from(el, {
              y: 14,
              duration: MOTION_TOKENS.duration.reveal,
              ease: MOTION_TOKENS.ease.editorial,
              clearProps: 'transform',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            });
          });
        });

        if (enableDesktopParallax) {
          mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
            const parallaxEls = scopeRef.current?.querySelectorAll('[data-desktop-parallax]');
            parallaxEls?.forEach((el) => {
              gsap.to(el, {
                y: -22,
                ease: 'none',
                scrollTrigger: {
                  trigger: el,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              });
            });
          });
        }
      }
    );

    return () => {
      cancelled = true;
      mm?.revert();
    };
  }, [enableDesktopParallax]);

  return <div ref={scopeRef}>{children}</div>;
};
