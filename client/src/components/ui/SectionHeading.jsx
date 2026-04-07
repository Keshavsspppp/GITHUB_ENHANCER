export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        {eyebrow ? <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-600">{eyebrow}</p> : null}
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">{title}</h2>
        {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
