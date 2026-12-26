import React from 'react';
import { CONTACT_CONFIG, getWhatsAppUrl, getMailtoUrl } from '@/config/contact';
import { ArrowUpRight, MessageSquare, Phone, Mail } from 'lucide-react';

export const DirectContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-forest text-ivory py-24 sm:py-32 lg:py-36 border-t border-ivory/12"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        <div className="max-w-4xl space-y-4">
          <h2
            id="contact-heading"
            className="font-editorial text-[clamp(2.85rem,6.5vw,6rem)] tracking-[-0.025em] leading-[0.96] text-ivory"
          >
            You&apos;ve built the business. <br />
            <span className="italic text-sage">Now let&apos;s build the brand.</span>
          </h2>
          <p className="text-base sm:text-lg text-ivory/80 max-w-xl">
            Tell us what your business needs. You can message us on WhatsApp, call us, or send an email.
          </p>
        </div>

        {/* Clean Uncluttered Direct Action Rows */}
        <div className="divide-y divide-ivory/15 border-t border-b border-ivory/15">
          <a
            href={getWhatsAppUrl("Hi Zenova, I'd like to talk about helping my business get more customers online.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group py-6 sm:py-8 flex items-center justify-between gap-4 hover:bg-ivory/[0.04] px-3 -mx-3 transition-colors min-h-[68px]"
          >
            <div className="flex items-center gap-4 sm:gap-6">
              <MessageSquare className="w-5 h-5 text-sage shrink-0" aria-hidden="true" />
              <span className="font-sans text-xl sm:text-3xl font-semibold text-ivory">
                Chat on WhatsApp
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm sm:text-base text-sage">
              <span className="hidden sm:inline">{CONTACT_CONFIG.phone.display}</span>
              <ArrowUpRight className="w-5 h-5 text-ivory swiss-arrow" />
            </div>
          </a>

          <a
            href={CONTACT_CONFIG.phone.telLink}
            className="group py-6 sm:py-8 flex items-center justify-between gap-4 hover:bg-ivory/[0.04] px-3 -mx-3 transition-colors min-h-[68px]"
          >
            <div className="flex items-center gap-4 sm:gap-6">
              <Phone className="w-5 h-5 text-sage shrink-0" aria-hidden="true" />
              <span className="font-sans text-xl sm:text-3xl font-semibold text-ivory">
                Give us a call
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm sm:text-base text-sage">
              <span className="hidden sm:inline">{CONTACT_CONFIG.phone.display}</span>
              <ArrowUpRight className="w-5 h-5 text-ivory swiss-arrow" />
            </div>
          </a>

          <a
            href={getMailtoUrl('Business Inquiry — Zenova Enterprises')}
            className="group py-6 sm:py-8 flex items-center justify-between gap-4 hover:bg-ivory/[0.04] px-3 -mx-3 transition-colors min-h-[68px]"
          >
            <div className="flex items-center gap-4 sm:gap-6 min-w-0">
              <Mail className="w-5 h-5 text-sage shrink-0" aria-hidden="true" />
              <span className="font-sans text-xl sm:text-3xl font-semibold text-ivory truncate">
                Send us an email
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm sm:text-base text-sage shrink-0">
              <span className="hidden sm:inline">{CONTACT_CONFIG.email.primary}</span>
              <ArrowUpRight className="w-5 h-5 text-ivory swiss-arrow" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
