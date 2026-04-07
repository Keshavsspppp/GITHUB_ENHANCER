import { getGitHubSnapshot } from '../services/githubService.js';
import {
  analyzeProfileWithGroq,
  answerGithubQuestionWithGroq,
  generateCareerInsightsWithGroq,
  generateReadmeWithGroq,
} from '../services/groqService.js';

function isUpstreamAiError(error) {
  const status = error?.statusCode || 0;
  const message = String(error?.message || '').toLowerCase();

  return (
    status === 502 ||
    status === 429 ||
    message.includes('groq') ||
    message.includes('rate limit') ||
    message.includes('request too large') ||
    message.includes('model')
  );
}

function topLanguages(languageMap = {}, limit = 5) {
  return Object.entries(languageMap)
    .sort((a, b) => (b[1] || 0) - (a[1] || 0))
    .slice(0, limit)
    .map(([language]) => language);
}

function buildFallbackAnalysis(snapshot, mode) {
  const profile = snapshot?.profile || {};
  const repos = Array.isArray(snapshot?.repos) ? snapshot.repos : [];
  const metrics = snapshot?.metrics || {};
  const languages = topLanguages(snapshot?.languages || {});

  const activeRepos = repos.filter((repo) => !repo.archived).length;
  const hasReadmes = repos.filter((repo) => repo.description && repo.description.trim().length > 20).length;
  const missingReadmeCount = Math.max(0, repos.length - hasReadmes);

  return {
    profileSummary: `${profile.name || profile.login || 'This developer'} has ${metrics.totalRepos ?? repos.length} repositories with ${metrics.totalStars ?? 0} total stars.`,
    strengths: [
      languages.length ? `Primary stack: ${languages.join(', ')}` : 'Consistent repository activity',
      `${activeRepos} active repositories`,
      `Community traction with ${metrics.totalStars ?? 0} stars`,
    ],
    weaknesses: [
      missingReadmeCount > 0 ? `${missingReadmeCount} repositories could use stronger descriptions/README content` : 'Repository documentation can be expanded further',
      'Project narratives and impact metrics are limited',
    ],
    missingSkills: [
      'Automated testing depth',
      'CI/CD workflow visibility',
      'Architecture and design documentation',
    ],
    suggestions: [
      'Highlight 3 flagship repositories with clear problem/solution/results summaries.',
      'Add screenshots, setup instructions, and architecture notes to top repositories.',
      mode === 'recruiter'
        ? 'Pin projects that demonstrate ownership and business impact.'
        : 'Publish one end-to-end production-style project with tests and deployment docs.',
    ],
    hireabilityScore: Math.max(35, Math.min(92, Number(metrics.profileScore || 60))),
    recommendedRoles: ['Frontend Developer', 'Full-Stack Developer', 'Software Engineer'],
    careerRoadmap: [
      'Improve README and project storytelling for top repositories.',
      'Add tests and CI workflows to core projects.',
      'Ship one polished portfolio project with measurable outcomes.',
    ],
    source: 'fallback',
  };
}

function buildFallbackReadme(snapshot) {
  const profile = snapshot?.profile || {};
  const repos = Array.isArray(snapshot?.repos) ? snapshot.repos : [];
  const topRepos = [...repos]
    .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
    .slice(0, 4);
  const languages = topLanguages(snapshot?.languages || {}, 8);

  const projectList =
    topRepos.length > 0
      ? topRepos
          .map((repo) => `- **${repo.name}**: ${repo.description || 'Project description coming soon.'}`)
          .join('\n')
      : '- Add your best projects here with outcomes and tech details.';

  return `# ${profile.name || profile.login || 'Developer'}\n\n## About Me\n${profile.bio || 'Developer focused on building practical software products.'}\n\n## Tech Stack\n${languages.length ? languages.map((language) => `- ${language}`).join('\n') : '- JavaScript\n- React\n- Node.js'}\n\n## Featured Projects\n${projectList}\n\n## Contact\n- GitHub: https://github.com/${profile.login || 'your-username'}\n`;
}

