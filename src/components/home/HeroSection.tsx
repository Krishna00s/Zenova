'use client';

import React, { useRef } from 'react';
import { getWhatsAppUrl } from '@/config/contact';
import { HeroMannequin3D } from '@/components/home/HeroMannequin3D';
import { ParallaxCardStrip } from '@/components/home/ParallaxCardStrip';
import { ZenovaLogoIcon } from '@/components/ui/ZenovaLogoIcon';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Horizontal-only cursor tracking (-1..1). Vertical pointer movement intentionally triggers zero motion.
  const pointerXRef = useRef({ x: 0, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerXRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerXRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerXRef.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[100svh] min-h-[660px] max-h-[920px] bg-ivory text-forest pt-20 sm:pt-24 overflow-hidden flex flex-col justify-between"
    >
      {/* Mid Layer (z-10): Snake-Like Flowing Placeholder Cards Passing Behind Mannequin */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <ParallaxCardStrip pointerXRef={pointerXRef} />
      </div>

      {/* Foreground Centerpiece Stage (z-20): Full-Width WebGL 3D Mannequin + Continuous Wind Ribbon */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <HeroMannequin3D pointerXRef={pointerXRef} />
      </div>

      {/* Top Row (z-30): Exact 2-Line Headline Left & Rotating Studio Emblem Right */}
      <div className="relative z-30 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 pt-3 sm:pt-5 flex items-start justify-between gap-4 pointer-events-none">
        {/* Strictly 2-Line High-Contrast Editorial Serif Headline */}
        <h1
          id="hero-heading"
          className="font-editorial font-bold text-forest tracking-[-0.03em] leading-[0.88] text-[clamp(2.45rem,10.2vw,3.9rem)] sm:text-[clamp(3.35rem,5.7vw,5.9rem)] select-none max-w-fit"
        >
          <span className="block overflow-hidden py-0.5 whitespace-nowrap">
            <span className="zenova-mask-rise" style={{ animationDelay: '0ms' }}>
              Don&apos;t Compete.
            </span>
          </span>
          <span className="block overflow-hidden py-1 -mt-1 whitespace-nowrap">
            <span className="zenova-mask-rise italic" style={{ animationDelay: '110ms' }}>
              Stand Apart.
            </span>
          </span>
        </h1>

        {/* Top-Right Circular Studio Emblem (Calm Rotation, Does Not Chase Cursor) */}
        <div
          aria-hidden="true"
          className="hidden sm:flex shrink-0 mt-2 lg:mt-4"
        >
          <div className="relative w-24 h-24 lg:w-28 lg:h-28 flex items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full zenova-orbit-spin text-forest"
            >
              <defs>
                <path
                  id="hero-stamp-circle"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontSize="8.2"
                fontWeight="700"
                letterSpacing="2.0"
                className="font-sans uppercase"
              >
                <textPath href="#hero-stamp-circle" startOffset="0%" textLength="264">
                  ALWAYS WE • FOCUSED FOR YOU •
                </textPath>
              </text>
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-forest absolute"
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Spatial Row (z-30): Stationary CTA Pill Left & Clear Bottom-Right Copy */}
      <div className="relative z-30 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8 lg:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
        {/* Preserved Bottom-Left CTA Placement */}
        <div className="pointer-events-auto">
          <a
            href={getWhatsAppUrl("Hi Zenova! I saw your website and I'd like to book a quick call.")}
            target="_blank"
            rel="noopener noreferrer"
            className="zenova-pill-pop group inline-flex items-center gap-2.5 px-2.5 py-2 pr-4 rounded-full bg-[#F5B700] hover:bg-[#E2A800] text-[#111A15] shadow-[0_14px_30px_-10px_rgba(245,183,0,0.5)] transition-colors duration-200 min-h-[44px]"
          >
            <span className="inline-flex items-center -space-x-1">
              <span className="w-7 h-7 rounded-md bg-[#14291F] text-ivory text-[10px] font-bold flex items-center justify-center shadow-xs">
                You
              </span>
              <span className="w-3.5 h-3.5 rounded-full bg-ivory text-[#14291F] text-[9px] font-bold flex items-center justify-center z-10 border border-[#F5B700]">
                +
              </span>
              <span className="w-7 h-7 rounded-md bg-ivory flex items-center justify-center overflow-hidden shadow-xs">
                <ZenovaLogoIcon variant="forest" size={20} />
              </span>
            </span>
            <span className="font-sans text-xs sm:text-sm font-bold tracking-tight">
              Book a call
            </span>
          </a>
        </div>

        {/* Exact Requested Bottom-Right Business Clarity Copy */}
        <div className="text-left sm:text-right max-w-[265px] bg-ivory/88 backdrop-blur-xs px-3 py-2 rounded-xl sm:bg-transparent sm:backdrop-blur-none sm:p-0">
          <p className="font-sans text-xs leading-[1.45] text-forest/90 font-medium">
            We get your business noticed through social media, ads and a website that brings everything together.
          </p>
        </div>
      </div>
    </section>
  );
};
