import 'dotenv/config';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { openDatabase } from './db/index.js';
import { migrateDatabase } from './db/migrate.js';

function option(name, fallback) {
  const prefix = `--${name}=`;
  const value = process.argv.slice(2).find((argument) => argument.startsWith(prefix));
  return value ? value.slice(prefix.length) : fallback;
}

const maxUses = Number.parseInt(option('max-uses', '1'), 10);
const expiryArgument = option('expires-in-days', '7');
const neverExpires = process.argv.includes('--never-expires');
const expiryDays = Number.parseInt(expiryArgument, 10);
if (!Number.isInteger(maxUses) || maxUses < 1 || maxUses > 1000) {
  throw new Error('--max-uses must be an integer between 1 and 1000.');
}
if (!neverExpires && (!Number.isInteger(expiryDays) || expiryDays < 1 || expiryDays > 3650)) {
  throw new Error('--expires-in-days must be an integer between 1 and 3650.');
}

const code = randomBytes(24).toString('base64url');
const codeHash = createHash('sha256').update(code).digest('hex');
const expiresAt = neverExpires ? null : new Date(Date.now() + expiryDays * 24 * 60 * 60 * 1000).toISOString();
const db = openDatabase();
try {
  migrateDatabase(db);
  db.prepare('INSERT INTO invitations (id, code_hash, expires_at, max_uses) VALUES (?, ?, ?, ?)')
    .run(randomUUID(), codeHash, expiresAt, maxUses);
} finally {
  db.close();
}

console.log('Invitation created. Copy this code now; it cannot be retrieved later:');
console.log(code);
console.log(`Uses: ${maxUses} | Expires: ${expiresAt ?? 'never'}`);
