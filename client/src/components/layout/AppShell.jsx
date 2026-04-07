import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AppStateProvider } from '../../context/AppStateContext';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function AppShell() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <AppStateProvider>
      <div className="app-shell relative overflow-hidden">
        <div className="aurora-orb left-[-8rem] top-[-8rem] h-72 w-72 bg-sky-400/30 animate-float" />
        <div className="aurora-orb right-[-6rem] top-[12rem] h-64 w-64 bg-orange-300/25 animate-float" />
        <div className="aurora-orb bottom-[-5rem] left-[30%] h-72 w-72 bg-emerald-400/20" />
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px)', backgroundSize: '36px 36px' }} />
        <div className="relative mx-auto flex min-h-screen max-w-[1600px]">
          <Sidebar mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
          <main className="flex min-h-screen min-w-0 flex-1 flex-col">
            <Navbar onMenuToggle={() => setMobileNavOpen((open) => !open)} />
            <div className="flex-1 px-4 pb-6 pt-4 sm:px-6 lg:px-8">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </AppStateProvider>
  );
}
