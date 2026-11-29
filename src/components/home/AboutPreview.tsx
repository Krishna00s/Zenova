import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { BRAND_CONFIG } from '@/config/brand';
import { ArrowUpRight } from 'lucide-react';

export const AboutPreview: React.FC = () => {
  return (
    <section
      aria-labelledby="about-preview-heading"
      className="w-full bg-stone/60 text-ink py-20 sm:py-28 border-t border-ink/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-forest font-medium">
            07 / About Zenova
          </p>
          <h2
            id="about-preview-heading"
            className="text-4xl sm:text-5xl font-editorial font-semibold tracking-tight leading-[1.08]"
          >
            Honest work. <br />
            <span className="italic font-normal text-forest">Built to last.</span>
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <p className="font-editorial text-2xl sm:text-3xl leading-snug text-ink">
            &ldquo;{BRAND_CONFIG.philosophy.summary}&rdquo;
          </p>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
            Zenova Enterprises is an early-stage digital creative and growth studio based in Ranchi, India. We work directly with business owners—no middle layers, no inflated claims, and no projects accepted outside what we can genuinely deliver well.
          </p>
          <div className="pt-2">
            <Link
              href={ROUTES.ABOUT}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
            >
              <span>Read our story and principles</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
