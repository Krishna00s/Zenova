'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { LaptopShell } from '@/components/ui/DeviceShells';
import { ProjectPicture } from '@/components/ui/ProjectPicture';
import { ArrowUpRight } from 'lucide-react';

interface WalkthroughStep {
  id: string;
  num: string;
  title: string;
  caption: string;
  desktopImg: string;
  mediumImg: string;
  alt: string;
}

const STEPS: WalkthroughStep[] = [
  {
    id: 'discover',
    num: '01',
    title: 'First impression',
    caption: 'Visitors land on Amrit Palace and immediately know it is a hotel, restaurant, and wedding venue.',
    desktopImg: '/projects/amrit-palace/desktop.webp',
    mediumImg: '/projects/amrit-palace/desktop-md.webp',
    alt: 'Amrit Palace homepage showing hotel building and booking call to action',
  },
  {
    id: 'offer',
    num: '02',
    title: 'Rooms & dining',
    caption: 'They look at AC rooms, dining and catering options, and event spaces in plain photos.',
    desktopImg: '/projects/amrit-palace/experiences.webp',
    mediumImg: '/projects/amrit-palace/experiences-md.webp',
    alt: 'Amrit Palace accommodation room and dining hall cards',
  },
  {
    id: 'enquire',
    num: '03',
    title: 'Call or WhatsApp',
    caption: 'Once ready, they tap straight to call or message on WhatsApp to ask about dates.',
    desktopImg: '/projects/amrit-palace/enquiry.webp',
    mediumImg: '/projects/amrit-palace/enquiry-md.webp',
    alt: 'Amrit Palace Plan Your Stay section showing direct Call and WhatsApp buttons',
  },
];

export const WebsiteWalkthroughScene: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(0);
  const current = STEPS[stepIdx] || STEPS[0];

  return (
    <section
      aria-labelledby="walkthrough-heading"
      className="w-full bg-ivory text-ink py-20 sm:py-28 lg:py-32 border-t border-ink/12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left Plain-English Explanation & Steps (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <h2
            id="walkthrough-heading"
            className="font-editorial text-[clamp(2.5rem,4.8vw,4.4rem)] tracking-[-0.02em] leading-[1.0] text-ink"
          >
            Let customers see what you offer <span className="italic text-forest">before they visit.</span>
          </h2>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            See how a visitor explores Amrit Palace — a real hotel website we built — before picking up the phone.
          </p>

          {/* 3-Step Journey Controls */}
          <div role="tablist" aria-label="Amrit Palace customer steps" className="space-y-2.5 pt-1">
            {STEPS.map((st, idx) => {
              const active = idx === stepIdx;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStepIdx(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer min-h-[44px] ${
                    active
                      ? 'bg-forest text-ivory border-forest shadow-md'
                      : 'bg-stone/70 text-ink border-ink/12 hover:border-forest/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`text-xs font-bold ${active ? 'text-sage' : 'text-forest'}`}>
                      {st.num}
                    </span>
                    <span className="font-sans text-sm sm:text-base font-semibold">
                      {st.title}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 leading-relaxed ${active ? 'text-ivory/85' : 'text-ink-muted'}`}>
                    {st.caption}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href="https://amrit-palace-pi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
            >
              <span>Open live Amrit Palace site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href={ROUTES.WORK.CASE_STUDY('amrit-palace')}
              prefetch={false}
              className="text-xs font-medium text-ink-muted hover:text-ink transition-colors"
            >
              Project details →
            </Link>
          </div>
        </div>

        {/* Right Large Real Website Device Stage (7 cols) */}
        <div className="lg:col-span-7">
          <LaptopShell sublabel="amrit-palace-pi.vercel.app">
            <div key={current.id} className="w-full h-full zenova-exhibit-enter">
              <ProjectPicture
                desktopSrc={current.desktopImg}
                mediumSrc={current.mediumImg}
                alt={current.alt}
                priority={stepIdx > 0}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </LaptopShell>
        </div>
      </div>
    </section>
  );
};
