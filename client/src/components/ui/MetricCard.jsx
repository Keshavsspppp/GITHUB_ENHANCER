import GlassCard from './GlassCard';

export default function MetricCard({ label, value, hint, accent = 'from-sky-400 to-sky-600' }) {
  return (
    <GlassCard className="group relative overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} />
      <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-white/40 blur-2xl transition group-hover:scale-110" />
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="font-display text-3xl font-bold tracking-tight text-slate-900">{value}</p>
        {hint ? <span className="rounded-full border border-blue-200 bg-blue-50/50 px-3 py-1 text-xs text-slate-700">{hint}</span> : null}
      </div>
    </GlassCard>
  );
}
