import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDatabase } from '../src/db/index.js';
import { migrateDatabase } from '../src/db/migrate.js';

function temporaryDirectory() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'collegeshit-db-'));
}

test('initial migrations apply once and establish identity and session schema', () => {
  const dir = temporaryDirectory();
  const db = openDatabase(path.join(dir, 'test.sqlite'));
  try {
    assert.deepEqual(migrateDatabase(db), [1, 2]);
    assert.deepEqual(migrateDatabase(db), []);
    assert.equal(db.pragma('foreign_keys', { simple: true }), 1);
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((row) => row.name);
    assert.ok(tables.includes('users'));
    assert.ok(tables.includes('profiles'));
    assert.ok(tables.includes('invitations'));
    assert.ok(tables.includes('sessions'));
    assert.ok(tables.includes('schema_migrations'));
    db.prepare("INSERT INTO users (id, username, full_name, password_hash) VALUES (?, ?, ?, ?)").run('u1', 'Claire', 'Claire Example', 'test-hash');
    assert.throws(() => db.prepare("INSERT INTO users (id, username, full_name, password_hash) VALUES (?, ?, ?, ?)").run('u2', 'claire', 'Duplicate', 'test-hash'));
    assert.throws(() => db.prepare("INSERT INTO profiles (user_id) VALUES (?)").run('missing-user'));
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('migration failure rolls back schema changes and migration record', () => {
  const dir = temporaryDirectory();
  const migrations = path.join(dir, 'migrations');
  fs.mkdirSync(migrations);
  fs.writeFileSync(path.join(migrations, '001_broken.sql'), 'CREATE TABLE transient (id TEXT);\nTHIS IS NOT SQL;');
  const db = openDatabase(':memory:');
  try {
    assert.throws(() => migrateDatabase(db, { migrationsDir: migrations }));
    assert.equal(db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='transient'").get(), undefined);
    assert.equal(db.prepare('SELECT count(*) AS count FROM schema_migrations').get().count, 0);
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('applied migration files are immutable by checksum', () => {
  const dir = temporaryDirectory();
  const migrations = path.join(dir, 'migrations');
  fs.mkdirSync(migrations);
  const migrationFile = path.join(migrations, '001_base.sql');
  fs.writeFileSync(migrationFile, 'CREATE TABLE base (id TEXT PRIMARY KEY);');
  const db = openDatabase(':memory:');
  try {
    assert.deepEqual(migrateDatabase(db, { migrationsDir: migrations }), [1]);
    fs.writeFileSync(migrationFile, 'CREATE TABLE base (id TEXT PRIMARY KEY, value TEXT);');
    assert.throws(() => migrateDatabase(db, { migrationsDir: migrations }), /modified/);
  } finally {
    db.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
