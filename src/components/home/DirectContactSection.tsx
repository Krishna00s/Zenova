import React from 'react';
import { CONTACT_CONFIG, getWhatsAppUrl, getMailtoUrl } from '@/config/contact';
import { ArrowUpRight, MessageSquare, Phone, Mail } from 'lucide-react';

export const DirectContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-forest text-ivory py-20 sm:py-28 lg:py-32 border-t border-ivory/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          {/* Editorial Closing Statement */}
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-sage font-medium">
              09 / Next Step
            </p>
            <h2
              id="contact-heading"
              className="font-editorial text-[clamp(2.5rem,5.4vw,5.25rem)] tracking-[-0.02em] leading-[0.98] text-ivory"
            >
              You&apos;ve built the business. <br />
              <span className="italic text-sage">Now let&apos;s build the brand.</span>
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed max-w-xl">
              Tell us about your business and what you want to achieve.
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <a
              href={getWhatsAppUrl("Hi Zenova, I've built my business and want to discuss building its online presence.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group swiss-press inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-ivory text-forest-deep text-sm font-semibold hover:bg-stone transition-colors min-h-[48px]"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 swiss-arrow" />
            </a>
          </div>
        </div>

        {/* Three Direct Human Channels (Manrope Functional Labels) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-ivory/15 pt-10">
          {/* 1. Chat on WhatsApp */}
          <a
            href={getWhatsAppUrl("Hi Zenova, I've built my business and want to discuss building its online presence.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group swiss-press rounded-2xl bg-forest-deep/75 border border-ivory/15 hover:border-sage p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-full bg-ivory text-forest-deep flex items-center justify-center">
                <MessageSquare className="w-5 h-5" aria-hidden="true" />
              </span>
              <ArrowUpRight className="w-5 h-5 text-sage swiss-arrow" />
            </div>
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-[0.14em] text-sage font-medium block">
                Primary Channel
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-semibold text-ivory">
                Chat on WhatsApp
              </h3>
              <p className="text-sm text-ivory/75">{CONTACT_CONFIG.phone.display}</p>
            </div>
          </a>

          {/* 2. Give us a call */}
          <a
            href={CONTACT_CONFIG.phone.telLink}
            className="group swiss-press rounded-2xl bg-forest-deep/75 border border-ivory/15 hover:border-sage p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-full border border-ivory/25 text-ivory flex items-center justify-center group-hover:bg-ivory group-hover:text-forest-deep transition-colors">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </span>
              <ArrowUpRight className="w-5 h-5 text-sage swiss-arrow" />
            </div>
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-[0.14em] text-sage font-medium block">
                Direct Phone
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-semibold text-ivory">
                Give us a call
              </h3>
              <p className="text-sm text-ivory/75">{CONTACT_CONFIG.phone.display}</p>
            </div>
          </a>

          {/* 3. Send us an email */}
          <a
            href={getMailtoUrl('Project Inquiry — Zenova Enterprises')}
            className="group swiss-press rounded-2xl bg-forest-deep/75 border border-ivory/15 hover:border-sage p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-full border border-ivory/25 text-ivory flex items-center justify-center group-hover:bg-ivory group-hover:text-forest-deep transition-colors">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </span>
              <ArrowUpRight className="w-5 h-5 text-sage swiss-arrow" />
            </div>
            <div className="space-y-1 min-w-0">
              <span className="text-xs uppercase tracking-[0.14em] text-sage font-medium block">
                Email
              </span>
              <h3 className="font-sans text-xl sm:text-2xl font-semibold text-ivory">
                Send us an email
              </h3>
              <p className="text-sm text-ivory/75 truncate">{CONTACT_CONFIG.email.primary}</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
