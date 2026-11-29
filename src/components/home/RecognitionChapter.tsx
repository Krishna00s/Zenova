'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { ArrowUpRight, Coffee, Users, Megaphone, Palette } from 'lucide-react';

type TouchpointId = 'identity' | 'content' | 'creators' | 'advertising';

const TOUCHPOINTS: {
  id: TouchpointId;
  label: string;
  desc: string;
  href: string;
}[] = [
  {
    id: 'identity',
    label: 'Identity',
    desc: 'Same typography, colors, and menu voice across signage, website, and print.',
    href: ROUTES.SERVICES.DIGITAL_MARKETING,
  },
  {
    id: 'content',
    label: 'Content',
    desc: 'Vertical reels and café stories that feel unmistakably part of the same brand.',
    href: ROUTES.SERVICES.SOCIAL_MEDIA,
  },
  {
    id: 'creators',
    label: 'Local Creators',
    desc: 'Relevant neighborhood creators introducing your business naturally to local circles.',
    href: ROUTES.SERVICES.INFLUENCER_MARKETING,
  },
  {
    id: 'advertising',
    label: 'Advertising',
    desc: 'Focused promotional posters and local ads sharing one unmistakable visual language.',
    href: ROUTES.SERVICES.PAID_PROMOTIONS,
  },
];

