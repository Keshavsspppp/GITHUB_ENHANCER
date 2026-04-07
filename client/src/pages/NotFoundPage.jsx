import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="glass-panel max-w-xl rounded-[2rem] p-8 text-center">
        <p className="font-display text-5xl font-bold text-white">404</p>
        <p className="mt-4 text-lg text-slate-300">That route does not exist in DevInsight.</p>
        <div className="mt-8 flex justify-center">
          <Link className="button-primary" to="/">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
