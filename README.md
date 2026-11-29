# Zenova Enterprises

> **DON'T COMPETE. STAND APART.**  
> **Web • Content • Creative • Growth**

Zenova Enterprises is a digital creative and growth company. We build, manage, and improve the online presence of businesses—connecting websites, search visibility, video content, social media, advertising, branding, and local creator collaborations into one coordinated system.

Live URL: [https://zenova-enterprises.vercel.app/](https://zenova-enterprises.vercel.app/)

---

## Core Positioning

You run your business. We build its presence.  
You've built the business. Now let's build the brand.

---

## Services & Capabilities

Zenova focuses on seven established service categories, presented individually and as connected business outcomes (`/services` and `/services/[slug]`):

1. **Web Development** (`/services/web-development`) — Custom business websites, mobile-first structure, and direct conversion paths.
2. **Video & Content Creation** (`/services/video-editing`) — Short-form reels, product showcases, clean pacing, and captions.
3. **Creative & Advertising** (`/services/ad-creation`) — Ad concepts, hooks, visuals, and clear headlines.
4. **Paid Promotions & Campaigns** (`/services/paid-promotions`) — Meta and Google campaign setup, audience targeting, and regular pacing checks.
5. **Social Media Management** (`/services/social-media`) — Consistent publishing, organized profiles, and steady visual communication.
6. **Digital Marketing & Brand Growth** (`/services/digital-marketing`) — Search visibility, Google Business Profile alignment, branding consistency, and local discovery.
7. **Influencer Marketing** (`/services/influencer-marketing`) — Local creator discovery, briefs, and coordinated outreach.

---

## Portfolio Showcase

The `/work` exhibition and `/work/[slug]` pages present ten publicly accessible website deployments across hospitality, healthcare, wellness e-commerce, contracting, retail, education, dental care, and fitness, clearly labeled between client projects and industry demonstrations (`src/config/projects.ts`):

- **Amrit Palace** — Hotel, Restaurant & Banquets
- **Arogya Path** — Ayurvedic Wellness E-Commerce Storefront
- **ARDAN Renovation** — Residential Renovation & Interiors
- **Royal Fitness Gym** — Athletic Club & Training Facility
- **Janta Hospital** — Regional Multi-Specialty Hospital
- **Aman Communication** — Multi-Store Mobile Retail & EMI
- **Prairie Concrete Co.** — Commercial & Residential Contracting
- **Manjurmati × Bal Vidyavasham** — Senior & Junior Academic Campuses
- **Harmony Dental Care** — Private Dentistry Practice
- **Lumora Dental** — Modern & Gentle Dentistry

---

## Current Website Features

- **Nine-Chapter Homepage Experience (`/`):** Hero showcase with CSS hardware device frames (`LaptopShell`, `TabletShell`), 3-state local customer-search simulation (`TruthChapter`), layered discovery switcher (`DiscoveryChapter`), vertical reel showcase & brand campaign concept for illustrative café **Cedar & Roast** (`AttentionChapter`, `RecognitionChapter`), interactive `LiveExhibition`, orbital connected-capabilities diagram (`ConnectedTeamChapter`), connected editorial process timeline (`ProcessSection`), and full-width direct closing contact (`DirectContactSection`).
- **Business-Outcome Interior Routes:** Solutions hub (`/services`), capability narratives (`/services/[slug]`), symmetrical filtered work exhibition (`/work`), project breakdowns (`/work/[slug]`), human company story (`/about`), and direct contact (`/contact`).
- **Direct Contact System (Zero Forms):** Immediate conversation channels via WhatsApp (`+91 96938 21174`), direct phone call (`tel:+919693821174`), and `mailto:` email (`krishnaoncreation@gmail.com`) without form friction.
- **SEO & Accessibility:** Static `sitemap.xml`, `robots.txt`, Organization & Breadcrumb JSON-LD structured data, Open Graph metadata, skip-to-content navigation, semantic tabs, high-contrast `currentColor` focus indicators, keyboard navigation in exhibitions/tabs, and full `prefers-reduced-motion: reduce` support.

---

## Technical Architecture

- **Framework:** Next.js 16 (`App Router`, `output: 'export'` static site generation to `out/`)
- **UI & Language:** React 19, TypeScript (`~5.7`)
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/postcss`), `Instrument Serif` (editorial display headlines) + `Manrope` (UI, commercial statements, body copy, and controls) via `next/font/google`
- **Motion:** Dynamically imported GSAP & `ScrollTrigger` with `gsap.matchMedia` and non-blocking `opacity: 1` SSR defaults, paired with lightweight CSS transitions
- **Icons:** Lucide React + monochromatic SVG interlocking Z brand emblem (`ZenovaLogoIcon`)

---

## Development & Build Commands

Install dependencies and work locally:

```bash
npm install
npm run dev
```

Verify static types, linting, and generate the static production export in `out/`:

```bash
npm run typecheck
npm run lint
npm run build
```

All commands must pass with zero TypeScript and ESLint errors. `next build` emits 26 static outputs (HTML routes, `/sitemap.xml`, `/robots.txt`, `/404.html`) into `out/`.

---

## Project Directory Structure

```text
Zenova-main/
├── src/
│   ├── app/                  # Next.js App Router pages, layout, globals.css, sitemap, robots
│   ├── components/
│   │   ├── home/             # 9 homepage narrative chapters (Hero through DirectContact)
│   │   ├── motion/           # Scoped HeroMotion & EditorialChapterMotion wrappers
│   │   ├── navigation/       # Fixed ivory Navbar (with mobile drawer) & deep forest Footer
│   │   ├── ui/               # ZenovaLogoIcon, DeviceShells, ProjectPicture
│   │   └── work/             # Filtered editorial WorkGallery exhibition
│   ├── config/               # Brand, Contact, Projects, Services, Narratives, Site config
│   ├── constants/            # Route constants & design theme references
│   ├── lib/                  # Motion tokens and reduced-motion utilities
│   └── types/                # TypeScript definitions for verified project registry
├── public/
│   ├── media/                # Verified studio media & favicon assets
│   └── projects/             # Desktop & mobile screenshots for all 10 live projects
├── scripts/                  # Lighthouse, responsive verification, and image optimization scripts
├── docs/                     # Website audit & Phases 01-12 transformation documentation
├── next.config.ts            # Next.js static export configuration (output: 'export')
├── postcss.config.mjs        # Tailwind CSS v4 PostCSS plugin configuration
└── package.json              # Next.js 16 dependencies and verification scripts
```

---

## Git Branch Workflow & Deployment

- **`development`** — Primary active branch for day-to-day updates and staging checks.
- **`main`** — Release branch synced with production-ready builds.
- **Static Export Hosting Notes:** Because `next.config.ts` sets `output: 'export'`, any hosting platform connected to `main` must use the **Next.js** framework preset (`npm run build`) with Output Directory set to **`out`** and **Node.js >= 20.9.0**.

---

## Ownership & License

Proprietary software and creative assets belonging to **Zenova Enterprises**.  
Source code, typography system, custom components, illustrative brand concepts, and documentation in this repository may not be copied, redistributed, or reused commercially without explicit permission. Live client websites and trademarks displayed in the portfolio remain the property of their respective owners.
