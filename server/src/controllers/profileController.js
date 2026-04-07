import { getGitHubSnapshot } from '../services/githubService.js';

function resolveUsername(req) {
  return req.query.username || req.body?.username || '';
}

export async function getProfile(req, res, next) {
  try {
    const username = resolveUsername(req);
    if (!req.githubToken && !username) {
      res.status(401);
      throw new Error('GitHub authentication required. Connect GitHub or provide ?username=<github_username>.');
    }

    const snapshot = await getGitHubSnapshot({
      token: req.githubToken,
      username,
    });

    res.json({
      success: true,
      profile: snapshot.profile,
      metrics: snapshot.metrics,
      activity: snapshot.activity,
      languages: snapshot.languages,
    });
  } catch (error) {
    next(error);
  }
}

export async function getRepos(req, res, next) {
  try {
    const username = resolveUsername(req);
    if (!req.githubToken && !username) {
      res.status(401);
      throw new Error('GitHub authentication required. Connect GitHub or provide ?username=<github_username>.');
    }

    const snapshot = await getGitHubSnapshot({
      token: req.githubToken,
      username,
    });

    res.json({
      success: true,
      repos: snapshot.repos,
      languages: snapshot.languages,
      metrics: snapshot.metrics,
      activity: snapshot.activity,
    });
  } catch (error) {
    next(error);
  }
}
