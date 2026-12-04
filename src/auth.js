import { createHash, randomBytes, randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import express from 'express';

const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 10;
const attempts = new Map();

function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

function readCookie(header, name) {
  for (const part of (header ?? '').split(';')) {
    const separator = part.indexOf('=');
    if (separator < 0) continue;
    if (part.slice(0, separator).trim() === name) {
      return decodeURIComponent(part.slice(separator + 1).trim());
    }
  }
  return null;
}

function setSessionCookie(res, token, secure) {
  const flags = ['Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=604800'];
  if (secure) flags.push('Secure');
  res.setHeader('Set-Cookie', `cs_session=${encodeURIComponent(token)}; ${flags.join('; ')}`);
}

function clearSessionCookie(res, secure) {
  const flags = ['Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0'];
  if (secure) flags.push('Secure');
  res.setHeader('Set-Cookie', `cs_session=; ${flags.join('; ')}`);
}

function allowLogin(ip) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || now - current.startedAt >= LOGIN_WINDOW_MS) {
    attempts.set(ip, { startedAt: now, count: 1 });
    return true;
  }
  if (current.count >= LOGIN_MAX_ATTEMPTS) return false;
  current.count += 1;
  return true;
}

function publicUser(row) {
  return { id: row.id, username: row.username, fullName: row.full_name };
}

export function createAuthRouter(db, { secureCookies = process.env.NODE_ENV === 'production' } = {}) {
  const router = express.Router();

  router.post('/login', async (req, res, next) => {
    try {
      if (!allowLogin(req.ip ?? req.socket.remoteAddress ?? 'unknown')) {
        return res.status(429).json({ error: 'Too many sign-in attempts. Try again later.' });
      }

      const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
      const password = typeof req.body?.password === 'string' ? req.body.password : '';
      if (username.length < 2 || username.length > 32 || password.length < 1 || password.length > 256) {
        return res.status(400).json({ error: 'Enter a valid username and password.' });
      }

      const user = db.prepare('SELECT id, username, full_name, password_hash, status FROM users WHERE username = ? COLLATE NOCASE').get(username);
      const valid = user && user.status === 'active' && await argon2.verify(user.password_hash, password).catch(() => false);
      if (!valid) return res.status(401).json({ error: 'Incorrect username or password.' });

      const token = randomBytes(32).toString('base64url');
      const expiresAt = new Date(Date.now() + SESSION_DURATION_MS).toISOString();
      db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(new Date().toISOString());
      db.prepare('INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, ?)')
        .run(randomUUID(), user.id, hashToken(token), expiresAt);

      setSessionCookie(res, token, secureCookies);
      return res.status(200).json({ user: publicUser(user) });
    } catch (error) {
      return next(error);
    }
  });

  router.get('/me', (req, res) => {
    const token = readCookie(req.headers.cookie, 'cs_session');
    if (!token) return res.status(401).json({ error: 'Not signed in.' });

    const session = db.prepare(`SELECT users.id, users.username, users.full_name
      FROM sessions JOIN users ON users.id = sessions.user_id
      WHERE sessions.token_hash = ? AND sessions.expires_at > ? AND users.status = 'active'`)
      .get(hashToken(token), new Date().toISOString());
    if (!session) return res.status(401).json({ error: 'Not signed in.' });
    return res.status(200).json({ user: publicUser(session) });
  });

  router.post('/logout', (req, res) => {
    const token = readCookie(req.headers.cookie, 'cs_session');
    if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
    clearSessionCookie(res, secureCookies);
    return res.status(204).end();
  });

  return router;
}
