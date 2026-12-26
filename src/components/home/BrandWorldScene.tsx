'use client';

import React, { useState } from 'react';
import { CampaignPicture } from '@/components/ui/CampaignPicture';
import { Store, Package, Globe, Users, Megaphone } from 'lucide-react';

export const BrandWorldScene: React.FC = () => {
  const [branded, setBranded] = useState(true);

  return (
    <section
      aria-labelledby="brand-world-heading"
      className="w-full bg-mineral text-ink py-20 sm:py-28 lg:py-32 border-t border-ink/12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Headline & Plain Comparison Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2
              id="brand-world-heading"
              className="font-sans font-semibold text-[clamp(2.4rem,5.4vw,5rem)] tracking-[-0.03em] leading-[1.0] text-ink"
            >
              Don&apos;t just run a business. <span className="text-forest">Build a brand.</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Look at the difference when your shopfront, bags, menu, website, ads, and social pages all match.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Compare generic business vs recognizable brand"
            className="flex flex-wrap gap-2 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!branded}
              onClick={() => setBranded(false)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer min-h-[44px] ${
                !branded
                  ? 'bg-forest-deep text-ivory'
                  : 'bg-ivory/80 text-ink hover:bg-ivory'
              }`}
            >
              Generic look
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={branded}
              onClick={() => setBranded(true)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer min-h-[44px] ${
                branded
                  ? 'bg-forest text-ivory'
                  : 'bg-ivory/80 text-ink hover:bg-ivory'
              }`}
            >
              Recognizable brand
            </button>
          </div>
        </div>

        {!branded ? (
          /* Generic Look Comparison State (Clearly Illustrative Placeholder) */
          <div
            key="generic"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4 zenova-panel-enter"
          >
            <div className="rounded-2xl border border-dashed border-ink/25 bg-ivory p-8 flex flex-col justify-between min-h-[240px]">
              <span className="text-xs text-ink-muted">Storefront</span>
              <div className="my-auto text-center space-y-2">
                <p className="font-sans text-xl font-bold text-ink/70 uppercase tracking-widest border-y border-ink/20 py-2">
                  CAFE &amp; COFFEE
                </p>
                <p className="text-xs text-ink-muted">Plain signboard, nothing distinctive</p>
              </div>
              <span className="text-[11px] text-ink-muted">Generic placeholder</span>
            </div>

            <div className="rounded-2xl border border-dashed border-ink/25 bg-stone p-8 flex flex-col justify-between min-h-[240px]">
              <span className="text-xs text-ink-muted">Packaging &amp; Ads</span>
              <div className="my-auto text-center space-y-2">
                <div className="mx-auto w-20 h-24 rounded border-2 border-ink/25 bg-ivory flex items-center justify-center text-xs text-ink-muted">
                  Plain cup
                </div>
                <p className="text-xs text-ink-muted">No shared colors or style</p>
              </div>
              <span className="text-[11px] text-ink-muted">Generic placeholder</span>
            </div>

            <div className="rounded-2xl border border-dashed border-ink/25 bg-ivory p-8 flex flex-col justify-between min-h-[240px]">
              <span className="text-xs text-ink-muted">Website &amp; Social</span>
              <div className="my-auto text-center space-y-2">
                <p className="font-sans text-sm text-ink/60 bg-stone px-4 py-2 rounded">
                  Template #402
                </p>
                <p className="text-xs text-ink-muted">Looks identical to every shop nearby</p>
              </div>
              <span className="text-[11px] text-ink-muted">Generic placeholder</span>
            </div>
          </div>
        ) : (
          /* Recognizable Brand Spread (Cohesive Cedar & Roast Imagery) */
          <div
            key="branded"
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch zenova-panel-enter"
          >
            {/* Dominant Storefront Visual (7 cols) */}
            <div className="lg:col-span-7 relative rounded-2xl overflow-hidden aspect-[16/11] bg-forest shadow-2xl">
              <CampaignPicture
                src="/campaign/cedar-and-roast/storefront-signage.webp"
                alt="Cedar and Roast green timber storefront and branded awning"
                width={1080}
                height={724}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end justify-between text-ivory">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-sage font-medium">
                    <Store className="w-3.5 h-3.5" aria-hidden="true" /> Storefront
                  </span>
                  <p className="font-editorial text-2xl sm:text-3xl">Cedar &amp; Roast</p>
                </div>
                <span className="text-[11px] text-ivory/85 bg-black/45 px-3 py-1 rounded-full">
                  Example brand — not a client project
                </span>
              </div>
            </div>

            {/* Right Touchpoints Collage (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-5">
              {/* Packaging & Menu */}
              <div className="col-span-2 relative rounded-2xl overflow-hidden aspect-[16/9] bg-stone shadow-lg">
                <CampaignPicture
                  src="/campaign/cedar-and-roast/packaging-identity.webp"
                  alt="Matching green bag, cup, and menu card for Cedar and Roast"
                  width={1080}
                  height={806}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 text-ivory text-[11px] font-medium inline-flex items-center gap-1.5">
                  <Package className="w-3 h-3 text-sage" aria-hidden="true" /> Packaging &amp; menu
                </span>
              </div>

              {/* Website & Social */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-forest shadow-lg">
                <CampaignPicture
                  src="/campaign/cedar-and-roast/cafe-interior.webp"
                  alt="Matched cafe interior and website feel"
                  width={1080}
                  height={806}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/60 text-ivory text-[10px] font-medium inline-flex items-center gap-1">
                  <Globe className="w-3 h-3 text-sage" aria-hidden="true" /> Website &amp; social
                </span>
              </div>

              {/* Creators & Ads */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone shadow-lg">
                <CampaignPicture
                  src="/campaign/cedar-and-roast/creator-tasting.webp"
                  alt="Creator photo and local advertising style matching brand colors"
                  width={896}
                  height={1200}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-black/60 text-ivory text-[10px] font-medium inline-flex items-center gap-1">
                  <Users className="w-3 h-3 text-sage" aria-hidden="true" />
                  <Megaphone className="w-3 h-3 text-sage" aria-hidden="true" /> Creators &amp; ads
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
