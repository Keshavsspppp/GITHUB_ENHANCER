import Groq from 'groq-sdk';
import { env } from '../config/env.js';

let groqClient = null;

const fallbackModels = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768'];
const maxReposForAi = 18;
const maxRecentEvents = 10;
const maxLanguages = 10;

function limitText(value, limit = 220) {
  const text = String(value || '').trim();
  if (!text) {
    return '';
  }

  return text.length > limit ? `${text.slice(0, limit - 3)}...` : text;
}

function toTopLanguages(languageMap = {}) {
  return Object.entries(languageMap)
    .sort((a, b) => (b[1] || 0) - (a[1] || 0))
    .slice(0, maxLanguages)
    .map(([language, bytes]) => ({ language, bytes }));
}

function toCompactRepos(repos = []) {
  return repos.slice(0, maxReposForAi).map((repo) => ({
    name: repo.name,
    fullName: repo.full_name || `${repo.owner?.login || ''}/${repo.name || ''}`,
    description: limitText(repo.description, 260),
    language: repo.language || '',
    stars: repo.stargazers_count || 0,
    forks: repo.forks_count || 0,
    openIssues: repo.open_issues_count || 0,
    sizeKb: repo.size || 0,
    topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 6) : [],
    hasReadme: Boolean(repo.has_wiki || repo.default_branch),
    updatedAt: repo.updated_at || '',
  }));
}

function toCompactSnapshot(data = {}) {
  const profile = data.profile || {};
  const repos = Array.isArray(data.repos) ? data.repos : [];
  const metrics = data.metrics || {};
  const activity = data.activity || {};

  return {
    profile: {
      login: profile.login || '',
      name: profile.name || '',
      bio: limitText(profile.bio, 220),
      company: profile.company || '',
      location: profile.location || '',
      blog: profile.blog || '',
      followers: profile.followers || 0,
      following: profile.following || 0,
      publicRepos: profile.public_repos || repos.length,
      publicGists: profile.public_gists || 0,
    },
    metrics: {
      totalRepos: metrics.totalRepos ?? repos.length,
      totalStars: metrics.totalStars ?? repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
      totalForks: metrics.totalForks ?? repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
      profileScore: metrics.profileScore ?? 0,
    },
    languages: toTopLanguages(data.languages || {}),
    activity: {
      totalEvents: activity.totalEvents || 0,
      pushEvents: activity.pushEvents || 0,
      recentEvents: Array.isArray(activity.recentEvents)
        ? activity.recentEvents.slice(0, maxRecentEvents).map((event) => ({
            type: event.type || '',
            repo: event.repo || '',
            createdAt: event.createdAt || event.created_at || '',
          }))
        : [],
    },
    repos: toCompactRepos(repos),
  };
}

function getGroqClient() {
  if (!env.groqApiKey) {
    throw new Error('GROQ_API_KEY is not configured');
  }

  if (!groqClient) {
    groqClient = new Groq({ apiKey: env.groqApiKey });
  }

  return groqClient;
}

function extractJson(text) {
  const trimmed = text.trim();

  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    return JSON.parse(trimmed);
  }

  const fencedMatch = trimmed.match(/```json\s*([\s\S]*?)```/i) || trimmed.match(/```\s*([\s\S]*?)```/i);
  if (fencedMatch) {
    return JSON.parse(fencedMatch[1].trim());
  }

  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
  }

  throw new Error('Unable to parse JSON from Groq response');
}

