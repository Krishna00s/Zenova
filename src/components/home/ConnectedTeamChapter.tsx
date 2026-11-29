'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { getWhatsAppUrl } from '@/config/contact';
import { ArrowUpRight } from 'lucide-react';

interface OrbitalNode {
  id: string;
  num: string;
  label: string;
  benefit: string;
  href: string;
  xPct: number;
  yPct: number;
}

const ORBITAL_NODES: OrbitalNode[] = [
  {
    id: 'google-search',
    num: '01',
    label: 'Google & Search',
    benefit: 'Help customers discover your business when they search for what you offer.',
    href: ROUTES.SERVICES.DIGITAL_MARKETING,
    xPct: 50,
    yPct: 12,
  },
  {
    id: 'websites',
    num: '02',
    label: 'Websites',
    benefit: 'Give customers a clear, professional place to explore your business.',
    href: ROUTES.SERVICES.WEB_DEV,
    xPct: 77,
    yPct: 23,
  },
  {
    id: 'content',
    num: '03',
    label: 'Content',
    benefit: 'Create videos and visuals that give people a reason to pay attention.',
    href: ROUTES.SERVICES.VIDEO_EDITING,
    xPct: 86,
    yPct: 50,
  },
  {
    id: 'social',
    num: '04',
    label: 'Social Media',
    benefit: 'Keep your business visible and recognizable through consistent communication.',
    href: ROUTES.SERVICES.SOCIAL_MEDIA,
    xPct: 77,
    yPct: 77,
  },
  {
    id: 'strategy',
    num: '05',
    label: 'Strategy',
    benefit: 'Connect the work, review meaningful results and improve the approach over time.',
    href: ROUTES.SERVICES.DIGITAL_MARKETING,
    xPct: 50,
    yPct: 88,
  },
  {
    id: 'local-creators',
    num: '06',
    label: 'Local Creators',
    benefit: 'Reach relevant local audiences through coordinated creator collaborations.',
    href: ROUTES.SERVICES.INFLUENCER_MARKETING,
    xPct: 23,
    yPct: 77,
  },
  {
    id: 'advertising',
    num: '07',
    label: 'Advertising',
    benefit: 'Introduce your business to people who may be interested in what you offer.',
    href: ROUTES.SERVICES.PAID_PROMOTIONS,
    xPct: 14,
    yPct: 50,
  },
  {
    id: 'branding',
    num: '08',
    label: 'Branding',
    benefit: 'Build a consistent identity people can recognize.',
    href: ROUTES.SERVICES.AD_CREATION,
    xPct: 23,
    yPct: 23,
  },
];

