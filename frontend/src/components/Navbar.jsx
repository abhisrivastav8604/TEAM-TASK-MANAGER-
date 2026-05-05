import { useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { Bell, Search, LogOut, Menu } from 'lucide-react';

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/projects': 'Projects',
  '/tasks': 'Tasks',
};

export default function Navbar() {
  const location = useLocation();
  const { logout, user } = useAuthStore();
  const title = PAGE_TITLES[location.pathname] || 'Overview';

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-neutral-200 flex items-center justify-between px-6 z-10 sticky top-0">
      {/* Left */}
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-black text-neutral-900 tracking-tight">{title}</h1>
        <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Live
        </span>
      </div>

      {/* Center search */}
      <div className="hidden md:flex flex-1 max-w-sm mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search tasks or projects..."
            className="w-full pl-9 pr-4 py-2 bg-neutral-100 border border-transparent rounded-xl text-sm text-neutral-700 focus:bg-white focus:border-neutral-300 focus:ring-2 focus:ring-primary-100 outline-none transition-all placeholder:text-neutral-400"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button className="relative p-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-xl transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white animate-pulse"></span>
        </button>

        <div className="h-6 w-px bg-neutral-200" />

        {/* User chip */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 transition-colors cursor-pointer">
          <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-lg flex items-center justify-center font-black text-xs shadow-sm">
            {initials}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-bold text-neutral-900 leading-none">{user?.name?.split(' ')[0]}</p>
            <p className="text-[10px] text-neutral-400 font-medium mt-0.5">{user?.role}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          title="Sign out"
          className="p-2 text-neutral-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
