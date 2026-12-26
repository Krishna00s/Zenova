import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES_LIST } from '@/config/services';
import { ROUTES } from '@/constants/routes';
import { DirectContactSection } from '@/components/home/DirectContactSection';
import { TabletShell, PhoneShell } from '@/components/ui/DeviceShells';
import { CampaignPicture } from '@/components/ui/CampaignPicture';
import { ArrowUpRight, MapPin, Phone, Globe, Search, TrendingUp, RefreshCw } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Business-first digital solutions across websites, search discovery, video content, social media, advertising, and creator collaborations.',
  alternates: { canonical: '/services/' },
  openGraph: {
    title: 'Services | Zenova Enterprises',
    description:
      'Business-first digital solutions across websites, search discovery, video content, social media, advertising, and creator collaborations.',
    url: '/services/',
  },
};

const PUBLIC_CAPABILITY_LABELS: Record<string, string> = {
  'web-development': 'Websites',
  'video-editing': 'Video & Content',
  'ad-creation': 'Creative Design',
  'paid-promotions': 'Paid Advertising',
  'social-media': 'Social Media',
  'digital-marketing': 'Digital Marketing',
  'influencer-marketing': 'Influencer Marketing',
};

export default function ServicesPage() {
  return (
    <main className="w-full bg-ivory text-ink pt-28 sm:pt-36">
      {/* Header */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 sm:pb-20 border-b border-ink/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              What We Do
            </p>
            <h1 className="font-editorial text-[clamp(2.75rem,6vw,5.25rem)] tracking-[-0.02em] leading-[0.98]">
              Solutions built around <br />
              <span className="italic text-forest">what your business needs.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Getting found online takes more than one piece. We handle your website, Google presence, videos, social media, and ads together so customers actually reach out.
            </p>
            <a
              href="#all-services"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-forest font-semibold border-b border-forest pb-0.5 hover:opacity-75 transition-opacity"
            >
              <span>All 7 services</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 01 / Get Discovered — Customer Search & Profile Visual */}
      <section className="w-full bg-forest-deep text-ivory py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-sage font-medium">
              01 / Get Discovered
            </p>
            <h2 className="font-sans font-semibold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.06]">
              Show up clearly when people search.
            </h2>
            <p className="text-sm sm:text-base text-ivory/75 leading-relaxed">
              Up-to-date Google Business details, clear website pages, and local search setup help nearby customers find you and message or call right away.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={ROUTES.SERVICES.DIGITAL_MARKETING}
                prefetch={false}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-ivory text-forest-deep text-xs font-semibold hover:bg-stone transition-colors min-h-[44px]"
              >
                <span>Digital Marketing</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={ROUTES.SERVICES.WEB_DEV}
                prefetch={false}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-ivory/25 text-ivory text-xs font-medium hover:border-ivory transition-colors min-h-[44px]"
              >
                <span>Websites</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#101813] border border-ivory/15 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="rounded-full bg-ivory text-ink px-4 py-2.5 flex items-center gap-3 text-sm font-medium">
              <Search className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
              <span>Customer searches nearby business category</span>
              <span className="ml-auto text-[11px] text-ink-muted hidden sm:inline">
                Illustrative customer search
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="sm:col-span-7 bg-ivory text-ink rounded-xl p-5 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.14em] text-forest font-semibold">
                  Illustrative Business Listing
                </p>
                <p className="font-editorial text-2xl text-ink">Clear Local Listing</p>
                <p className="text-xs text-ink-muted">
                  Accurate category, hours, website link, and map directions visible before opening.
                </p>
              </div>
              <div className="sm:col-span-5 bg-forest rounded-xl p-5 flex flex-col justify-between text-xs text-ivory space-y-2">
                <span className="inline-flex items-center gap-2"><Globe className="w-3.5 h-3.5 text-sage" /> Website attached</span>
                <span className="inline-flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-sage" /> Call &amp; WhatsApp</span>
                <span className="inline-flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-sage" /> Map directions</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / Make a Stronger Impression */}
      <section className="w-full bg-ivory py-20 sm:py-24 border-b border-ink/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <TabletShell label="Amrit Palace — Hospitality">
              <img
                src="/projects/amrit-palace/desktop-md.webp"
                alt="Amrit Palace hospitality website built by Zenova"
                width={800}
                height={500}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </TabletShell>
            <div className="sm:mt-8">
              <TabletShell label="ARDAN Renovation — Interiors">
                <img
                  src="/projects/ardan-renovations/desktop-md.webp"
                  alt="ARDAN Renovation architectural website demonstration"
                  width={800}
                  height={500}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </TabletShell>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              02 / Make a Stronger Impression
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.03]">
              Look as trustworthy online <span className="italic text-forest">as you are in person.</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              People judge the quality of a business within seconds of opening its website. Intentional typography, structured pages, and responsive mobile layouts earn immediate confidence.
            </p>
            <div className="flex flex-wrap gap-5 pt-2">
              <Link
                href={ROUTES.SERVICES.WEB_DEV}
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-forest font-semibold border-b border-forest pb-0.5"
              >
                <span>Websites</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={ROUTES.WORK.ROOT}
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-muted font-semibold hover:text-forest transition-colors"
              >
                <span>See live work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 03 & 04 / Get Noticed & Stay Recognizable — Customer-Facing Campaign Concepts */}
      <section className="w-full bg-stone py-20 sm:py-24 border-b border-ink/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              03 &amp; 04 / Get Noticed &amp; Stay Recognizable
            </p>
            <h2 className="font-sans font-semibold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
              Feed content, ads, and creators with <span className="text-forest">one clear voice.</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Reels, social posts, paid creative, and relevant local creator collaborations work together so customers start recognizing your name wherever they scroll.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link href={ROUTES.SERVICES.VIDEO_EDITING} prefetch={false} className="px-4 py-2 rounded-full bg-forest text-ivory text-xs font-medium">
                Video &amp; Content
              </Link>
              <Link href={ROUTES.SERVICES.AD_CREATION} prefetch={false} className="px-4 py-2 rounded-full border border-ink/20 text-ink text-xs font-medium hover:border-forest">
                Creative Design
              </Link>
              <Link href={ROUTES.SERVICES.SOCIAL_MEDIA} prefetch={false} className="px-4 py-2 rounded-full border border-ink/20 text-ink text-xs font-medium hover:border-forest">
                Social Media
              </Link>
              <Link href={ROUTES.SERVICES.INFLUENCER_MARKETING} prefetch={false} className="px-4 py-2 rounded-full border border-ink/20 text-ink text-xs font-medium hover:border-forest">
                Influencer Marketing
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5 max-w-[240px] mx-auto w-full">
              <PhoneShell>
                <div className="relative aspect-[9/14] overflow-hidden bg-forest-deep text-ivory">
                  <CampaignPicture
                    src="/campaign/cedar-and-roast/creator-tasting.webp"
                    alt="Illustrative social feed content frame"
                    width={896}
                    height={1200}
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 space-y-1">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-sage block">
                      Illustrative feed concept
                    </span>
                    <p className="font-editorial text-2xl leading-tight">
                      Weekend coffee stop.
                    </p>
                  </div>
                </div>
              </PhoneShell>
            </div>

            <div className="sm:col-span-7 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-ink/15 aspect-[16/10] bg-forest">
                <CampaignPicture
                  src="/campaign/cedar-and-roast/packaging-identity.webp"
                  alt="Coordinated Cedar & Roast packaging and campaign concept"
                  width={1080}
                  height={806}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                Same colors, photos, and clear message across Instagram, ads, and packaging so everything people see builds trust in one recognizable brand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 & 06 / Make Action Easy & Keep Improving */}
      <section className="w-full bg-mineral py-16 sm:py-24 border-b border-ink/12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="bg-ivory rounded-2xl border border-ink/12 p-7 sm:p-9 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-forest font-semibold">
              05 / Make Action Easy
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-ink">
              Clear paths to explore, enquire, or buy.
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Real implementations showing product discovery, hospital service lookup, and direct WhatsApp booking without confusion:
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold">
              <Link href={ROUTES.WORK.CASE_STUDY('arogya-path')} prefetch={false} className="text-forest hover:underline">
                Arogya Path (Wellness Store) →
              </Link>
              <Link href={ROUTES.WORK.CASE_STUDY('janta-hospital')} prefetch={false} className="text-forest hover:underline">
                Janta Hospital (Directory &amp; Care) →
              </Link>
              <Link href={ROUTES.WORK.CASE_STUDY('amrit-palace')} prefetch={false} className="text-forest hover:underline">
                Amrit Palace (Booking) →
              </Link>
            </div>
          </article>

          <article className="bg-forest text-ivory rounded-2xl p-7 sm:p-9 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-sage font-semibold">
              06 / Keep Improving
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-ivory">
              Ongoing management and refinement.
            </h2>
            <div className="grid grid-cols-3 gap-3 pt-1 text-xs">
              <div className="bg-forest-deep/80 border border-ivory/15 rounded-xl p-3 space-y-1">
                <RefreshCw className="w-4 h-4 text-sage" aria-hidden="true" />
                <span className="font-semibold block">Publish</span>
              </div>
              <div className="bg-forest-deep/80 border border-ivory/15 rounded-xl p-3 space-y-1">
                <TrendingUp className="w-4 h-4 text-sage" aria-hidden="true" />
                <span className="font-semibold block">Review</span>
              </div>
              <div className="bg-forest-deep/80 border border-ivory/15 rounded-xl p-3 space-y-1">
                <Globe className="w-4 h-4 text-sage" aria-hidden="true" />
                <span className="font-semibold block">Refine</span>
              </div>
            </div>
            <p className="text-sm text-ivory/80 leading-relaxed">
              When we manage things monthly, we keep your posts going out regularly, check your ad budgets, and improve what brings enquiries.
            </p>
          </article>
        </div>
      </section>

      {/* Compact Seven Services Directory */}
      <section id="all-services" className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-ink/12">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              Our 7 Services
            </p>
            <h2 className="font-sans font-semibold text-3xl sm:text-5xl tracking-[-0.03em]">
              Pick what your business needs.
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md">
            Start with one service on its own, or let us handle everything together.
          </p>
        </div>

        <div className="divide-y divide-ink/12">
          {SERVICES_LIST.map((service) => {
            const publicName = PUBLIC_CAPABILITY_LABELS[service.slug] || service.title;
            return (
              <article
                key={service.id}
                id={service.slug}
                className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-4 space-y-1">
                  <span className="text-xs text-forest font-semibold">
                    {service.order} / {service.category}
                  </span>
                  <h3 className="font-sans text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                    <Link href={service.route} prefetch={false} className="hover:text-forest transition-colors">
                      {publicName}
                    </Link>
                  </h3>
                </div>

                <p className="lg:col-span-5 text-sm text-ink-muted leading-relaxed">
                  {service.tagline}
                </p>

                <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-3">
                  <Link
                    href={service.route}
                    prefetch={false}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest text-ivory text-xs font-medium hover:bg-forest-deep transition-colors min-h-[44px]"
                  >
                    <span>See how it works</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={service.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-ink/20 text-ink text-xs font-medium hover:border-forest hover:text-forest transition-colors min-h-[44px]"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <DirectContactSection />
    </main>
  );
}
