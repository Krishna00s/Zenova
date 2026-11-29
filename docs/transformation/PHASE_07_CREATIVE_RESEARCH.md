# ZENOVA — Phase 07 Creative Research
**Date:** November 29, 2026 | **Method:** Live Headless Chrome Inspection (`1440×900`)

---

## 1. Inspected Creative Studios (Direct Observations)

| Studio / URL | Status | Observed Typography & Palette | Distinctive Craft & Performance Trade-off |
|---|---|---|---|
| **Lusion** (`https://lusion.co/`) | HTTP 200 | `Aeonik` grotesk (`36px` restrained lead statement); `#FFFFFF` / `#F0F1FA` | Ultra-minimal 4-link nav (`Home`, `About us`, `Projects`, `Labs`). Leads with a concise single-sentence value statement over an interactive WebGL `<canvas>`. High GPU/bundle cost. |
| **Obys Agency** (`https://obys.agency/`) | HTTP 200 | Custom `Obys` serif; stark `#FFFFFF` / `#000000` contrast | 2-link top nav (`Work`, `About`). Lets large expressive serif typography and `<canvas>` visual pacing carry the entire brand authority without card clutter. |
| **Unseen Studio** (`https://unseen.co/`) | HTTP 200 | `Neue Montreal` (`28.8px` base); transparent/dark interactive `<canvas>` | 3-link nav (`Index`, `Projects`, `Contact`). Disciplined typographic restraint paired with full-bleed motion storytelling. Heavy WebGL dependency. |
| **Immersive Garden** (`https://immersive-g.com/`) | HTTP 200 | `PSTimes` serif (`56px` display) + `sans-serif`; `#E8E8E8` warm light neutral + `#030303` ink | Strongest editorial serif-to-neutral pairing observed. Warm light surface makes `#030303` serif type feel like a printed monograph before transitioning into `<canvas>` scenes. |
| **Darkroom** (`https://www.darkroomagency.com/`) | HTTP 200 | `STK Bureau Serif Book` (`28px`) + `sans-serif`; `#FFFFFF` / `#000000` | 4-link lowercase nav (`services`, `case studies`, `about`, `the observatory`). Commercial growth positioning paired with `<video>` instead of WebGL, keeping DOM accessible. |

### Access Limitations (Documented Honestly)
- `https://locomotive.ca/` & `https://locomotive.ca/en/work/editorial-new`: Returned HTTP `403` Cloudflare challenge (`"Just a moment..."`); no observations fabricated.
- `https://www.rejouice.com/`: Exceeded `15,000 ms` navigation timeout during automated load.

---

## 2. Strategic Takeaways for Zenova

1. **Two-Font Authority:** Top studios pair one sharp display serif (`PSTimes`, `STK Bureau`) with one clean sans (`Neue Montreal`, `Aeonik`) — avoiding 3+ font families and avoiding italicizing every heading.
2. **Dramatic Surface Polarity:** Alternating between warm light editorial paper (`#F5F2E9`) and near-black cinematic blocks (`#0B100D` / `#14291F`) creates unforgettable rhythm without neon gradients.
3. **Interactive Proof Without WebGL Bloat:** Instead of heavy `<canvas>` loops that hurt mobile performance, Zenova can achieve international-grade storytelling through **interactive DOM/SVG demonstrations** (search visibility, feed attention, brand consistency) + deferred GSAP scroll choreography.
4. **Navigation Discipline:** 4 concise links (`Work`, `Services`, `About`, `Contact`) plus one clear conversation CTA.
