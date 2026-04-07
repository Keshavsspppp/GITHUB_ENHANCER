export default function LoadingState({ label = 'Loading DevInsight data' }) {
  return (
    <div className="space-y-6 pulse-in">
      <div className="surface-panel p-6">
        <div className="skeleton h-4 w-28 rounded-full" />
        <div className="mt-4 skeleton h-10 w-2/3 rounded-xl" />
        <div className="mt-3 skeleton h-4 w-full rounded-lg" />
        <div className="mt-2 skeleton h-4 w-5/6 rounded-lg" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="surface-panel p-5">
            <div className="skeleton h-3 w-20 rounded-full" />
            <div className="mt-4 skeleton h-10 w-24 rounded-xl" />
            <div className="mt-3 skeleton h-7 w-14 rounded-full" />
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {[...Array(2)].map((_, index) => (
          <div key={index} className="surface-panel p-5">
            <div className="skeleton h-4 w-40 rounded-full" />
            <div className="mt-4 skeleton h-[260px] w-full rounded-2xl" />
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="font-display text-lg font-bold text-slate-900">{label}</p>
        <p className="mt-1 text-sm text-slate-700">Fetching GitHub data and preparing AI insights.</p>
      </div>
      <div className="sr-only" aria-live="polite">
        Loading dashboard data.
      </div>
    </div>
  );
}
