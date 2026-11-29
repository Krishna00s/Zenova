'use client';

import React, { useState } from 'react';
import { PhoneShell, TabletShell } from '@/components/ui/DeviceShells';
import { MapPin, Phone, Globe, MessageSquare, Clock, ArrowUpRight } from 'lucide-react';

const STAGES = [
  {
    id: 'profile',
    step: '01',
    label: 'Get found',
    headline: 'Make it easier for people nearby to discover your business.',
  },
  {
    id: 'website',
    step: '02',
    label: 'Explore the business',
    headline: 'Let customers see what makes your business worth choosing.',
  },
  {
    id: 'action',
    step: '03',
    label: 'Take action',
    headline: 'Give interested customers a clear next step.',
  },
] as const;

type StageId = (typeof STAGES)[number]['id'];

export const DiscoveryChapter: React.FC = () => {
  const [active, setActive] = useState<StageId>('website');

  return (
    <section
      aria-labelledby="discovery-heading"
      className="w-full bg-ivory text-ink py-20 sm:py-28 lg:py-32 border-t border-ink/12 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Narrative & Interactive Controls (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
            03 / Get Discovered
          </p>
          <h2
            id="discovery-heading"
            className="font-editorial text-[clamp(2.4rem,5vw,4.5rem)] tracking-[-0.02em] leading-[1.0] text-ink"
          >
            Be there when <span className="italic text-forest">they search.</span>
          </h2>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            Give customers a clear way to find your business, understand what you offer and get in touch.
          </p>

          {/* 3-Stage Tab Selector */}
          <div
            role="tablist"
            aria-label="Customer discovery sequence"
            className="flex flex-row lg:flex-col gap-2.5 pt-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
          >
            {STAGES.map((stage) => {
              const selected = active === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(stage.id)}
                  className={`shrink-0 lg:shrink w-auto lg:w-full text-left px-4 py-3.5 sm:p-4 rounded-xl border transition-all duration-300 cursor-pointer min-h-[44px] ${
                    selected
                      ? 'border-forest bg-forest text-ivory shadow-md'
                      : 'border-ink/12 bg-stone/70 text-ink hover:border-forest/50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-xs font-semibold ${
                        selected ? 'text-sage' : 'text-forest'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="font-sans text-sm sm:text-base font-semibold">
                      {stage.label}
                    </span>
                  </div>
                  <p
                    className={`hidden lg:block text-xs mt-1 leading-relaxed ${
                      selected ? 'text-ivory/80' : 'text-ink-muted'
                    }`}
                  >
                    {stage.headline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Explanation on Mobile/Tablet */}
          <p className="lg:hidden text-sm font-medium text-forest">
            {STAGES.find((s) => s.id === active)?.headline}
          </p>
        </div>

        {/* Right Connected Layered Interface Scene (7 cols) */}
        <div className="lg:col-span-7 relative">
          {/* Desktop Overlapping 3-Device Layered Scene */}
          <div className="hidden lg:block relative min-h-[520px]">
            {/* Background Ambient Guide Lines */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-3xl bg-stone/60 border border-ink/10"
            />

            {/* Layer 02: Center Larger Amrit Palace Website Frame */}
            <div
              onClick={() => setActive('website')}
              className={`absolute top-8 left-[20%] right-4 transition-all duration-400 cursor-pointer ${
                active === 'website'
                  ? 'z-30 scale-100 opacity-100'
                  : 'z-10 scale-[0.94] opacity-70 hover:opacity-90'
              }`}
            >
              <TabletShell label="Amrit Palace — Rooms • Dining • Events • Booking Inquiry">
                <img
                  src="/projects/amrit-palace/desktop-md.webp"
                  alt="Amrit Palace website rooms, dining, and banquet events presentation"
                  width={800}
                  height={500}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </TabletShell>
            </div>

            {/* Layer 01: Left Illustrative Mobile Business Listing */}
            <div
              onClick={() => setActive('profile')}
              className={`absolute bottom-6 left-2 w-[235px] transition-all duration-400 cursor-pointer ${
                active === 'profile'
                  ? 'z-30 scale-100 opacity-100'
                  : 'z-20 scale-[0.94] opacity-80 hover:opacity-95'
              }`}
            >
              <PhoneShell>
                <div className="bg-ivory text-ink p-4 space-y-3">
                  <div className="aspect-[16/9] rounded-lg overflow-hidden bg-forest-deep">
                    <img
                      src="/projects/amrit-palace/desktop-md.webp"
                      alt="Representative business venue image"
                      width={320}
                      height={180}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-forest font-semibold">
                      Illustrative listing
                    </p>
                    <p className="font-editorial text-xl text-ink leading-tight">
                      Amrit Palace
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      Hotel, Restaurant &amp; Banquet Hall • Lohardaga
                    </p>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-ink pt-2 border-t border-ink/10">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-forest" />
                      <span>Clear hours &amp; check-in info</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-forest" />
                      <span>Location &amp; map pin</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    <span className="py-1.5 text-center rounded-full bg-forest text-ivory text-[10px] font-medium">
                      Website
                    </span>
                    <span className="py-1.5 text-center rounded-full border border-ink/20 text-ink text-[10px] font-medium">
                      Directions
                    </span>
                  </div>
                </div>
              </PhoneShell>
            </div>

            {/* Layer 03: Lower-Right Elevated Customer Action Card */}
            <div
              onClick={() => setActive('action')}
              className={`absolute bottom-4 right-0 w-[290px] rounded-2xl border p-5 transition-all duration-400 cursor-pointer shadow-2xl ${
                active === 'action'
                  ? 'z-30 scale-100 opacity-100 bg-forest text-ivory border-sage/50'
                  : 'z-20 scale-[0.94] opacity-80 bg-forest-deep text-ivory border-ivory/20 hover:opacity-95'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-sage pb-2 border-b border-ivory/15">
                <span>03 / Customer Action</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
              <p className="font-sans text-sm font-semibold text-ivory mt-3 mb-3">
                Ready in one tap
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <span className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-ivory text-forest-deep font-semibold">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </span>
                <span className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-ivory/10 border border-ivory/15 text-ivory">
                  <Phone className="w-3.5 h-3.5 text-sage" />
                  <span>Call</span>
                </span>
                <span className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-ivory/10 border border-ivory/15 text-ivory">
                  <MapPin className="w-3.5 h-3.5 text-sage" />
                  <span>Directions</span>
                </span>
                <span className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-ivory/10 border border-ivory/15 text-ivory">
                  <Globe className="w-3.5 h-3.5 text-sage" />
                  <span>Booking</span>
                </span>
              </div>
            </div>
          </div>

          {/* Independent Mobile View: Only Active Stage Displayed at Readable Scale */}
          <div className="lg:hidden bg-stone/70 border border-ink/12 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              <span>Illustrative interface flow</span>
              <span>Stage {STAGES.find((s) => s.id === active)?.step}</span>
            </div>

            {active === 'profile' && (
              <div className="max-w-[270px] mx-auto zenova-panel-enter">
                <PhoneShell>
                  <div className="bg-ivory text-ink p-4 space-y-3">
                    <div className="aspect-[16/9] rounded-lg overflow-hidden bg-forest-deep">
                      <img
                        src="/projects/amrit-palace/desktop-md.webp"
                        alt="Amrit Palace preview"
                        width={320}
                        height={180}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-forest font-semibold">
                      Illustrative listing
                    </p>
                    <p className="font-editorial text-2xl text-ink">Amrit Palace</p>
                    <p className="text-xs text-ink-muted">
                      Hotel, Restaurant &amp; Banquet Hall • Lohardaga
                    </p>
                    <div className="flex gap-2 pt-2">
                      <span className="flex-1 py-2 text-center rounded-full bg-forest text-ivory text-xs font-medium">
                        Website
                      </span>
                      <span className="flex-1 py-2 text-center rounded-full border border-ink/20 text-ink text-xs font-medium">
                        Directions
                      </span>
                    </div>
                  </div>
                </PhoneShell>
              </div>
            )}

            {active === 'website' && (
              <div className="zenova-panel-enter">
                <TabletShell label="Amrit Palace — Rooms • Dining • Events • Booking">
                  <img
                    src="/projects/amrit-palace/desktop-md.webp"
                    alt="Amrit Palace genuine website showcase"
                    width={800}
                    height={500}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </TabletShell>
              </div>
            )}

            {active === 'action' && (
              <div className="bg-forest text-ivory rounded-xl p-5 space-y-4 zenova-panel-enter">
                <p className="text-xs uppercase tracking-[0.16em] text-sage">
                  Clear customer actions
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-ivory text-forest-deep font-semibold flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </div>
                  <div className="p-3 rounded-lg bg-forest-deep border border-ivory/15 text-ivory flex items-center gap-2">
                    <Phone className="w-4 h-4 text-sage" />
                    <span>Direct Call</span>
                  </div>
                  <div className="p-3 rounded-lg bg-forest-deep border border-ivory/15 text-ivory flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-sage" />
                    <span>Directions</span>
                  </div>
                  <div className="p-3 rounded-lg bg-forest-deep border border-ivory/15 text-ivory flex items-center gap-2">
                    <Globe className="w-4 h-4 text-sage" />
                    <span>Booking Enquiry</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
