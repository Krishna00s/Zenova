'use client';

import React, { useState } from 'react';
import {
  Search,
  Globe,
  Phone,
  MapPin,
  ImageOff,
  Slash,
  ArrowRight,
  RotateCcw,
  UtensilsCrossed,
} from 'lucide-react';

type JourneyStep = 1 | 2 | 3;

export const TruthChapter: React.FC = () => {
  const [step, setStep] = useState<JourneyStep>(3);

  const handleReplay = () => {
    setStep(1);
    window.setTimeout(() => setStep(2), 450);
    window.setTimeout(() => setStep(3), 1050);
  };

  return (
    <section
      id="truth"
      aria-labelledby="truth-heading"
      className="w-full bg-forest-deep text-ivory py-20 sm:py-28 lg:py-32 border-t border-ivory/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        {/* Bold Commercial Opening (Upper-Left Manrope + Supporting) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.2em] text-sage font-medium">
              02 / The Uncomfortable Truth
            </p>
            <h2
              id="truth-heading"
              className="font-sans font-semibold text-[clamp(2.2rem,5vw,4.75rem)] tracking-[-0.03em] leading-[1.03] text-ivory"
            >
              Someone is looking for a business like yours.
            </h2>
            <p className="font-editorial italic text-2xl sm:text-4xl text-sage">
              Will they find you — or someone else?
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-ivory/65">
              Illustrative customer journey — not live search results.
            </p>
            <div className="flex flex-wrap lg:justify-end gap-2">
              {([1, 2, 3] as JourneyStep[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer min-h-[36px] ${
                    step === s
                      ? 'bg-ivory text-forest-deep'
                      : 'border border-ivory/20 text-ivory/75 hover:border-ivory/50'
                  }`}
                >
                  0{s}
                </button>
              ))}
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-sage/40 text-sage text-xs font-medium hover:bg-sage hover:text-forest-deep transition-colors cursor-pointer min-h-[36px]"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Replay</span>
              </button>
            </div>
          </div>
        </div>

        {/* Central Realistic Search Simulation Window */}
        <div className="rounded-2xl border border-ivory/15 bg-[#101813] p-5 sm:p-8 lg:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.45)] space-y-8">
          {/* State 01 — The Customer Search */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-sage/85">
              <span className="uppercase tracking-[0.16em]">State 01 • Customer Search</span>
              <span className="hidden sm:inline text-ivory/55">Restaurant category illustration</span>
            </div>

            <div className="max-w-2xl mx-auto rounded-full border border-ivory/20 bg-ivory text-ink px-5 py-3.5 flex items-center gap-3.5 shadow-lg">
              <Search className="w-5 h-5 text-forest shrink-0" aria-hidden="true" />
              <span className="font-sans text-sm sm:text-base font-medium text-ink">
                Best restaurants near me
              </span>
              <span className="ml-auto hidden sm:inline-block text-xs text-ink-muted bg-stone px-3 py-1 rounded-full">
                Nearby search
              </span>
            </div>
          </div>

          {/* State 02 — Two Branching Customer Experiences */}
          <div
            className={`transition-all duration-500 space-y-4 ${
              step >= 2 ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-1'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-sage/85 pt-2 border-t border-ivory/10">
              <span className="uppercase tracking-[0.16em]">State 02 • Two Possible Experiences</span>
              <span className="text-ivory/55">No invented ratings or search rankings</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Business A — Difficult to Discover (Visual Absence) */}
              <div className="rounded-xl border border-ivory/10 bg-[#0B100D]/80 p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] text-ivory/60 font-medium">
                    Business A • Difficult to discover
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-ivory/15 text-[11px] text-ivory/55">
                    Incomplete details
                  </span>
                </div>

                {/* Visual Absence Card */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-5 aspect-[4/3] rounded-lg border border-dashed border-ivory/20 bg-ivory/[0.03] flex flex-col items-center justify-center gap-2 text-ivory/65">
                    <ImageOff className="w-6 h-6" aria-hidden="true" />
                    <span className="text-xs">No photos added</span>
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <div>
                      <p className="font-sans text-lg font-medium text-ivory/80">
                        Local Restaurant
                      </p>
                      <p className="text-xs text-ivory/65">
                        Category &amp; hours unconfirmed
                      </p>
                    </div>

                    {/* Visual missing skeleton bars */}
                    <div className="space-y-1.5" aria-hidden="true">
                      <div className="h-2.5 w-4/5 rounded bg-ivory/15" />
                      <div className="h-2.5 w-3/5 rounded bg-ivory/15" />
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-ivory/20 text-xs text-ivory/65">
                        <Slash className="w-3 h-3" aria-hidden="true" />
                        <span>No website</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-ivory/20 text-xs text-ivory/65">
                        <Slash className="w-3 h-3" aria-hidden="true" />
                        <span>Menu unavailable</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business B — Easy to Explore (Clear & Actionable) */}
              <div
                className={`rounded-xl border p-5 sm:p-6 space-y-5 transition-all duration-500 ${
                  step === 3
                    ? 'border-sage bg-ivory text-ink shadow-[0_20px_50px_rgba(0,0,0,0.4)]'
                    : 'border-sage/40 bg-ivory text-ink'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] text-forest font-semibold">
                    Business B • Easy to explore
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-mineral text-forest text-[11px] font-semibold">
                    Ready to visit
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  {/* Illustrative Venue Preview Artwork */}
                  <div className="sm:col-span-5 aspect-[4/3] rounded-lg bg-forest text-ivory p-4 flex flex-col justify-between overflow-hidden relative">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-sage">
                      <span>Dining</span>
                      <UtensilsCrossed className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-editorial text-xl leading-tight text-ivory">
                        Saffron Courtyard
                      </p>
                      <p className="text-[11px] text-ivory/75">Menu &amp; table space</p>
                    </div>
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <div>
                      <p className="font-sans text-lg font-semibold text-ink">
                        Saffron Courtyard Kitchen
                      </p>
                      <p className="text-xs text-ink-muted">
                        Family Dining • Open daily • Menu available
                      </p>
                    </div>

                    {/* Clear Action Chips */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                          step === 3
                            ? 'bg-forest text-ivory ring-2 ring-sage ring-offset-2'
                            : 'bg-forest text-ivory'
                        }`}
                      >
                        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Visit website</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-ink/20 text-xs font-medium text-ink">
                        <UtensilsCrossed className="w-3 h-3 text-forest" aria-hidden="true" />
                        <span>Menu</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-ink/20 text-xs font-medium text-ink">
                        <Phone className="w-3 h-3 text-forest" aria-hidden="true" />
                        <span>Call</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-ink/20 text-xs font-medium text-ink">
                        <MapPin className="w-3 h-3 text-forest" aria-hidden="true" />
                        <span>Directions</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* State 03 — Customer Decision Flow */}
          <div className="pt-6 border-t border-ivory/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-ivory/85">
              <span className="text-sage uppercase tracking-[0.14em] text-xs">
                State 03 • Decision
              </span>
              <span className="px-3 py-1 rounded-full bg-forest border border-sage/30 text-ivory">
                Opens Business B Website
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
              <span className="px-3 py-1 rounded-full bg-forest border border-sage/30 text-ivory">
                Checks Menu &amp; Atmosphere
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-sage" aria-hidden="true" />
              <span className="px-3 py-1 rounded-full bg-ivory text-forest-deep font-semibold">
                Calls or Visits
              </span>
            </div>

            <p className="font-editorial italic text-xl sm:text-2xl text-ivory shrink-0">
              Which business would you choose?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
