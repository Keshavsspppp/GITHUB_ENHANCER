import { api } from './http';

export async function getProfile() {
  const { data } = await api.get('/api/profile');
  return data;
}

export async function getAuthStatus() {
  const { data } = await api.get('/auth/status');
  return data;
}

export async function getRepos() {
  const { data } = await api.get('/api/repos');
  return data;
}

export async function analyzeProfile(snapshot) {
  const { data } = await api.post('/api/analyze', { snapshot, mode: 'standard' });
  return data;
}

export async function generateReadme(snapshot) {
  const { data } = await api.post('/api/readme', { snapshot });
  return data;
}

export async function getCareerInsights(snapshot) {
  const { data } = await api.post('/api/career', { snapshot });
  return data;
}

export async function askGithubAssistant(question, snapshot, history = []) {
  const { data } = await api.post('/api/chat', { question, snapshot, history });
  return data;
}

export async function logout() {
  const { data } = await api.post('/auth/logout');
  return data;
}

export function loginUrl() {
  return `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/auth/github`;
}
