import React from 'react';
import Link from 'next/link';
import { SERVICES_LIST } from '@/config/services';
import { ROUTES } from '@/constants/routes';
import { EditorialChapterMotion } from '@/components/motion/MotionPrimitives';
import { ArrowUpRight } from 'lucide-react';

export const ServicesIndex: React.FC = () => {
  return (
    <EditorialChapterMotion>
      <section
        aria-labelledby="services-heading"
        className="w-full bg-ivory text-ink py-20 sm:py-28 border-t border-ink/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 sm:pb-16 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-forest font-medium">
              02 / What We Do
            </p>
            <h2
              id="services-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-semibold tracking-tight leading-[1.05] text-ink"
            >
              Seven ways we help <br />
              <span className="italic font-normal text-forest">businesses stand apart.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-md lg:text-right">
              Practical digital craft across web, video, creative, and growth. Select any discipline to explore deliverables.
            </p>
            <Link
              href={ROUTES.SERVICES.ROOT}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-forest font-medium hover:underline"
            >
              <span>All Services Overview</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
        <div data-swiss-rule className="h-px w-full bg-ink/15" />

        {/* Typographic Index List */}
        <div className="divide-y divide-ink/12">
          {SERVICES_LIST.map((service) => (
            <Link
              key={service.id}
              href={service.route}
              prefetch={false}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 sm:py-8 items-baseline transition-colors border-l-2 border-transparent hover:border-forest focus-visible:border-forest hover:bg-stone/70 px-3 sm:px-5 -mx-3 sm:-mx-5"
            >
              <div className="md:col-span-1 flex items-center justify-between md:block">
                <span className="font-mono text-xs text-ink-muted tracking-widest">
                  {service.order}
                </span>
                <span className="md:hidden font-mono text-[10px] uppercase tracking-[0.16em] text-forest">
                  {service.category}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-ink group-hover:text-forest transition-colors tracking-tight">
                  {service.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm text-ink-muted leading-relaxed">
                  {service.tagline}
                </p>
              </div>

              <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-4 pt-1 md:pt-0">
                <span className="hidden md:inline-block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  {service.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-forest">
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5 swiss-arrow" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
    </EditorialChapterMotion>
  );
};
