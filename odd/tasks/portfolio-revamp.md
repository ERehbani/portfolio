# Portfolio revamp

Branch: `feat/portfolio-revamp` · Locator: `odd/tasks/portfolio-revamp.md` · Engram: `odd/portfolio-revamp/tasks`

## Objective

Refresh elianrehbani.com without changing its visual identity: content that matches the 2025 CV,
faster loads, no layout shifts, entrance animations, responsive and spacing fixes, correct
language redirect, SEO + AI-readable files, animated certifications carousel, accessible
Experience/Projects, AA contrast in light and dark, and a more realistic, less boxy Services page.

## Constraints

- Keep the current design language (glass cards, bento grid, greys, Space Grotesk).
- Source of truth for experience: `public/pdf/CV-Elian-Rehbani-2025*.pdf`.
- No new runtime dependencies. RDD is off (global), so checks are functional + visual.
- Push / PR / merge stay with the owner.

## Decisions

- COSMEE: Aug 2023 – Aug 2025. Owner confirmed the Aug 2025 end (2026-12-04); start kept from the ES CV. No current job, so the Person JSON-LD omits `worksFor`.
- "Dazlabs" renamed to "Gravitad" (same role description, CV lists Gravitad Jan 2024 – Jan 2025).
- E11EVEN: Jan – Mar 2025 in both locales. Owner confirmed the Mar 2025 end (2026-12-04).
- Redirect: only visitors whose top-ranked Accept-Language is English go to `/en` (and `/servicios` -> `/services`); everybody else gets Spanish. A `lang` cookie set by the language toggle wins over the header.
- `engines.node` 20 -> 22.x: Vercel rejects Node 20 since 2026-10-01 and `@astrojs/vercel@8.0.3` only maps 18/20/22.

## Tasks

Route: T1–T7 inline (the parent held the code map and ran the browser loop). T8 delegated to one
writer (writer trigger: 2+ non-trivial files — page, section components, contact dialog).

- [x] T1 Shared layout: one `BaseLayout` with head/SEO for the 4 pages, inline theme script (no theme flash), woff2 fonts with metric fallback, optimized images, drop unused CDN CSS, Node 22.
- [x] T2 Locale redirect: pure `preferredLocale()` + test, middleware, `Vary`, toggle sets cookie.
- [x] T3 SEO/AI: canonical + hreflang + OG per page, valid JSON-LD, sitemap, robots with AI crawlers, `llms.txt` generated from i18n.
- [x] T4 Content: jobs, projects, about, certifications and skills from the CV.
- [x] T5 Home layout: flow layout, equal card padding, md 2-col, no height hacks, AA contrast, entrance animation.
- [x] T6 Experience/Projects a11y: articles, lists, `<time>`, labelled links, single scroll region, focus styles.
- [x] T7 Certifications: direction-aware slide, swipe, keyboard, clickable dots, live region, dialog title.
- [x] T8 Services: realistic content (process, deliverables, stack per service), editorial layout, SSR contact dialog, scroll reveal.

## Checks

- `npm run build` passes.
- `npm test` (node --test) for the locale parser.
- curl redirect matrix for Accept-Language + cookie.
- Browser screenshots: desktop 1440, tablet 820, mobile 390; light + dark.

## Progress

- T2: `npm test` 14/14 pass; curl matrix on dev: en-US / → 307 /en, es-AR / → 200, fr-FR / → 200, cookie lang=es + en-US → 200, cookie lang=en + es-AR → 307 /en, en-GB /servicios?ref=x → 307 /services?ref=x, es-AR /en → 200; `Vary: Accept-Language, Cookie`.
- T4: CV data in `src/i18n/{es,en}.json` (3 jobs, 5 projects, about, 4 certifications, 13 technologies); rendered on /en desktop screenshot.
- Build: `npx astro build` compiles server, client and prerenders /en, /services, /llms.txt; it exits 1 only in the `@astrojs/vercel` `astro:build:done` hook (`EPERM ... symlink node_modules`, Windows symlink permission). Not reproduced on Vercel's Linux builder — unverified locally.
- T1/T5: screenshots home desktop 1568 dark+light, 390/820 dark, 390/720 light; chip wrap at 390 fixed; skills mask moved off the card border.
- T3: JSON-LD on /en parses (Person, ProfilePage, WebSite; worksFor COSMEE); 1 h1, lang and canonical correct. robots.txt (AI crawlers, /api disallowed), sitemap 4 URLs + hreflang, `/llms.txt` 200 text/plain.
- T6/T7: carousel next → slide-in-from-right, ArrowLeft → slide-in-from-left, live region "2 de 4: Backend Developer", dot aria-current; projects panel present in SSR HTML (forceMount).
- T8: services desktop dark+light and 390 light checked, no horizontal overflow; dialog opens from `data-contact="Landing"` with the project preselected and no hash jump. Form submit not exercised (would send a real email). Navbar band fixed so content no longer shows above it.
- Commits: e07cd23 (T2), f15ee17 (T1, T4–T7), 8b15589 (T8), 9b4ad5f (T3).
- Follow-ups: `src/pages/api/contact.ts` interpolates user input into the email HTML and logs the body; unused deps (embla, motion, astro-i18n, speed-insights) and old public images (Profile.jpg, Profile1.jpg, notion-face.png, *.png flags) left in place.
