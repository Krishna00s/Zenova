# ZENOVA — Homepage Storyboard (9 Chapters)
**Narrative Arc:** *From Overlooked to Recognized* (`Curiosity → Realization → Urgency → Desire → Trust → Action`)

---

## Chapter 01 — Cinematic Opening (Hero)
- **Business Purpose:** Establish immediate credibility and prove Zenova builds real, distinctive digital work.
- **Headline:** `DON'T COMPETE. STAND APART.`
- **Copy:** `You run your business. We build its presence.`
- **Primary Visual:** Dominant live showcase of **Amrit Palace** paired with **ARDAN Renovation** & **Royal Fitness Gym** frames.
- **Composition:** 12-col asymmetric split; 6-col `Instrument Serif` display (`88–140px`) + CTAs (`Explore our work`, `Let's talk`) left, layered project frames right.
- **Interaction & Motion:** Zero preloader, `opacity: 1` immediately; top hairline draws (`scaleX: 0 → 1`), image frame settles (`scale: 1.03 → 1`).
- **Mobile:** Single-column stack; headline + CTAs above fold, Amrit Palace frame + 2-up ARDAN/Fitness below.
- **A11y / Assets / Perf:** `<h1>` semantic landmark, `fetchPriority="high"` + `<link rel="preload">` on `amrit-palace/desktop-md.webp` (`28.9 KB`).

## Chapter 02 — The Uncomfortable Truth
- **Business Purpose:** Trigger *Realization* — great businesses lose customers daily simply because they look invisible or outdated online.
- **Headline:** `Great businesses get overlooked every day.`
- **Copy:** `People judge your business in seconds—before they ever walk in or call.`
- **Primary Visual:** Minimal dark-on-ivory typographic contrast card comparing "Invisible online" vs "Recognized at first glance" (DOM/SVG UI, zero stock photos).
- **Composition:** Full-width `#0B100D` cinematic black band with oversized `Instrument Serif` statement and a clean 2-column before/after perception diagram.
- **Interaction & Motion:** Subtle toggle or scroll-triggered rule wipe revealing the contrast.
- **Mobile:** Vertical stack with crisp 20px side margins; no horizontal scroll.
- **A11y / Assets / Perf:** High-contrast `#F5F2E9` on `#0B100D`; pure CSS/SVG (`0 KB` extra images).

## Chapter 03 — Discovery: Google, Websites & Local Visibility
- **Business Purpose:** Show what SEO, Google Business Profile, and fast websites *actually do* without technical jargon.
- **Headline:** `Be the first business they find.`
- **Copy:** `When someone searches nearby, your website and Google profile should make the choice obvious.`
- **Primary Visual:** Interactive/styled local search & Google Business Profile UI demonstration (showing clean hours, map pin, website link, and click-to-call).
- **Composition:** Ivory `#F5F2E9` surface; 5-col narrative left, 7-col interactive search-to-website preview right.
- **Interaction & Motion:** Hover/tap tabs switching between `Local Search`, `Your Website`, and `Direct Call`.
- **Mobile:** Tabs stack cleanly above the preview frame; 44px touch targets.
- **A11y / Assets / Perf:** `role="tablist"` keyboard support; lightweight SVG/DOM UI.

## Chapter 04 — Attention: Content, Video & Social Feeds
- **Business Purpose:** Demonstrate how video editing, reels, and active social feeds turn casual scrollers into attentive audiences.
- **Headline:** `Earn attention where people already spend their time.`
- **Copy:** `Short videos, clear visuals, and consistent posting keep your business top of mind.`
- **Primary Visual:** Art-directed 3-frame vertical 9:16 editorial composition using genuine studio/production imagery (`cap_video_natural.webp`, `photo_create_natural.webp`) + typographic pacing markers (`00:03 Hook`, `00:15 Story`, `00:30 Action`).
- **Composition:** Soft Mineral `#D5DECD` / Ivory band with asymmetric staggered vertical frames.
- **Interaction & Motion:** Restrained mask reveal (`clip-path`) on scroll; zero fake autoplay video.
- **Mobile:** 2-column or horizontal-safe staggered stack.
- **A11y / Assets / Perf:** Lazy-loaded WebP assets; meaningful alt text; zero video bloat.

