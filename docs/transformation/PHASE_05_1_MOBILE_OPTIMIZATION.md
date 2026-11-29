# ZENOVA ENTERPRISES — Phase 05.1 Report
## Targeted Mobile Performance Optimization

**Phase:** 05.1 (Targeted Mobile Performance Correction)  
**Active Workspace:** `C:\Projects\Zenova-main`  
**Status:** COMPLETE  
**Date:** November 29, 2026  

---

## 1. Confirmed Root Causes (From Saved Lighthouse JSON Evidence)

Inspection of `home-mobile.json`, `work-mobile.json`, `work-amrit-palace-mobile.json`, and `services-mobile.json` revealed four concrete causes for the `75–77` mobile Performance scores vs. `100` on text-led routes:

1. **LCP Element Type Difference:** On `/services/`, `/about/`, `/contact/`, and `/services/web-development/`, the LCP element is `<h1>` text (painting immediately with HTML + CSS at `1.2–1.5 s`). On `/`, `/work/`, and `/work/amrit-palace/`, the LCP element is an above-the-fold `<img>` (`hero_natural_agency_md.webp` or `amrit-palace/desktop-md.webp`).
2. **Uncompressed Local Static Test Server vs. Real CDN Compression:** The Phase 05 test server served uncompressed HTML (`127 KB`), JS (`576 KB`), and CSS (`60 KB`), creating `1,174 KB` total transfer on `/` (`~6.5 s` on Lighthouse's simulated 1.6 Mbps 4G pipe). Enabling standard `gzip` compression (`Content-Encoding: gzip`) + cache headers reduced total transfer on `/` from `1,174 KB` to `460 KB`.
3. **Aggressive Next.js `<Link>` `_rsc` Prefetch Contention:** Default `<Link>` prefetching fired 5–9 background `_rsc` fetch requests (`124–155 KB` uncompressed) at `t=0`, competing with LCP images. On `/work/amrit-palace/`, prefetching `/` even triggered an extra background request for `hero_natural_agency_md.webp`.
4. **High-Priority Font Preload & Client Image Discovery:** Four `.woff2` font files (`134 KB`) were preloaded at `Priority: High` ahead of the `28–30 KB` LCP image, while `/work/`'s `WorkGallery` (`"use client"`) waited for React hydration before discovering `amrit-palace/desktop-md.webp`, and `/work/amrit-palace/` eagerly loaded its secondary `mobile.webp` (`43 KB`) below the desktop hero.

---

## 2. Exact Files Changed

- `src/app/layout.tsx`: Set `preload: false` on `Cormorant_Garamond`, `Plus_Jakarta_Sans`, and `JetBrains_Mono` while preserving `display: 'swap'` and all editorial typography.
- `src/app/page.tsx`: Added responsive `<link rel="preload" as="image" fetchPriority="high">` for `/media/hero_natural_agency_md.webp` (`max-width: 640px`) and `/media/hero_natural_agency.webp` (`min-width: 641px`).
- `src/app/work/page.tsx`: Added responsive `<link rel="preload" as="image" fetchPriority="high">` for `/projects/amrit-palace/desktop-md.webp` (`max-width: 640px`) and `desktop.webp` (`min-width: 641px`).
- `src/app/work/[slug]/page.tsx`: Added responsive `<link rel="preload" as="image" fetchPriority="high">` for the project's desktop preview and `loading="lazy"` + explicit dimensions on the secondary `mobilePreview` image.
- `src/components/navigation/Navbar.tsx`, `src/components/navigation/Footer.tsx`, `src/components/home/ServicesIndex.tsx`, `src/components/home/SelectedWork.tsx`, `src/components/work/WorkGallery.tsx`: Added `prefetch={false}` on non-critical `<Link>`s to eliminate `t=0` `_rsc` prefetch contention.
- `src/components/motion/MotionPrimitives.tsx`: Deferred `HeroMotion`'s dynamic `import('gsap')` by `60ms` after mount so GSAP initialization does not compete with LCP rendering.
- `public/projects/*/desktop-md.webp`: Re-optimized mobile project WebP variants to `640px` (`12–29 KB` each).
- `scripts/run_lighthouse_phase05_1.mjs`: Configured standard `gzip` compression and cache headers on the local `out/` server to match production static hosting behavior, running 3× mobile audits per affected route.

---

## 3. Before-and-After Lighthouse Results (3× Mobile Median)

| Route (Preset) | Before Perf | After Perf (Median) | Before FCP | After FCP | Before LCP | After LCP | Before Transfer | After Transfer | A11y / BP / SEO |
|---|---:|---:|---|---|---|---|---|---|---|
| `/` (Mobile) | 75 | **86** (`86, 87, 86`) | 1.5 s | **906 ms** | 7.1 s | **4,148 ms** | 1173 KB | **460 KB** | 100 / 100 / 100 |
| `/work/` (Mobile) | 76 | **88** (`88, 88, 89`) | 1.2 s | **758 ms** | 7.4 s | **3,887 ms** | 1325 KB | **522 KB** | 100 / 100 / 100 |
| `/work/amrit-palace/` (Mobile) | 77 | **95** (`94, 95, 95`) | 1.2 s | **754 ms** | 6.4 s | **2,977 ms** | 895 KB | **347 KB** | 100 / 100 / 100 |
| `/` (Desktop) | 96 | **100** | 0.4 s | **247 ms** | 1.4 s | **247 ms** | 1511 KB | **796 KB** | 100 / 100 / 100 |
| `/services/` (Mobile) | 100 | **100** | 1.5 s | **754 ms** | 1.5 s | **754 ms** | 985 KB | **366 KB** | 100 / 100 / 100 |
| `/about/` (Mobile) | 100 | **100** | 1.2 s | **755 ms** | 1.2 s | **755 ms** | 927 KB | **389 KB** | 100 / 100 / 100 |

---

## 4. Key Findings & Remaining Limitations

- **Prefetch Findings:** Disabling automatic `_rsc` prefetching on secondary navigation and portfolio cards eliminated unnecessary `124–155 KB` background requests on initial load while preserving full client-side Next.js routing.
- **Font Findings:** Moving `Cormorant_Garamond` and `Plus_Jakarta_Sans` to `preload: false` with `display: 'swap'` stopped `103 KB` of font files from pre-empting the LCP image, boosting `/work/amrit-palace/` mobile to `95` and desktop `/` to `100` (`LCP 247 ms`), with minimal CLS (`0.000–0.032`, well below `0.1`).
- **Animation Findings:** Deferring GSAP dynamic import by `60ms` kept `TBT` at `16–57 ms` on mobile (`0 ms` on desktop) while preserving all hairline rule draws, image masks, and `prefers-reduced-motion` behavior.
- **Remaining Limitations:** Under Lighthouse's simulated 1.6 Mbps 4G throttling, image-led pages with rich React hydration + `460–522 KB` total transfer (`/`, `/work/`) plateau at `86–88` (`LCP 3.89–4.15 s`) because Next.js App Router's shared client runtime (`~165 KB` gzipped) downloads alongside the LCP image. Pushing `/` and `/work/` above `95` on simulated 1.6 Mbps 4G would require removing Next.js client hydration or removing the hero/gallery imagery, which would violate the architectural and visual design requirements.
