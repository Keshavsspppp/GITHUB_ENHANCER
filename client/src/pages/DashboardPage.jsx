import { RefreshCcw } from 'lucide-react';
import ActivityChart from '../components/charts/ActivityChart';
import LanguagePieChart from '../components/charts/LanguagePieChart';
import InsightPanel from '../components/dashboard/InsightPanel';
import RepoList from '../components/dashboard/RepoList';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import MetricCard from '../components/ui/MetricCard';
import SectionHeading from '../components/ui/SectionHeading';
import { useAppState } from '../context/AppStateContext';
import { loginUrl } from '../api/devinsight';
import { formatNumber } from '../utils/formatters';

export default function DashboardPage() {
  const { snapshot, analysis, loading, authenticated, refreshAnalysis, currentUser, repos, submitting, error } = useAppState();

  if (loading) {
    return <LoadingState />;
  }

  if (!authenticated) {
    return (
      <EmptyState
        title="Connect GitHub to load your dashboard"
        description="DevInsight needs your GitHub profile token to show repository metrics, AI analysis, and career recommendations."
        action={
          <a className="button-primary" href={loginUrl()}>
            Connect GitHub
          </a>
        }
      />
    );
  }

  return (
    <div className="space-y-6 fade-in">
      {error ? (
        <div className="surface-panel border-rose-200/70 bg-rose-50/70 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      ) : null}

      <SectionHeading
        eyebrow="Overview"
        title={currentUser?.name || currentUser?.login || 'GitHub profile'}
        description={currentUser?.bio || 'No bio available yet. DevInsight uses repository metadata and activity to infer strengths and career direction.'}
        action={
          <button className="button-secondary" onClick={refreshAnalysis} type="button" disabled={submitting}>
            <RefreshCcw size={16} className={submitting ? 'animate-spin' : ''} />
            Regenerate AI analysis
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Profile score" value={snapshot.metrics.profileScore} hint="0-100" accent="from-cyan-300 to-cyan-500" />
        <MetricCard label="Repositories" value={formatNumber(snapshot.metrics.totalRepos)} hint="Tracked" accent="from-violet-400 to-violet-600" />
        <MetricCard label="Stars" value={formatNumber(snapshot.metrics.totalStars)} hint="Engagement" accent="from-amber-300 to-orange-500" />
        <MetricCard label="Forks" value={formatNumber(snapshot.metrics.totalForks)} hint="Collaboration" accent="from-emerald-300 to-green-500" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <LanguagePieChart languages={snapshot.languages} />
        <ActivityChart activity={snapshot.activity} />
      </div>

      <InsightPanel analysis={analysis} />

      <RepoList repos={repos} />
    </div>
  );
}
