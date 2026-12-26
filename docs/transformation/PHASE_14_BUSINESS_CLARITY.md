# ZENOVA — PHASE 14
## Business Clarity, Visual Persuasion & Cinematic Storytelling

**Date:** November 30, 2026  
**Workspace:** `C:\Projects\Zenova-main` (Branch: `development`)  
**Status:** Verified Locally — Zero TypeScript / ESLint Errors, 26/26 Static Routes Exported, All 7 Routes Responsive (`320px–1920px`), Desktop `100` Lighthouse Performance

---

## 1. Phase Objective & Core Shift

Following founder feedback on Phase 13, the guiding principle for Phase 14 was:

> **UNDERSTANDING FIRST. VISUAL IMPACT SECOND.**

An ordinary business owner — running a restaurant, hotel, clinic, store, or gym — should understand within **five seconds** what Zenova does, why they lose customers without a clear online presence, and what changes when their Google listing, website, social feed, and branding work together.

All agency/corporate vocabulary (`digital ecosystems`, `customer touchpoints`, `coordinated capabilities`, `strategic execution`, `conversion paths`, `digital responsibilities`, `pacing`, `disciplines`) was removed from customer-facing headings and copy across the homepage and interior routes.

---

## 2. Before & After Copy Transformation

| Section / File | Before (Phase 13) | After (Phase 14) |
| :--- | :--- | :--- |
| **Hero Subtitle** (`HeroSection.tsx`) | Multi-label eyebrow + capability bar (`WEB • CONTENT • CREATIVE • GROWTH`) around headline | Clean headline **`DON'T COMPETE. STAND APART.`** + `"We help businesses get found on Google, get noticed on social media and become a name people remember."` + `"You run your business. We take care of the digital side."` + CTA **`See what we can do for you`** |
| **Scene 02: Search Comparison** (`CustomerJourneyScene.tsx`) | 3-stage vertical timeline without direct bad-vs-good toggle | **`"Your competitor gets found. Do you?"`** with interactive comparison toggle: **`Without a strong online presence`** (*No photos, missing menu, hard to reach*) vs **`With a strong online presence`** (*Real photos, menu, website, call & map*) |
| **Scene 03: Live Site Story** (`WebsiteWalkthroughScene.tsx`) | Did not exist as a dedicated walkthrough scene | New **`"Let customers see what you offer before they visit."`** — 3 interactive steps showing real pages from `Amrit Palace`: `01 First impression` -> `02 Rooms & dining` -> `03 Call or WhatsApp` |
| **Scene 04: Social Presence** (`SocialFeedScene.tsx`) | `"People scroll every day. Will they stop for your business?"` | **`"Imagine people seeing your business everywhere."`** with `Monday` (*A fresh product post*), `Wednesday` (*A clear advertisement*), `Saturday` (*A local creator visits*) + `"The next time they need what you offer, they might remember you."` |
| **Scene 05: Brand Comparison** (`BrandWorldScene.tsx`) | Brand showcase collage without side-by-side generic contrast | **`"Don't just run a business. Build a brand."`** with interactive **`Generic look`** vs **`Recognizable brand`** toggle showing generic signage/plain cup/template #402 vs cohesive Cedar & Roast spread |
| **Scene 06: Portfolio** (`LiveExhibition.tsx`) | `"Selected websites deployed live."` + dense technical metadata | **`"Real websites. Live on the web."`** with plain customer-outcome one-liners (e.g. Amrit Palace: *"Guests check rooms, dining, and wedding halls, then call or message to book."*) |
| **Scene 07: Capabilities** (`ConnectedTeamChapter.tsx`) | Required clicking each orbital node to see its one-line meaning | **`"You handle your business. We'll handle the digital side."`** — orbital graphic alongside all 8 scannable capability cards (`Google & SEO`, `Websites`, `Videos & content`, `Social media`, `Branding`, `Advertising`, `Local creators`, `Ongoing planning`) |
| **Scene 08: Contact** (`DirectContactSection.tsx`) | Brief CTA | **`"You've built the business. Now let's build the brand."`** — plain instruction to reach out on WhatsApp, phone, or email |
| **Interior Pages** (`services`, `services/[slug]`, `work`, `about`, `contact`, `ProcessSection`) | Used terms like `capabilities`, `touchpoints`, `conversion paths`, `pacing`, `disciplines` | Replaced across `src/config/services.ts`, `src/config/serviceNarratives.ts`, `src/components/home/ProcessSection.tsx`, `/services/`, `/services/[slug]/`, `/about/`, `/contact/`, `/work/` with plain everyday English; upgraded campaign images in `/services/` and `/services/[slug]/` to responsive `<CampaignPicture>` |

