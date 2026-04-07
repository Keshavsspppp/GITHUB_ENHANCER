import { Gauge, Github, Layers3, NotebookPen, Rocket, ShieldEllipsis, Sparkles } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: Gauge },
  { to: '/repositories', label: 'Repositories', icon: Github },
  { to: '/readme', label: 'README', icon: NotebookPen },
  { to: '/career', label: 'Career', icon: Rocket },
  { to: '/recruiter', label: 'Recruiter Mode', icon: ShieldEllipsis },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-[280px] border-r border-blue-100 bg-white lg:flex lg:flex-col">
      <div className="glass-panel mb-6 rounded-[1.75rem] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-violet-500 text-white shadow-lg shadow-sky-400/20">
            <Sparkles size={22} />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-slate-900">DevInsight</p>
            <p className="text-sm text-slate-600">GitHub intelligence</p>
          </div>
        </div>
        <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50/60 p-4 text-sm text-slate-700">
          AI insights, profile scoring, README generation, and recruiter-ready feedback in one control room.
        </div>
      </div>

      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                    : 'text-slate-700 hover:bg-blue-50 hover:text-slate-900'
                }`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="rounded-[1.75rem] border border-blue-200 bg-blue-50/60 p-4 text-sm text-slate-700">
        <div className="mb-3 flex items-center gap-2 text-slate-900">
          <Layers3 size={16} />
          <span className="font-semibold">Features</span>
        </div>
        <p>Light mode, clean design, animated charts, and recruiter analytics.</p>
      </div>
    </aside>
  );
}
