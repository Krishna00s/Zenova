'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { PhoneShell } from '@/components/ui/DeviceShells';
import { ArrowUpRight, Play, MapPin, Coffee, Sparkles } from 'lucide-react';

interface ReelConcept {
  id: 'experience' | 'offer' | 'visit';
  tab: string;
  tag: string;
  title: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  themeBg: string;
  accentColor: string;
}

const REEL_CONCEPTS: ReelConcept[] = [
  {
    id: 'experience',
    tab: 'Concept A • Experience',
    tag: 'Reel Concept A — The Experience',
    title: 'Morning Pour & Atmosphere',
    headline: 'Slow mornings start with fresh roast.',
    subline: 'Ambient acoustic pacing • First-three-second espresso pour',
    ctaLabel: 'See the space',
    themeBg: 'linear-gradient(160deg, #1E2D24 0%, #0D1611 65%, #2C1E16 100%)',
    accentColor: '#A7BCAC',
  },
  {
    id: 'offer',
    tab: 'Concept B • The Offer',
    tag: 'Reel Concept B — The Offer',
    title: 'Weekend Tasting Pairing',
    headline: 'Two single-origin pours + warm croissant.',
    subline: 'Clear typographic menu card • Built for quick reading on mute',
    ctaLabel: 'Weekend menu',
    themeBg: 'linear-gradient(160deg, #281B14 0%, #14291F 100%)',
    accentColor: '#ECE8DD',
  },
  {
    id: 'visit',
    tab: 'Concept C • Reason to Visit',
    tag: 'Reel Concept C — Reason to Visit',
    title: 'Quiet Corners to Meet',
    headline: 'Calm seating. Reliable Wi-Fi. Open from 8 AM.',
    subline: 'Answers customer questions before they ever step out',
    ctaLabel: 'Find directions',
    themeBg: 'linear-gradient(165deg, #14291F 0%, #24392D 60%, #0B100D 100%)',
    accentColor: '#D5DECD',
  },
];

function ReelFrameCard({
  concept,
  isCenter,
  onSelect,
}: {
  concept: ReelConcept;
  isCenter: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isCenter}
      className={`text-left transition-all duration-400 cursor-pointer focus-visible:outline-none ${
        isCenter ? 'w-full max-w-[300px] mx-auto z-20' : 'w-full max-w-[260px] mx-auto opacity-85 hover:opacity-100'
      }`}
    >
      <PhoneShell>
        <div
          className="relative aspect-[9/15] p-5 flex flex-col justify-between text-ivory overflow-hidden"
          style={{ background: concept.themeBg }}
        >
          {/* Decorative Original Botanical / Coffee Ring SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="absolute -right-12 -top-12 w-48 h-48 text-white/[0.06] pointer-events-none"
            fill="none"
          >
            <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
          </svg>

          {/* Top Bar inside Social Frame (Zero Fake Follower/Like Metrics) */}
          <div className="relative z-10 space-y-2">
            <div className="h-[2px] w-full bg-white/20 rounded-full overflow-hidden">
              <div className={`h-full bg-sage ${isCenter ? 'w-2/3' : 'w-1/3'}`} />
            </div>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-ivory/15 border border-ivory/25 flex items-center justify-center">
                  <Coffee className="w-3 h-3 text-sage" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-semibold tracking-tight text-ivory">
                  Cedar &amp; Roast
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.12em] text-sage/90">
                Concept
              </span>
            </div>
          </div>

          {/* Center Motion Play Signifier + Typographic Story */}
          <div className="relative z-10 space-y-4 my-auto py-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] text-sage">
              <Play className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>{concept.title}</span>
            </div>
            <h3 className="font-editorial text-3xl sm:text-[2rem] leading-[1.06] text-ivory">
              {concept.headline}
            </h3>
            <p className="text-xs text-ivory/75 leading-relaxed">
              {concept.subline}
            </p>
          </div>

          {/* Bottom Customer Prompt */}
          <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ivory/90">
              <MapPin className="w-3 h-3 text-sage" aria-hidden="true" />
              <span>{concept.ctaLabel}</span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
          </div>
        </div>
      </PhoneShell>
      <p className="mt-3 text-center text-xs font-medium text-ink-muted">
        {concept.tag}
      </p>
    </button>
  );
}

export const AttentionChapter: React.FC = () => {
  const [activeId, setActiveId] = useState<ReelConcept['id']>('offer');
  const activeConcept = REEL_CONCEPTS.find((c) => c.id === activeId) || REEL_CONCEPTS[1];
  const secondaryConcepts = REEL_CONCEPTS.filter((c) => c.id !== activeId);

  return (
    <section
      aria-labelledby="attention-heading"
      className="w-full bg-stone text-ink py-20 sm:py-28 lg:py-32 border-t border-ink/12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              04 / Get Noticed
            </p>
            <h2
              id="attention-heading"
              className="font-editorial text-[clamp(2.4rem,5vw,4.5rem)] tracking-[-0.02em] leading-[1.02] text-ink"
            >
              Become part of their <span className="italic text-forest">everyday feed.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Show up with content people want to watch, share and remember.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-ink-muted">
                Illustrative concept: <strong>Cedar &amp; Roast Café</strong> (fictional demonstration)
              </span>
              <Link
                href={ROUTES.SERVICES.VIDEO_EDITING}
                prefetch={false}
                className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-forest font-semibold border-b border-forest pb-0.5"
              >
                <span>Video &amp; content</span>
                <ArrowUpRight className="w-3.5 h-3.5 swiss-arrow" />
              </Link>
            </div>
          </div>
        </div>

        {/* Concept Selector Controls */}
        <div
          role="tablist"
          aria-label="Illustrative social content concepts"
          className="flex flex-wrap items-center gap-2.5"
        >
          {REEL_CONCEPTS.map((c) => {
            const selected = c.id === activeId;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(c.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-medium transition-colors cursor-pointer min-h-[44px] ${
                  selected
                    ? 'bg-forest text-ivory'
                    : 'bg-ivory border border-ink/15 text-ink hover:border-forest'
                }`}
              >
                {c.tab}
              </button>
            );
          })}
        </div>

        {/* Desktop Exhibition: Central Phone Frame Flanked by Left & Right Vertical Frames */}
        <div className="hidden md:grid grid-cols-3 gap-6 lg:gap-10 items-center py-4">
          <div className="translate-y-6 scale-95">
            <ReelFrameCard
              concept={secondaryConcepts[0]}
              isCenter={false}
              onSelect={() => setActiveId(secondaryConcepts[0].id)}
            />
          </div>

          <div key={activeConcept.id} className="zenova-panel-enter scale-[1.03]">
            <ReelFrameCard
              concept={activeConcept}
              isCenter={true}
              onSelect={() => setActiveId(activeConcept.id)}
            />
          </div>

          <div className="-translate-y-4 scale-95">
            <ReelFrameCard
              concept={secondaryConcepts[1]}
              isCenter={false}
              onSelect={() => setActiveId(secondaryConcepts[1].id)}
            />
          </div>
        </div>

        {/* Mobile Independent Experience: One Dominant Vertical Creative at a Time */}
        <div className="md:hidden py-2">
          <div key={activeConcept.id} className="zenova-panel-enter">
            <ReelFrameCard
              concept={activeConcept}
              isCenter={true}
              onSelect={() => {}}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