function buildFallbackCareer(snapshot) {
  const analysis = buildFallbackAnalysis(snapshot, 'career');

  return {
    suggestedRoles: analysis.recommendedRoles,
    strengthAreas: analysis.strengths,
    gapsToClose: analysis.missingSkills,
    roadmap: analysis.careerRoadmap,
    summary: analysis.profileSummary,
    hireabilityScore: analysis.hireabilityScore,
    source: 'fallback',
  };
}

function buildFallbackChatAnswer(snapshot, question) {
  const profile = snapshot?.profile || {};
  const repos = Array.isArray(snapshot?.repos) ? snapshot.repos : [];
  const metrics = snapshot?.metrics || {};
  const languageLeaders = topLanguages(snapshot?.languages || {}, 5);

  const topRepo = [...repos].sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))[0];

  return [
    `I could not reach the AI provider right now, but here's a quick GitHub-based answer for: "${question}".`,
    '',
    `- Profile: ${profile.name || profile.login || 'Developer'} with ${metrics.totalRepos ?? repos.length} repositories and ${metrics.totalStars ?? 0} stars.`,
    `- Primary languages: ${languageLeaders.length ? languageLeaders.join(', ') : 'Not enough language data yet'}.`,
    topRepo ? `- Most visible project: **${topRepo.name}** (${topRepo.stargazers_count || 0} stars).` : '- No highlighted repository yet.',
    '- Suggested next step: ask a narrower question like "How can I improve my top repo README?" or "What skills should I prioritize next?"',
  ].join('\n');
}

function resolveGithubPayload(req) {
  return {
    username: req.body?.username || req.query?.username || '',
    snapshot: req.body?.snapshot || null,
    mode: req.body?.mode || req.query?.mode || 'standard',
  };
}

async function resolveSnapshot(req, payload) {
  if (payload.snapshot) {
    return payload.snapshot;
  }

  return getGitHubSnapshot({
    token: req.githubToken,
    username: payload.username,
  });
}

export async function analyzeProfile(req, res, next) {
  try {
    const payload = resolveGithubPayload(req);
    const snapshot = await resolveSnapshot(req, payload);
    let analysis;

    try {
      analysis = await analyzeProfileWithGroq(snapshot, payload.mode);
    } catch (error) {
      if (!isUpstreamAiError(error)) {
        throw error;
      }

      analysis = buildFallbackAnalysis(snapshot, payload.mode);
    }

    res.json({
      success: true,
      analysis,
      snapshot,
    });
  } catch (error) {
    next(error);
  }
}

export async function generateReadme(req, res, next) {
  try {
    const payload = resolveGithubPayload(req);
    const snapshot = await resolveSnapshot(req, payload);
    let readme;

    try {
      readme = await generateReadmeWithGroq(snapshot);
    } catch (error) {
      if (!isUpstreamAiError(error)) {
        throw error;
      }

      readme = buildFallbackReadme(snapshot);
    }

    res.json({
      success: true,
      readme,
      snapshot,
    });
  } catch (error) {
    next(error);
  }
}

export async function getCareerInsights(req, res, next) {
  try {
    const payload = resolveGithubPayload(req);
    const snapshot = await resolveSnapshot(req, payload);
    let career;

    try {
      career = await generateCareerInsightsWithGroq(snapshot);
    } catch (error) {
      if (!isUpstreamAiError(error)) {
        throw error;
      }

      career = buildFallbackCareer(snapshot);
    }

    res.json({
      success: true,
      career,
      snapshot,
    });
  } catch (error) {
    next(error);
  }
}

export async function askGithubAssistant(req, res, next) {
  try {
    const payload = resolveGithubPayload(req);
    const question = String(req.body?.question || '').trim();
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!question) {
      return res.status(400).json({
        success: false,
        message: 'Question is required',
      });
    }

    const snapshot = await resolveSnapshot(req, payload);
    let answer;

    try {
      answer = await answerGithubQuestionWithGroq(snapshot, question, history);
    } catch (error) {
      if (!isUpstreamAiError(error)) {
        throw error;
      }

      answer = buildFallbackChatAnswer(snapshot, question);
    }

    res.json({
      success: true,
      answer,
      snapshot,
    });
  } catch (error) {
    next(error);
  }
}
