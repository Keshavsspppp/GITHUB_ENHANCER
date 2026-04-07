export default function LoadingState({ label = 'Loading DevInsight data' }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="glass-panel-strong flex flex-col items-center gap-4 rounded-[2rem] px-8 py-10 text-center shadow-lg">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-blue-200 border-t-sky-500" />
        <div>
          <p className="font-display text-xl font-bold text-slate-900">{label}</p>
          <p className="mt-1 text-sm text-slate-700">Fetching GitHub data and Groq insights.</p>
        </div>
      </div>
    </div>
  );
}
