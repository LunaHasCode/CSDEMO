import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import { openDatabase } from './db/index.js';
import { migrateDatabase } from './db/migrate.js';

const app = express();
app.disable('x-powered-by');
app.use(helmet());
app.use(express.json({ limit: '32kb' }));

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'collegeshit' });
});

const port = Number.parseInt(process.env.PORT ?? '3000', 10);
const host = process.env.HOST ?? '127.0.0.1';
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535');
}

if (process.env.NODE_ENV !== 'test') {
  const database = openDatabase();
  try {
    migrateDatabase(database);
  } catch (error) {
    database.close();
    throw error;
  }

  const server = app.listen(port, host, () => console.log(`CollegeShit listening on ${host}:${port}`));
  const shutdown = () => server.close(() => {
    database.close();
    process.exit(0);
  });
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

export { app };
