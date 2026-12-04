import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import { openDatabase } from './db/index.js';
import { migrateDatabase } from './db/migrate.js';

if (process.env.NODE_ENV !== 'development' || process.env.DEMO_ACCOUNT_ENABLED !== 'true') {
  throw new Error('Demo seeding is disabled. Set NODE_ENV=development and DEMO_ACCOUNT_ENABLED=true explicitly.');
}
const password = process.env.DEMO_ACCOUNT_PASSWORD;
if (!password || password.length < 1 || password.length > 256) {
  throw new Error('Set DEMO_ACCOUNT_PASSWORD to the demo account password before seeding.');
}

const db = openDatabase();
try {
  migrateDatabase(db);
  const existing = db.prepare('SELECT id, is_demo FROM users WHERE username = ? COLLATE NOCASE').get('Info');
  if (existing && existing.is_demo !== 1) {
    throw new Error('The username Info already belongs to a non-demo account; refusing to overwrite it.');
  }

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  if (existing) {
    db.prepare(`UPDATE users SET full_name = ?, password_hash = ?, status = 'active',
      updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?`)
      .run('info info', passwordHash, existing.id);
  } else {
    const userId = randomUUID();
    const createDemo = db.transaction(() => {
      db.prepare(`INSERT INTO users (id, username, full_name, password_hash, is_demo)
        VALUES (?, 'Info', 'info info', ?, 1)`).run(userId, passwordHash);
      db.prepare('INSERT INTO profiles (user_id) VALUES (?)').run(userId);
    });
    createDemo();
  }
  console.log('Demo account ready: Info');
} finally {
  db.close();
}
