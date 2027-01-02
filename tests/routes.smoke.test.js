import assert from 'node:assert/strict';
import { EHORYZON_EVENTS, getEventRoute } from '../src/config/eventsData.js';
import { SCHEDULE_ITEMS } from '../src/features/schedule/schedule.data.js';

const ids = Object.keys(EHORYZON_EVENTS);
assert.equal(ids.length, 18, 'Expected 18 configured events in EHORYZON_EVENTS');
assert.equal(SCHEDULE_ITEMS.length, 19, 'Expected 19 schedule items including Talentia & Udyami Bazzar');

for (const id of ids) {
  const ev = EHORYZON_EVENTS[id];
  const route = getEventRoute(id);
  assert.ok(route.startsWith('/'), `Route for ${id} must start with /`);
  assert.ok(Array.isArray(ev.coordinators) && ev.coordinators.length > 0, `${id} must define coordinators`);
  assert.ok(Array.isArray(ev.guidelines) && ev.guidelines.length > 0, `${id} must define guidelines`);
  assert.ok(typeof ev.fee === 'number' && typeof ev.maxTeam === 'number', `${id} must define numeric fee & maxTeam`);
}

console.log('Smoke test passed:', ids.length, 'events and', SCHEDULE_ITEMS.length, 'schedule items verified.');