async function createStructuredCompletion({ system, prompt, model = env.groqModel }) {
  const client = getGroqClient();
  const modelCandidates = [model, ...fallbackModels.filter((candidate) => candidate !== model)];
  let lastError = null;

  for (const candidate of modelCandidates) {
    try {
      const response = await client.chat.completions.create({
        model: candidate,
        temperature: 0.3,
        max_tokens: 900,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: prompt },
        ],
      });

      return response.choices?.[0]?.message?.content || '';
    } catch (error) {
      lastError = error;

      const errorCode = error?.error?.code || error?.code || '';
      const errorMessage = String(error?.message || '').toLowerCase();
      const shouldRetryWithNextModel =
        errorCode === 'model_decommissioned' ||
        errorCode === 'model_not_found' ||
        errorCode === 'rate_limit_exceeded' ||
        errorMessage.includes('decommissioned') ||
        errorMessage.includes('no longer supported') ||
        errorMessage.includes('request too large') ||
        errorMessage.includes('model') && errorMessage.includes('not found');

      if (!shouldRetryWithNextModel) {
        const upstreamError = new Error(error?.message || 'Groq request failed');
        upstreamError.statusCode = 502;
        throw upstreamError;
      }
    }
  }

  const fallbackError = new Error(
    lastError?.message ||
      'All configured Groq models are unavailable. Update GROQ_MODEL to a supported model.'
  );
  fallbackError.statusCode = 502;
  throw fallbackError;
}

export async function analyzeProfileWithGroq(data, mode = 'standard') {
  const compactData = toCompactSnapshot(data);
  const prompt = `Analyze this GitHub profile data for a ${mode} review.
Return ONLY valid JSON with these keys:
{
  "profileSummary": string,
  "strengths": string[],
  "weaknesses": string[],
  "missingSkills": string[],
  "suggestions": string[],
  "hireabilityScore": number,
  "recommendedRoles": string[],
  "careerRoadmap": string[]
}

GitHub data:
${JSON.stringify(compactData, null, 2)}`;

  const content = await createStructuredCompletion({
    system: 'You are an expert GitHub profile analyst and career coach. Keep the output concise, practical, and JSON-only.',
    prompt,
  });

  return extractJson(content);
}

export async function generateReadmeWithGroq(data) {
  const compactData = toCompactSnapshot(data);
  const prompt = `Generate a professional GitHub README markdown document for this user.
Include sections: About Me, Tech Stack, Projects, and Contact.
Use markdown headings and concise, polished copy.

GitHub data:
${JSON.stringify(compactData, null, 2)}`;

  return createStructuredCompletion({
    system: 'You write high-quality README files for developers. Return markdown only.',
    prompt,
  });
}

export async function generateCareerInsightsWithGroq(data) {
  const compactData = toCompactSnapshot(data);
  const prompt = `Analyze this developer profile and return ONLY valid JSON with these keys:
{
  "suggestedRoles": string[],
  "strengthAreas": string[],
  "gapsToClose": string[],
  "roadmap": string[],
  "summary": string,
  "hireabilityScore": number
}

GitHub data:
${JSON.stringify(compactData, null, 2)}`;

  const content = await createStructuredCompletion({
    system: 'You are a senior technical career advisor. Be specific and realistic. JSON-only output.',
    prompt,
  });

  return extractJson(content);
}

export async function answerGithubQuestionWithGroq(data, question, history = []) {
  const compactData = toCompactSnapshot(data);
  const trimmedHistory = Array.isArray(history)
    ? history
        .slice(-6)
        .map((entry) => ({
          role: entry?.role === 'assistant' ? 'assistant' : 'user',
          content: limitText(entry?.content || '', 700),
        }))
        .filter((entry) => entry.content)
    : [];

  const prompt = `You are a GitHub profile assistant. Answer the user's question using the provided GitHub snapshot.
Rules:
- Be concise, actionable, and specific.
- If the data is missing, explicitly say what is missing.
- Include at most 6 bullet points.
- Prefer practical next steps over generic advice.

Question:
${question}

Recent chat history:
${JSON.stringify(trimmedHistory, null, 2)}

GitHub snapshot:
${JSON.stringify(compactData, null, 2)}`;

  return createStructuredCompletion({
    system:
      'You are DevInsight Copilot, a helpful GitHub mentor. Return plain markdown text only. No JSON wrappers.',
    prompt,
  });
}
