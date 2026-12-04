import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import { openDatabase } from './db/index.js';
import { migrateDatabase } from './db/migrate.js';
import { createAuthRouter } from './auth.js';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.resolve(projectRoot, '..');

export function createApp(db) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', process.env.TRUST_PROXY === 'true' ? 1 : false);
  app.use(helmet());
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/v1/health', (_req, res) => {
    res.status(200).json({ status: 'ok', service: 'collegeshit' });
  });
  if (db) app.use('/api/v1/auth', createAuthRouter(db));

  app.get('/', (_req, res) => res.sendFile(path.join(publicRoot, 'index.html')));
  app.get('/index.html', (_req, res) => res.sendFile(path.join(publicRoot, 'index.html')));
  app.get('/styles.css', (_req, res) => res.sendFile(path.join(publicRoot, 'styles.css')));
  app.get('/app.js', (_req, res) => res.sendFile(path.join(publicRoot, 'app.js')));

  app.use((error, _req, res, _next) => {
    console.error(error);
    res.status(500).json({ error: 'An unexpected server error occurred.' });
  });
  return app;
}

const isMainModule = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMainModule) {
  const port = Number.parseInt(process.env.PORT ?? '3000', 10);
  const host = process.env.HOST ?? '127.0.0.1';
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }

  const database = openDatabase();
  try {
    migrateDatabase(database);
  } catch (error) {
    database.close();
    throw error;
  }

  const server = createApp(database).listen(port, host, () => console.log(`CollegeShit listening on ${host}:${port}`));
  const shutdown = () => server.close(() => {
    database.close();
    process.exit(0);
  });
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}
