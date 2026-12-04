# CollegeShit

Private, invitation-only social scrapbook and archive for a close-knit group.

## Website preview

The static design preview is served from `index.html` and deployed to GitHub Pages from `main` by the Pages workflow. It is a visual frontend preview; dynamic features and real member data are not connected yet.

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

## Current status

Foundation scaffold and static visual preview. Authentication, SQLite migrations, invitations, and product features are not yet implemented. See [`PROMPT.md`](./PROMPT.md) for the authoritative specification.
