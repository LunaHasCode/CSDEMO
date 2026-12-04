import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const defaultMigrationsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'migrations');
const migrationPattern = /^(\d{3,})_([a-z0-9][a-z0-9_-]*)\.sql$/;

function loadMigrations(migrationsDir) {
  const entries = fs.readdirSync(migrationsDir)
    .filter((entry) => migrationPattern.test(entry))
    .sort((a, b) => Number(a.match(migrationPattern)[1]) - Number(b.match(migrationPattern)[1]));

  const seen = new Set();
  return entries.map((filename) => {
    const [, versionText, name] = filename.match(migrationPattern);
    const version = Number(versionText);
    if (seen.has(version)) throw new Error(`Duplicate migration version: ${version}`);
    seen.add(version);
    const sql = fs.readFileSync(path.join(migrationsDir, filename), 'utf8');
    if (!sql.trim()) throw new Error(`Migration ${filename} is empty`);
    return { version, name, filename, sql, checksum: createHash('sha256').update(sql).digest('hex') };
  });
}

export function migrateDatabase(db, { migrationsDir = defaultMigrationsDir } = {}) {
  const migrations = loadMigrations(migrationsDir);
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    checksum TEXT NOT NULL,
    applied_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`);

  const applied = db.prepare('SELECT version, name, checksum FROM schema_migrations ORDER BY version').all();
  const known = new Map(migrations.map((migration) => [migration.version, migration]));
  for (const record of applied) {
    const migration = known.get(record.version);
    if (!migration) throw new Error(`Applied migration ${record.version} is missing from disk`);
    if (migration.name !== record.name || migration.checksum !== record.checksum) {
      throw new Error(`Applied migration ${record.version} was modified; create a new migration instead`);
    }
  }

  const appliedVersions = new Set(applied.map((record) => record.version));
  const runMigration = db.transaction((migration) => {
    db.exec(migration.sql);
    db.prepare('INSERT INTO schema_migrations (version, name, checksum) VALUES (?, ?, ?)')
      .run(migration.version, migration.name, migration.checksum);
  });

  const newlyApplied = [];
  for (const migration of migrations) {
    if (appliedVersions.has(migration.version)) continue;
    const highestApplied = applied.reduce((highest, record) => Math.max(highest, record.version), 0);
    if (migration.version <= highestApplied) {
      throw new Error(`Migration version ${migration.version} is out of order`);
    }
    runMigration(migration);
    newlyApplied.push(migration.version);
    applied.push({ version: migration.version, name: migration.name, checksum: migration.checksum });
  }
  return newlyApplied;
}
