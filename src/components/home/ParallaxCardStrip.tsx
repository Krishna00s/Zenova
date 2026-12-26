'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { prefersReducedMotion } from '@/lib/motion';

interface StripCard {
  id: string;
  title: string;
  href?: string;
  kind: 'poster-yellow' | 'poster-orange' | 'poster-dark' | 'photo';
  image?: string;
  badge?: string;
  headline?: string;
  subline?: string;
  baseTilt: number;
}

const STRIP_CARDS: StripCard[] = [
  {
    id: 'torn-brand',
    title: 'Brand Visibility & Strategy',
    href: ROUTES.SERVICES.DIGITAL_MARKETING,
    kind: 'poster-yellow',
    image: '/campaign/cedar-and-roast/packaging-identity-md.webp',
    badge: 'BRAND',
    headline: 'BE FOUND FIRST',
    subline: 'Search • Web • Maps',
    baseTilt: -5.5,
  },
  {
    id: 'grip-gym',
    title: 'Royal Fitness Gym Website',
    href: ROUTES.WORK.CASE_STUDY('royal-fitness-gym'),
    kind: 'poster-orange',
    image: '/projects/royal-fitness-gym/desktop-md.webp',
    badge: 'FITNESS',
    headline: 'GRIP',
    subline: 'Live Website',
    baseTilt: 3.5,
  },
  {
    id: 'july-editorial',
    title: 'Cedar & Roast Café Concept',
    href: ROUTES.SERVICES.SOCIAL_MEDIA,
    kind: 'photo',
    image: '/campaign/cedar-and-roast/product-pour-over-md.webp',
    badge: 'JULY',
    headline: 'SOCIAL REELS',
    baseTilt: -7,
  },
  {
    id: 'amrit-stay',
    title: 'Amrit Palace Hospitality',
    href: ROUTES.WORK.CASE_STUDY('amrit-palace'),
    kind: 'photo',
    image: '/projects/amrit-palace/desktop-md.webp',
    badge: 'HOSPITALITY',
    headline: 'AMRIT PALACE',
    baseTilt: 4.5,
  },
  {
    id: 'stop-waiting',
    title: 'Creative & Advertising',
    href: ROUTES.SERVICES.AD_CREATION,
    kind: 'poster-yellow',
    badge: 'ADS',
    headline: 'STOP WAITING',
    subline: 'Meta & Google Ads',
    baseTilt: -4,
  },
  {
    id: 'doodle-dark',
    title: 'Video & Content Creation',
    href: ROUTES.SERVICES.VIDEO_EDITING,
    kind: 'poster-dark',
    image: '/campaign/cedar-and-roast/creator-tasting-md.webp',
    badge: 'REELS',
    headline: 'STAND APART',
    subline: 'Content Studio',
    baseTilt: 6.5,
  },
  {
    id: 'ardan-home',
    title: 'ARDAN Renovation',
    href: ROUTES.WORK.CASE_STUDY('ardan-renovations'),
    kind: 'photo',
    image: '/projects/ardan-renovations/desktop-md.webp',
    badge: 'INTERIORS',
    headline: 'ARDAN',
    baseTilt: -3.5,
  },
  {
    id: 'bloom-card',
    title: 'Arogya Path Wellness Store',
    href: ROUTES.WORK.CASE_STUDY('arogya-path'),
    kind: 'poster-orange',
    image: '/projects/arogya-path-wellness/desktop-md.webp',
    badge: 'STOREFRONT',
    headline: 'GROWTH',
    subline: 'E-Commerce',
    baseTilt: 5,
  },
];

interface ParallaxCardStripProps {
  pointerClientRef: React.RefObject<{ x: number; y: number; active: boolean }>;
}

/**
 * Infinite looping horizontal card marquee sweeping behind the 3D sculpture.
 * Uses rAF physics for seamless infinite travel, diagonal arc shaping, individual
 * organic floating waves ("in motion here and there"), and magnetic cursor proximity.
 */
