import cors from 'cors';
import express from 'express';
import { simulationsRouter } from '../web/simulations/simulations.router';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  app.get('/healthz', (_req, res) => res.status(200).json({ ok: true }));

  app.use('/simulations', simulationsRouter);

  // Centralized error response (keep simple for starter)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    return res.status(500).json({ error: 'internal_error' });
  });

  return app;
}

