import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import { openDatabase } from '../src/db/index.js';
import { migrateDatabase } from '../src/db/migrate.js';
import { createApp } from '../src/server.js';

async function withServer(run, { invitationCode, invitationExpiresAt = null, invitationMaxUses = 1 } = {}) {
  const db = openDatabase(':memory:');
  migrateDatabase(db);
  const passwordHash = await argon2.hash('test-password', { type: argon2.argon2id });
  db.prepare('INSERT INTO users (id, username, full_name, password_hash) VALUES (?, ?, ?, ?)')
    .run(randomUUID(), 'Info', 'info info', passwordHash);
  if (invitationCode) {
    const codeHash = createHash('sha256').update(invitationCode).digest('hex');
    db.prepare('INSERT INTO invitations (id, code_hash, expires_at, max_uses) VALUES (?, ?, ?, ?)')
      .run(randomUUID(), codeHash, invitationExpiresAt, invitationMaxUses);
  }
  const server = createApp(db).listen(0, '127.0.0.1');
  try {
    await new Promise((resolve) => server.once('listening', resolve));
    const address = server.address();
    await run(`http://127.0.0.1:${address.port}`, db);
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

test('registration consumes an invitation once and signs the new user in', async () => {
  const invitationCode = 'valid-demo-invitation-code-123';
  await withServer(async (baseUrl, db) => {
    const response = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        invitationCode,
        username: 'new_member',
        fullName: 'New Member',
        password: 'a-strong-test-password',
      }),
    });
    assert.equal(response.status, 201);
    assert.match(response.headers.get('set-cookie'), /HttpOnly/);
    const result = await response.json();
    assert.equal(result.user.username, 'new_member');
    assert.equal(result.user.fullName, 'New Member');
    assert.equal(db.prepare('SELECT uses FROM invitations').get().uses, 1);
    assert.ok(db.prepare('SELECT user_id FROM profiles WHERE user_id = ?').get(result.user.id));

    const reused = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        invitationCode,
        username: 'another_member',
        fullName: 'Another Member',
        password: 'another-strong-password',
      }),
    });
    assert.equal(reused.status, 400);
  }, { invitationCode });
});

test('expired invitations cannot be used', async () => {
  const invitationCode = 'expired-invitation-code-123456';
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        invitationCode,
        username: 'new_member',
        fullName: 'New Member',
        password: 'a-strong-test-password',
      }),
    });
    assert.equal(response.status, 400);
  }, { invitationCode, invitationExpiresAt: '2000-01-01T00:00:00.000Z' });
});
