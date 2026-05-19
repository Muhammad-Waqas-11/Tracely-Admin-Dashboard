import { Routes, Route, NavLink } from 'react-router-dom';
import { BarChart3, Mail, Sun, Moon } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import DashboardPage from './pages/DashboardPage';
import SupportInboxPage from './pages/SupportInboxPage';

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen bg-canvas text-text-primary flex">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-border bg-surface/60 flex flex-col">
        <div className="p-5 border-b border-border">
          <div className="flex items-center gap-2.5">
            <img src="/tracely-logo.png" alt="Tracely" className="w-8 h-8 rounded-lg" />
            <div>
              <p className="text-sm font-semibold tracking-tight">Tracely</p>
              <p className="text-[0.625rem] uppercase tracking-[0.24em] text-text-tertiary">Admin</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-subtle text-brand-fg'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
              }`
            }
          >
            <BarChart3 size={16} />
            Dashboard
          </NavLink>
          <NavLink
            to="/support"
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-brand-subtle text-brand-fg'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
              }`
            }
          >
            <Mail size={16} />
            Support Inbox
          </NavLink>
        </nav>

        <div className="p-3 border-t border-border">
          <button
            onClick={toggle}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover w-full transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/support" element={<SupportInboxPage />} />
        </Routes>
      </main>
    </div>
  );
}