export const ParallaxCardStrip: React.FC<ParallaxCardStripProps> = ({ pointerClientRef }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    const wrapper = wrapperRef.current;
    if (!track || !wrapper) return;

    const reduceMotion = prefersReducedMotion();
    if (reduceMotion) return;

    let rafId = 0;
    let offset = 0;
    let lastTime = performance.now();
    let curSpeed = 42; // px/sec

    // Cache geometry measurements outside the animation loop to prevent forced reflows
    let halfWidth = 0;
    let wrapTop = 0;
    let wrapHeight = 0;
    let vw = window.innerWidth || 1440;
    const cardCenters = new Array<number>(STRIP_CARDS.length * 2).fill(0);

    const measure = () => {
      halfWidth = track.scrollWidth / 2;
      const rect = wrapper.getBoundingClientRect();
      wrapTop = rect.top + window.scrollY;
      wrapHeight = rect.height;
      vw = window.innerWidth || 1440;
      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i];
        if (el) {
          cardCenters[i] = el.offsetLeft + el.offsetWidth * 0.5;
        }
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrapper);

    const cardState = new Array(STRIP_CARDS.length * 2).fill(null).map(() => ({
      dy: 0,
      scale: 1,
      rx: 0,
      ry: 0,
    }));

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      if (halfWidth <= 0) return;

      const wrapViewportTop = wrapTop - window.scrollY;
      const pointer = pointerClientRef.current;
      const mouseActive = pointer?.active ?? false;
      const mx = pointer?.x ?? -9999;
      const my = pointer?.y ?? -9999;

      // Gently slow drift when cursor hovers closely over the card strip band
      const inBand = mouseActive && my >= wrapViewportTop - 90 && my <= wrapViewportTop + wrapHeight + 90;
      const targetSpeed = inBand ? 24 : 44;
      curSpeed += (targetSpeed - curSpeed) * 0.06;

      offset -= curSpeed * dt;
      if (offset <= -halfWidth) {
        offset += halfWidth;
      }

      const elapsed = now * 0.001;

      // Subtle global vertical wave of the whole strip track
      const stripShiftY = mouseActive ? ((my - (wrapViewportTop + wrapHeight / 2)) / 600) * -14 : 0;
      track.style.transform = `translate3d(${offset.toFixed(2)}px, ${stripShiftY.toFixed(2)}px, 0)`;

      // Individual organic wave + diagonal arc + cursor proximity physics per card
      for (let i = 0; i < cardRefs.current.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const card = STRIP_CARDS[i % STRIP_CARDS.length];

        // Cached card horizontal center on screen
        const elCenterX = cardCenters[i] + offset;
        const normX = elCenterX / vw; // 0 (left edge) -> 1 (right edge)

        // Subtle sweeping diagonal/catenary curve: dips naturally behind center bust neck, rises on wings
        const arcY = Math.sin(normX * Math.PI) * 34 - (normX - 0.5) * 26;

        // Individual organic floating motion ("in motion here and there")
        const phase = (i % STRIP_CARDS.length) * 1.35;
        const bobY = Math.sin(elapsed * 1.3 + phase) * 11;
        const swayRot = Math.cos(elapsed * 0.95 + phase) * 2.8;

        // Cursor proximity interaction
        let targetHoverY = 0;
        let targetScale = 1;
        let targetRx = 0;
        let targetRy = 0;

        if (mouseActive && elCenterX > -240 && elCenterX < vw + 240) {
          const cardScreenY = wrapViewportTop + wrapHeight * 0.5 + arcY;
          const dx = mx - elCenterX;
          const dy = my - cardScreenY;
          const dist = Math.hypot(dx, dy);
          const radius = 250;
          if (dist < radius) {
            const prox = Math.pow(1 - dist / radius, 1.8);
            targetHoverY = -prox * 28;
            targetScale = 1 + prox * 0.1;
            targetRy = Math.max(-14, Math.min(14, (dx / radius) * -14 * prox));
            targetRx = Math.max(-12, Math.min(12, (dy / radius) * 12 * prox));
          }
        }

        const st = cardState[i];
        st.dy += (targetHoverY - st.dy) * 0.12;
        st.scale += (targetScale - st.scale) * 0.12;
        st.rx += (targetRx - st.rx) * 0.12;
        st.ry += (targetRy - st.ry) * 0.12;

        const finalY = arcY + bobY + st.dy;
        const finalRotZ = card.baseTilt + swayRot;

        el.style.transform = `translate3d(0, ${finalY.toFixed(2)}px, 0) perspective(800px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) rotateZ(${finalRotZ.toFixed(2)}deg) scale(${st.scale.toFixed(3)})`;
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [pointerClientRef]);

  const allCards = [...STRIP_CARDS, ...STRIP_CARDS];

  return (
    <div
      ref={wrapperRef}
      aria-label="Featured creative & website strip"
      className="relative w-full overflow-visible py-6 select-none"
    >
      <div
        ref={trackRef}
        className="flex items-center gap-4 sm:gap-5 w-max will-change-transform"
      >
        {allCards.map((card, idx) => {
          const isDuplicate = idx >= STRIP_CARDS.length;
          const cardContent = (
            <div className="relative w-[158px] sm:w-[212px] lg:w-[236px] aspect-[1.24/1] rounded-2xl overflow-hidden shadow-[0_18px_38px_-14px_rgba(17,26,21,0.28)] border border-black/8 bg-white">
              {card.kind === 'photo' && card.image && (
                <>
                  <img
                    src={card.image}
                    alt={card.title}
                    width={400}
                    height={328}
                    loading={isDuplicate ? 'lazy' : 'eager'}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
                    <span className="font-sans font-extrabold tracking-tight text-sm sm:text-base leading-none uppercase">
                      {card.headline}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.14em] px-2 py-0.5 rounded-full bg-[#F5B700] text-[#111A15] font-bold">
                      {card.badge}
                    </span>
                  </div>
                </>
              )}

              {card.kind === 'poster-orange' && (
                <div className="relative w-full h-full bg-[#EA552B] text-white p-3.5 flex flex-col justify-between overflow-hidden">
                  {card.image && (
                    <img
                      src={card.image}
                      alt={card.title}
                      width={400}
                      height={328}
                      loading={isDuplicate ? 'lazy' : 'eager'}
                      className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-65"
                    />
                  )}
                  <div className="relative z-10 flex items-start justify-between">
                    <span className="font-sans font-black text-3xl sm:text-4xl leading-[0.84] tracking-tighter uppercase">
                      {card.headline}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.14em] font-bold bg-black/30 px-2 py-0.5 rounded-full">
                      {card.badge}
                    </span>
                  </div>
                  <span className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/90">
                    {card.subline}
                  </span>
                </div>
              )}

              {card.kind === 'poster-yellow' && (
                <div className="relative w-full h-full bg-[#F5B700] text-[#111111] p-4 flex flex-col justify-between overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -right-5 -top-5 w-24 h-24 rounded-full border-[14px] border-black/10"
                  />
                  {card.image && (
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      width={400}
                      height={328}
                      className="absolute right-0 bottom-0 w-2/3 h-2/3 object-cover opacity-35 mix-blend-multiply rounded-tl-xl"
                    />
                  )}
                  <span className="relative z-10 text-[9px] uppercase tracking-[0.16em] font-bold bg-[#111111] text-[#F5B700] px-2 py-0.5 rounded-full w-fit">
                    {card.badge}
                  </span>
                  <div className="relative z-10 space-y-0.5">
                    <p className="font-sans font-black text-xl sm:text-2xl leading-[0.9] tracking-tight uppercase">
                      {card.headline}
                    </p>
                    <p className="text-[10px] font-semibold text-[#111111]/75">{card.subline}</p>
                  </div>
                </div>
              )}

              {card.kind === 'poster-dark' && (
                <div className="relative w-full h-full bg-[#121312] text-[#F5B700] p-4 flex flex-col justify-between overflow-hidden">
                  {card.image && (
                    <img
                      src={card.image}
                      alt={card.title}
                      width={400}
                      height={328}
                      className="absolute right-2 bottom-2 w-[54%] h-[78%] object-cover rounded-lg opacity-85 border border-[#F5B700]/40"
                    />
                  )}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 120"
                    className="absolute -left-4 -bottom-4 w-28 h-28 text-[#F5B700]/25"
                    fill="none"
                  >
                    <path
                      d="M15 80 C40 30, 75 110, 105 25"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="relative z-10 text-[9px] uppercase tracking-[0.16em] font-bold text-[#F5B700]">
                    {card.badge}
                  </span>
                  <div className="relative z-10 max-w-[55%]">
                    <p className="font-sans font-black text-lg sm:text-xl leading-[0.95] uppercase text-white">
                      {card.headline}
                    </p>
                    <p className="text-[10px] text-[#F5B700] font-medium mt-1">{card.subline}</p>
                  </div>
                </div>
              )}
            </div>
          );

          return (
            <div
              key={`${card.id}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              aria-hidden={isDuplicate || undefined}
              className="shrink-0 will-change-transform"
              style={{ transform: `rotate(${card.baseTilt}deg)` }}
            >
              {card.href ? (
                <Link
                  href={card.href}
                  prefetch={false}
                  tabIndex={isDuplicate ? -1 : undefined}
                  aria-label={isDuplicate ? undefined : card.title}
                  className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-[#111A15]"
                >
                  {cardContent}
                </Link>
              ) : (
                cardContent
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
