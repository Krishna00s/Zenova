# ZENOVA ENTERPRISES — Production Deployment Checklist

- [x] **Workspace Verified:** `C:\Projects\Zenova-main` (OneDrive unmodified).
- [x] **TypeScript:** `npm run typecheck` passes with 0 errors.
- [x] **ESLint:** `npm run lint` passes with 0 errors and 0 warnings.
- [x] **Next.js Static Build:** `npm run build` exports 26 static files cleanly to `out/`.
- [x] **SEO Files Present:** `out/sitemap.xml` and `out/robots.txt` verified.
- [x] **Canonical Domain:** `https://zenova-enterprises.vercel.app` configured in `src/config/site.ts`.
- [x] **Contact Channels Verified:** WhatsApp `+91 96938 21174`, Phone `tel:+919693821174`, Email `mailto:krishnaoncreation@gmail.com`.
- [x] **No Fake Forms:** Zero `<form>` elements or mock submissions remain.
- [x] **Portfolio Verified:** All 10 live URLs, neutral classifications, and WebP screenshots verified.
- [x] **Accessibility:** Lighthouse Accessibility `100/100` across all Phase 11 audits; `currentColor` focus rings, keyboard & reduced-motion verified.
- [x] **Lighthouse (Phase 11):** Desktop Perf `99–100`, Mobile Perf `92–100`, `CLS = 0` across all 7 tested routes, Best Practices `100`, SEO `100`.
- [ ] **Founder Review:** Confirm working hours / response commitment in `src/config/contact.ts` and approve local `out/` build before pushing to GitHub / Vercel.
