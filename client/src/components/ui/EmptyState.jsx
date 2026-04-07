export default function EmptyState({ title, description, action }) {
  return (
    <div className="glass-panel-strong rounded-[2rem] p-12 text-center">
      <p className="font-display text-3xl font-bold text-slate-900">{title}</p>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-700">{description}</p>
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}
