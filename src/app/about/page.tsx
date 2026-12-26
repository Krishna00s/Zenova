import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/brand';
import { ROUTES } from '@/constants/routes';
import { ProcessSection } from '@/components/home/ProcessSection';
import { DirectContactSection } from '@/components/home/DirectContactSection';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About',
  description:
    'We started Zenova because good businesses deserve to be seen. Creative and technical work brought together with direct human collaboration.',
  alternates: { canonical: '/about/' },
  openGraph: {
    title: 'About | Zenova Enterprises',
    description:
      'We started Zenova because good businesses deserve to be seen. Creative and technical work brought together with direct human collaboration.',
    url: '/about/',
  },
};

export default function AboutPage() {
  return (
    <main className="w-full bg-ivory text-ink pt-28 sm:pt-36">
      {/* Expressive Typographic Opening */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 border-b border-ink/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-9 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              About Zenova Enterprises
            </p>
            <h1 className="font-editorial text-[clamp(2.75rem,6vw,5.5rem)] tracking-[-0.02em] leading-[0.98]">
              We started Zenova because <br />
              <span className="italic text-forest">good businesses deserve to be seen.</span>
            </h1>
          </div>
          <div className="lg:col-span-3">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {BRAND_CONFIG.philosophy.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Human Company Story */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
            Why We Exist
          </p>
          <h2 className="font-sans font-semibold text-3xl sm:text-4xl tracking-[-0.025em] leading-[1.08] text-ink">
            We bring the creative and technical work together, so business owners don&apos;t have to manage everything separately.
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-6 text-base text-ink-muted leading-relaxed max-w-2xl">
          <p>
            Many business owners build something genuinely valuable, then struggle to explain it online because their website, search listing, videos, and social pages were made at different times by different people.
          </p>
          <p>
            When you work with Zenova, you talk directly with the people building your website, creating your videos, and helping customers find you — with clear conversation and honest work.
          </p>
          <div className="pt-4 flex flex-wrap gap-6">
            <Link
              href={ROUTES.WORK.ROOT}
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
            >
              <span>See our real work</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href={ROUTES.SERVICES.ROOT}
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-forest transition-colors"
            >
              <span>See all services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Preserved 5-Stage Collaboration Timeline (Moved cleanly from Homepage) */}
      <ProcessSection />

      {/* Four Natural Operating Principles (Editorial List, No Card Grid Clutter) */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-ink/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              What Guides Us
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-tight text-ink">
              Our principles.
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-ink/12 border-t border-b border-ink/12">
            {BRAND_CONFIG.principles.map((p, idx) => (
              <div key={p.title} className="py-6 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                <span className="sm:col-span-1 text-xs font-semibold text-forest">
                  0{idx + 1}
                </span>
                <h3 className="sm:col-span-4 font-sans text-xl font-semibold text-ink">
                  {p.title}
                </h3>
                <p className="sm:col-span-7 text-sm text-ink-muted leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DirectContactSection />
    </main>
  );
}
