import React from 'react';
import type { Metadata } from 'next';
import { WorkGallery } from '@/components/work/WorkGallery';
import { DirectContactSection } from '@/components/home/DirectContactSection';

export const metadata: Metadata = {
  title: 'Selected Work',
  description:
    'Explore live, verified websites built by Zenova across hospitality, healthcare, wellness e-commerce, retail, contracting, and education.',
  alternates: { canonical: '/work/' },
  openGraph: {
    title: 'Selected Work | Zenova Enterprises',
    description:
      'Explore live, verified websites built by Zenova across hospitality, healthcare, wellness e-commerce, retail, contracting, and education.',
    url: '/work/',
  },
};

export default function WorkPage() {
  return (
    <main className="w-full bg-ivory text-ink pt-28 sm:pt-36">
      <link
        rel="preload"
        as="image"
        href="/projects/amrit-palace/desktop-md.webp"
        media="(max-width: 640px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/projects/amrit-palace/desktop.webp"
        media="(min-width: 641px)"
        fetchPriority="high"
      />
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-ink/12">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-forest font-semibold">
              Selected Work Exhibition
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl tracking-[-0.02em] leading-[0.98]">
              Real work. <br />
              <span className="italic text-forest">Built to be seen.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Every website here is deployed and publicly accessible, with clear distinctions between client builds and industry demonstrations. Inspect any project or visit the live site directly.
            </p>
          </div>
        </div>

        <WorkGallery />
      </section>

      <DirectContactSection />
    </main>
  );
}
