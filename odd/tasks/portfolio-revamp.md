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

- COSMEE: Aug 2023 – Aug 2025. Owner confirmed the Aug 2025 end (2026-12-04); start kept from the ES CV. The Person JSON-LD `worksFor` lists only jobs without an end date (useTeam since round 2).
- "Dazlabs" renamed to "Gravitad" (same role description, CV lists Gravitad Jan 2024 – Jan 2025).
- E11EVEN: Jan – Mar 2025 in both locales. Owner confirmed the Mar 2025 end (2026-12-04).
- useTeam: Full Stack Developer, Jan 2026 – present (owner, 2026-12-04). Highlights and stack come from the owner's "CV useTeam" doc; bullets stay generic (insurtech/legaltech only, no internal project names). Headline role, meta and About switch from Frontend to Full Stack to match.
- One screen on tablet and desktop (owner's core idea): md and lg use `h-dvh`; only Experience scrolls inside its card. The lg top row is sized by About's content so it never scrolls and never leaves empty space.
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

Round 2 (owner feedback, 2026-12-04). Route: inline (CSS/class changes the parent already had mapped, browser loop in the parent).

- [x] T9 Light-mode contrast: cards get a white surface, darker line and soft shadow in light mode only.
- [x] T10 No page scroll on tablet and desktop: `md:h-dvh`, content-sized top row, Experience scrolls inside; tighter spacing under 760px tall.
- [x] T11 About vertically centred.
- [x] T12 useTeam job (Jan 2026 – present) and Full Stack headline.
- [x] T13 Technology popovers ("Deploy: Vercel"), on hover and keyboard focus, localized.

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
- Commits: e07cd23 (T2), f15ee17 (T1, T4–T7), 8b15589 (T8), 9b4ad5f (T3), df029d3 (COSMEE end), a9ecf9b (T9–T11), 95cc0f2 (T12–T13).
- T9–T13: iframe probe at 768x1024, 820x1180, 1024x768, 1180x820, 1280x720, 1366x768, 1440x900, 1920x1080 in es and en: no page scroll in any of the 16, only Experience scrolls inside. Fixed a page overflow in es at 1024x768 caused by the absolute sr-only "opens in a new tab" text escaping the unpositioned scroll panel (panel is now `relative`). Screenshots: 1920 light, 820 light es, 1366 dark es, 390 light. Hover shows "Deploy: Vercel". `npm test` 14/14; build compiles and prerenders, then the known Windows EPERM in the Vercel adapter hook. `llms.txt` and JSON-LD `worksFor` list useTeam.
- Follow-ups: `src/pages/api/contact.ts` interpolates user input into the email HTML and logs the body; unused deps (embla, motion, astro-i18n, speed-insights) and old public images (Profile.jpg, Profile1.jpg, notion-face.png, *.png flags) left in place.
