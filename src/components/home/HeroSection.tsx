import React from 'react';
import Link from 'next/link';
import { getWhatsAppUrl } from '@/config/contact';
import { ROUTES } from '@/constants/routes';
import { HeroMotion } from '@/components/motion/MotionPrimitives';
import { ProjectPicture } from '@/components/ui/ProjectPicture';
import { LaptopShell, TabletShell } from '@/components/ui/DeviceShells';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <HeroMotion>
      <section
        aria-labelledby="hero-heading"
        className="relative w-full bg-ivory text-ink pt-24 sm:pt-28 lg:pt-24 overflow-hidden"
      >
        {/* Desktop Diagonal Forest Field with Restrained Atmospheric Radial Light */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 right-0 bottom-0 w-[57%] bg-forest pointer-events-none"
          style={{ clipPath: 'polygon(19% 0, 100% 0, 100% 100%, 0% 100%)' }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 52% 48%, rgba(167,188,172,0.16) 0%, rgba(20,41,31,0) 58%)',
            }}
          />
        </div>

        {/* Fine Orbital Geometric Arc SVG Accent (Desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="hidden lg:block absolute top-14 right-[14%] w-[480px] h-[480px] pointer-events-none text-sage/20"
          fill="none"
        >
          <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 lg:pb-24">
          {/* Top Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 text-xs uppercase tracking-[0.18em] text-ink-muted lg:w-[42%]">
            <span>Digital • Creative • Growth</span>
          </div>
          <div data-hero-rule className="h-px w-full lg:w-[42%] bg-ink/15" />

          {/* Main Asymmetric Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 pt-8 sm:pt-12 lg:pt-10 items-center">
            {/* Left Typographic Column (~42%) */}
            <div className="lg:col-span-5 space-y-6">
              <h1
                id="hero-heading"
                className="font-editorial text-ink tracking-[-0.025em] leading-[0.94] text-[clamp(3.15rem,7.2vw,6.4rem)]"
              >
                DON&apos;T <br />
                COMPETE. <br />
                <span className="italic text-forest">STAND APART.</span>
              </h1>

              <div className="space-y-2 max-w-md">
                <p className="font-sans text-base sm:text-lg font-medium text-ink leading-snug">
                  You run your business. We build its presence.
                </p>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  From Google searches to social feeds, we help your business get discovered and remembered.
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <a
                  href="#truth"
                  className="group swiss-press inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-deep transition-colors min-h-[44px]"
                >
                  <span>See what&apos;s possible</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>

                <a
                  href={getWhatsAppUrl("Hi Zenova, I'd like to discuss building my business presence.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group swiss-press inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-ink/25 bg-ivory text-ink text-sm font-medium hover:border-forest hover:bg-stone transition-colors min-h-[44px]"
                >
                  <span>Let&apos;s talk</span>
                  <ArrowUpRight className="w-4 h-4 text-forest swiss-arrow" />
                </a>
              </div>

              <div className="pt-4 border-t border-ink/12 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.14em] text-ink-muted">
                <span>Websites</span>
                <span aria-hidden="true">/</span>
                <span>Search</span>
                <span aria-hidden="true">/</span>
                <span>Content</span>
                <span aria-hidden="true">/</span>
                <span>Growth</span>
              </div>
            </div>

            {/* Right Realistically Framed Device Stage (~58%) */}
            <div className="lg:col-span-7 relative">
              {/* Desktop Perspective Stage (lg+) */}
              <div
                className="hidden lg:block relative min-h-[520px] xl:min-h-[560px]"
                style={{ perspective: '1500px' }}
              >
                {/* Layer B: Upper-Right Architectural Tablet — ARDAN Renovation */}
                <div className="absolute top-0 right-0 w-[48%] z-10">
                  <div style={{ transform: 'rotateY(-11deg) rotateX(4deg) rotateZ(2deg)' }}>
                    <div data-hero-depth>
                      <Link
                        href={ROUTES.WORK.CASE_STUDY('ardan-renovations')}
                        prefetch={false}
                        className="group block transition-transform duration-500 hover:-translate-y-1.5"
                      >
                        <TabletShell label="ARDAN Renovation">
                          <img
                            src="/projects/ardan-renovations/desktop-md.webp"
                            alt="ARDAN residential renovation website preview"
                            width={640}
                            height={400}
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </TabletShell>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Layer A: Dominant Floating Laptop — Amrit Palace (Crosses Diagonal Boundary) */}
                <div className="relative z-20 w-[76%] pt-12 -ml-6 xl:-ml-10">
                  <div style={{ transform: 'rotateY(-6deg) rotateX(3deg) rotateZ(-1.2deg)' }}>
                    <Link
                      href={ROUTES.WORK.CASE_STUDY('amrit-palace')}
                      prefetch={false}
                      className="group block"
                    >
                      <LaptopShell sublabel="amrit-palace-pi.vercel.app">
                        <div data-hero-media className="w-full h-full">
                          <ProjectPicture
                            desktopSrc="/projects/amrit-palace/desktop.webp"
                            mediumSrc="/projects/amrit-palace/desktop-md.webp"
                            alt="Amrit Palace hotel and banquet website showcase"
                            priority
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                          />
                        </div>
                      </LaptopShell>
                    </Link>
                  </div>
                </div>

                {/* Layer C: Lower-Right Supporting Frame — Royal Fitness Gym */}
                <div className="absolute bottom-2 right-2 w-[45%] z-30">
                  <div style={{ transform: 'rotateY(-9deg) rotateX(2deg) rotateZ(-2deg)' }}>
                    <div data-hero-depth>
                      <Link
                        href={ROUTES.WORK.CASE_STUDY('royal-fitness-gym')}
                        prefetch={false}
                        className="group block transition-transform duration-500 hover:-translate-y-1.5"
                      >
                        <TabletShell label="Royal Fitness Gym">
                          <img
                            src="/projects/royal-fitness-gym/desktop-md.webp"
                            alt="Royal Fitness Gym website preview"
                            width={640}
                            height={400}
                            loading="lazy"
                            className="w-full h-full object-cover object-top"
                          />
                        </TabletShell>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Independent Mobile & Tablet Hero Composition (<1024px) */}
              <div className="lg:hidden bg-forest p-5 sm:p-8 space-y-5">
                <Link
                  href={ROUTES.WORK.CASE_STUDY('amrit-palace')}
                  prefetch={false}
                  className="block group"
                >
                  <LaptopShell label="01 / Amrit Palace — Live Website" sublabel="Hospitality">
                    <ProjectPicture
                      desktopSrc="/projects/amrit-palace/desktop.webp"
                      mediumSrc="/projects/amrit-palace/desktop-md.webp"
                      alt="Amrit Palace hotel and banquet website showcase"
                      priority
                      className="w-full h-full object-cover object-top"
                    />
                  </LaptopShell>
                </Link>

                {/* Supporting Project Strip */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href={ROUTES.WORK.CASE_STUDY('ardan-renovations')}
                    prefetch={false}
                    className="group block border border-ivory/15 bg-forest-deep p-2.5 text-ivory hover:border-sage transition-colors"
                  >
                    <span className="text-[11px] font-medium block truncate">ARDAN Renovation</span>
                    <span className="text-[10px] text-sage">Website Demonstration →</span>
                  </Link>
                  <Link
                    href={ROUTES.WORK.CASE_STUDY('royal-fitness-gym')}
                    prefetch={false}
                    className="group block border border-ivory/15 bg-forest-deep p-2.5 text-ivory hover:border-sage transition-colors"
                  >
                    <span className="text-[11px] font-medium block truncate">Royal Fitness Gym</span>
                    <span className="text-[10px] text-sage">Website Demonstration →</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </HeroMotion>
  );
};
