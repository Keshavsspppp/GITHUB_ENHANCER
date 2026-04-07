export default function EmptyState({ title, description, action }) {
  return (
    <div className="glass-panel-strong relative overflow-hidden rounded-[2rem] p-10 text-center sm:p-12">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-orange-400 to-emerald-400" />
      <p className="font-display text-3xl font-bold tracking-tight text-slate-900">{title}</p>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-700">{description}</p>
      {action ? <div className="mt-7 flex justify-center">{action}</div> : null}
    </div>
  );
}
