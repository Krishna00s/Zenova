import React from 'react';
import type { Metadata } from 'next';
import { CONTACT_CONFIG, getWhatsAppUrl, getMailtoUrl } from '@/config/contact';
import { ArrowUpRight, MessageSquare, Phone, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Zenova Enterprises directly on WhatsApp, by phone, or by email to discuss your business.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    title: 'Contact | Zenova Enterprises',
    description:
      'Contact Zenova Enterprises directly on WhatsApp, by phone, or by email to discuss your business.',
    url: '/contact/',
  },
};

export default function ContactPage() {
  return (
    <main className="w-full bg-ivory text-ink pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14 sm:space-y-20">
        {/* Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-ink/12 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
              Contact Zenova
            </p>
            <h1 className="font-editorial text-[clamp(2.75rem,6vw,5.25rem)] tracking-[-0.02em] leading-[0.98]">
              Let&apos;s talk about <br />
              <span className="italic text-forest">your business.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Reach us directly on WhatsApp, by phone, or by email. Tell us about your business and what you want to achieve.
            </p>
          </div>
        </header>

        {/* Primary Contact Channels */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-ink/12 border-t border-b border-ink/12">
            {/* WhatsApp Primary */}
            <a
              href={getWhatsAppUrl("Hi Zenova, I'd like to talk about my business.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group py-8 sm:py-10 flex items-center justify-between gap-4 hover:bg-stone/60 px-4 -mx-4 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-forest text-ivory flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.14em] text-forest font-semibold block">
                    Primary Channel
                  </span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-ink">
                    Chat on WhatsApp
                  </h2>
                  <p className="text-sm text-ink-muted">
                    {CONTACT_CONFIG.phone.display}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-forest shrink-0 swiss-arrow" />
            </a>

            {/* Phone Call */}
            <a
              href={CONTACT_CONFIG.phone.telLink}
              className="group py-8 sm:py-10 flex items-center justify-between gap-4 hover:bg-stone/60 px-4 -mx-4 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-12 h-12 rounded-full border border-ink/20 text-ink flex items-center justify-center shrink-0 group-hover:bg-forest group-hover:text-ivory group-hover:border-forest transition-colors">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-[0.14em] text-ink-muted block">
                    Direct Phone
                  </span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-ink">
                    Give us a call
                  </h2>
                  <p className="text-sm text-ink-muted">
                    {CONTACT_CONFIG.phone.display}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-ink-muted group-hover:text-forest shrink-0 swiss-arrow" />
            </a>

            {/* Email */}
            <a
              href={getMailtoUrl('Business Inquiry — Zenova Enterprises')}
              className="group py-8 sm:py-10 flex items-center justify-between gap-4 hover:bg-stone/60 px-4 -mx-4 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-12 h-12 rounded-full border border-ink/20 text-ink flex items-center justify-center shrink-0 group-hover:bg-forest group-hover:text-ivory group-hover:border-forest transition-colors">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1 min-w-0">
                  <span className="text-xs uppercase tracking-[0.14em] text-ink-muted block">
                    Email
                  </span>
                  <h2 className="font-sans text-2xl sm:text-3xl font-semibold text-ink">
                    Send us an email
                  </h2>
                  <p className="text-sm text-ink-muted break-all">
                    {CONTACT_CONFIG.email.primary}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-ink-muted group-hover:text-forest shrink-0 swiss-arrow" />
            </a>
          </div>

          {/* Direct Scope & Social */}
          <aside className="lg:col-span-5 bg-forest text-ivory p-8 sm:p-10 space-y-8 rounded-2xl">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.18em] text-sage font-semibold">
                Working Together
              </p>
              <p className="font-editorial text-3xl text-ivory">
                Direct conversation, clear scope.
              </p>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Tell us what your business offers, what you want more customers to notice, and whether you need a single project or ongoing monthly help.
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-ivory/15">
              <p className="text-xs uppercase tracking-[0.18em] text-sage font-semibold">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-6">
                <a
                  href={CONTACT_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory hover:text-sage transition-colors"
                >
                  <span>Instagram ({CONTACT_CONFIG.social.instagram.handle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CONTACT_CONFIG.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ivory hover:text-sage transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
