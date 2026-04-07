import GlassCard from '../ui/GlassCard';

function InsightList({ title, items, accent = 'text-sky-600' }) {
  return (
    <GlassCard>
      <p className="panel-title">{title}</p>
      <div className="mt-4 space-y-3">
        {items?.length ? (
          items.map((item) => (
            <div key={item} className="rounded-2xl border border-blue-200 bg-blue-50/40 px-4 py-3 text-sm text-slate-700">
              <span className={accent}>{item}</span>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/20 px-4 py-3 text-sm text-slate-600">
            Nothing to show yet.
          </div>
        )}
      </div>
    </GlassCard>
  );
}

export default function InsightPanel({ analysis }) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <GlassCard className="xl:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="panel-title">AI insight summary</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {analysis?.profileSummary || 'Generate a profile analysis to unlock strengths, weaknesses, missing skills, and suggestions.'}
            </p>
          </div>
          <div className="rounded-2xl border border-sky-300/50 bg-sky-100/60 px-4 py-3 text-right shadow-md">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-700 font-semibold">Hireability</p>
            <p className="font-display text-3xl font-bold text-sky-600">{analysis?.hireabilityScore ?? 0}</p>
          </div>
        </div>
      </GlassCard>
      <InsightList title="Strengths" items={analysis?.strengths} accent="text-emerald-600" />
      <InsightList title="Weaknesses" items={analysis?.weaknesses} accent="text-rose-600" />
      <InsightList title="Missing skills" items={analysis?.missingSkills} accent="text-amber-600" />
      <InsightList title="Suggestions" items={analysis?.suggestions} accent="text-violet-600" />
    </div>
  );
}
