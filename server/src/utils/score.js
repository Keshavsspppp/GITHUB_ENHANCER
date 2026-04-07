export function calculateProfileScore({ profile = {}, repos = [], activity = {}, languages = {} }) {
  const repoCount = repos.length;
  const starCount = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
  const forkCount = repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
  const languageCount = Object.keys(languages).length;
  const activityCount = activity.totalEvents || 0;
  const followers = profile.followers || 0;
  const hasBio = profile.bio ? 1 : 0;

  const rawScore =
    Math.min(repoCount * 4, 20) +
    Math.min(starCount * 2, 20) +
    Math.min(forkCount * 1.5, 10) +
    Math.min(languageCount * 5, 15) +
    Math.min(activityCount / 2, 15) +
    Math.min(followers, 10) +
    hasBio * 5;

  return Math.max(0, Math.min(100, Math.round(rawScore)));
}

export function calculateHireabilityScore({ profileScore, strengths = [], weaknesses = [] }) {
  const positiveBoost = Math.min(strengths.length * 4, 20);
  const negativePenalty = Math.min(weaknesses.length * 3, 18);
  return Math.max(0, Math.min(100, Math.round(profileScore + positiveBoost - negativePenalty)));
}