export const RecognitionChapter: React.FC = () => {
  const [active, setActive] = useState<TouchpointId>('identity');
  const activeItem = TOUCHPOINTS.find((t) => t.id === active) || TOUCHPOINTS[0];

  const ringClass = (id: TouchpointId) =>
    active === id
      ? 'ring-2 ring-forest ring-offset-2 ring-offset-mineral shadow-xl opacity-100'
      : 'opacity-90 hover:opacity-100';

  return (
    <section
      aria-labelledby="recognition-heading"
      className="w-full bg-mineral text-ink py-20 sm:py-28 lg:py-32 border-t border-ink/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
        {/* Bold Commercial Header (Manrope) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              05 / Become Recognizable
            </p>
            <h2
              id="recognition-heading"
              className="font-sans font-semibold text-[clamp(2.2rem,5vw,4.5rem)] tracking-[-0.03em] leading-[1.04] text-ink"
            >
              From a business people pass by <br />
              <span className="text-forest">to a name people remember.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              We connect your website, content, advertising and local creators so your business shows up with one recognizable identity.
            </p>
            <p className="text-xs uppercase tracking-[0.14em] text-forest font-semibold">
              Illustrative brand campaign — Cedar &amp; Roast Café
            </p>
          </div>
        </div>

        {/* Interactive Capability Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-ink/15">
          <div role="tablist" aria-label="Brand campaign touchpoints" className="flex flex-wrap gap-2">
            {TOUCHPOINTS.map((t) => {
              const selected = active === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(t.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer min-h-[44px] ${
                    selected
                      ? 'bg-forest text-ivory'
                      : 'bg-ivory border border-ink/15 text-ink hover:border-forest'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <Link
            href={activeItem.href}
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-forest font-semibold hover:underline"
          >
            <span>Explore {activeItem.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Editorial Campaign Spread (1 Dominant Website/Menu + Asymmetric Supporting Touchpoints) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 1. Dominant Touchpoint: Coherent Café Website & Identity Spread (7 cols) */}
          <div
            onClick={() => setActive('identity')}
            className={`lg:col-span-7 bg-[#241813] text-ivory rounded-2xl p-6 sm:p-10 flex flex-col justify-between space-y-8 cursor-pointer transition-all duration-300 ${ringClass(
              'identity'
            )}`}
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <Coffee className="w-5 h-5 text-[#D5DECD]" aria-hidden="true" />
                <span className="font-editorial text-2xl tracking-tight text-ivory">
                  Cedar &amp; Roast
                </span>
              </div>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#D5DECD]">
                01 • Website &amp; Visual System
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <div className="sm:col-span-7 space-y-3">
                <p className="text-xs uppercase tracking-[0.16em] text-[#A7BCAC]">
                  Consistent Message
                </p>
                <h3 className="font-editorial text-4xl sm:text-5xl leading-[1.02] text-ivory">
                  Small-batch coffee. <span className="italic text-[#D5DECD]">Quiet mornings.</span>
                </h3>
                <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                  One recognizable voice across seasonal menus, website ordering, and weekend invitations.
                </p>
              </div>

              {/* Palette & Type Identity Strip */}
              <div className="sm:col-span-5 bg-ivory text-ink rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-forest">
                  <Palette className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Identity Tokens</span>
                </div>
                <div
                  role="img"
                  className="grid grid-cols-4 gap-1.5 h-7"
                  aria-label="Illustrative campaign palette"
                >
                  <div className="rounded bg-[#241813]" />
                  <div className="rounded bg-[#14291F]" />
                  <div className="rounded bg-[#A7BCAC]" />
                  <div className="rounded bg-[#F5F2E9] border border-ink/15" />
                </div>
                <p className="text-[11px] text-ink-muted">
                  Serif display + clean sans-serif menus
                </p>
              </div>
            </div>
          </div>

          {/* Supporting Touchpoints Stack (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {/* 2. Social Content & Vertical Promo Frame */}
            <div
              onClick={() => setActive('content')}
              className={`bg-ivory rounded-2xl border border-ink/15 p-5 sm:p-6 flex items-center justify-between gap-5 cursor-pointer transition-all duration-300 ${ringClass(
                'content'
              )}`}
            >
              <div className="space-y-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-forest font-semibold block">
                  02 • Social &amp; Feed Creative
                </span>
                <p className="font-editorial text-2xl text-ink leading-snug">
                  &ldquo;Freshly roasted every Tuesday morning.&rdquo;
                </p>
                <p className="text-xs text-ink-muted">
                  Reuses the exact espresso &amp; sage palette from the website.
                </p>
              </div>
              <div className="w-20 h-28 shrink-0 rounded-xl bg-[#241813] text-ivory p-2.5 flex flex-col justify-between">
                <Coffee className="w-3.5 h-3.5 text-[#D5DECD]" aria-hidden="true" />
                <span className="font-editorial text-xs leading-tight">Morning Roast</span>
              </div>
            </div>

            {/* 3. Local Creator Collaboration (Neutral Illustrative Concept) */}
            <div
              onClick={() => setActive('creators')}
              className={`bg-stone rounded-2xl border border-ink/15 p-5 sm:p-6 space-y-2 cursor-pointer transition-all duration-300 ${ringClass(
                'creators'
              )}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.16em] text-forest font-semibold flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>03 • Local Creator Collaboration</span>
                </span>
                <span className="text-[10px] text-ink-muted">Concept brief</span>
              </div>
              <p className="font-sans text-sm font-semibold text-ink">
                Neighborhood café walkthrough with a local food creator
              </p>
              <p className="text-xs text-ink-muted leading-relaxed">
                Coordinated tasting visit introducing the space naturally to nearby audiences — without fabricated reach or fake testimonials.
              </p>
            </div>

            {/* 4. Paid Promotional Concept */}
            <div
              onClick={() => setActive('advertising')}
              className={`sm:col-span-2 lg:col-span-1 bg-forest text-ivory rounded-2xl border border-ink/15 p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer transition-all duration-300 ${ringClass(
                'advertising'
              )}`}
            >
              <div className="space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.16em] text-sage flex items-center gap-1.5">
                  <Megaphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>04 • Promotional Poster Concept</span>
                </span>
                <p className="font-sans text-base font-semibold text-ivory">
                  Saturday Coffee Tasting — Open Invitation
                </p>
                <p className="text-xs text-ivory/75">
                  Coherent campaign creative linking straight to directions &amp; menu.
                </p>
              </div>
              <span className="px-3.5 py-2 rounded-full bg-ivory text-forest-deep text-xs font-semibold shrink-0">
                Learn more
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
