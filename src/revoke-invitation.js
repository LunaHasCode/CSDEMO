import 'dotenv/config';
import { createHash } from 'node:crypto';
import { openDatabase } from './db/index.js';
import { migrateDatabase } from './db/migrate.js';

const code = process.argv[2];
if (!code || code.length < 16 || code.length > 128) {
  throw new Error('Usage: npm run invite:revoke -- <invitation-code>');
}
const codeHash = createHash('sha256').update(code).digest('hex');
const db = openDatabase();
try {
  migrateDatabase(db);
  const result = db.prepare(`UPDATE invitations SET revoked_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
    WHERE code_hash = ? AND revoked_at IS NULL`).run(codeHash);
  if (result.changes !== 1) throw new Error('Invitation not found or already revoked.');
  console.log('Invitation revoked.');
} finally {
  db.close();
}
