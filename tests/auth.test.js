import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import { openDatabase } from '../src/db/index.js';
import { migrateDatabase } from '../src/db/migrate.js';
import { createApp } from '../src/server.js';

async function withServer(run) {
  const db = openDatabase(':memory:');
  migrateDatabase(db);
  const passwordHash = await argon2.hash('test-password', { type: argon2.argon2id });
  db.prepare('INSERT INTO users (id, username, full_name, password_hash) VALUES (?, ?, ?, ?)')
    .run(randomUUID(), 'Info', 'info info', passwordHash);
  const server = createApp(db).listen(0, '127.0.0.1');
  try {
    await new Promise((resolve) => server.once('listening', resolve));
    const address = server.address();
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    db.close();
  }
}

test('login creates an HttpOnly session and /me returns the account', async () => {
  await withServer(async (baseUrl) => {
    const login = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'Info', password: 'test-password' }),
    });
    assert.equal(login.status, 200);
    const cookie = login.headers.get('set-cookie');
    assert.match(cookie, /HttpOnly/);
    assert.match(cookie, /SameSite=Lax/);
    const token = cookie.match(/cs_session=([^;]+)/)[1];

    const me = await fetch(`${baseUrl}/api/v1/auth/me`, { headers: { Cookie: `cs_session=${token}` } });
    assert.equal(me.status, 200);
    const body = await me.json();
    assert.equal(body.user.username, 'Info');
    assert.equal(body.user.fullName, 'info info');
  });
});

test('invalid credentials are rejected without creating a session', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'Info', password: 'wrong-password' }),
    });
    assert.equal(response.status, 401);
    assert.equal(response.headers.get('set-cookie'), null);
  });
});

test('logout invalidates the session', async () => {
  await withServer(async (baseUrl) => {
    const login = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'Info', password: 'test-password' }),
    });
    const token = login.headers.get('set-cookie').match(/cs_session=([^;]+)/)[1];
    const logout = await fetch(`${baseUrl}/api/v1/auth/logout`, {
      method: 'POST',
      headers: { Cookie: `cs_session=${token}` },
    });
    assert.equal(logout.status, 204);
    const me = await fetch(`${baseUrl}/api/v1/auth/me`, { headers: { Cookie: `cs_session=${token}` } });
    assert.equal(me.status, 401);
  });
});
