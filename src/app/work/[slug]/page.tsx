import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PROJECTS, getProjectBySlug } from '@/config/projects';
import { ROUTES } from '@/constants/routes';
import { CONTACT_CONFIG, getMailtoUrl, getWhatsAppUrl } from '@/config/contact';
import { SITE_CONFIG } from '@/config/site';
import { ProjectPicture } from '@/components/ui/ProjectPicture';
import { ArrowLeft, ArrowUpRight, Check, MessageSquare, Phone, Mail } from 'lucide-react';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — ${project.category}`,
    description: project.shortDescription,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      title: `${project.title} | Zenova Enterprises`,
      description: project.shortDescription,
      url: `/work/${project.slug}/`,
      images: [{ url: project.desktopPreview, alt: `${project.title} preview` }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_CONFIG.url}/work/` },
      { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_CONFIG.url}/work/${project.slug}/` },
    ],
  };

  return (
    <main className="w-full bg-ivory text-ink pt-28 sm:pt-36 pb-20 sm:pb-28">
      <link
        rel="preload"
        as="image"
        href={project.desktopMedium}
        media="(max-width: 640px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={project.desktopPreview}
        media="(min-width: 641px)"
        fetchPriority="high"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14 sm:space-y-20">
        {/* Back link */}
        <div>
          <Link
            href={ROUTES.WORK.ROOT}
            prefetch={false}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-forest transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all work</span>
          </Link>
        </div>

        {/* 1-3. Introduction, Business Category, Honest Classification */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-ink/12 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              <span className="text-forest font-semibold">{project.projectType}</span>
              <span>/</span>
              <span>{project.category}</span>
              <span>/</span>
              <span>{project.year}</span>
            </div>

            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl tracking-[-0.02em] leading-[0.98]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              {project.fullDescription}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-deep transition-colors"
            >
              <span>View live website</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* 4 & 7. Large-Scale Desktop Preview + Mobile Experience */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-9 border border-ink/15 bg-stone overflow-hidden aspect-[16/10]">
            <ProjectPicture
              desktopSrc={project.desktopPreview}
              mediumSrc={project.desktopMedium}
              alt={`${project.title} desktop view`}
              priority
            />
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="border border-ink/15 bg-ink overflow-hidden aspect-[9/18] max-w-[260px] mx-auto lg:max-w-none">
              <img
                src={project.mobilePreview}
                alt={`${project.title} mobile experience`}
                width={390}
                height={780}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted text-center">
              Mobile experience (390px)
            </p>
          </div>
        </section>

        {/* 5 & 6. Purpose of Website + Features & Customer Benefits */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-ink/12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-forest font-semibold">
              Purpose &amp; Customer Experience
            </h2>
            <p className="font-editorial text-2xl sm:text-3xl leading-snug text-ink">
              {project.designDirection}
            </p>
            <p className="text-sm text-ink-muted leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <div className="lg:col-span-6 bg-stone/70 border border-ink/12 p-7 sm:p-9 space-y-4">
            <h2 className="text-[11px] uppercase tracking-[0.2em] text-forest font-semibold">
              Key Features &amp; Customer Benefits
            </h2>
            <ul className="space-y-3">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                  <Check className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Related Business Solution */}
        <section className="pt-8 border-t border-ink/12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href={ROUTES.SERVICES.WEB_DEV}
            prefetch={false}
            className="p-6 sm:p-8 border border-ink/12 bg-stone/50 hover:bg-ivory transition-colors flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-forest font-semibold">
                Related Solution
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-ink">Custom Web Development</h3>
              <p className="text-sm text-ink-muted">See how Zenova structures websites around clarity and customer action.</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-forest shrink-0 mt-1" />
          </Link>

          <Link
            href={ROUTES.SERVICES.DIGITAL_MARKETING}
            prefetch={false}
            className="p-6 sm:p-8 border border-ink/12 bg-stone/50 hover:bg-ivory transition-colors flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-forest font-semibold">
                Next Layer
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-ink">Search &amp; Brand Growth</h3>
              <p className="text-sm text-ink-muted">Connect your website with Google Business Profile visibility and consistent outreach.</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-forest shrink-0 mt-1" />
          </Link>
        </section>

        {/* 10. Direct Contact */}
        <section className="bg-forest text-ivory p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-sage font-semibold">
              Start A Conversation
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Want something built for your business?
            </h2>
            <p className="text-sm text-ivory/80">
              Reach out directly on WhatsApp, by phone, or by email to discuss what your business needs.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <a
              href={getWhatsAppUrl(`Hi Zenova, I saw ${project.title} and want to discuss a website for my business.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory text-forest-deep text-xs font-semibold hover:bg-stone transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={CONTACT_CONFIG.phone.telLink}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ivory/25 text-ivory text-xs font-medium hover:border-ivory transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call</span>
            </a>
            <a
              href={getMailtoUrl(`Project Inquiry — ${project.title}`)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ivory/25 text-ivory text-xs font-medium hover:border-ivory transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
