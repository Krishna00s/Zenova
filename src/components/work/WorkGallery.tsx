'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PROJECTS, getProjectBySlug } from '@/config/projects';
import { ROUTES } from '@/constants/routes';
import { ProjectPicture } from '@/components/ui/ProjectPicture';
import { Project } from '@/types/project';
import { ArrowUpRight } from 'lucide-react';

const FILTERS = [
  { id: 'all', label: `All (${PROJECTS.length})` },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'healthcare', label: 'Healthcare & Wellness' },
  { id: 'retail', label: 'Retail' },
  { id: 'architecture', label: 'Contracting & Interiors' },
  { id: 'education', label: 'Education & Fitness' },
] as const;

const ORDERED_ALL_SLUGS = [
  'amrit-palace',
  'arogya-path',
  'ardan-renovations',
  'royal-fitness-gym',
  'aman-communication',
  'janta-hospital',
  'prairie-concrete',
  'manjurmati-school',
  'harmony-dental',
  'lumora-dental',
];

function FullWidthFeatureCard({
  project,
  num,
  theme = 'dark',
}: {
  project: Project;
  num: string;
  theme?: 'dark' | 'mineral';
}) {
  const isDark = theme === 'dark';
  return (
    <article
      className={`group grid grid-cols-1 lg:grid-cols-12 border overflow-hidden ${
        isDark
          ? 'bg-forest-deep text-ivory border-ink/15'
          : 'bg-forest text-ivory border-ink/15'
      }`}
    >
      <Link
        href={ROUTES.WORK.CASE_STUDY(project.slug)}
        prefetch={false}
        className="lg:col-span-7 overflow-hidden aspect-[16/10] bg-forest relative block"
        aria-label={`View details for ${project.title}`}
      >
        <ProjectPicture
          desktopSrc={project.desktopPreview}
          mediumSrc={project.desktopMedium}
          alt={`${project.title} website preview`}
          priority={num === '01'}
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
        />
      </Link>

      <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-sage">
            <span className="font-semibold">
              {num} / {project.category}
            </span>
            <span className="text-ivory/75">{project.projectType}</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl text-ivory tracking-tight">
            <Link href={ROUTES.WORK.CASE_STUDY(project.slug)} prefetch={false}>
              {project.title}
            </Link>
          </h2>

          <p className="font-sans text-sm sm:text-base text-ivory/80 leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-ivory/15">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-ivory text-forest-deep text-xs font-semibold hover:bg-stone transition-colors min-h-[44px]"
          >
            <span>Visit live website</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            href={ROUTES.WORK.CASE_STUDY(project.slug)}
            prefetch={false}
            className="text-xs uppercase tracking-[0.14em] text-sage font-semibold hover:text-ivory transition-colors"
          >
            Project details →
          </Link>
        </div>
      </div>
    </article>
  );
}

function StandardProjectCard({
  project,
  num,
  priority = false,
}: {
  project: Project;
  num: string;
  priority?: boolean;
}) {
  return (
    <article className="group space-y-5">
      <Link
        href={ROUTES.WORK.CASE_STUDY(project.slug)}
        prefetch={false}
        className="block border border-ink/15 bg-stone overflow-hidden aspect-[16/10] relative"
        aria-label={`View details for ${project.title}`}
      >
        <ProjectPicture
          desktopSrc={project.desktopPreview}
          mediumSrc={project.desktopMedium}
          alt={`${project.title} website preview`}
          priority={priority}
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
        />
      </Link>

      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span>
            <strong className="text-forest font-semibold">{num}</strong> / {project.category}
          </span>
          <span>{project.projectType}</span>
        </div>

        <h2 className="font-editorial text-3xl sm:text-4xl text-ink tracking-tight">
          <Link
            href={ROUTES.WORK.CASE_STUDY(project.slug)}
            prefetch={false}
            className="hover:text-forest transition-colors"
          >
            {project.title}
          </Link>
        </h2>

        <p className="font-sans text-sm text-ink-muted leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-6">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest border-b border-forest pb-0.5 hover:opacity-75 transition-opacity min-h-[36px]"
          >
            <span>Visit live website</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <Link
            href={ROUTES.WORK.CASE_STUDY(project.slug)}
            prefetch={false}
            className="text-xs font-medium text-ink-muted hover:text-ink transition-colors"
          >
            Project details →
          </Link>
        </div>
      </div>
    </article>
  );
}

export const WorkGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const allOrdered = ORDERED_ALL_SLUGS.map((slug) => getProjectBySlug(slug)).filter(
    (p): p is Project => Boolean(p)
  );

  const filtered =
    activeFilter === 'all'
      ? allOrdered
      : allOrdered.filter((p) => {
          if (activeFilter === 'hospitality') return p.category.includes('Hospitality');
          if (activeFilter === 'healthcare')
            return (
              p.category.includes('Healthcare') ||
              p.category.includes('Wellness') ||
              p.category.includes('Dental')
            );
          if (activeFilter === 'retail') return p.category.includes('Retail');
          if (activeFilter === 'architecture')
            return p.category.includes('Architecture') || p.category.includes('Contracting');
          if (activeFilter === 'education')
            return p.category.includes('Education') || p.category.includes('Fitness');
          return true;
        });

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by industry"
        className="flex flex-wrap items-center gap-2 sm:gap-3"
      >
        {FILTERS.map((f) => {
          const selected = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer min-h-[40px] ${
                selected
                  ? 'bg-forest text-ivory'
                  : 'bg-stone text-ink-muted hover:text-ink hover:bg-stone/80'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Exact Symmetrical Row 1-6 Exhibition when Viewing All */}
      {activeFilter === 'all' && filtered.length >= 10 ? (
        <div className="space-y-16 sm:space-y-20">
          {/* Row 1: Amrit Palace Full-Width */}
          <FullWidthFeatureCard project={filtered[0]} num="01" theme="dark" />

          {/* Row 2: Arogya Path & ARDAN Renovation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            <StandardProjectCard project={filtered[1]} num="02" />
            <StandardProjectCard project={filtered[2]} num="03" />
          </div>

          {/* Row 3: Royal Fitness Gym & Aman Communication */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            <StandardProjectCard project={filtered[3]} num="04" />
            <StandardProjectCard project={filtered[4]} num="05" />
          </div>

          {/* Row 4: Janta Hospital Contrasting Full-Width */}
          <FullWidthFeatureCard project={filtered[5]} num="06" theme="mineral" />

          {/* Row 5: Prairie Concrete Co. & Manjurmati High School */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            <StandardProjectCard project={filtered[6]} num="07" />
            <StandardProjectCard project={filtered[7]} num="08" />
          </div>

          {/* Row 6: Harmony Dental Care & Lumora Dental */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            <StandardProjectCard project={filtered[8]} num="09" />
            <StandardProjectCard project={filtered[9]} num="10" />
          </div>
        </div>
      ) : filtered.length === 1 ? (
        /* Single-Project Filtered Feature */
        <FullWidthFeatureCard project={filtered[0]} num="01" theme="dark" />
      ) : (
        /* Filtered Dynamic Layout: Odd count promotes first item full-width so rows never leave orphan holes */
        <div className="space-y-14">
          {filtered.length % 2 === 1 && (
            <FullWidthFeatureCard project={filtered[0]} num="01" theme="dark" />
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {(filtered.length % 2 === 1 ? filtered.slice(1) : filtered).map((p, idx) => (
              <StandardProjectCard
                key={p.id}
                project={p}
                num={String(idx + (filtered.length % 2 === 1 ? 2 : 1)).padStart(2, '0')}
                priority={idx === 0 && filtered.length % 2 === 0}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
