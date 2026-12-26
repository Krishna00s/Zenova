'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ROUTES } from '@/constants/routes';
import { getWhatsAppUrl } from '@/config/contact';
import { ZenovaLogoIcon } from '@/components/ui/ZenovaLogoIcon';
import { ArrowUpRight, Calendar, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname() || '/';
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Work', href: ROUTES.WORK.ROOT },
    { label: 'Services', href: ROUTES.SERVICES.ROOT },
    { label: 'About', href: ROUTES.ABOUT },
    { label: 'Contact', href: ROUTES.CONTACT },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isHome
          ? scrolled
            ? 'bg-[#EBECEB]/90 backdrop-blur-md border-b border-black/10'
            : 'bg-transparent border-b border-transparent'
          : scrolled
            ? 'bg-ivory/95 backdrop-blur-md border-b border-ink/12'
            : 'bg-ivory/85 backdrop-blur-xs border-b border-ink/8'
      }`}
    >
      <div className="max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Identity Matching Figma Reference */}
        <Link
          href={ROUTES.HOME}
          prefetch={false}
          className="inline-flex items-center gap-2 text-[#141414] hover:opacity-80 transition-opacity min-h-[44px]"
          aria-label="Zenova Enterprises Home"
        >
          <ZenovaLogoIcon variant="amber" size={26} />
          <span className="font-editorial text-xl sm:text-2xl tracking-[-0.02em] text-[#141414]">
            Zenova<sup className="font-sans text-[10px] font-semibold ml-0.5">&reg;</sup>
          </span>
        </Link>

        {/* Centered Navigation Links with Signature Amber Curved Underline */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={`group text-sm tracking-tight transition-colors py-1.5 relative inline-flex items-center gap-1.5 ${
                  active ? 'text-[#141414] font-semibold' : 'text-[#141414]/80 hover:text-[#141414] font-medium'
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rounded-full bg-[#B92B27] inline-block"
                  />
                )}
                <span>{item.label}</span>
                {/* Signature Hand-Drawn Curved Amber Stroke */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 80 10"
                  fill="none"
                  className={`absolute left-0 right-0 -bottom-0.5 w-full h-2.5 text-[#F5B700] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7 C 24 2, 56 2, 78 6"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>
            );
          })}
        </nav>

        {/* Right Amber Pill CTA ("Book a call") */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={getWhatsAppUrl("Hi Zenova, I'd like to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5B700] text-[#111A15] text-xs font-bold tracking-tight hover:bg-[#E2A800] shadow-xs transition-all duration-200 hover:-translate-y-0.5 min-h-[40px]"
          >
            <span>Book a call</span>
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-ink/15 bg-white/70 text-ink hover:bg-stone transition-colors"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#EBECEB] border-t border-black/10 px-5 py-8 min-h-[calc(100vh-4rem)] flex flex-col justify-between">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-black/10">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-4 text-xl font-sans font-semibold tracking-tight flex items-center justify-between min-h-[52px] ${
                    active ? 'text-[#111A15]' : 'text-[#111A15]/80'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#111A15]/60" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-black/10">
            <a
              href={getWhatsAppUrl("Hi Zenova, I'd like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#F5B700] text-[#111A15] text-sm font-bold min-h-[48px]"
            >
              <span>Book a call on WhatsApp</span>
              <Calendar className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