## Chapter 05 — Recognition: Branding, Creators & Consistency
- **Business Purpose:** Explain how branding, ads, and local creator collaborations build familiarity and trust.
- **Headline:** `Familiarity makes people choose you.`
- **Copy:** `Consistent design, targeted ads, and trusted local creators turn strangers into regulars.`
- **Primary Visual:** Editorial 3-pillar index (`Design & Identity`, `Targeted Ads`, `Local Creators`) paired with hairline dividers.
- **Composition:** Deep Forest `#14291F` surface with `#F5F2E9` type and `#A7BCAC` sage accents.
- **Interaction & Motion:** Hairline rules draw across on scroll; keyboard-accessible row focus.
- **Mobile:** Clean single-column numbered rows (`01`–`03`).
- **A11y / Assets / Perf:** WCAG AA+ contrast (`#A7BCAC` on `#14291F`); zero external assets.

## Chapter 06 — Proof: Real Websites, Live in Production
- **Business Purpose:** Deliver undeniable *Trust* through 5 live, clickable websites built across diverse industries.
- **Headline:** `Real websites, live in production.`
- **Copy:** `Every site below is live. Click through and judge the work yourself.`
- **Primary Visual:** Approved dark, immersive showcase (`#0B100D`) featuring **Amrit Palace**, **Arogya Path**, **ARDAN Renovation**, **Royal Fitness Gym**, and **Janta Hospital**.
- **Composition:** Varied editorial arrangements (wide split, asymmetric 2-up, dark inverted feature, index row) with `View website ↗` and `Project details`.
- **Interaction & Motion:** Curtain mask reveals + desktop-only subtle parallax (`>= 1024px`).
- **Mobile:** Full-width `desktop-md.webp` previews with lazy loading.
- **A11y / Assets / Perf:** `<ProjectPicture>` responsive WebP (`14–29 KB` mobile); `rel="noopener noreferrer"`.

## Chapter 07 — Connected Growth: Zenova Handles the Digital Side
- **Business Purpose:** Show how all 7 capabilities work as one coordinated team so the owner stays focused on their business.
- **Headline:** `Everything works together.`
- **Copy:** `Your website, search visibility, content, and campaigns move in one direction—managed by one team.`
- **Primary Visual:** Connected 7-discipline typographic index (`01`–`07`) linking directly to `/services/[slug]/`.
- **Composition:** Ivory `#F5F2E9` 12-column editorial table with `1px` rules.
- **Interaction & Motion:** Left forest border highlight + diagonal arrow shift on hover/`focus-visible`.
- **Mobile:** Stacked rows with category tag and `Explore ↗` link.
- **A11y / Assets / Perf:** Full keyboard navigation; zero accordion traps; `prefetch={false}`.

## Chapter 08 — Working Together: Clear Ongoing Responsibilities
- **Business Purpose:** Remove friction and ambiguity around how an engagement actually runs.
- **Headline:** `You run your business. We build its presence.`
- **Copy:** `Four clear steps from first conversation to ongoing growth.`
- **Primary Visual:** 4-column Swiss grid (`01 Talk` → `02 Plan` → `03 Create` → `04 Launch & Grow`).
- **Composition:** Stone `#F3EFE7` hairline-bordered 4-cell matrix.
- **Interaction & Motion:** Subtle staggered settle on scroll (`data-swiss-settle`).
- **Mobile:** 1-column / 2-column responsive grid.
- **A11y / Assets / Perf:** Semantic `<ol>`/heading hierarchy; `0 KB` media.

## Chapter 09 — Closing Statement & Direct Contact
- **Business Purpose:** Convert *Trust* into immediate *Action* with zero forms.
- **Headline:** `You've built the business. Now let's build the brand.`
- **Copy:** `Reach us directly on WhatsApp, by phone, or by email.`
- **Primary Visual:** Deep Forest `#14291F` monolith left + 3 direct-action rows right (`Chat on WhatsApp`, `Give us a call`, `Send us an email`).
- **Composition:** Asymmetric 5/7 split closing with hairline brand signature.
- **Interaction & Motion:** Tactile `.swiss-press` + `.swiss-arrow` transitions.
- **Mobile:** Full-width 44px+ touch-friendly action rows.
- **A11y / Assets / Perf:** Verified `wa.me/919693821174`, `tel:+919693821174`, `mailto:krishnaoncreation@gmail.com`.
