import { Lightbulb, RefreshCcw } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import EmptyState from '../components/ui/EmptyState';
import GlassCard from '../components/ui/GlassCard';
import LoadingState from '../components/ui/LoadingState';
import SectionHeading from '../components/ui/SectionHeading';
import { compactRoleLabel } from '../utils/github';

export default function CareerPage() {
  const { career, loading, authenticated, fetchCareerInsights, submitting } = useAppState();

  if (loading) {
    return <LoadingState label="Loading career context" />;
  }

  if (!authenticated) {
    return <EmptyState title="Connect GitHub to unlock career insights" description="Career guidance depends on repository activity, language coverage, and analysis output." />;
  }

  const roadmap = career?.roadmap || [];
  const roles = career?.suggestedRoles || [];

  return (
    <div className="space-y-6 fade-in">
      <SectionHeading
        eyebrow="Career"
        title="Career analyzer"
        description="See likely roles, close skill gaps, and build a roadmap that matches your current GitHub footprint."
        action={
          <button className="button-secondary" onClick={fetchCareerInsights} type="button" disabled={submitting}>
            <RefreshCcw size={16} className={submitting ? 'animate-spin' : ''} />
            Generate roadmap
          </button>
        }
      />

      <GlassCard className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="panel-title">Career summary</p>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">
            {career?.summary || 'Generate career insights to see suggested roles and a practical improvement roadmap.'}
          </p>
        </div>
        <div className="rounded-2xl border border-sky-300/50 bg-sky-100/60 px-5 py-4 text-right shadow-md">
          <p className="text-xs uppercase tracking-[0.25em] text-sky-700 font-semibold">Hireability</p>
          <p className="font-display text-4xl font-bold text-sky-600">{career?.hireabilityScore ?? 0}</p>
        </div>
      </GlassCard>

      <div className="grid gap-4 xl:grid-cols-3">
        <GlassCard>
          <p className="panel-title">Suggested roles</p>
          <div className="mt-4 space-y-3">
            {roles.length ? (
              roles.map((role) => (
                <div key={role} className="rounded-2xl border border-blue-200 bg-blue-50/40 px-4 py-3 text-slate-900 font-medium">
                  {compactRoleLabel(role)}
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/20 px-4 py-3 text-sm text-slate-600">
                No role suggestions yet.
              </div>
            )}
          </div>
        </GlassCard>

        <GlassCard>
          <p className="panel-title">Strength areas</p>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            {(career?.strengthAreas || []).length ? (
              career.strengthAreas.map((item) => (
                <div key={item} className="rounded-2xl border border-emerald-300/50 bg-emerald-100/40 px-4 py-3 text-emerald-700 font-medium">
                  {item}
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/20 px-4 py-3 text-slate-600">Generate insights to see strength areas.</div>
            )}
          </div>
        </GlassCard>

        <GlassCard>
          <p className="panel-title">Gaps to close</p>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            {(career?.gapsToClose || []).length ? (
              career.gapsToClose.map((item) => (
                <div key={item} className="rounded-2xl border border-amber-300/50 bg-amber-100/40 px-4 py-3 text-amber-700 font-medium">
                  {item}
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/20 px-4 py-3 text-slate-600">Your gaps will appear here.</div>
            )}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex items-center gap-2 text-sky-600 font-semibold">
          <Lightbulb size={16} />
          <p className="panel-title">Roadmap</p>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {roadmap.length ? (
            roadmap.map((step, index) => (
              <div key={step} className="rounded-[1.5rem] border border-blue-200 bg-blue-50/40 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-700 font-semibold">Step {index + 1}</p>
                <p className="mt-2 text-sm leading-6 text-slate-800">{step}</p>
              </div>
            ))
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-blue-200 bg-blue-50/20 p-5 text-sm text-slate-600">
              Click “Generate roadmap” to build a prioritized plan.
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
