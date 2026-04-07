import { BriefcaseBusiness, RefreshCcw, ShieldCheck } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import EmptyState from '../components/ui/EmptyState';
import GlassCard from '../components/ui/GlassCard';
import LoadingState from '../components/ui/LoadingState';
import SectionHeading from '../components/ui/SectionHeading';
import { formatNumber } from '../utils/formatters';

export default function RecruiterPage() {
  const { authenticated, loading, analysis, snapshot, refreshAnalysis, submitting } = useAppState();

  if (loading) {
    return <LoadingState label="Loading recruiter view" />;
  }

  if (!authenticated) {
    return <EmptyState title="Connect GitHub to unlock recruiter mode" description="Recruiter mode compresses the profile into a concise, hiring-friendly view." />;
  }

  return (
    <div className="space-y-6 fade-in">
      <SectionHeading
        eyebrow="Recruiter"
        title="Recruiter mode"
        description="A simplified profile view that highlights hireability, strengths, and weak areas in one glance."
        action={
          <button className="button-secondary" onClick={refreshAnalysis} type="button" disabled={submitting}>
            <RefreshCcw size={16} className={submitting ? 'animate-spin' : ''} />
            Refresh view
          </button>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[0.85fr_1.15fr]">
        <GlassCard>
          <div className="flex items-center gap-2 text-sky-600 font-semibold">
            <ShieldCheck size={16} />
            <p className="panel-title">Hireability snapshot</p>
          </div>
          <div className="mt-5 rounded-[2rem] bg-gradient-to-br from-sky-200/30 via-violet-200/20 to-transparent p-6 text-center border border-blue-200/50 shadow-md">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-700 font-semibold">Hireability score</p>
            <p className="font-display text-6xl font-bold text-sky-600">{analysis?.hireabilityScore ?? snapshot.metrics.profileScore}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              This score blends profile completeness, repo quality, activity, and AI-generated signals.
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-700">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4 font-medium">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-700 font-semibold">Repos</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{formatNumber(snapshot.metrics.totalRepos)}</p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4 font-medium">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-700 font-semibold">Stars</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{formatNumber(snapshot.metrics.totalStars)}</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 text-violet-600 font-semibold">
            <BriefcaseBusiness size={16} />
            <p className="panel-title">Recruiter notes</p>
          </div>
          <div className="mt-4 space-y-4 text-sm text-slate-700">
            <div className="rounded-2xl border border-emerald-300/50 bg-emerald-100/40 p-4">
              <p className="font-semibold text-emerald-700">Strengths</p>
              <p className="mt-2 leading-6 text-emerald-800">{(analysis?.strengths || []).join(' • ') || 'Generate AI analysis to surface strengths.'}</p>
            </div>
            <div className="rounded-2xl border border-rose-300/50 bg-rose-100/40 p-4">
              <p className="font-semibold text-rose-700">Weak spots</p>
              <p className="mt-2 leading-6 text-rose-800">{(analysis?.weaknesses || []).join(' • ') || 'Generate AI analysis to surface weak spots.'}</p>
            </div>
            <div className="rounded-2xl border border-sky-300/50 bg-sky-100/40 p-4">
              <p className="font-semibold text-sky-700">Contact summary</p>
              <p className="mt-2 leading-6 text-sky-800">{snapshot.profile.email || 'Use GitHub profile links and README contact details to finish the recruiter view.'}</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
