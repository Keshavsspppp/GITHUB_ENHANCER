import { env } from '../config/env.js';
import { cookieName, githubScopes } from '../config/constants.js';
import { exchangeCodeForToken, getGitHubProfile } from '../services/githubService.js';
import { getGithubToken } from '../middleware/authMiddleware.js';

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60 * 24 * 7,
    path: '/',
  };
}

export async function githubLogin(_req, res, next) {
  try {
    if (!env.githubClientId) {
      res.status(503);
      throw new Error('GITHUB_CLIENT_ID is not configured');
    }

    const redirectUri = `${env.serverUrl}/auth/github/callback`;
    const authUrl = new URL('https://github.com/login/oauth/authorize');

    authUrl.searchParams.set('client_id', env.githubClientId);
    authUrl.searchParams.set('redirect_uri', redirectUri);
    authUrl.searchParams.set('scope', githubScopes.join(' '));
    authUrl.searchParams.set('allow_signup', 'true');

    res.redirect(authUrl.toString());
  } catch (error) {
    next(error);
  }
}

export async function githubCallback(req, res, next) {
  try {
    const { code, error: oauthError } = req.query;

    if (oauthError) {
      throw new Error(`GitHub OAuth error: ${oauthError}`);
    }

    if (!code) {
      if (env.clientUrl) {
        res.redirect(`${env.clientUrl}/?authError=missing_code`);
        return;
      }
      throw new Error('GitHub OAuth code is missing');
    }

    const token = await exchangeCodeForToken(code);
    const profile = await getGitHubProfile(token);

    res.cookie(cookieName, token, cookieOptions());

    if (env.clientUrl) {
      res.redirect(`${env.clientUrl}/dashboard`);
      return;
    }

    res.json({
      success: true,
      message: 'GitHub login successful',
      tokenStored: true,
      profile,
    });
  } catch (error) {
    next(error);
  }
}

export function authStatus(req, res) {
  const token = getGithubToken(req);

  res.json({
    success: true,
    authenticated: Boolean(token),
  });
}

export function logout(_req, res) {
  res.clearCookie(cookieName, { path: '/' });
  res.json({ success: true, message: 'Logged out successfully' });
}
