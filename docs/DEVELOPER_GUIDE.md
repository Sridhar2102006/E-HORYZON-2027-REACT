# Developer Guide

## 1. Modifying Event Details, Fees, Team Limits, Coordinators & Guidelines

All 17 events are configured in **`src/config/eventsData.js`** under `EHORYZON_EVENTS`.
Each individual event folder (for example, `src/features/fabex/events/mech-arena/event.config.js`) re-exports its slice from `eventsData.js` so you can inspect or override per-event configuration in one place.

To update an event:
1. Open `src/config/eventsData.js` and locate the event key (e.g., `'mech-arena'`).
2. Edit `title`, `tagline`, `paragraphs`, `date`, `venue`, `fee`, `feeType` (`'member'` or `'team'`), `maxTeam`, `intraOnly`, `coordinators`, `guidelines`, or `rulebook`.
3. To add a coordinator portrait photo, place the image in `public/assets/coordinators/` and set:
   ```js
   { name: 'RITHESH V K', phone: '+916381695612', photo: '/assets/coordinators/rithesh.jpg' }
   ```
   When `photo` is `''`, the UI automatically renders a gold-on-obsidian initials badge.

## 2. Replacing a Cinematic Backdrop

1. Place the new `.webp` or `.jpg` image in `public/assets/`.
2. Update the path for that event ID in `EVENT_ART` inside `src/config/eventsData.js`.
3. For category heroes (`FabEX`, `Technopreneur`, `Talentia`, `Udyami Bazzar`, `Pitch For Tomorrow`), update the corresponding `background` URL in `src/shared/styles/fabex.css`, `categories.css`, `udyami-bazzar.css`, or `pitch-for-tomorrow.css`.

## 3. Updating the Countdown Timer

Open `src/features/home/HomePage.jsx` and update:
```js
const targetTimestamp = new Date('2027-02-19T09:00:00+05:30').getTime();
```
Update the `#timer-target-label` and `.timer-note` text right below in the same file when the official 2027 date is confirmed.

## 4. Updating the Schedule

Open `src/features/schedule/SchedulePage.jsx` and update the `GROUPS` and `ITEMS` arrays (times, venues, descriptions, and routes). Saved bookmarks are stored in `localStorage` under `ehoryzon-2k27-saved-v2`.

## 5. Modifying Shared Components

- **Navigation Bar (Category pages):** `src/shared/components/ArenaNav.jsx`
- **Footer:** `src/shared/components/Footer.jsx`
- **3D Bento Carousel:** `src/shared/components/BentoCarousel.jsx`
- **Registration Form:** `src/features/registration/RegistrationStudio.jsx`
- **Guidelines Rulebook Modal:** `src/features/registration/GuidelinesViewerModal.jsx`

## 6. Connecting a Future Backend (Node.js + Express + PostgreSQL)

1. Copy `.env.example` to `.env` and set:
   ```env
   VITE_API_BASE_URL=https://your-api-domain.com/api
   VITE_EVENT_MODE=live
   ```
2. Implement `POST /api/registrations` on your Express server accepting `multipart/form-data` (`eventId`, `participationType`, `teamName`, `lead`, `members`, `selectedTheme`, `paymentProof`).
3. `src/services/registrationService.js` will automatically switch from preview mode to `fetch(`${API_BASE_URL}/registrations`)`.
