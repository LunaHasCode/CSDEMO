# CollegeShit

Private, invitation-only social scrapbook and archive for a close-knit group.

## Website preview

The root static preview is deployed to GitHub Pages. GitHub Pages can display the sign-in screen, but it cannot run the Node.js backend or persist SQLite. To use sign-in, run the backend on a Node.js host with persistent storage and open the site through that backend.

## Requirements

- Node.js 22+
- npm

## Local development

```sh
cp .env.example .env
npm install
npm run dev
```

Health endpoint: `GET /api/v1/health`.

## Demo account

The preview demo account is seeded locally and is never created automatically. Add these values to your local `.env` file:

```env
NODE_ENV=development
DEMO_ACCOUNT_ENABLED=true
DEMO_ACCOUNT_PASSWORD=info
```

Then run:

```sh
npm run seed:demo
npm run dev
```

Sign in with username `Info` and the password configured in `DEMO_ACCOUNT_PASSWORD`. The requested demo identity is `info info`. The seed command refuses to run outside development or unless explicitly enabled, hashes the password with Argon2id, and will not overwrite a non-demo account. Do not enable demo seeding or use this weak demo password in production.

## SQLite

The application uses `better-sqlite3`. Set `DATABASE_PATH` to the persistent database file path; the default is `./.data/collegeshit.sqlite`. The server opens the configured database and applies pending migrations automatically before it begins listening.

Migrations are numbered SQL files in `src/db/migrations`. Applied migrations are tracked with SHA-256 checksums; add a new numbered migration rather than editing an applied file.

## Authentication

The initial authentication API provides:

- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/logout`

Passwords are verified with Argon2id. Sessions use random bearer tokens stored only as SHA-256 hashes in SQLite and are delivered in HttpOnly, SameSite=Lax cookies. Production cookies are marked Secure. Login attempts are rate-limited per client IP. Invitation-based registration, password recovery, CSRF protections for future state-changing routes, and the authenticated application UI remain upcoming work.

## Quality checks

```sh
npm run lint
npm test
```

See [`PROMPT.md`](./PROMPT.md) for the master specification.
