import { env } from '../config/env.js';

export function getGithubToken(req) {
  const bearerToken = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : '';

  return req.cookies?.[env.cookieName] || bearerToken || env.githubToken || '';
}

export function optionalGithubAuth(req, _res, next) {
  req.githubToken = getGithubToken(req);
  next();
}

export function requireGithubAuth(req, res, next) {
  req.githubToken = getGithubToken(req);

  if (!req.githubToken) {
    res.status(401);
    next(new Error('GitHub access token is required'));
    return;
  }

  next();
}
