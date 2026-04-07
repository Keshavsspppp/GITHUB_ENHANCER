import { useMemo } from 'react';
import { CircleAlert, RefreshCcw } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import GlassCard from '../components/ui/GlassCard';
import SectionHeading from '../components/ui/SectionHeading';
import { buildRepoSuggestions } from '../utils/github';
import { formatNumber, formatDate } from '../utils/formatters';

export default function ReposPage() {
  const { repos, loading, authenticated, refreshAnalysis, submitting, analysis } = useAppState();

  const rankedRepos = useMemo(() => {
    return [...repos].sort((left, right) => (right.stargazers_count || 0) - (left.stargazers_count || 0));
  }, [repos]);

  if (loading) {
    return <LoadingState label="Loading repository intelligence" />;
  }

  if (!authenticated) {
    return <EmptyState title="No GitHub session found" description="Connect GitHub from the landing page to inspect repositories and improvement suggestions." />;
  }

  return (
    <div className="space-y-6 fade-in">
      <SectionHeading
        eyebrow="Repositories"
        title="Repository page"
        description="Inspect each repository through a product-thinking lens, with improvement cues, metadata, and AI guidance."
        action={
          <button className="button-secondary" onClick={refreshAnalysis} type="button" disabled={submitting}>
            <RefreshCcw size={16} className={submitting ? 'animate-spin' : ''} />
            Update insights
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-2">
        {rankedRepos.length ? (
          rankedRepos.map((repo) => {
            const suggestions = buildRepoSuggestions(repo);
            const repoAnalysis = analysis?.suggestions?.slice(0, 2) || [];

            return (
              <GlassCard key={repo.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">{repo.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-700">{repo.description || 'No description available.'}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                    repo.archived
                      ? 'bg-amber-100/60 text-amber-700 border border-amber-300/50'
                      : 'bg-emerald-100/60 text-emerald-700 border border-emerald-300/50'
                  }`}>
                    {repo.archived ? 'Archived' : 'Active'}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-700 font-semibold">Stars</p>
                    <p className="mt-2 text-xl font-bold text-slate-900">{formatNumber(repo.stargazers_count)}</p>
                  </div>
                  <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-700 font-semibold">Forks</p>
                    <p className="mt-2 text-xl font-bold text-slate-900">{formatNumber(repo.forks_count)}</p>
                  </div>
                  <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-700 font-semibold">Updated</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">{formatDate(repo.updated_at)}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {(repo.topics || []).slice(0, 4).map((topic) => (
                    <span key={topic} className="rounded-full border border-sky-300/50 bg-sky-100/60 px-3 py-1 text-xs text-sky-700 font-medium">
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-sky-600">
                      <CircleAlert size={15} /> Heuristic improvements
                    </div>
                    <div className="space-y-2">
                      {suggestions.map((suggestion) => (
                        <div key={suggestion} className="rounded-2xl border border-blue-200 bg-blue-50/40 px-4 py-3 text-sm text-slate-800">
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 text-sm font-semibold text-violet-600">AI-backed note</div>
                    <div className="space-y-2">
                      {repoAnalysis.length ? (
                        repoAnalysis.map((item) => (
                          <div key={item} className="rounded-2xl border border-violet-300/50 bg-violet-100/40 px-4 py-3 text-sm text-violet-800">
                            {item}
                          </div>
                        ))
                      ) : (
                        <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/20 px-4 py-3 text-sm text-slate-600">
                          Generate AI analysis to surface deeper repo-level context.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })
        ) : (
          <div className="xl:col-span-2">
            <EmptyState title="No repositories found" description="The API returned no repositories for this account." />
          </div>
        )}
      </div>
    </div>
  );
}