export const ConnectedTeamChapter: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('websites');
  const active = ORBITAL_NODES.find((n) => n.id === selectedId) || ORBITAL_NODES[1];

  return (
    <section
      aria-labelledby="team-heading"
      className="w-full bg-ivory text-ink py-20 sm:py-28 lg:py-32 border-t border-ink/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              07 / Your Business At The Centre
            </p>
            <h2
              id="team-heading"
              className="font-sans font-semibold text-[clamp(2.2rem,5vw,4.5rem)] tracking-[-0.03em] leading-[1.03] text-ink"
            >
              You run your business. <br />
              <span className="font-editorial font-normal italic text-forest">
                We build its presence.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Every digital discipline connects around one business instead of working in separate silos.
            </p>
            <Link
              href={ROUTES.SERVICES.ROOT}
              prefetch={false}
              className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-forest font-semibold border-b border-forest pb-0.5"
            >
              <span>Explore business solutions</span>
              <ArrowUpRight className="w-3.5 h-3.5 swiss-arrow" />
            </Link>
          </div>
        </div>

        {/* Two-Part Orbital Composition (Left ~60% Orbital Diagram, Right ~40% Active Detail) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Desktop & Tablet True Circular Orbital Diagram */}
          <div className="hidden md:block lg:col-span-7 relative rounded-2xl bg-forest-deep text-ivory border border-ink/15 overflow-hidden">
            <div className="relative w-full min-h-[520px] xl:min-h-[560px]">
              {/* Concentric Orbital Rings & Radial Spoke SVG Connectors */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="rgba(167,188,172,0.18)"
                  strokeWidth="0.25"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="24"
                  fill="none"
                  stroke="rgba(167,188,172,0.14)"
                  strokeWidth="0.2"
                  strokeDasharray="1 1"
                />
                {ORBITAL_NODES.map((node) => {
                  const isActive = node.id === active.id;
                  return (
                    <line
                      key={node.id}
                      x1="50"
                      y1="50"
                      x2={node.xPct}
                      y2={node.yPct}
                      stroke={isActive ? '#F5F2E9' : 'rgba(167,188,172,0.28)'}
                      strokeWidth={isActive ? '0.45' : '0.2'}
                      className="transition-all duration-300"
                    />
                  );
                })}
              </svg>

              {/* Central Prominent Business Hub */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-36 h-36 rounded-full bg-forest border-2 border-sage/60 shadow-[0_0_60px_rgba(167,188,172,0.18)] flex flex-col items-center justify-center text-center p-4"
              >
                <span className="text-[10px] uppercase tracking-[0.18em] text-sage">
                  Centre
                </span>
                <span className="font-sans text-sm font-bold tracking-[0.06em] uppercase text-ivory mt-0.5">
                  Your Business
                </span>
              </div>

              {/* 8 Semantic Interactive Orbital Node Buttons */}
              <div role="tablist" aria-label="Capabilities orbiting your business">
                {ORBITAL_NODES.map((node) => {
                  const isSelected = node.id === active.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(node.id)}
                      style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap min-h-[40px] ${
                        isSelected
                          ? 'bg-ivory text-forest-deep scale-105 shadow-xl ring-2 ring-sage'
                          : 'bg-[#122018] text-ivory/85 border border-sage/35 hover:border-ivory hover:text-ivory'
                      }`}
                    >
                      <span className={isSelected ? 'text-forest font-bold' : 'text-sage'}>
                        {node.num}
                      </span>
                      <span>{node.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile Simplified Connected Hub & Spoke Diagram */}
          <div className="md:hidden rounded-2xl bg-forest-deep text-ivory p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-ivory/15 pb-4">
              <div className="inline-flex items-center gap-3">
                <span className="w-11 h-11 rounded-full bg-forest border border-sage flex items-center justify-center text-[10px] font-bold uppercase text-ivory">
                  Hub
                </span>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-sage block">
                    Central Business
                  </span>
                  <span className="font-sans text-sm font-bold uppercase tracking-[0.06em] text-ivory">
                    Your Business
                  </span>
                </div>
              </div>
              <span className="text-xs text-sage">8 Disciplines</span>
            </div>

            {/* Connected Spoke List */}
            <div
              role="tablist"
              aria-label="Coordinated capabilities around your business"
              className="relative pl-5 border-l border-sage/35 space-y-2"
            >
              {ORBITAL_NODES.map((node) => {
                const isSelected = node.id === active.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(node.id)}
                    className={`relative w-full text-left px-4 py-2.5 rounded-full flex items-center justify-between text-xs font-semibold transition-colors cursor-pointer min-h-[44px] ${
                      isSelected
                        ? 'bg-ivory text-forest-deep'
                        : 'bg-forest/70 text-ivory/85 border border-sage/25'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-5 top-1/2 w-5 h-px ${
                        isSelected ? 'bg-ivory' : 'bg-sage/35'
                      }`}
                    />
                    <span>
                      <span className={isSelected ? 'text-forest mr-2' : 'text-sage mr-2'}>
                        {node.num}
                      </span>
                      {node.label}
                    </span>
                    {isSelected && <ArrowUpRight className="w-3.5 h-3.5 text-forest" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Focused Capability Information (~40%) */}
          <div
            key={active.id}
            role="tabpanel"
            aria-label={active.label}
            className="lg:col-span-5 bg-stone/75 border border-ink/12 rounded-2xl p-7 sm:p-10 space-y-6 zenova-panel-enter"
          >
            <div className="flex items-center justify-between text-xs text-forest font-semibold pb-4 border-b border-ink/12">
              <span className="uppercase tracking-[0.16em]">
                Capability {active.num} / 08
              </span>
              <span className="px-3 py-1 rounded-full bg-mineral text-forest text-[11px]">
                Connected to Hub
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="font-editorial text-4xl sm:text-5xl text-ink leading-tight">
                {active.label}
              </h3>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                {active.benefit}
              </p>
            </div>

            <div className="pt-4 border-t border-ink/12 flex flex-wrap items-center gap-4">
              <Link
                href={active.href}
                prefetch={false}
                className="group swiss-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-ivory text-xs font-semibold hover:bg-forest-deep transition-colors min-h-[44px]"
              >
                <span>See {active.label} details</span>
                <ArrowUpRight className="w-4 h-4 swiss-arrow" />
              </Link>
              <a
                href={getWhatsAppUrl(`Hi Zenova, I'd like to talk about ${active.label} for my business.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-forest hover:underline min-h-[44px] inline-flex items-center"
              >
                Discuss via WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
