# How to Add a New Event or Category

## Adding a New Event to an Existing Arena

Let's say you want to add **Robo Soccer** under **FabEX**:

### 1. Add the Event Config
In `src/config/eventsData.js`:
- Add `'robo-soccer': { id: 'robo-soccer', category: 'FabEX · Robotics', backUrl: '/fabex', backLabel: 'FabEX', title: 'Robo Soccer', ... }` to `EHORYZON_EVENTS`.
- Add `'robo-soccer': '/assets/robo-soccer-hero.webp'` to `EVENT_ART`.
- Add `'robo-soccer': '/fabex/robo-soccer'` to `EVENT_ROUTE_MAP`.

### 2. Create the Event Folder & Entry Component
Create `src/features/fabex/events/robo-soccer/event.config.js`:
```js
import { EHORYZON_EVENTS, EVENT_ART } from '../../../../config/eventsData';

export const eventConfig = {
  ...EHORYZON_EVENTS['robo-soccer'],
  backdrop: EVENT_ART['robo-soccer']
};
```

Create `src/features/fabex/events/robo-soccer/RoboSoccerPage.jsx`:
```jsx
import { EventDetailPage } from '../../../registration/EventDetailPage';
import { eventConfig } from './event.config';

export function RoboSoccerPage() {
  return <EventDetailPage eventId={eventConfig.id} />;
}
```

### 3. Register the Route
In `src/app/routes.jsx`:
- Add a `lazy(() => ...)` import for `RoboSoccerPage`.
- Add `{ path: '/fabex/robo-soccer', element: <RoboSoccerPage /> }` to `routes`.

### 4. Add to the Arena Carousel & Schedule
- Add the card object to `FABEX_ITEMS` in `src/features/fabex/FabEXPage.jsx`.
- Add the schedule entry to `ITEMS` in `src/features/schedule/SchedulePage.jsx` (and update the `FabEX` pill count).

---

## Adding a New Event Category

1. Create `src/features/<category-name>/<Category>Page.jsx` using `ArenaLayout` and `BentoCarousel` (or a custom grid).
2. Add the route in `src/app/routes.jsx`.
3. Add the navigation link in `src/shared/components/ArenaNav.jsx` and `src/shared/components/CategorySwitcher.jsx`.
4. Add the category card in `ARENA_ITEMS` inside `src/features/home/HomePage.jsx` if it belongs in the home discovery carousel.
