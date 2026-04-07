import { ExternalLink, GitFork, Star } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { buildRepoSuggestions } from '../../utils/github';
import { formatNumber } from '../../utils/formatters';

export default function RepoList({ repos = [] }) {
  return (
    <GlassCard>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="panel-title">Repository spotlight</p>
          <p className="text-sm text-slate-700">A quick scan of your most visible repos.</p>
        </div>
      </div>
      <div className="space-y-4">
        {repos.length ? (
          repos.slice(0, 5).map((repo) => {
            const suggestions = buildRepoSuggestions(repo);
            return (
              <div key={repo.id} className="rounded-[1.5rem] border border-blue-200 bg-blue-50/40 p-4 transition hover:border-sky-400 hover:bg-blue-50/60 shadow-sm hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{repo.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-700">{repo.description || 'No description added yet.'}</p>
                  </div>
                  {repo.html_url ? (
                    <a className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-2 text-xs text-slate-700 transition hover:bg-blue-50 font-medium" href={repo.html_url} target="_blank" rel="noreferrer">
                      Open <ExternalLink size={14} />
                    </a>
                  ) : null}
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-700 font-medium">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-amber-200 px-3 py-1.5">
                    <Star size={14} className="text-amber-500" /> {formatNumber(repo.stargazers_count)} stars
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-sky-200 px-3 py-1.5">
                    <GitFork size={14} className="text-sky-500" /> {formatNumber(repo.forks_count)} forks
                  </span>
                  {repo.language ? <span className="rounded-full bg-white border border-slate-200 px-3 py-1.5">{repo.language}</span> : null}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <span key={suggestion} className="rounded-full border border-sky-300 bg-sky-100/80 px-3 py-1 text-xs text-sky-700 font-medium">
                      {suggestion}
                    </span>
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <div className="rounded-[1.5rem] border border-dashed border-blue-200 bg-blue-50/20 p-6 text-sm text-slate-600">
            Repository data will appear once GitHub authentication succeeds.
          </div>
        )}
      </div>
    </GlassCard>
  );
}
