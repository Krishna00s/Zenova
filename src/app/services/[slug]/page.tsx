import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SERVICES_LIST, getServiceBySlug } from '@/config/services';
import { SERVICE_NARRATIVES, ServiceVisualType } from '@/config/serviceNarratives';
import { PROJECTS } from '@/config/projects';
import { CONTACT_CONFIG, getMailtoUrl } from '@/config/contact';
import { ROUTES } from '@/constants/routes';
import { SITE_CONFIG } from '@/config/site';
import { PhoneShell, TabletShell } from '@/components/ui/DeviceShells';
import { CampaignPicture } from '@/components/ui/CampaignPicture';
import { ArrowLeft, ArrowUpRight, Check, MessageSquare, Phone, Mail, Globe, MapPin } from 'lucide-react';

export function generateStaticParams() {
  return SERVICES_LIST.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.title,
    description: service.tagline,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      title: `${service.title} | Zenova Enterprises`,
      description: service.tagline,
      url: `/services/${service.slug}/`,
    },
  };
}

function ServiceVisualDemo({ visualType, label }: { visualType: ServiceVisualType; label: string }) {
  if (visualType === 'live-websites') {
    const sampleProjects = PROJECTS.slice(0, 3);
    return (
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.16em] text-forest font-semibold">{label}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sampleProjects.map((project) => (
            <Link
              key={project.id}
              href={ROUTES.WORK.CASE_STUDY(project.slug)}
              prefetch={false}
              className="group block border border-ink/15 bg-stone overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden bg-forest-deep">
                <img
                  src={project.desktopMedium}
                  alt={`${project.title} website preview`}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex items-center justify-between bg-ivory border-t border-ink/10">
                <div>
                  <p className="font-sans text-lg font-semibold text-ink">{project.title}</p>
                  <p className="text-xs text-ink-muted">{project.category}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-forest shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (visualType === 'search-profile') {
    return (
      <div className="bg-forest-deep text-ivory rounded-2xl p-6 sm:p-10 space-y-6 border border-ink/15">
        <p className="text-xs uppercase tracking-[0.16em] text-sage font-semibold">{label}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-ivory/5 border border-ivory/15 rounded-xl p-6 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-ivory/60">Disconnected Listing</p>
            <p className="font-sans text-2xl font-semibold text-ivory/85">Missing links &amp; unclear details</p>
            <p className="text-sm text-ivory/65 leading-relaxed">
              Customers searching nearby cannot confirm categories, menu details, or a working website link and leave for another business.
            </p>
          </div>
          <div className="bg-ivory text-ink rounded-xl p-6 space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-forest font-semibold">Connected Presence</p>
            <p className="font-sans text-2xl font-semibold text-ink">Aligned Search, Profile &amp; Website</p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-forest" /> Location Pin</span>
              <span className="inline-flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-forest" /> Clear Website</span>
              <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-forest" /> Direct Action</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'video-craft' || visualType === 'social-rhythm') {
    const imgSrc =
      visualType === 'video-craft'
        ? '/campaign/cedar-and-roast/product-pour-over.webp'
        : '/campaign/cedar-and-roast/creator-tasting.webp';
    const overlayCaption =
      visualType === 'video-craft'
        ? 'Single origin morning pour'
        : 'Consistent weekly feed';

    return (
      <div className="bg-stone border border-ink/15 rounded-2xl p-6 sm:p-10 space-y-6">
        <p className="text-xs uppercase tracking-[0.16em] text-forest font-semibold">{label}</p>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 max-w-[240px] mx-auto w-full">
            <PhoneShell>
              <div className="relative aspect-[9/14] overflow-hidden bg-forest-deep text-ivory">
                <CampaignPicture
                  src={imgSrc}
                  alt={overlayCaption}
                  width={896}
                  height={1200}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none"
                />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 space-y-1">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-sage block">
                    Cedar &amp; Roast Concept
                  </span>
                  <p className="font-editorial text-2xl leading-tight">{overlayCaption}</p>
                </div>
              </div>
            </PhoneShell>
          </div>
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-ivory border border-ink/12 rounded-xl p-5 space-y-1.5">
              <span className="text-xs text-forest font-semibold">01 / Attention &amp; Clarity</span>
              <p className="text-sm text-ink-muted">A strong first 3 seconds with clean captions people can read even on mute.</p>
            </div>
            <div className="bg-ivory border border-ink/12 rounded-xl p-5 space-y-1.5">
              <span className="text-xs text-forest font-semibold">02 / Matching Style</span>
              <p className="text-sm text-ink-muted">Colors and look that match your website and shop so people recognize your brand.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isCreator = visualType === 'creator-fit';
  const conceptImg = isCreator
    ? '/campaign/cedar-and-roast/creator-tasting.webp'
    : '/campaign/cedar-and-roast/packaging-identity.webp';
  const steps = isCreator
    ? ['01 Local Audience Check', '02 Clear Creator Brief', '03 Post Review Before Launch', '04 Coordinated Posting']
    : visualType === 'campaign-pacing'
    ? ['01 Local Area & Audience Setup', '02 Clear Ad Creative', '03 Website / WhatsApp Handoff', '04 Regular Budget & Ad Checks']
    : ['01 Strong Opening Hook', '02 Honest Offer Message', '03 Recognizable Look', '04 Easy Way to Reach You'];

  return (
    <div className="bg-forest text-ivory rounded-2xl p-6 sm:p-10 space-y-6">
      <p className="text-xs uppercase tracking-[0.16em] text-sage font-semibold">{label}</p>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <TabletShell label="Cedar & Roast — Illustrative Concept">
            <CampaignPicture
              src={conceptImg}
              alt={label}
              width={1080}
              height={806}
              className="w-full h-full object-cover"
            />
          </TabletShell>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {steps.map((step) => (
            <div key={step} className="bg-forest-deep/75 border border-ivory/15 rounded-xl p-4">
              <p className="text-sm font-medium text-ivory">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const narrative = SERVICE_NARRATIVES[service.slug];
  const connectedServices = (narrative?.connectedSlugs ?? [])
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.url}/services/` },
      { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE_CONFIG.url}/services/${service.slug}/` },
    ],
  };

  return (
    <main className="w-full bg-ivory text-ink pt-28 sm:pt-36 pb-20 sm:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
        <div>
          <Link
            href={ROUTES.SERVICES.ROOT}
            prefetch={false}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-forest transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all services</span>
          </Link>
        </div>

        {/* Hero */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-ink/12 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-forest font-semibold">
              <span>{service.order}</span>
              <span>/</span>
              <span>{service.category}</span>
            </div>
            <h1 className="font-editorial text-[clamp(2.75rem,6vw,5.25rem)] tracking-[-0.02em] leading-[0.98]">
              {service.title}
            </h1>
            <p className="text-lg sm:text-xl text-ink-muted leading-relaxed max-w-2xl">
              {service.tagline}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <a
              href={service.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-deep transition-colors min-h-[44px]"
            >
              <span>Discuss on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Problem & Business Impact */}
        {narrative && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-ink/12">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
                Why This Matters
              </h2>
              <p className="font-sans text-2xl sm:text-3xl font-semibold text-ink leading-snug">
                Solving what slows customers down.
              </p>
            </div>
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs uppercase tracking-[0.14em] text-ink font-semibold">The Problem</p>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">{narrative.problem}</p>
            </div>
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs uppercase tracking-[0.14em] text-ink font-semibold">Why It Matters</p>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">{narrative.whyItMatters}</p>
            </div>
          </section>
        )}

        {/* Visual Demonstration */}
        {narrative && (
          <section className="space-y-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
                Customer-Facing Solution
              </p>
              <p className="text-base text-ink-muted leading-relaxed">{narrative.solutionSummary}</p>
            </div>
            <ServiceVisualDemo visualType={narrative.visualType} label={narrative.visualLabel} />
          </section>
        )}

        {/* Deliverables & Who It Is For */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6 border-t border-ink/12">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h2 className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
                Overview
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">{service.description}</p>
            </div>

            <div className="space-y-3 pt-6 border-t border-ink/12">
              <h2 className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
                Who It Is For
              </h2>
              <p className="font-sans text-xl sm:text-2xl font-medium leading-snug text-ink">
                {service.whoItIsFor}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 bg-stone/70 border border-ink/12 rounded-2xl p-8 sm:p-10 space-y-6">
            <h2 className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
              What Zenova Delivers
            </h2>
            <ul className="space-y-4">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                  <Check className="w-4 h-4 text-forest shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Works Well With */}
        {connectedServices.length > 0 && (
          <section className="pt-10 border-t border-ink/12 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
              Often Paired With
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {connectedServices.map((rel) => (
                <Link
                  key={rel.id}
                  href={rel.route}
                  prefetch={false}
                  className="group p-6 sm:p-8 rounded-2xl border border-ink/12 bg-stone/50 hover:bg-ivory transition-colors flex items-start justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.14em] text-forest font-semibold">
                      {rel.order} / {rel.category}
                    </span>
                    <h3 className="font-sans text-2xl font-semibold text-ink">{rel.title}</h3>
                    <p className="text-sm text-ink-muted">{rel.tagline}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-forest shrink-0 mt-1 swiss-arrow" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Direct CTA Bar */}
        <section className="bg-forest text-ivory rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-sage font-semibold">
              Start A Conversation
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Need {service.shortTitle.toLowerCase()} for your business?
            </h2>
            <p className="text-sm text-ivory/80 max-w-xl">
              Tell us about your business on WhatsApp, by phone, or by email.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <a
              href={service.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ivory text-forest-deep text-xs font-semibold hover:bg-stone transition-colors min-h-[44px]"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={CONTACT_CONFIG.phone.telLink}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ivory/25 text-ivory text-xs font-medium hover:border-ivory transition-colors min-h-[44px]"
            >
              <Phone className="w-4 h-4" />
              <span>Call</span>
            </a>
            <a
              href={getMailtoUrl(`Inquiry: ${service.title}`)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ivory/25 text-ivory text-xs font-medium hover:border-ivory transition-colors min-h-[44px]"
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
