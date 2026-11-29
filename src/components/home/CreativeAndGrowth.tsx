import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { EditorialChapterMotion } from '@/components/motion/MotionPrimitives';
import { ArrowUpRight } from 'lucide-react';

export const CreativeAndGrowth: React.FC = () => {
  return (
    <EditorialChapterMotion>
      <section
        aria-labelledby="creative-growth-heading"
        className="w-full bg-forest text-ivory py-20 sm:py-28 border-t border-ivory/10"
      >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-24">
        {/* Creative & Motion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-sage">
              04 / Creative &amp; Motion
            </p>
            <h2
              id="creative-growth-heading"
              className="text-4xl sm:text-5xl font-editorial font-semibold tracking-tight leading-[1.08] text-ivory"
            >
              We make videos <br />
              <span className="italic font-normal text-sage">people actually watch.</span>
            </h2>
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-lg">
              Strong websites work best when paired with clear visual storytelling. We edit short-form reels, product showcases, and brand introductions with clean pacing, balanced audio, and readable captions.
            </p>
            <div className="pt-2">
              <Link
                href={ROUTES.SERVICES.VIDEO_EDITING}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory border-b border-sage pb-0.5 hover:text-sage transition-colors"
              >
                <span>Video &amp; content capabilities</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div
              data-swiss-mask
              className="swiss-image-frame aspect-[4/5] overflow-hidden border border-ivory/15 bg-forest-deep"
            >
              <img
                src="/media/cap_video_natural.webp"
                alt="Video editing and studio production setup"
                width={900}
                height={1125}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div
              data-swiss-mask
              className="swiss-image-frame aspect-[4/5] overflow-hidden border border-ivory/15 bg-forest-deep mt-6 sm:mt-10"
            >
              <img
                src="/media/photo_create_natural.webp"
                alt="Creative direction and editing workflow"
                width={900}
                height={1125}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Brand & Growth */}
        <div className="pt-16 border-t border-ivory/15 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-sage">
              05 / Brand &amp; Growth
            </p>
            <h3 className="text-3xl sm:text-4xl font-editorial font-semibold tracking-tight text-ivory">
              Build a brand people remember. <br />
              <span className="italic font-normal text-sage">Grow your audience.</span>
            </h3>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="space-y-2 border-t border-ivory/20 pt-4">
              <span className="font-mono text-xs text-sage">Ads</span>
              <h4 className="font-editorial text-xl font-semibold text-ivory">
                Run better ads.
              </h4>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                Clear ad visuals and honest copy across Meta and Google designed to reach interested customers.
              </p>
            </div>

            <div className="space-y-2 border-t border-ivory/20 pt-4">
              <span className="font-mono text-xs text-sage">Social</span>
              <h4 className="font-editorial text-xl font-semibold text-ivory">
                Show your work.
              </h4>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                Consistent social media calendars and clean profiles so customers trust your business at first glance.
              </p>
            </div>

            <div className="space-y-2 border-t border-ivory/20 pt-4">
              <span className="font-mono text-xs text-sage">Creators</span>
              <h4 className="font-editorial text-xl font-semibold text-ivory">
                Reach new circles.
              </h4>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                Thoughtful collaborations with local and niche creators whose audiences fit your business.
              </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </EditorialChapterMotion>
  );
};
