import { env } from '../config/env.js';
import { calculateProfileScore } from '../utils/score.js';

const githubApiBase = 'https://api.github.com';

function buildHeaders(token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'DevInsight',
  };

  const effectiveToken = token || env.githubToken;
  if (effectiveToken) {
    headers.Authorization = `Bearer ${effectiveToken}`;
  }

  return headers;
}

async function githubRequest(path, token, options = {}) {
  const response = await fetch(`${githubApiBase}${path}`, {
    ...options,
    headers: {
      ...buildHeaders(token),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    const error = new Error(`GitHub API request failed (${response.status}): ${errorText}`);
    error.statusCode = response.status;
    
    // Check for rate limiting
    if (response.status === 403) {
      const rateLimitRemaining = response.headers.get('X-RateLimit-Remaining');
      const rateLimitReset = response.headers.get('X-RateLimit-Reset');
      error.message = `Rate limit exceeded. Limit resets at ${new Date(parseInt(rateLimitReset) * 1000).toISOString()}`;
    }
    
    throw error;
  }

  return response.json();
}

export async function exchangeCodeForToken(code) {
  if (!env.githubClientId || !env.githubClientSecret) {
    throw new Error('GitHub OAuth credentials are not configured');
  }

  const response = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'User-Agent': 'DevInsight',
    },
    body: JSON.stringify({
      client_id: env.githubClientId,
      client_secret: env.githubClientSecret,
      code,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`GitHub token exchange failed: ${errorText}`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error_description || data.error);
  }

  return data.access_token;
}

export async function getGitHubProfile(token, username) {
  const path = username ? `/users/${username}` : '/user';
  return githubRequest(path, token);
}

export async function getGitHubRepos(token, username) {
  const path = username
    ? `/users/${username}/repos?per_page=100&sort=updated&type=owner`
    : '/user/repos?per_page=100&sort=updated&affiliation=owner,collaborator,organization_member';

  return githubRequest(path, token);
}

export async function getGitHubLanguagesForRepo(token, owner, repo) {
  return githubRequest(`/repos/${owner}/${repo}/languages`, token);
}

export async function getGitHubActivity(token, username) {
  if (!username) {
    return {
      totalEvents: 0,
      pushEvents: 0,
      publicEvents: 0,
      recentEvents: [],
    };
  }

  const events = await githubRequest(`/users/${username}/events/public?per_page=100`, token);
  const recentEvents = events.slice(0, 12).map((event) => ({
    type: event.type,
    repo: event.repo?.name || '',
    createdAt: event.created_at,
  }));

  return {
    totalEvents: events.length,
    pushEvents: events.filter((event) => event.type === 'PushEvent').length,
    publicEvents: events.length,
    recentEvents,
  };
}

export async function getGitHubSnapshot({ token, username } = {}) {
  const profile = await getGitHubProfile(token, username);
  const repos = await getGitHubRepos(token, username);
  // Limit to 8 repos to reduce API calls and avoid rate limiting
  const limitedRepos = repos.slice(0, 8);

  // Get languages with fallback - if a repo fails, skip it
  const languageEntries = await Promise.all(
    limitedRepos.map(async (repo) => {
      try {
        const languages = await getGitHubLanguagesForRepo(token, repo.owner.login, repo.name);
        return Object.entries(languages);
      } catch (error) {
        // Log the error but don't fail the entire request
        console.warn(`Failed to fetch languages for ${repo.name}: ${error.message}`);
        return [];
      }
    })
  );

  const languages = languageEntries.flat().reduce((accumulator, [language, bytes]) => {
    accumulator[language] = (accumulator[language] || 0) + bytes;
    return accumulator;
  }, {});

  const activity = await getGitHubActivity(token, username || profile.login);
  const profileScore = calculateProfileScore({ profile, repos, activity, languages });

  return {
    profile,
    repos,
    languages,
    activity,
    metrics: {
      totalRepos: repos.length,
      totalStars: repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
      totalForks: repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
      profileScore,
    },
  };
}
