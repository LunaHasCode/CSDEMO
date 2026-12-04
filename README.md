# CollegeShit

Private, invitation-only social scrapbook and archive for a close-knit group.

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

## Current status

Foundation scaffold only. Authentication, SQLite migrations, invitations, and product features are not yet implemented. See [`PROMPT.md`](./PROMPT.md) for the authoritative specification.
