'use client';

import React, { useState } from 'react';
import { PhoneShell } from '@/components/ui/DeviceShells';
import { CampaignPicture } from '@/components/ui/CampaignPicture';
import {
  Search,
  ImageOff,
  Slash,
  Globe,
  Phone,
  MapPin,
  Clock,
  UtensilsCrossed,
  Check,
  X,
} from 'lucide-react';

export const CustomerJourneyScene: React.FC = () => {
  const [strongPresence, setStrongPresence] = useState(true);

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="w-full bg-forest-deep text-ivory py-20 sm:py-28 lg:py-32 border-t border-ivory/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Plain-English Story + Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <h2
            id="compare-heading"
            className="font-sans font-semibold text-[clamp(2.4rem,5vw,4.5rem)] tracking-[-0.03em] leading-[1.03] text-ivory"
          >
            Your competitor gets found. <span className="text-sage">Do you?</span>
          </h2>

          <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
            When people search on Google for a place nearby, they pick the business that looks clear, open, and easy to contact.
          </p>

          {/* Toggle Between Two States of the Same Café */}
          <div
            role="tablist"
            aria-label="Compare business visibility on Google"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!strongPresence}
              onClick={() => setStrongPresence(false)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer min-h-[44px] ${
                !strongPresence
                  ? 'bg-ivory text-forest-deep border-ivory shadow-lg'
                  : 'border-ivory/20 bg-ivory/[0.04] text-ivory/85 hover:border-ivory/50'
              }`}
            >
              <span className="font-sans text-sm font-semibold block">
                Without a strong online presence
              </span>
              <span className={`text-xs ${!strongPresence ? 'text-forest/80' : 'text-ivory/65'}`}>
                No photos, missing menu, hard to reach
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={strongPresence}
              onClick={() => setStrongPresence(true)}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer min-h-[44px] ${
                strongPresence
                  ? 'bg-ivory text-forest-deep border-ivory shadow-lg'
                  : 'border-ivory/20 bg-ivory/[0.04] text-ivory/85 hover:border-ivory/50'
              }`}
            >
              <span className="font-sans text-sm font-semibold block">
                With a strong online presence
              </span>
              <span className={`text-xs ${strongPresence ? 'text-forest/80' : 'text-ivory/65'}`}>
                Real photos, menu, website, call &amp; map
              </span>
            </button>
          </div>

          <p className="text-xs text-ivory/65">
            Example scenario (Cedar &amp; Roast Café) — illustrative only, not real rankings or reviews.
          </p>
        </div>

        {/* Right Realistic Customer Search Phone + Visual Checklist (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-8 items-center">
          {/* Interactive Phone Frame */}
          <div className="sm:col-span-7">
            <div className="max-w-[320px] mx-auto">
              <PhoneShell>
                <div className="bg-ivory text-ink p-4 space-y-3.5">
                  {/* Realistic Google-like Search Input */}
                  <div className="rounded-full bg-stone border border-ink/15 px-3.5 py-2.5 flex items-center gap-2.5 text-xs font-medium text-ink">
                    <Search className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
                    <span>coffee cafe near me</span>
                  </div>

                  {!strongPresence ? (
                    /* State 1: Incomplete / Hard to Choose */
                    <div key="weak" className="rounded-xl border border-ink/15 bg-white p-3.5 space-y-3 zenova-panel-enter">
                      <div className="aspect-[16/10] rounded-lg border border-dashed border-ink/20 bg-stone flex flex-col items-center justify-center gap-1.5 text-ink-muted">
                        <ImageOff className="w-5 h-5" aria-hidden="true" />
                        <span className="text-[11px] font-medium">No photos added</span>
                      </div>

                      <div>
                        <p className="font-sans text-base font-semibold text-ink">
                          Cedar &amp; Roast Café
                        </p>
                        <p className="text-xs text-ink-muted">Opening hours missing</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] text-ink-muted pt-1 border-t border-ink/10">
                        <span className="inline-flex items-center gap-1.5 py-1.5 px-2.5 rounded-full bg-stone">
                          <Slash className="w-3 h-3" aria-hidden="true" /> No website
                        </span>
                        <span className="inline-flex items-center gap-1.5 py-1.5 px-2.5 rounded-full bg-stone">
                          <Slash className="w-3 h-3" aria-hidden="true" /> No menu
                        </span>
                      </div>
                    </div>
                  ) : (
                    /* State 2: Complete, Clear & Ready */
                    <div key="strong" className="rounded-xl border border-forest/25 bg-white overflow-hidden shadow-md zenova-panel-enter">
                      <div className="grid grid-cols-3 gap-0.5 aspect-[16/10] bg-forest">
                        <div className="col-span-2 overflow-hidden">
                          <CampaignPicture
                            src="/campaign/cedar-and-roast/cafe-interior.webp"
                            alt="Cedar and Roast sunlit cafe seating"
                            width={640}
                            height={480}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="col-span-1 overflow-hidden">
                          <CampaignPicture
                            src="/campaign/cedar-and-roast/product-pour-over.webp"
                            alt="Cedar and Roast ceramic cup and pour over"
                            width={400}
                            height={400}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="p-3.5 space-y-2.5">
                        <div>
                          <p className="font-sans text-base font-semibold text-ink">
                            Cedar &amp; Roast Café
                          </p>
                          <p className="text-xs text-forest font-medium flex items-center gap-1.5 mt-0.5">
                            <Clock className="w-3 h-3" aria-hidden="true" /> Open daily • 8 AM – 9 PM
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
                          <span className="py-1.5 px-2.5 rounded-full bg-forest text-ivory flex items-center justify-center gap-1.5">
                            <Globe className="w-3 h-3" aria-hidden="true" /> Website
                          </span>
                          <span className="py-1.5 px-2.5 rounded-full bg-stone text-ink flex items-center justify-center gap-1.5">
                            <UtensilsCrossed className="w-3 h-3 text-forest" aria-hidden="true" /> Menu
                          </span>
                          <span className="py-1.5 px-2.5 rounded-full bg-stone text-ink flex items-center justify-center gap-1.5">
                            <Phone className="w-3 h-3 text-forest" aria-hidden="true" /> Call
                          </span>
                          <span className="py-1.5 px-2.5 rounded-full bg-stone text-ink flex items-center justify-center gap-1.5">
                            <MapPin className="w-3 h-3 text-forest" aria-hidden="true" /> Directions
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </PhoneShell>
            </div>
          </div>

          {/* Crisp Visual Outcome Summary */}
          <div className="sm:col-span-5 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-sage font-semibold">
              What the customer sees
            </p>
            <ul className="space-y-3 text-sm text-ivory/90">
              {[
                { label: 'Real photos of your place', ok: strongPresence },
                { label: 'Clear opening hours & location', ok: strongPresence },
                { label: 'Menu & what you offer', ok: strongPresence },
                { label: 'One-tap call, website & map', ok: strongPresence },
              ].map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                    item.ok
                      ? 'border-sage/40 bg-forest text-ivory'
                      : 'border-ivory/15 bg-ivory/[0.03] text-ivory/65'
                  }`}
                >
                  {item.ok ? (
                    <Check className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                  ) : (
                    <X className="w-4 h-4 text-ivory/50 shrink-0" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
