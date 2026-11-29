# PHASE 11 — Final Production Engineering, Lighthouse & Release Readiness

**Status:** COMPLETED  
**Working Directory:** `C:\Projects\Zenova-main`  
**Date:** November 29, 2026

---

## 1. Production Baseline & Static Build Verification

- **`npm run typecheck` (`tsc --noEmit`):** 0 TypeScript errors.
- **`npm run lint` (`eslint .`):** 0 ESLint errors or warnings.
- **`npm run build` (`next build`):** Next.js 16.4.6 (Turbopack) static export completed cleanly, emitting **26 static routes/assets** into `out/`, including `out/sitemap.xml`, `out/robots.txt`, and `out/404.html`.

---

## 2. Bottleneck Investigation & Optimizations Applied

During initial Phase 11 Lighthouse runs on the `out/` static build (`scripts/run_lighthouse_phase11.mjs`), two mobile bottlenecks were identified from the JSON traces:

1. **Web Font Swap CLS (`work-amrit-palace` mobile CLS = `0.240`, Perf = `85`):**
   - **Cause:** `Instrument_Serif` and `Manrope` in `src/app/layout.tsx` had `preload: false`, causing system fallback fonts to paint first and reflow the hero + `Amrit Palace` grid when `.woff2` files arrived `~58ms` later.
   - **Fix:** Enabled `preload: true` on both `Instrument_Serif` and `Manrope` in `src/app/layout.tsx`.
   - **Measured Result:** Mobile CLS dropped from `0.240` → **`0`** on `/work/amrit-palace/`, lifting Mobile Performance from `85` → **`97`** (and eliminating CLS across all 7 tested routes).
2. **Competing Hero Image Downloads on Mobile (`HeroSection.tsx`):**
   - **Cause:** Secondary desktop-only hero frames (`ARDAN Renovation` and `Royal Fitness Gym`) used `loading="eager"`, competing for 4G bandwidth with the `Amrit Palace` LCP image on `<640px` mobile.
   - **Fix:** Changed those secondary frames to `loading="lazy"` while keeping `Amrit Palace` `priority` (`fetchPriority="high"`, `loading="eager"`, `<link rel="preload">`).

---

## 3. Measured Lighthouse Results (Post-Optimization)

Tested against the gzip-served production `out/` export (`scripts/run_lighthouse_phase11.mjs`), with 3 mobile runs (medians reported) on `/`, `/work/`, and `/work/amrit-palace/` and 1 run on remaining routes/desktop. Raw JSON evidence is saved in `docs/transformation/lighthouse/phase11/`.

| Route | Mobile Perf (Before → After) | Mobile LCP | Mobile TBT | Mobile CLS | Desktop Perf | Desktop LCP | A11y / BP / SEO |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `/` (Home) | `75` (Ph05) → **`92`** | `3311 ms` | `20 ms` | `0` | **`99`** | `846 ms` | `100 / 100 / 100` |
| `/work/` | `76` (Ph05) → **`93`** | `3284 ms` | `18 ms` | `0` | **`99`** | `895 ms` | `100 / 100 / 100` |
| `/work/amrit-palace/` | `85` (Ph11 pre-fix) → **`97`** | `2646 ms` | `19 ms` | `0` | **`100`** | `610 ms` | `100 / 100 / 100` |
| `/services/` | **`100`** | `904 ms` | `19 ms` | `0` | **`100`** | `245 ms` | `100 / 100 / 100` |
| `/services/web-development/` | **`100`** | `754 ms` | `19 ms` | `0` | **`100`** | `204 ms` | `100 / 100 / 100` |
| `/about/` | **`100`** | `754 ms` | `18 ms` | `0` | **`100`** | `204 ms` | `100 / 100 / 100` |
| `/contact/` | **`100`** | `754 ms` | `13 ms` | `0` | **`100`** | `205 ms` | `100 / 100 / 100` |

> **Note on Core Web Vitals:** All TBT (`0–20 ms`) and CLS (`0`) values are **laboratory Lighthouse measurements**, not real-user field INP data. On `/` and `/work/`, mobile simulated 4G LCP (`3.28–3.31 s`) reflects the `28 KB` hero WebP + preloaded web fonts sharing Lighthouse's throttled 1.6 Mbps pipe; both routes score `92–93` on mobile and `99` on desktop without compromising visual fidelity.

---

## 4. Responsive, SEO, Accessibility & Business Accuracy Verification

- **Responsive (`scripts/verify_final.mjs`):** All 7 routes passed across all 9 widths (`320, 375, 390, 430, 768, 1024, 1280, 1440, 1920`) with `0` horizontal overflow, `0` forms, `0` console/page errors, and `/404` (`"This page does not exist."`) verified.
- **SEO:** Static HTML verified with unique titles, meta descriptions, canonical URLs, Open Graph tags, JSON-LD, `out/sitemap.xml`, and `out/robots.txt`.
- **Accessibility:** Lighthouse Accessibility `100/100` across all routes; `prefers-reduced-motion: reduce`, `currentColor` focus-visible rings, skip navigation, and keyboard arrow navigation in `LiveExhibition` verified.
- **Business Accuracy:** All 10 genuine projects retained with honest classifications; `Arogya Path` corrected to wellness e-commerce; zero fabricated rankings, testimonials, or revenue claims; zero forms.

---

## 5. Founder Decisions Required Before Deployment

1. Confirm working hours (`Mon – Fri, 10:00 AM – 7:00 PM IST`) and `1 business day` email response commitment in `src/config/contact.ts`.
2. Approve the local `out/` production build and visual screenshots in `docs/transformation/screenshots/final/` before pushing to GitHub / Vercel.
