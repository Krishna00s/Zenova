'use client';

import React, { useRef, useState } from 'react';
import { getWhatsAppUrl } from '@/config/contact';
import { Sculpture3DModel } from '@/components/home/Sculpture3DModel';
import { ParallaxCardStrip } from '@/components/home/ParallaxCardStrip';
import { ZenovaLogoIcon } from '@/components/ui/ZenovaLogoIcon';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Normalized cursor coordinates (-1..1) for 3D WebGL sculpture + stamp/UI parallax
  const pointerNormRef = useRef({ x: 0, y: 0, active: false });
  // Screen-space cursor coordinates for card marquee proximity physics
  const pointerClientRef = useRef({ x: -9999, y: -9999, active: false });

  // Subtle parallax offset on UI elements (bounded smoothly on mouse move)
  const [uiOffset, setUiOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    pointerNormRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerNormRef.current.y = Math.max(-1, Math.min(1, ny));
    pointerNormRef.current.active = true;

    pointerClientRef.current.x = e.clientX;
    pointerClientRef.current.y = e.clientY;
    pointerClientRef.current.active = true;

    setUiOffset({
      x: pointerNormRef.current.x,
      y: pointerNormRef.current.y,
    });
  };

  const handlePointerLeave = () => {
    pointerNormRef.current.active = false;
    pointerClientRef.current.active = false;
    setUiOffset({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[100svh] min-h-[680px] max-h-[920px] bg-[#EBECEB] text-[#141414] pt-20 sm:pt-24 overflow-hidden flex flex-col justify-between"
    >
      {/* Subtle Studio Cyclorama Radial Highlight Behind 3D Centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.72) 0%, rgba(235,236,235,0.2) 48%, rgba(226,227,225,0.5) 100%)',
        }}
      />

      {/* Top Spatial Row: Left Masked Editorial Headline & Right Orbiting Studio Stamp */}
      <div className="relative z-30 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 pt-3 sm:pt-6 flex items-start justify-between gap-4 pointer-events-none">
        {/* Left Stacked 3-Line Display Headline with Signature Masked Rise */}
        <div
          className="transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(-uiOffset.x * 8).toFixed(1)}px, ${(-uiOffset.y * 6).toFixed(1)}px, 0)`,
          }}
        >
          <h1
            id="hero-heading"
            className="font-editorial text-[#141414] tracking-[-0.03em] leading-[0.88] text-[clamp(3.15rem,6.5vw,6.35rem)] select-none"
          >
            <span className="block overflow-hidden py-0.5">
              <span className="zenova-mask-rise" style={{ animationDelay: '0ms' }}>
                Don&apos;t
              </span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <span className="zenova-mask-rise" style={{ animationDelay: '90ms' }}>
                compete.
              </span>
            </span>
            <span className="block overflow-hidden py-1 -mt-1">
              <span className="zenova-mask-rise italic" style={{ animationDelay: '180ms' }}>
                Stand apart.
              </span>
            </span>
          </h1>
          <p className="sm:hidden mt-3 text-xs leading-relaxed text-[#141414]/75 max-w-[260px]">
            Websites, Google presence &amp; growth built directly by the core team, not handed down.
          </p>
        </div>

        {/* Top-Right Rotating Circular Stamp Badge (Parallax Responsive) */}
        <div
          aria-hidden="true"
          className="hidden sm:flex shrink-0 mt-2 lg:mt-4 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(uiOffset.x * 12).toFixed(1)}px, ${(uiOffset.y * 10).toFixed(1)}px, 0)`,
          }}
        >
          <div className="relative w-24 h-24 lg:w-28 lg:h-28 flex items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full zenova-orbit-spin text-[#141414]"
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
            {/* Center 4-Point Compass Spark */}
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#141414] absolute transition-transform duration-500"
              style={{
                transform: `rotate(${(uiOffset.x * 18).toFixed(1)}deg)`,
              }}
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Mid Layer (z-10): Infinite Looping Card Strip Passing Behind Bust Neck & Shoulders */}
      <div className="relative z-10 w-full mt-auto mb-6 sm:mb-8 lg:mb-10">
        <ParallaxCardStrip pointerClientRef={pointerClientRef} />
      </div>

      {/* Foreground Centerpiece (z-20): Interactive Cursor-Responsive 3D Sculpture Anchored Flush to Bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
        <div
          className="zenova-bust-settle w-[355px] h-[473px] -mb-[44px] translate-x-5 sm:translate-x-0 sm:w-[460px] sm:h-[613px] sm:-mb-[78px] lg:w-[590px] lg:h-[786px] lg:-mb-[108px] xl:w-[645px] xl:h-[860px] xl:-mb-[118px]"
        >
          <Sculpture3DModel pointerRef={pointerNormRef} />
        </div>
      </div>

      {/* Bottom Spatial Row (z-30): Interactive Floating Amber CTA Pill Left & Editorial Note Right */}
      <div className="relative z-30 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 pb-5 sm:pb-7 lg:pb-9 flex items-end justify-between gap-4 pointer-events-none">
        {/* Bottom-Left Floating Interactive CTA Pill ("You + Zenova | Book a call") */}
        <div
          className="pointer-events-auto transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(uiOffset.x * 7).toFixed(1)}px, ${(uiOffset.y * 5).toFixed(1)}px, 0)`,
          }}
        >
          <a
            href={getWhatsAppUrl("Hi Zenova! I saw your website and I'd like to book a quick call.")}
            target="_blank"
            rel="noopener noreferrer"
            className="zenova-pill-pop group inline-flex items-center gap-2.5 px-2.5 py-2 pr-4 rounded-full bg-[#F5B700] hover:bg-[#E2A800] text-[#111A15] shadow-[0_14px_30px_-10px_rgba(245,183,0,0.65)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] min-h-[44px]"
          >
            <span className="inline-flex items-center -space-x-1">
              <span className="w-7 h-7 rounded-md bg-[#111A15] text-[#EBECEB] text-[10px] font-bold flex items-center justify-center shadow-xs">
                You
              </span>
              <span className="w-3.5 h-3.5 rounded-full bg-white text-[#111A15] text-[9px] font-bold flex items-center justify-center z-10 border border-[#F5B700]">
                +
              </span>
              <span className="w-7 h-7 rounded-md bg-white flex items-center justify-center overflow-hidden shadow-xs">
                <ZenovaLogoIcon variant="forest" size={20} />
              </span>
            </span>
            <span className="font-sans text-xs sm:text-sm font-bold tracking-tight">
              Book a call
            </span>
          </a>
        </div>

        {/* Bottom-Right Concise Micro-Note */}
        <div
          className="hidden sm:block text-right max-w-[230px] transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${(-uiOffset.x * 6).toFixed(1)}px, ${(uiOffset.y * 5).toFixed(1)}px, 0)`,
          }}
        >
          <p className="font-sans text-xs leading-[1.45] text-[#141414]/80 font-medium">
            Websites, Google presence &amp; growth built directly by the core team, not handed down.
          </p>
        </div>
      </div>
    </section>
  );
};
