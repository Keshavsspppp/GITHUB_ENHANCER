import GlassCard from './GlassCard';

export default function MetricCard({ label, value, hint, accent = 'from-sky-400 to-sky-600' }) {
  return (
    <GlassCard className="relative overflow-hidden">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-display text-3xl font-bold tracking-tight text-slate-900">{value}</p>
        {hint ? <span className="rounded-full border border-blue-200 bg-blue-50/50 px-3 py-1 text-xs text-slate-700">{hint}</span> : null}
      </div>
    </GlassCard>
  );
}
