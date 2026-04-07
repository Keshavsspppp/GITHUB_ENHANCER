import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || '5000',
  clientUrl: process.env.CLIENT_URL || '',
  serverUrl: process.env.SERVER_URL || 'http://localhost:5000',
  githubClientId: process.env.GITHUB_CLIENT_ID || '',
  githubClientSecret: process.env.GITHUB_CLIENT_SECRET || '',
  githubToken: process.env.GITHUB_TOKEN || '',
  groqApiKey: process.env.GROQ_API_KEY || '',
  groqModel: process.env.GROQ_MODEL || 'llama-3.1-8b-instant',
  cookieName: process.env.COOKIE_NAME || 'devinsight_token',
  nodeEnv: process.env.NODE_ENV || 'development',
};
