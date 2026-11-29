import React from 'react';
import Link from 'next/link';
import { FEATURED_PROJECTS } from '@/config/projects';
import { ROUTES } from '@/constants/routes';
import { ProjectPicture } from '@/components/ui/ProjectPicture';
import { EditorialChapterMotion } from '@/components/motion/MotionPrimitives';
import { ArrowUpRight } from 'lucide-react';

export const SelectedWork: React.FC = () => {
  const [p1, p2, p3, p4, p5] = FEATURED_PROJECTS;

  return (
    <EditorialChapterMotion enableDesktopParallax>
      <section
        aria-labelledby="selected-work-heading"
        className="w-full bg-stone/60 text-ink py-20 sm:py-28 border-t border-ink/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20 sm:space-y-28">
          {/* Section Header */}
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-forest font-medium">
              03 / Selected Work
            </p>
            <h2
              id="selected-work-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-semibold tracking-tight leading-[1.05] text-ink"
            >
              Real websites, <br />
              <span className="italic font-normal text-forest">live in production.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href={ROUTES.WORK.ROOT}
              prefetch={false}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink/20 bg-ivory text-xs font-medium text-ink hover:border-forest hover:bg-forest hover:text-ivory transition-colors"
            >
              <span>View all 10 projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
            </div>
            <div data-swiss-rule className="h-px w-full bg-ink/15" />
          </div>

        {/* 01 — Amrit Palace: Wide Editorial Split + Offset Mobile */}
        {p1 && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 relative">
              <div
                data-swiss-mask
                className="swiss-image-frame border border-ink/15 bg-ivory overflow-hidden aspect-[16/10]"
              >
                <ProjectPicture
                  desktopSrc={p1.desktopPreview}
                  mediumSrc={p1.desktopMedium}
                  alt={`${p1.title} desktop website`}
                />
              </div>
              <div
                data-desktop-parallax
                className="hidden sm:block absolute -bottom-6 right-6 w-36 lg:w-44 border-4 border-ivory bg-ink shadow-xl aspect-[9/18] overflow-hidden"
              >
                <img
                  src={p1.mobilePreview}
                  alt={`${p1.title} mobile layout`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5 lg:pl-4">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                <span className="text-forest font-medium">01</span>
                <span>/</span>
                <span>{p1.category}</span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                {p1.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {p1.shortDescription}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {p1.projectType}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={p1.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
                >
                  <span>View website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href={ROUTES.WORK.CASE_STUDY(p1.slug)}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
                >
                  Project details
                </Link>
              </div>
            </div>
          </article>
        )}

        {/* 02 & 03 — Asymmetric Two-Column Pairing (Arogya Path + ARDAN Renovation) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pt-6 border-t border-ink/12">
          {p2 && (
            <article className="group lg:col-span-6 space-y-6">
              <div
                data-swiss-mask
                className="swiss-image-frame border border-ink/15 bg-ivory overflow-hidden aspect-[16/10]"
              >
                <ProjectPicture
                  desktopSrc={p2.desktopPreview}
                  mediumSrc={p2.desktopMedium}
                  alt={`${p2.title} desktop website`}
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  <span>
                    <strong className="text-forest font-medium">02</strong> / {p2.category}
                  </span>
                  <span>{p2.projectType}</span>
                </div>
                <h3 className="font-editorial text-3xl font-semibold text-ink tracking-tight">
                  {p2.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed max-w-lg">
                  {p2.shortDescription}
                </p>
                <div className="pt-1 flex items-center gap-5">
                  <a
                    href={p2.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
                  >
                    <span>View website</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link
                    href={ROUTES.WORK.CASE_STUDY(p2.slug)}
                    className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
                  >
                    Project details
                  </Link>
                </div>
              </div>
            </article>
          )}

          {p3 && (
            <article className="group lg:col-span-6 space-y-6 lg:mt-16">
              <div
                data-swiss-mask
                className="swiss-image-frame border border-ink/15 bg-ivory overflow-hidden aspect-[16/10]"
              >
                <ProjectPicture
                  desktopSrc={p3.desktopPreview}
                  mediumSrc={p3.desktopMedium}
                  alt={`${p3.title} desktop website`}
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  <span>
                    <strong className="text-forest font-medium">03</strong> / {p3.category}
                  </span>
                  <span>{p3.projectType}</span>
                </div>
                <h3 className="font-editorial text-3xl font-semibold text-ink tracking-tight">
                  {p3.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed max-w-lg">
                  {p3.shortDescription}
                </p>
                <div className="pt-1 flex items-center gap-5">
                  <a
                    href={p3.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
                  >
                    <span>View website</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link
                    href={ROUTES.WORK.CASE_STUDY(p3.slug)}
                    className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
                  >
                    Project details
                  </Link>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* 04 — Royal Fitness Gym: Inverted Forest Framing */}
        {p4 && (
          <article className="bg-forest text-ivory p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-sage">
                <span>04</span>
                <span>/</span>
                <span>{p4.category}</span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight text-ivory">
                {p4.title}
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed">
                {p4.shortDescription}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-sage">
                {p4.projectType}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={p4.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory border-b border-sage pb-0.5 hover:text-sage transition-colors"
                >
                  <span>View website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href={ROUTES.WORK.CASE_STUDY(p4.slug)}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-ivory/70 hover:text-ivory transition-colors"
                >
                  Project details
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
              <div
                data-swiss-mask
                className="swiss-image-frame sm:col-span-3 border border-ivory/15 overflow-hidden aspect-[16/10]"
              >
                <ProjectPicture
                  desktopSrc={p4.desktopPreview}
                  mediumSrc={p4.desktopMedium}
                  alt={`${p4.title} desktop website`}
                />
              </div>
              <div className="hidden sm:block sm:col-span-1 border border-ivory/15 overflow-hidden aspect-[9/18]">
                <img
                  src={p4.mobilePreview}
                  alt={`${p4.title} mobile layout`}
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </article>
        )}

        {/* 05 — Janta Hospital: Clean Editorial Index + Preview */}
        {p5 && (
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-6 border-t border-ink/12">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                <span className="text-forest font-medium">05</span>
                <span>/</span>
                <span>{p5.category}</span>
              </div>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                {p5.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {p5.shortDescription}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {p5.projectType}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={p5.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
                >
                  <span>View website</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href={ROUTES.WORK.CASE_STUDY(p5.slug)}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-ink-muted hover:text-ink transition-colors"
                >
                  Project details
                </Link>
              </div>
            </div>

            <div
              data-swiss-mask
              className="swiss-image-frame lg:col-span-7 border border-ink/15 bg-ivory overflow-hidden aspect-[16/10]"
            >
              <ProjectPicture
                desktopSrc={p5.desktopPreview}
                mediumSrc={p5.desktopMedium}
                alt={`${p5.title} desktop website`}
              />
            </div>
          </article>
        )}
      </div>
    </section>
    </EditorialChapterMotion>
  );
};
