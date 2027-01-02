import http from 'node:http';
import { openDatabase } from './db/database.js';
import { seedDevUsers } from './db/seedDevUsers.js';
import { createBillingApp } from './app.js';

const PORT = Number(process.env.BILLING_PORT || 5050);
const DB_PATH = process.env.BILLING_DB_PATH || undefined;

const db = openDatabase(DB_PATH);
seedDevUsers(db);

const handler = createBillingApp({ db });
const server = http.createServer((req, res) => {
  handler(req, res);
});

server.listen(PORT, () => {
  console.log(`[ehoryzon-billing] Listening on http://localhost:${PORT}`);
});
