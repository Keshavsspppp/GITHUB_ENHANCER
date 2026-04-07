import { env } from './env.js';

const allowedOrigins = (env.clientUrl || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
};

export const cookieName = env.cookieName;
export const groqModel = env.groqModel;
export const githubScopes = ['read:user', 'user:email', 'repo'];
