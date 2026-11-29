import React from 'react';
import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="w-full bg-ivory text-ink pt-36 pb-28 min-h-[75vh] flex items-center">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-forest font-medium">
          404 / Page Not Found
        </p>
        <h1 className="font-editorial text-5xl sm:text-7xl font-semibold tracking-tight leading-none">
          This page does not exist.
        </h1>
        <p className="text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
          The link you followed may be outdated, or the page may have moved during our site redesign.
        </p>
        <div className="pt-4 flex flex-wrap gap-4">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-ivory text-sm font-medium hover:bg-forest-deep transition-colors"
          >
            <span>Return home</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={ROUTES.WORK.ROOT}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-ink/25 text-ink text-sm font-medium hover:bg-stone transition-colors"
          >
            <span>Explore work</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
