# CollegeShit

Private, invitation-only social scrapbook and archive for a close-knit group.

## Website preview

The root static preview is deployed to GitHub Pages from `main`. It currently presents a lined-paper terminal sign-in screen. The sign-in form is visual only; it does not send or retain credentials until the authentication API is implemented.

**GitHub Pages is static hosting only.** It cannot run the Express backend or persist SQLite. Run the full application on a VPS (or another Node.js host with persistent storage).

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

## SQLite

The application uses `better-sqlite3`. Set `DATABASE_PATH` to the persistent database file path; the default is `./.data/collegeshit.sqlite`. The server opens the configured database and applies pending migrations automatically before it begins listening. You can also invoke the migration runner from maintenance tooling:

```js
import { openDatabase } from './src/db/index.js';
import { migrateDatabase } from './src/db/migrate.js';

const db = openDatabase();
migrateDatabase(db);
```

Migrations are numbered SQL files in `src/db/migrations`. Applied migrations are tracked with SHA-256 checksums; edit history by adding a new numbered migration, never by changing an applied file.

## Quality checks

```sh
npm run lint
npm test
```

## Status

Foundation scaffold, static sign-in preview, SQLite connection/migration infrastructure, and initial identity/invitation schema. Authentication, invitation flows, and product features are not yet implemented. See [`PROMPT.md`](./PROMPT.md) for the master specification.
