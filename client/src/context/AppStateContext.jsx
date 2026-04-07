import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { analyzeProfile, generateReadme, getAuthStatus, getCareerInsights, getProfile, getRepos, logout } from '../api/devinsight';
import { api } from '../api/http';

const AppStateContext = createContext(null);

function buildSnapshot(profileResponse, reposResponse) {
  const profile = profileResponse?.profile || {};
  const repos = reposResponse?.repos || [];
  const languages = profileResponse?.languages || reposResponse?.languages || {};
  const activity = profileResponse?.activity || reposResponse?.activity || { totalEvents: 0, recentEvents: [] };
  const metrics = {
    totalRepos: profileResponse?.metrics?.totalRepos ?? repos.length,
    totalStars: profileResponse?.metrics?.totalStars ?? repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
    totalForks: profileResponse?.metrics?.totalForks ?? repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
    profileScore: profileResponse?.metrics?.profileScore ?? 0,
  };

  return {
    profile,
    repos,
    languages,
    activity,
    metrics,
  };
}

export function AppStateProvider({ children }) {
  const [profileResponse, setProfileResponse] = useState(null);
  const [reposResponse, setReposResponse] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [readme, setReadme] = useState('');
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [lastLoadedAt, setLastLoadedAt] = useState(null);

  const snapshot = useMemo(() => buildSnapshot(profileResponse, reposResponse), [profileResponse, reposResponse]);
  const currentUser = snapshot.profile || {};
  const repos = snapshot.repos || [];

  async function loadDashboardData() {
    setLoading(true);
    setError('');

    try {
      const status = await getAuthStatus();
      if (!status?.authenticated) {
        setAuthenticated(false);
        setProfileResponse(null);
        setReposResponse(null);
        setAnalysis(null);
        setLoading(false);
        return;
      }

      const [profileData, reposData] = await Promise.all([getProfile(), getRepos()]);
      setProfileResponse(profileData);
      setReposResponse(reposData);
      setAuthenticated(true);
      setLastLoadedAt(new Date().toISOString());

      const nextSnapshot = buildSnapshot(profileData, reposData);
      const analysisResponse = await analyzeProfile(nextSnapshot);
      setAnalysis(analysisResponse.analysis);
    } catch (requestError) {
      // Log detailed error information for debugging
      console.error('Dashboard load error:', {
        status: requestError?.response?.status,
        message: requestError?.response?.data?.message,
        errorMessage: requestError?.message,
        data: requestError?.response?.data,
      });

      const status = requestError?.response?.status;
      const defaultMessage =
        status === 401
          ? 'Connect GitHub to load your dashboard data.'
          : 'Unable to load DevInsight data';

      setAuthenticated(false);
      setError(requestError?.response?.data?.message || defaultMessage || requestError.message);
      setProfileResponse(null);
      setReposResponse(null);
      setAnalysis(null);
    } finally {
      setLoading(false);
    }
  }

  async function refreshAnalysis() {
    setSubmitting(true);
    setError('');
    try {
      const analysisResponse = await analyzeProfile(snapshot);
      setAnalysis(analysisResponse.analysis);
      return analysisResponse.analysis;
    } catch (requestError) {
      setError(requestError?.response?.data?.message || requestError.message || 'Unable to generate analysis');
      return null;
    } finally {
      setSubmitting(false);
    }
  }

  async function createReadme() {
    setSubmitting(true);
    setError('');
    try {
      const readmeResponse = await generateReadme(snapshot);
      setReadme(readmeResponse.readme || '');
      return readmeResponse.readme || '';
    } catch (requestError) {
      setError(requestError?.response?.data?.message || requestError.message || 'Unable to generate README');
      return '';
    } finally {
      setSubmitting(false);
    }
  }

  async function fetchCareerInsights() {
    setSubmitting(true);
    setError('');
    try {
      const careerResponse = await getCareerInsights(snapshot);
      setCareer(careerResponse.career);
      return careerResponse.career;
    } catch (requestError) {
      setError(requestError?.response?.data?.message || requestError.message || 'Unable to generate career insights');
      return null;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    try {
      await logout();
    } catch (_error) {
      // Ignore logout failures and clear local state anyway.
    }

    setProfileResponse(null);
    setReposResponse(null);
    setAnalysis(null);
    setReadme('');
    setCareer(null);
    setAuthenticated(false);
  }

  useEffect(() => {
    loadDashboardData();
  }, []);

  const value = {
    currentUser,
    repos,
    snapshot,
    analysis,
    readme,
    career,
    loading,
    submitting,
    error,
    authenticated,
    lastLoadedAt,
    loadDashboardData,
    refreshAnalysis,
    createReadme,
    fetchCareerInsights,
    handleLogout,
    setReadme,
    setAnalysis,
    setCareer,
    api,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }

  return context;
}
