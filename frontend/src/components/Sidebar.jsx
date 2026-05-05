import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LayoutDashboard, FolderKanban, CheckSquare, Settings, ChevronRight } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  const { user } = useAuthStore();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Projects', path: '/projects', icon: FolderKanban },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
  ];

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col h-full z-20">
      {/* Logo */}
      <div className="h-16 px-6 flex items-center border-b border-neutral-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary-600 flex items-center justify-center shadow-md shadow-primary-500/30">
            <CheckSquare className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-extrabold text-neutral-900 tracking-tight">TaskMaster</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 px-3 mb-3">Main Menu</p>
        {navItems.map(({ name, path, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={name}
              to={path}
              className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                isActive
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                  isActive ? 'bg-primary-100' : 'bg-neutral-100 group-hover:bg-neutral-200'
                }`}>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-primary-600' : 'text-neutral-500'}`} />
                </div>
                {name}
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-primary-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-neutral-100 space-y-1">
        <button className="group flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-semibold text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 transition-all">
          <div className="w-7 h-7 rounded-lg bg-neutral-100 group-hover:bg-neutral-200 flex items-center justify-center transition-colors">
            <Settings className="w-4 h-4 text-neutral-400" />
          </div>
          Settings
        </button>

        {/* User Profile */}
        <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100 flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-xl flex items-center justify-center font-bold text-sm shadow-sm flex-shrink-0">
            {initials}
          </div>
          <div className="overflow-hidden flex-1 min-w-0">
            <p className="text-sm font-bold text-neutral-900 truncate">{user?.name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`inline-block w-1.5 h-1.5 rounded-full ${user?.role === 'Admin' ? 'bg-emerald-500' : 'bg-blue-500'}`}></span>
              <p className="text-xs text-neutral-500 font-medium truncate">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
