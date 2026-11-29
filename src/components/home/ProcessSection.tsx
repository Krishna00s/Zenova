import React from 'react';
import { EditorialChapterMotion } from '@/components/motion/MotionPrimitives';

const STEPS = [
  {
    num: '01',
    title: 'Understand',
    desc: 'We learn about your business and where customers may be missing you.',
  },
  {
    num: '02',
    title: 'Plan',
    desc: 'We decide what needs to be built, improved or managed.',
  },
  {
    num: '03',
    title: 'Create',
    desc: 'We produce the agreed websites, content and creative work.',
  },
  {
    num: '04',
    title: 'Manage',
    desc: 'We handle the ongoing digital responsibilities included in your scope.',
  },
  {
    num: '05',
    title: 'Improve',
    desc: 'We review the results and refine the approach.',
  },
];

export const ProcessSection: React.FC = () => {
  return (
    <EditorialChapterMotion>
      <section
        aria-labelledby="process-heading"
        className="w-full bg-stone text-ink py-16 sm:py-24 lg:py-28 border-t border-ink/12"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
          {/* Header & Commercial Clarification */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs uppercase tracking-[0.2em] text-forest font-semibold">
                08 / How We Work Together
              </p>
              <h2
                id="process-heading"
                className="font-sans font-semibold text-[clamp(2.1rem,4.5vw,3.75rem)] tracking-[-0.03em] leading-[1.05] text-ink"
              >
                Built for launch. <span className="text-forest">Built for the long run.</span>
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-4 text-xs text-ink-muted">
              <div className="flex-1 pl-4 border-l-2 border-forest space-y-1">
                <span className="uppercase tracking-[0.14em] text-forest font-semibold block">
                  One-Time Project Work
                </span>
                <span>Websites, visual identities, or focused launches built to a clear milestone.</span>
              </div>
              <div className="flex-1 pl-4 border-l-2 border-ink/25 space-y-1">
                <span className="uppercase tracking-[0.14em] text-ink font-semibold block">
                  Ongoing Digital Management
                </span>
                <span>Continuous updates, content publishing, campaigns, and review where agreed.</span>
              </div>
            </div>
          </div>

          {/* Desktop Connected Horizontal Timeline */}
          <div className="hidden lg:block relative pt-4">
            <div
              data-swiss-rule
              aria-hidden="true"
              className="absolute top-[1.65rem] left-0 right-0 h-px bg-ink/20"
            />
            <div className="grid grid-cols-5 gap-8 relative z-10">
              {STEPS.map((step, i) => (
                <article key={step.num} className="space-y-5 pt-0.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border ${
                        i === 0
                          ? 'bg-forest text-ivory border-forest'
                          : 'bg-ivory text-forest border-forest/40'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="h-px flex-1 bg-transparent" aria-hidden="true" />
                  </div>
                  <div className="space-y-2 pr-2">
                    <h3 className="font-sans text-xl font-semibold text-ink tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Compact Connected Vertical Sequence */}
          <div className="lg:hidden relative pl-8 border-l border-ink/20 space-y-6">
            {STEPS.map((step, i) => (
              <article key={step.num} className="relative space-y-1">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[2.1rem] top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold border ${
                    i === 0
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-ivory text-forest border-forest/40'
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="font-sans text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {step.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </EditorialChapterMotion>
  );
};
