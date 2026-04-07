import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import apiRoutes from './routes/index.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';
import { corsOptions } from './config/constants.js';

export function createServer() {
  const app = express();

  app.use(cors(corsOptions));
  app.use(express.json({ limit: '8mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  app.get('/health', (_req, res) => {
    res.json({
      success: true,
      service: 'DevInsight API',
      status: 'ok',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/favicon.ico', (_req, res) => {
    res.status(204).end();
  });

  app.use('/', apiRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
