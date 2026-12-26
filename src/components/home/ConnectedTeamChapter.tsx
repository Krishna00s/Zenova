'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { ArrowUpRight } from 'lucide-react';

interface Capability {
  id: string;
  label: string;
  plainLine: string;
  href: string;
  xPct: number;
  yPct: number;
}

const CAPABILITIES: Capability[] = [
  {
    id: 'search',
    label: 'Google & SEO',
    plainLine: 'People find your business when they search nearby.',
    href: ROUTES.SERVICES.DIGITAL_MARKETING,
    xPct: 50,
    yPct: 12,
  },
  {
    id: 'websites',
    label: 'Websites',
    plainLine: 'People see what you offer and contact you easily.',
    href: ROUTES.SERVICES.WEB_DEV,
    xPct: 77,
    yPct: 23,
  },
  {
    id: 'content',
    label: 'Videos & content',
    plainLine: 'People watch what makes your place worth visiting.',
    href: ROUTES.SERVICES.VIDEO_EDITING,
    xPct: 86,
    yPct: 50,
  },
  {
    id: 'social',
    label: 'Social media',
    plainLine: 'Your pages stay active, clear, and up to date.',
    href: ROUTES.SERVICES.SOCIAL_MEDIA,
    xPct: 77,
    yPct: 77,
  },
  {
    id: 'branding',
    label: 'Branding',
    plainLine: 'People recognize your name and remember your style.',
    href: ROUTES.SERVICES.DIGITAL_MARKETING,
    xPct: 50,
    yPct: 88,
  },
  {
    id: 'advertising',
    label: 'Advertising',
    plainLine: 'Your business reaches people in your local area.',
    href: ROUTES.SERVICES.AD_CREATION,
    xPct: 23,
    yPct: 77,
  },
  {
    id: 'creators',
    label: 'Local creators',
    plainLine: 'Trusted creators introduce your business to people nearby.',
    href: ROUTES.SERVICES.INFLUENCER_MARKETING,
    xPct: 14,
    yPct: 50,
  },
  {
    id: 'strategy',
    label: 'Ongoing planning',
    plainLine: 'We review what works and keep improving it over time.',
    href: ROUTES.SERVICES.PAID_PROMOTIONS,
    xPct: 23,
    yPct: 23,
  },
];

export const ConnectedTeamChapter: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('websites');
  const active = CAPABILITIES.find((c) => c.id === selectedId) || CAPABILITIES[1];

  return (
    <section
      aria-labelledby="team-heading"
      className="w-full bg-forest-deep text-ivory py-20 sm:py-28 lg:py-32 border-t border-ivory/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Orbital Visualization (6 cols on Desktop) */}
        <div className="lg:col-span-6 order-2 lg:order-1 hidden md:block">
          <div className="relative w-full min-h-[500px] xl:min-h-[540px]">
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
              {CAPABILITIES.map((node) => {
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

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-36 h-36 rounded-full bg-forest border-2 border-sage/60 shadow-[0_0_70px_rgba(167,188,172,0.16)] flex flex-col items-center justify-center text-center p-3">
              <span className="font-sans text-xs font-bold tracking-[0.08em] uppercase text-ivory">
                Your Business
              </span>
            </div>

            {CAPABILITIES.map((node) => {
              const isSelected = node.id === active.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute z-30 px-3.5 py-2 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap min-h-[38px] ${
                    isSelected
                      ? 'bg-ivory text-forest-deep scale-105 shadow-xl ring-2 ring-sage'
                      : 'bg-forest/85 text-ivory/90 border border-sage/35 hover:border-ivory'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Complete Clear Service Offer (Visible All At Once — No Clicking Needed!) */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
          <div className="space-y-3">
            <h2
              id="team-heading"
              className="font-sans font-semibold text-[clamp(2.25rem,4.6vw,4.25rem)] tracking-[-0.03em] leading-[1.03] text-ivory"
            >
              You handle your business. <br />
              <span className="font-editorial font-normal italic text-sage">
                We&apos;ll handle the digital side.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-xl">
              You can start with one service you need today, or ask us to handle these together under one clear plan:
            </p>
          </div>

          {/* All 8 Plain-English Services Immediately Scannable */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CAPABILITIES.map((cap) => {
              const selected = cap.id === active.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSelectedId(cap.id)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer min-h-[44px] ${
                    selected
                      ? 'bg-ivory text-forest-deep border-ivory'
                      : 'bg-forest/55 text-ivory border-ivory/15 hover:border-sage'
                  }`}
                >
                  <span className="font-sans text-sm font-semibold block">
                    {cap.label}
                  </span>
                  <span className={`text-xs block mt-0.5 ${selected ? 'text-forest' : 'text-ivory/70'}`}>
                    {cap.plainLine}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-5">
            <Link
              href={ROUTES.SERVICES.ROOT}
              prefetch={false}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory text-forest-deep text-xs font-semibold hover:bg-stone transition-colors min-h-[44px]"
            >
              <span>See all services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href={active.href}
              prefetch={false}
              className="text-xs font-semibold text-sage hover:text-ivory border-b border-sage/50 pb-0.5 transition-colors"
            >
              About {active.label.toLowerCase()} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
