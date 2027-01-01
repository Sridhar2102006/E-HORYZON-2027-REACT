# E-HORYZON 2K27 — React + Vite Application

Official frontend for **E-HORYZON 2K27**, organized by the **Innovation and Entrepreneurship Forum (IEF@KEC)** at Kongu Engineering College, migrated cleanly from vanilla HTML/CSS/JS into a modular React + Vite + React Router architecture with **zero UI/UX changes**.

## Quick Start

```bash
npm ci
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build & Preview

```bash
npm run build
npm run preview
```

## Project Structure

```text
E-HORYZON-2027-REACT/
├── public/
│   ├── assets/                 # All images, SVGs, WebP logos & 3D GLB trophy
│   └── _redirects              # SPA fallback rule for static hosts
├── src/
│   ├── app/
│   │   ├── App.jsx             # BrowserRouter, ScrollManager & Suspense shell
│   │   └── routes.jsx          # Lazy-loaded routes + legacy .html redirects
│   ├── config/
│   │   └── eventsData.js       # Central event catalog, art map, departments & routes
│   ├── services/
│   │   └── registrationService.js # Backend-ready registration API layer (Node/Express/Postgres)
│   ├── features/
│   │   ├── home/               # Landing page (WebGL hero, countdown, 3D trophy, arena, bazaar, guests)
│   │   ├── schedule/           # Searchable 18-event directory + Saved shortlist modal
│   │   ├── about/              # IEF@KEC ecosystem, leadership & organizing team
│   │   ├── flagship/
│   │   │   └── pitch-for-tomorrow/
│   │   ├── fabex/              # FabEX 3D carousel + 6 individual event folders
│   │   ├── technopreneur/      # Technopreneur 3D carousel + 4 individual event folders
│   │   ├── talentia/           # Talentia 3D carousel + 5 individual workshop folders
│   │   ├── thirai-trivia/      # Cinema showcase + 5-poster reel + registration entry
│   │   ├── udyami-bazaar/      # Campus marketplace zones + stall hosting guide
│   │   └── registration/       # Shared EventDetailPage, RegistrationStudio & GuidelinesViewerModal
│   ├── shared/
│   │   ├── animations/         # ParticleBackground (WebGL+2D) & PitchTrophy3D (Three.js)
│   │   ├── components/         # ArenaNav, BentoCarousel, CategorySwitcher, DetailsDialog, Footer
│   │   ├── hooks/              # useBodyClass, useDocumentTitle, useScrollReveal
│   │   ├── layouts/            # ArenaLayout
│   │   └── styles/             # Preserved original CSS stylesheets
│   └── main.jsx
├── docs/                       # Architecture, developer, event, deployment & migration guides
├── .env.example
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Feature-based architecture, routing & CSS strategy
- [docs/DEVELOPER_GUIDE.md](docs/DEVELOPER_GUIDE.md) — Updating events, coordinators, fees, countdown, schedule & backdrops
- [docs/ADD_NEW_EVENT.md](docs/ADD_NEW_EVENT.md) — Step-by-step guide to add a new event or category
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Production build, SPA fallback & future backend connection
- [docs/MIGRATION_REPORT.md](docs/MIGRATION_REPORT.md) — Complete source audit & visual/functional verification results

## Current Limitations

- Registration runs in **design preview mode** (`VITE_EVENT_MODE=preview` in `.env.example`): form validation, dynamic fee calculation, and payment screenshot attachment work client-side, while live payment processing and database persistence await the Node.js/Express/PostgreSQL backend.
- Saved schedule items are persisted in `localStorage` on the user's browser only.
