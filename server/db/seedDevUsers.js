import crypto from 'node:crypto';
import { hashPassword } from './database.js';

export function seedDevUsers(db) {
  const existingCount = db.prepare('SELECT COUNT(*) AS count FROM admin_users').get().count;
  if (existingCount > 0) return { seeded: 0 };

  if (process.env.NODE_ENV === 'production' && !process.env.SEED_SUPER_ADMIN_EMAIL) {
    return { seeded: 0 };
  }

  const users = [
    {
      username: process.env.SEED_SUPER_ADMIN_EMAIL || 'superadmin@ehoryzon.local',
      password: process.env.SEED_SUPER_ADMIN_PASSWORD || 'Eh27SuperAdmin!Dev',
      role: 'SUPER_ADMIN',
      assignedEvents: ['*']
    },
    {
      username: process.env.SEED_FINANCE_ADMIN_EMAIL || 'finance@ehoryzon.local',
      password: process.env.SEED_FINANCE_ADMIN_PASSWORD || 'Eh27Finance!Dev',
      role: 'FINANCE_ADMIN',
      assignedEvents: ['*']
    },
    {
      username: process.env.SEED_COORDINATOR_EMAIL || 'coordinator@ehoryzon.local',
      password: process.env.SEED_COORDINATOR_PASSWORD || 'Eh27Coord!Dev',
      role: 'EVENT_COORDINATOR',
      assignedEvents: ['*']
    }
  ];

  const now = new Date().toISOString();
  const insert = db.prepare(`
    INSERT INTO admin_users (id, username, password_hash, role, assigned_events, is_active, created_at)
    VALUES (?, ?, ?, ?, ?, 1, ?)
  `);

  for (const user of users) {
    insert.run(
      crypto.randomUUID(),
      user.username.toLowerCase(),
      hashPassword(user.password),
      user.role,
      JSON.stringify(user.assignedEvents),
      now
    );
  }

  return { seeded: users.length };
}
