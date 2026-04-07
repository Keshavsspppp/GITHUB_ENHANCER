import { capitalizeWords } from './formatters';

export function languageEntries(languages = {}) {
  return Object.entries(languages)
    .map(([name, bytes]) => ({ name, value: bytes }))
    .sort((left, right) => right.value - left.value);
}

export function languageColors(index) {
  const palette = [
    '#0ea5e9', // sky-500
    '#7c3aed', // violet-600
    '#16a34a', // green-600
    '#d97706', // amber-600
    '#dc2626', // red-600
    '#0891b2', // cyan-600
    '#9333ea', // purple-600
    '#059669', // emerald-600
    '#c026d3', // fuchsia-600
    '#0369a1', // sky-700
  ];
  return palette[index % palette.length];
}

export function buildRepoSuggestions(repo) {
  const suggestions = [];

  if (!repo.description) {
    suggestions.push('Add a concise description');
  }

  if ((repo.stargazers_count || 0) === 0) {
    suggestions.push('Improve discoverability with a stronger README and topic tags');
  }

  if ((repo.forks_count || 0) === 0) {
    suggestions.push('Highlight collaboration use cases or contribution steps');
  }

  suggestions.push('Add screenshots, tests, and deployment notes');

  return suggestions.slice(0, 3);
}

export function compactRoleLabel(role) {
  return capitalizeWords(role).replace(/Fullstack/i, 'Full Stack');
}

export function activitySeries(recentEvents = []) {
  const counts = recentEvents.reduce((accumulator, event) => {
    const key = event.type?.replace(/Event$/, '') || 'Other';
    accumulator[key] = (accumulator[key] || 0) + 1;
    return accumulator;
  }, {});

  return Object.entries(counts).map(([type, count]) => ({ type, count }));
}
