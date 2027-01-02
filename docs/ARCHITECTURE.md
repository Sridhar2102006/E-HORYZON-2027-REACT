# Application Architecture

## 1. Design Philosophy

This codebase uses a **feature-based modular architecture** on top of **React 19**, **Vite 6**, and **React Router 7**. Each arena, flagship event, workshop, and standalone page lives in its own feature folder while sharing layouts, animations, and registration primitives.

## 2. Folder Responsibilities

| Folder | Responsibility |
| --- | --- |
| `src/app/` | Root `BrowserRouter`, hash/scroll restoration (`ScrollManager`), `Suspense` boundary, and lazy-loaded route table (`routes.jsx`). |
| `src/config/` | Single source of truth for all 18 event definitions (`EHORYZON_EVENTS`), hero art (`EVENT_ART`), KEC departments (`KEC_DEPARTMENTS`), and route slugs (`EVENT_ROUTE_MAP`). |
| `src/services/` | Backend communication boundary (`registrationService.js`), isolated from UI components for clean integration with Node.js + Express + PostgreSQL. |
| `src/features/` | Domain-specific pages (`home`, `schedule`, `about`, `fabex`, `technopreneur`, `talentia`, `workshops`, `thirai-trivia`, `udyami-bazaar`, `flagship/pitch-for-tomorrow`, `registration`). |
| `src/shared/animations/` | Imperative canvas/WebGL components (`ParticleBackground.jsx`, `PitchTrophy3D.jsx`) wrapped safely in `useEffect` with full unmount cleanup. |
| `src/shared/components/` | Reusable UI (`ArenaNav`, `BentoCarousel`, `CategorySwitcher`, `DetailsDialog`, `Footer`). |
| `src/shared/hooks/` | `useDocumentTitle`, `useBodyClass` (applies page-specific body classes cleanly on mount/unmount), and `useScrollReveal`. |
| `src/shared/styles/` | Preserved original CSS files with normalized `/assets/...` paths so nested SPA routes resolve every image and texture. |
| `public/assets/` | Static images, WebP institutional logos, SVG posters/icons, and `E-HORYZON-Gold-Trophy.glb`. |

## 3. Routing Architecture

Every route is lazy-loaded via `React.lazy()` for fast initial page loads:

- `/` — Landing page
- `/schedule` — Event schedule directory
- `/about` — IEF@KEC ecosystem & leadership
- `/flagship/pitch-for-tomorrow` — Flagship Pitch For Tomorrow page
- `/fabex` & `/fabex/:slug` — FabEX arena + 6 individual event pages
- `/technopreneur` & `/technopreneur/:slug` — Technopreneur arena + 4 individual event pages
- `/talentia` — TALENTIA – Cultural Fest (Intra-College event & tiered registration)
- `/workshops` & `/workshops/:slug` — Workshops arena + 5 individual workshop pages (with legacy `/talentia/:slug` redirects)
- `/thirai-trivia` & `/thirai-trivia/register` — Cinema showcase & intra-college registration
- `/udyami-bazzar` — Campus marketplace & stall zones

### Legacy Compatibility
Bookmarks and links from the static site (e.g., `/fabex.html`, `/schedule.html`, `/pitch-for-tomorrow.html`, `/event.html?id=mech-arena`, and `/event.html?id=detx-forum`) automatically redirect to their canonical React routes without breaking existing links.

## 4. Styling Strategy

All original stylesheets are preserved in `src/shared/styles/`:
1. `style.css` is imported once globally in `src/main.jsx`.
2. Page-specific stylesheets (`arena.css`, `schedule.css`, `about.css`, `categories.css`, `fabex.css`, `thirai-trivia.css`, `udyami-bazzar.css`, `event.css`, `pitch-for-tomorrow.css`) are imported by the lazy-loaded page components that use them.
3. `useBodyClass` attaches and cleans up page-level `<body>` classes (`ev-page`, `ev-pft`, `pft-page`, `sch-page`, `about-page`, `cat-page`, `fabex-page`) so styles remain scoped without leaking across navigation.
