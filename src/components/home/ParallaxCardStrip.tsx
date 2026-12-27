'use client';

import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

interface PlaceholderCard {
  id: string;
  surfaceClass: string;
  lineColor: string;
  baseTilt: number;
  depthScale: number;
}

const PLACEHOLDER_CARDS: PlaceholderCard[] = [
  {
    id: 'slot-01',
    surfaceClass: 'bg-gradient-to-br from-[#F0EFE7] to-[#D6DDD2] border-forest/10',
    lineColor: 'bg-forest/10',
    baseTilt: -5.5,
    depthScale: 0.96,
  },
  {
    id: 'slot-02',
    surfaceClass: 'bg-gradient-to-br from-[#EAEAE1] to-[#CBD2C6] border-forest/12',
    lineColor: 'bg-forest/12',
    baseTilt: -2.0,
    depthScale: 1.0,
  },
  {
    id: 'slot-03',
    surfaceClass: 'bg-gradient-to-br from-[#EFECE2] to-[#D4DAD0] border-forest/10',
    lineColor: 'bg-forest/10',
    baseTilt: -4.0,
    depthScale: 0.98,
  },
  {
    id: 'slot-04',
    surfaceClass: 'bg-gradient-to-br from-[#E6E8E0] to-[#C8D0C4] border-forest/12',
    lineColor: 'bg-forest/12',
    baseTilt: -1.5,
    depthScale: 1.02,
  },
  {
    id: 'slot-05',
    surfaceClass: 'bg-gradient-to-br from-[#EFECE2] to-[#D5DCCF] border-forest/10',
    lineColor: 'bg-forest/10',
    baseTilt: -3.5,
    depthScale: 0.98,
  },
  {
    id: 'slot-06',
    surfaceClass: 'bg-gradient-to-br from-[#E8EAE2] to-[#CBD3C7] border-forest/12',
    lineColor: 'bg-forest/12',
    baseTilt: -2.5,
    depthScale: 1.0,
  },
  {
    id: 'slot-07',
    surfaceClass: 'bg-gradient-to-br from-[#EFECE2] to-[#D5DCCF] border-forest/10',
    lineColor: 'bg-forest/10',
    baseTilt: -4.5,
    depthScale: 0.97,
  },
];

interface ParallaxCardStripProps {
  /** Normalized horizontal cursor position (-1..1). Vertical cursor movement is ignored. */
  pointerXRef: React.RefObject<{ x: number; active: boolean }>;
}

/**
 * Continuous snake-path floating placeholder strip positioned BEHIND the 3D mannequin.
 * Path rises/dips organically: left-middle entry -> lower-left dip -> rise behind figure -> upper-right exit.
 * Cursor interaction applies subtle horizontal parallax only (zero vertical chase or per-card cursor tilt).
 */
export const ParallaxCardStrip: React.FC<ParallaxCardStripProps> = ({ pointerXRef }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackShiftRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const trackShift = trackShiftRef.current;
    if (!wrapper || !trackShift) return;

    const reduceMotion = prefersReducedMotion();
    let rafId = 0;
    let progressOffset = 0;
    let lastTime = performance.now();
    let curParallaxX = 0;

    let wrapW = wrapper.getBoundingClientRect().width || window.innerWidth || 1440;
    let wrapH = wrapper.getBoundingClientRect().height || 620;

    const ro = new ResizeObserver(() => {
      const rect = wrapper.getBoundingClientRect();
      wrapW = rect.width || window.innerWidth || 1440;
      wrapH = rect.height || 620;
    });
    ro.observe(wrapper);

    const spanFactor = 1.32; // -0.16 .. +1.16 across container width so cards enter & exit outside edges
    const count = PLACEHOLDER_CARDS.length;

    const placeCards = (progress: number, parallaxX: number) => {
      trackShift.style.transform = `translate3d(${parallaxX.toFixed(2)}px, 0, 0)`;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const card = PLACEHOLDER_CARDS[i];

        // Wrap normalized curve parameter cleanly in [0, 1) -> map to [-0.16, 1.16]
        const rawT = (i / count + progress) % 1;
        const t = rawT < 0 ? rawT + 1 : rawT;
        const p = -0.16 + t * spanFactor;

        const x = p * wrapW;

        // Snake-like curve:
        // Enters left-middle (~47%) -> curves down lower-left (~66%) -> rises behind mannequin (~52%) -> exits safely below right stamp (~40%)
        const yFrac = 0.48 + 0.17 * Math.sin(p * 3.85) - 0.015 * p;
        const y = yFrac * wrapH;

        // Tangent slope rotation along snake curve blended with editorial variation
        const slopeDeg = (0.17 * 3.85 * Math.cos(p * 3.85) - 0.015) * 14;
        const angle = card.baseTilt + slopeDeg * 0.45;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) perspective(900px) rotateY(${((p - 0.5) * 10).toFixed(1)}deg) rotateZ(${angle.toFixed(1)}deg) scale(${card.depthScale})`;
      }
    };

    // Place initial frame immediately
    placeCards(0, 0);

    if (reduceMotion) {
      return () => ro.disconnect();
    }

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) * 0.001);
      lastTime = now;

      // Constant calm continuous motion along snake trajectory
      progressOffset = (progressOffset + dt * 0.032) % 1;

      // Horizontal-only subtle parallax shift (ignores vertical cursor position)
      const targetPx = pointerXRef.current?.active ? pointerXRef.current.x * -22 : 0;
      curParallaxX += (targetPx - curParallaxX) * 0.06;

      placeCards(progressOffset, curParallaxX);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [pointerXRef]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative w-full h-full overflow-hidden select-none pointer-events-none"
    >
      <div ref={trackShiftRef} className="relative w-full h-full will-change-transform">
        {PLACEHOLDER_CARDS.map((card, idx) => (
          <div
            key={card.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            <div
              className={`w-[126px] sm:w-[168px] lg:w-[196px] aspect-[1.22/1] rounded-2xl border shadow-[0_18px_36px_-14px_rgba(20,41,31,0.16)] p-3.5 sm:p-4 flex flex-col justify-between ${card.surfaceClass}`}
            >
              <div className="flex items-center justify-between">
                <span className={`h-1.5 w-8 rounded-full ${card.lineColor}`} />
                <span className={`h-1.5 w-1.5 rounded-full ${card.lineColor}`} />
              </div>
              <div className="space-y-1.5">
                <span className={`block h-1.5 w-3/4 rounded-full ${card.lineColor}`} />
                <span className={`block h-1.5 w-1/2 rounded-full ${card.lineColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
