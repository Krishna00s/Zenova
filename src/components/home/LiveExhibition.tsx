'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FEATURED_PROJECTS } from '@/config/projects';
import { ROUTES } from '@/constants/routes';
import { ProjectPicture } from '@/components/ui/ProjectPicture';
import { LaptopShell } from '@/components/ui/DeviceShells';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

export const LiveExhibition: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = FEATURED_PROJECTS.length;
  const active = FEATURED_PROJECTS[activeIndex] || FEATURED_PROJECTS[0];

  const handlePrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const handleNext = () => setActiveIndex((i) => (i + 1) % total);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="exhibition-heading"
      onKeyDown={handleKeyDown}
      className="relative w-full bg-forest text-ivory py-20 sm:py-28 lg:py-32 border-t border-ivory/10 overflow-hidden"
    >
      {/* Subtle Directional Canopy Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 56% 52%, rgba(167,188,172,0.12) 0%, rgba(11,16,13,0.45) 75%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Header Block (Orders 1st on Mobile, Left Top on Desktop via flex/grid grouping) */}
          <div className="lg:col-span-3 space-y-6 order-1">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-sage font-medium">
                06 / Selected Work
              </p>
              <h2
                id="exhibition-heading"
                className="font-editorial text-[clamp(2.4rem,4.4vw,4.1rem)] tracking-[-0.02em] leading-[1.0] text-ivory"
              >
                Real websites. <br />
                <span className="italic text-sage">Live in production.</span>
              </h2>
            </div>

            {/* Active Info Desktop (hidden on <lg so mobile puts device right after headline) */}
            <div key={`desktop-meta-${active.id}`} className="hidden lg:block pt-4 border-t border-ivory/15 space-y-4 zenova-exhibit-enter">
              <div className="flex items-center justify-between text-xs text-sage">
                <span className="font-medium">{active.category}</span>
                <span className="text-ivory/65">{active.projectType}</span>
              </div>

              <h3 className="font-editorial text-4xl text-ivory">
                {active.title}
              </h3>

              <p className="text-sm text-ivory/80 leading-relaxed min-h-[3.75rem]">
                {active.shortDescription}
              </p>

              {/* Progress Track */}
              <div className="h-[2px] w-full bg-ivory/15 overflow-hidden" aria-hidden="true">
                <div
                  className="h-full bg-sage transition-all duration-300"
                  style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group swiss-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory text-forest-deep text-xs font-semibold hover:bg-stone transition-colors min-h-[44px]"
                >
                  <span>View live website</span>
                  <ArrowUpRight className="w-4 h-4 swiss-arrow" />
                </a>

                <Link
                  href={ROUTES.WORK.CASE_STUDY(active.slug)}
                  prefetch={false}
                  className="text-xs uppercase tracking-[0.14em] text-sage hover:text-ivory border-b border-sage/50 pb-0.5 transition-colors"
                >
                  Details
                </Link>
              </div>

              <div className="pt-3 border-t border-ivory/10">
                <Link
                  href={ROUTES.WORK.ROOT}
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ivory/75 hover:text-ivory transition-colors"
                >
                  <span>View all projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Center Dominant Perspective Device Showcase (~58% -> 7 cols on Desktop, 2nd on Mobile) */}
          <div className="lg:col-span-7 order-2" style={{ perspective: '1500px' }}>
            <div style={{ transform: 'rotateY(-4.5deg) rotateX(1.5deg)' }}>
              <LaptopShell sublabel={active.liveUrl.replace('https://', '')}>
                <div key={active.id} className="w-full h-full zenova-exhibit-enter">
                  <ProjectPicture
                    desktopSrc={active.desktopPreview}
                    mediumSrc={active.desktopMedium}
                    alt={`${active.title} live website showcase`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </LaptopShell>
            </div>
          </div>

          {/* Mobile Active Info & Live Action (3rd on Mobile, hidden on Desktop) */}
          <div className="lg:hidden order-3 space-y-4">
            <div className="flex items-center justify-between text-xs text-sage">
              <span className="font-medium">{active.category}</span>
              <span className="text-ivory/65">{active.projectType}</span>
            </div>
            <h3 className="font-editorial text-3xl text-ivory">{active.title}</h3>
            <p className="text-sm text-ivory/80 leading-relaxed">{active.shortDescription}</p>
            <div className="h-[2px] w-full bg-ivory/15 overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-sage transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / total) * 100}%` }}
              />
            </div>
          </div>

          {/* Right Selector Rail & Controls (~16% -> 2 cols on Desktop, 4th on Mobile) */}
          <div className="lg:col-span-2 order-4 flex flex-col items-center lg:items-end justify-between gap-4">
            {/* Desktop Vertical Arrow Controls */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="w-11 h-11 rounded-full border border-ivory/25 flex items-center justify-center text-ivory hover:bg-ivory hover:text-forest-deep transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="w-11 h-11 rounded-full border border-ivory/25 flex items-center justify-center text-ivory hover:bg-ivory hover:text-forest-deep transition-colors cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

            {/* 5 Genuine Project Thumbnails */}
            <div
              role="tablist"
              aria-label="Select featured live website"
              className="grid grid-cols-5 lg:grid-cols-1 gap-2 sm:gap-2.5 w-full lg:w-[136px]"
            >
              {FEATURED_PROJECTS.map((project, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Inspect ${project.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative aspect-[16/10] rounded-sm overflow-hidden border transition-all duration-300 cursor-pointer min-h-[38px] ${
                      isSelected
                        ? 'border-ivory ring-1 ring-sage opacity-100 scale-[1.03]'
                        : 'border-ivory/20 opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={project.desktopMedium}
                      alt={project.title}
                      width={320}
                      height={200}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>

            {/* Mobile Controls + Counter */}
            <div className="w-full lg:w-auto flex items-center justify-between lg:justify-end gap-3 pt-1">
              <div className="flex lg:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-11 h-11 rounded-full border border-ivory/25 flex items-center justify-center text-ivory hover:bg-ivory hover:text-forest-deep transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-11 h-11 rounded-full border border-ivory/25 flex items-center justify-center text-ivory hover:bg-ivory hover:text-forest-deep transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <span className="text-xs font-medium tracking-[0.18em] text-sage">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Mobile Live Website CTA (5th on Mobile) */}
          <div className="lg:hidden order-5 flex flex-wrap items-center gap-4 pt-2 border-t border-ivory/15">
            <a
              href={active.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory text-forest-deep text-xs font-semibold min-h-[44px]"
            >
              <span>View live website</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href={ROUTES.WORK.CASE_STUDY(active.slug)}
              prefetch={false}
              className="text-xs uppercase tracking-[0.14em] text-sage border-b border-sage/50 pb-0.5"
            >
              Project details
            </Link>
            <Link
              href={ROUTES.WORK.ROOT}
              prefetch={false}
              className="text-xs uppercase tracking-[0.14em] text-ivory/75 ml-auto"
            >
              All work →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
