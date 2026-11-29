'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ROUTES } from '@/constants/routes';
import { getWhatsAppUrl } from '@/config/contact';
import { ZenovaLogoIcon } from '@/components/ui/ZenovaLogoIcon';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname() || '/';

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
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-ink/12'
          : 'bg-ivory/85 backdrop-blur-xs border-ink/8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Identity */}
        <Link
          href={ROUTES.HOME}
          prefetch={false}
          className="inline-flex items-center gap-2.5 text-ink hover:opacity-80 transition-opacity min-h-[44px]"
          aria-label="Zenova Enterprises Home"
        >
          <ZenovaLogoIcon variant="forest" size={26} />
          <span className="font-sans font-semibold tracking-[0.18em] text-sm uppercase text-ink">
            Zenova
          </span>
        </Link>

        {/* Desktop Minimal Swiss Navigation */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-10">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={`text-sm tracking-tight transition-colors py-1 relative ${
                  active
                    ? 'text-ink font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-forest'
                    : 'text-ink-muted hover:text-ink font-normal'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Conversation CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={getWhatsAppUrl("Hi Zenova, I'd like to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-ivory text-xs font-medium tracking-wide hover:bg-forest-deep transition-colors"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-ink/15 text-ink hover:bg-stone transition-colors"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-ivory border-t border-ink/12 px-5 py-8 min-h-[calc(100vh-4rem)] flex flex-col justify-between">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-ink/10">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-4 text-xl font-sans font-semibold tracking-tight flex items-center justify-between min-h-[52px] ${
                    active ? 'text-forest' : 'text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted" />
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-ink/10">
            <a
              href={getWhatsAppUrl("Hi Zenova, I'd like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-forest text-ivory text-sm font-semibold min-h-[48px]"
            >
              <span>Let&apos;s talk on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
