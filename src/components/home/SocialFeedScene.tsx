'use client';

import React, { useState } from 'react';
import { PhoneShell } from '@/components/ui/DeviceShells';
import { CampaignPicture } from '@/components/ui/CampaignPicture';

interface FeedPost {
  id: 'monday' | 'wednesday' | 'saturday';
  day: string;
  whatItIs: string;
  overlayTitle: string;
  image: string;
  alt: string;
}

const WEEKLY_FEED: FeedPost[] = [
  {
    id: 'monday',
    day: 'Monday',
    whatItIs: 'A fresh product post',
    overlayTitle: 'Morning pour',
    image: '/campaign/cedar-and-roast/product-pour-over.webp',
    alt: 'Ceramic coffee cup and glass carafe on wooden counter',
  },
  {
    id: 'wednesday',
    day: 'Wednesday',
    whatItIs: 'A clear advertisement',
    overlayTitle: 'Tasting bags',
    image: '/campaign/cedar-and-roast/packaging-identity.webp',
    alt: 'Cedar and Roast green coffee pouch and menu card',
  },
  {
    id: 'saturday',
    day: 'Saturday',
    whatItIs: 'A local creator visits',
    overlayTitle: 'Weekend stop',
    image: '/campaign/cedar-and-roast/creator-tasting.webp',
    alt: 'Neighborhood creator photographing iced coffee and croissant inside cafe',
  },
];

export const SocialFeedScene: React.FC = () => {
  const [activeId, setActiveId] = useState<FeedPost['id']>('monday');
  const active = WEEKLY_FEED.find((p) => p.id === activeId) || WEEKLY_FEED[0];
  const others = WEEKLY_FEED.filter((p) => p.id !== activeId);

  return (
    <section
      aria-labelledby="social-scene-heading"
      className="w-full bg-stone text-ink py-20 sm:py-28 lg:py-32 border-t border-ink/12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Plain-English Narrative (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <h2
            id="social-scene-heading"
            className="font-editorial text-[clamp(2.5rem,4.6vw,4.5rem)] tracking-[-0.02em] leading-[1.0] text-ink"
          >
            Imagine people seeing your business <span className="italic text-forest">everywhere.</span>
          </h2>

          {/* Monday / Wednesday / Saturday Progression Buttons */}
          <div role="tablist" aria-label="Weekly social presence example" className="space-y-2.5 pt-1">
            {WEEKLY_FEED.map((item) => {
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all cursor-pointer min-h-[44px] flex items-center justify-between gap-4 ${
                    selected
                      ? 'bg-forest text-ivory border-forest shadow-md'
                      : 'bg-ivory text-ink border-ink/12 hover:border-forest/50'
                  }`}
                >
                  <div>
                    <span className={`text-xs font-bold uppercase tracking-wider block ${selected ? 'text-sage' : 'text-forest'}`}>
                      {item.day}
                    </span>
                    <span className="font-sans text-sm sm:text-base font-semibold">
                      {item.whatItIs}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="font-sans text-base sm:text-lg font-medium text-ink leading-snug pt-1">
            The next time they need what you offer, they might remember you.
          </p>

          <p className="text-xs text-ink-muted">
            Illustrative weekly feed example — Cedar &amp; Roast Café (custom photography, no fake likes or views).
          </p>
        </div>

        {/* Right Dominant Visual Feed (8 cols) */}
        <div className="lg:col-span-8">
          <div className="hidden md:grid grid-cols-12 gap-6 items-center">
            {/* Secondary Frame Left */}
            <div className="col-span-3 -translate-y-4">
              <button
                type="button"
                onClick={() => setActiveId(others[0].id)}
                className="w-full text-left group cursor-pointer opacity-85 hover:opacity-100 transition-opacity"
                aria-label={`${others[0].day}: ${others[0].whatItIs}`}
              >
                <div className="relative rounded-2xl overflow-hidden border border-ink/15 aspect-[9/14] bg-forest shadow-lg">
                  <CampaignPicture
                    src={others[0].image}
                    alt={others[0].alt}
                    width={640}
                    height={900}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent text-ivory">
                    <span className="text-[11px] font-semibold text-sage block">{others[0].day}</span>
                    <span className="font-editorial text-lg leading-tight block">{others[0].overlayTitle}</span>
                  </div>
                </div>
              </button>
            </div>

            {/* Active Central Phone Frame (No Paragraphs Inside Phone) */}
            <div key={active.id} className="col-span-6 zenova-panel-enter">
              <div className="max-w-[330px] mx-auto">
                <PhoneShell>
                  <div className="relative aspect-[9/15] overflow-hidden bg-forest-deep">
                    <CampaignPicture
                      src={active.image}
                      alt={active.alt}
                      width={896}
                      height={1200}
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 pointer-events-none"
                    />
                    <div className="absolute top-3.5 left-3.5 text-ivory">
                      <span className="text-[11px] font-semibold bg-black/55 px-3 py-1 rounded-full">
                        {active.day}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-ivory">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-sage block">
                        Cedar &amp; Roast
                      </span>
                      <p className="font-editorial text-3xl leading-[1.02]">
                        {active.overlayTitle}
                      </p>
                    </div>
                  </div>
                </PhoneShell>
              </div>
            </div>

            {/* Secondary Frame Right */}
            <div className="col-span-3 translate-y-6">
              <button
                type="button"
                onClick={() => setActiveId(others[1].id)}
                className="w-full text-left group cursor-pointer opacity-85 hover:opacity-100 transition-opacity"
                aria-label={`${others[1].day}: ${others[1].whatItIs}`}
              >
                <div className="relative rounded-2xl overflow-hidden border border-ink/15 aspect-[9/14] bg-forest shadow-lg">
                  <CampaignPicture
                    src={others[1].image}
                    alt={others[1].alt}
                    width={640}
                    height={900}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 via-black/30 to-transparent text-ivory">
                    <span className="text-[11px] font-semibold text-sage block">{others[1].day}</span>
                    <span className="font-editorial text-lg leading-tight block">{others[1].overlayTitle}</span>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Single Active Phone Frame */}
          <div key={`m-${active.id}`} className="md:hidden max-w-[300px] mx-auto zenova-panel-enter">
            <PhoneShell>
              <div className="relative aspect-[9/14] overflow-hidden bg-forest-deep">
                <CampaignPicture
                  src={active.image}
                  alt={active.alt}
                  width={896}
                  height={1200}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none"
                />
                <div className="absolute top-3 left-3 text-ivory">
                  <span className="text-[11px] font-semibold bg-black/55 px-3 py-1 rounded-full">
                    {active.day}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-ivory">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-sage block">
                    Cedar &amp; Roast
                  </span>
                  <p className="font-editorial text-2xl leading-tight">
                    {active.overlayTitle}
                  </p>
                </div>
              </div>
            </PhoneShell>
          </div>
        </div>
      </div>
    </section>
  );
};