---

## 3. Genuine Website Assets Added (Phase 14)

Two new real multi-section screenshots were captured from live `https://amrit-palace-pi.vercel.app` for Scene 03 (`WebsiteWalkthroughScene`):

- `public/projects/amrit-palace/experiences.webp` & `experiences-md.webp` (real `03 Accommodation` & `04 Dining & Catering` section)
- `public/projects/amrit-palace/enquiry.webp` & `enquiry-md.webp` (real `Plan Your Stay or Event with Us` section with `Call` & `WhatsApp Enquiry`)

Initial mobile payload remains untouched because steps `02` and `03` only load their `ProjectPicture` (`priority={stepIdx > 0}`) when clicked.

---

## 4. Strict 7-Question Comprehension Review (All 8 Scenes)

1. **Hero (`HeroSection.tsx`):** Immediately shows what Zenova does (`get found on Google, get noticed on social media and become a name people remember`), real client work frames (`Amrit Palace`, `ARDAN Renovation`, `Royal Fitness Gym`), and clear next clicks (`See what we can do for you`, `Let's talk`).
2. **Scene 02 (`CustomerJourneyScene.tsx`):** Shows visually inside a phone search frame what happens when a customer searches `coffee cafe near me` with vs without photos, opening hours, menu, and tap-to-call buttons. Disclosed clearly as an illustrative example (Cedar & Roast Café).
3. **Scene 03 (`WebsiteWalkthroughScene.tsx`):** Shows a visitor clicking through the real `Amrit Palace` site before picking up the phone (`01 First impression` -> `02 Rooms & dining` -> `03 Call or WhatsApp`).
4. **Scene 04 (`SocialFeedScene.tsx`):** Shows a calm weekly rhythm across `Monday` / `Wednesday` / `Saturday` instead of claiming fake likes or follower numbers; disclosed explicitly as an illustrative weekly feed example.
5. **Scene 05 (`BrandWorldScene.tsx`):** Contrast between `Generic look` (`CAFE & COFFEE` / `Plain cup` / `Template #402`) and `Recognizable brand` (storefront, packaging, interior/social, creator tasting) communicates brand cohesion visually in one click.
6. **Scene 06 (`LiveExhibition.tsx`):** Showcases 5 live deployed client/demo sites (`Amrit Palace`, `Arogya Path`, `ARDAN Renovation`, `Royal Fitness Gym`, `Janta Hospital`) with customer-first descriptions and direct links to live URLs and details.
7. **Scene 07 & Scene 08 (`ConnectedTeamChapter.tsx`, `DirectContactSection.tsx`):** Displays all 8 services simultaneously with one-sentence customer explanations next to the `YOUR BUSINESS` orbital hub, followed by direct WhatsApp, phone, and email rows.

---

## 5. Production Verification Evidence

### Build & Static Checks
- `npm run typecheck`: **0 errors**
- `npm run lint`: **0 errors**
- `npm run build`: **26/26 static pages generated** into `out/`

### Automated Multi-Viewport & Interaction Verification (`scripts/verify_phase14.mjs`)
- Viewports checked (`0` horizontal overflow): `320px`, `375px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`
- Routes checked (`0` `<form>` elements, `0` console/page errors): `/`, `/work/`, `/work/amrit-palace/`, `/services/`, `/services/video-editing/`, `/about/`, `/contact/`, plus `/404` & `prefers-reduced-motion` check
- Interactive verification passed across Scenes `02`, `03` (step 2 & 3 image load check), `04`, `05`, `06`, and `07`
- Visual screenshots captured & reviewed in `docs/transformation/screenshots/phase-14/`

### Lighthouse Scores (`docs/transformation/lighthouse/phase-14/summary.json`)

| Route | Mobile Perf | Mobile A11y / BP / SEO | Desktop Perf | Desktop A11y / BP / SEO | Mobile Transfer |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `/` (`home`) | **93** | `100 / 100 / 100` | **100** | `100 / 100 / 100` | `348 KB` (`CLS 0`) |
| `/services/` | **100** | `100 / 100 / 100` | **100** | `100 / 100 / 100` | `328 KB` (`CLS 0`) |
| `/work/` | **95** | `100 / 100 / 100` | **100** | `100 / 100 / 100` | `358 KB` (`CLS 0`) |
| `/about/` | **100** | `100 / 100 / 100` | **100** | `100 / 100 / 100` | `274 KB` (`CLS 0`) |
