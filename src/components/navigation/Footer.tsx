import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { CONTACT_CONFIG, getWhatsAppUrl, getMailtoUrl } from '@/config/contact';
import { BRAND_CONFIG } from '@/config/brand';
import { ZenovaLogoIcon } from '@/components/ui/ZenovaLogoIcon';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest-deep text-ivory border-t border-ivory/15">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-18 lg:py-20">
        {/* Top Row: Brand & Editorial Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-ivory/12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <ZenovaLogoIcon variant="ivory" size={28} />
              <span className="font-sans font-semibold tracking-[0.16em] text-sm uppercase">
                Zenova Enterprises
              </span>
            </div>

            <p className="font-editorial text-2xl sm:text-3xl leading-snug text-ivory/90 max-w-md">
              {BRAND_CONFIG.philosophy.summary}
            </p>

            <p className="text-xs uppercase tracking-[0.18em] text-sage">
              {BRAND_CONFIG.identity.tagline}
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Explore */}
            <div className="space-y-3.5">
              <h3 className="text-xs uppercase tracking-[0.16em] text-sage font-semibold">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-ivory/80">
                <li>
                  <Link href={ROUTES.HOME} prefetch={false} className="hover:text-ivory transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href={ROUTES.WORK.ROOT} prefetch={false} className="hover:text-ivory transition-colors">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href={ROUTES.SERVICES.ROOT} prefetch={false} className="hover:text-ivory transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href={ROUTES.ABOUT} prefetch={false} className="hover:text-ivory transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href={ROUTES.CONTACT} prefetch={false} className="hover:text-ivory transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct Contact */}
            <div className="space-y-3.5">
              <h3 className="text-xs uppercase tracking-[0.16em] text-sage font-semibold">
                Direct Contact
              </h3>
              <ul className="space-y-2.5 text-sm text-ivory/80">
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ivory transition-colors"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-sage" />
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_CONFIG.phone.telLink}
                    className="hover:text-ivory transition-colors"
                  >
                    {CONTACT_CONFIG.phone.display}
                  </a>
                </li>
                <li>
                  <a
                    href={getMailtoUrl('Project Inquiry — Zenova Enterprises')}
                    className="hover:text-ivory transition-colors break-all"
                  >
                    {CONTACT_CONFIG.email.primary}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social */}
            <div className="space-y-3.5 col-span-2 sm:col-span-1">
              <h3 className="text-xs uppercase tracking-[0.16em] text-sage font-semibold">
                Social
              </h3>
              <ul className="space-y-2.5 text-sm text-ivory/80">
                <li>
                  <a
                    href={CONTACT_CONFIG.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ivory transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-sage" />
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_CONFIG.social.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ivory transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-sage" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/60">
          <p>&copy; {new Date().getFullYear()} Zenova Enterprises. All rights reserved.</p>
          <p className="uppercase tracking-[0.18em]">
            Don&apos;t Compete. Stand Apart.
          </p>
        </div>
      </div>
    </footer>
  );
};
