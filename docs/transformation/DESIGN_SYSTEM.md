# ZENOVA ENTERPRISES — Design System Specification

**Version:** 3.0 (Phase 07 Master Direction — Ready for Phase 08 Implementation)  
**Location:** `src/app/globals.css` & `src/app/layout.tsx`  

---

## 1. Color Tokens (v3.0 Evolution)

| Token | Phase 03–06 | Phase 07 Target | Role |
|---|---|---|---|
| `--color-ivory` | `#FBF9F5` | `#F5F2E9` | Editorial Ivory primary canvas |
| `--color-stone` | `#F3EFE7` | `#D5DECD` / `#ECE8DD` | Soft Mineral / warm secondary surface |
| `--color-forest` | `#172D22` | `#14291F` | Deep Forest architectural surface & primary CTA |
| `--color-cinematic-black` | `#0F1F17` | `#0B100D` | Cinematic Black for dark proof & contrast chapters |
| `--color-sage` | `#A7BCAC` | `#A7BCAC` | Muted Sage accent on dark forest/black surfaces |
| `--color-ink` | `#111A15` | `#111A15` | Primary high-contrast ink |

---

## 2. Typography System (2-Font Evaluation)

- **Phase 03–06 Baseline:** `Cormorant Garamond` + `Plus Jakarta Sans` + `JetBrains Mono`.
- **Phase 07–08 Target (2-Font System):**
  1. **Expressive Display:** `Instrument Serif` (`400` normal & italic) — tighter, taller contemporary proportions for `80–160px` headlines; italic used selectively for emphasis.
  2. **Headline, Body & Metadata:** `Manrope` (`400`, `500`, `600`, `700`) — `16–19px` body, `12–14px` uppercase `tabular-nums` metadata. Eliminates the 3rd font family to reduce network weight and unify UI typography.

---

## 3. Grid, Spacing & Motion Rules

- **Grid:** 12-col desktop (`48–96px` margins), 8-col tablet, 4-col mobile (`20–24px` margins).
- **Section Rhythm:** `112–192px` desktop vertical padding; `56–96px` mobile vertical padding.
- **Motion:** `--motion-micro: 180ms`, `--motion-section: 500ms`, `--motion-editorial: 750ms`; `opacity: 1` SSR default; `prefers-reduced-motion` strictly honored.
- **Interior Pages (Phase 09):** Applied the v3.0 surface alternation (`bg-ivory`, `bg-forest-deep`, `bg-stone`, `bg-mineral`, `bg-forest`) across `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/about`, and `/contact`, replacing rigid checklists with business-outcome demonstrations and varied editorial grids.
- **Creative Engineering (Phase 10):** Mixed `Manrope` bold display statements (`font-sans font-semibold tracking-[-0.03em]`) with `Instrument Serif` editorial headlines, added `LiveExhibition` `zenova-exhibit-enter` transitions + keyboard arrows + progress bar, and standardized `currentColor` focus-visible rings.
- **Definitive System & Hardware Shells (Phase 12):** Added monochromatic interlocking Z SVG logo variants (`forest` on `#F5F2E9`, `ivory` on dark forest), reusable CSS hardware frames (`LaptopShell`, `TabletShell`, `PhoneShell`), restricted `Instrument Serif` strictly to major editorial headlines (nav/buttons/commercial statements in `Manrope`), and established visual components for Search Simulation, Layered Discovery, Cedar & Roast Concept Reels/Campaign, and the Dark Forest Orbital Capability Diagram.
