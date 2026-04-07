import { LogOut, Menu, RefreshCcw } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginUrl } from '../../api/devinsight';
import { useAppState } from '../../context/AppStateContext';

const titles = {
  '/dashboard': 'Dashboard',
  '/repositories': 'Repositories',
  '/readme': 'README Generator',
  '/career': 'Career Analyzer',
  '/recruiter': 'Recruiter Mode',
  '/assistant': 'GitHub Assistant',
};

export default function Navbar({ onMenuToggle }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { currentUser, authenticated, loading, submitting, loadDashboardData, handleLogout, error, lastLoadedAt } = useAppState();

  const title = titles[pathname] || 'DevInsight';

  async function handleAuthClick() {
    if (!authenticated) {
      window.location.href = loginUrl();
      return;
    }

    await handleLogout();
    navigate('/', { replace: true });
  }

  return (
    <header className="sticky top-0 z-20 border-b border-blue-100 bg-white/80 backdrop-blur-lg">
      <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button className="button-secondary lg:hidden" type="button" aria-label="Open navigation" onClick={onMenuToggle}>
            <Menu size={18} />
          </button>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
            <p className="text-sm text-slate-600">
              {currentUser?.name || currentUser?.login || 'Connect your GitHub profile for live insights'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {lastLoadedAt ? <span className="hidden rounded-full border border-blue-200 bg-blue-50/60 px-3 py-1 text-xs font-medium text-slate-700 md:inline">Updated {new Date(lastLoadedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span> : null}
          <button className="button-secondary hidden sm:inline-flex" onClick={loadDashboardData} disabled={loading || submitting} type="button">
            <RefreshCcw size={16} className={loading || submitting ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button className="button-primary" onClick={handleAuthClick} type="button">
            <LogOut size={16} />
            {authenticated ? 'Logout' : 'Connect GitHub'}
          </button>
        </div>
      </div>
      {error ? <div className="border-t border-red-300 bg-red-50/80 px-4 py-3 text-sm text-red-700 sm:px-6 lg:px-8 font-medium">{error}</div> : null}
    </header>
  );
}
