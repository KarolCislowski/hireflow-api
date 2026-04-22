import express from 'express';

/**
 * Creates and configures the Express application instance.
 *
 * Registers JSON parsing middleware and application-level routes that are
 * shared across the API, including the health check endpoint used for basic
 * runtime verification.
 *
 * @returns configured Express application ready to be started by the server
 */
export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  return app;
}
