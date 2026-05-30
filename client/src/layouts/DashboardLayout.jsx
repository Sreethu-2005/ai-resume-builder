import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  LayoutDashboard,
  FileText,
  ShieldCheck,
  LogOut,
  Sun,
  Moon,
  Sparkles,
  Menu,
  X,
  User,
  MessageSquare
} from 'lucide-react';

const DashboardLayout = ({ children }) => {
  const { user, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Responses', path: '/responses', icon: MessageSquare },
  ];

  if (isAdmin) {
    menuItems.push({ name: 'Admin Console', path: '/admin', icon: ShieldCheck });
  }

  const isDark = theme === 'dark';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 flex">
      
      {/* Mobile Sidebar overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-0 lg:translate-x-0'
        } -translate-x-full lg:static lg:flex lg:flex-col transition-transform duration-300 ease-in-out`}
      >
        {/* Brand Banner */}
        <div className="h-16 sm:h-20 flex items-center justify-between px-6 border-b border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="p-1.5 bg-gradient-to-r from-primary to-secondary rounded-lg text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-headings font-bold text-lg">
              Resume<span className="text-primary dark:text-accent">AI</span>
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1 rounded-lg border border-slate-200 dark:border-white/10 lg:hidden text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-primary/15 to-secondary/15 text-primary dark:text-accent border-l-4 border-primary'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Profile Block */}
        <div className="p-4 border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center font-bold text-base shadow-md">
              {user?.username?.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <h5 className="font-semibold text-sm truncate">{user?.username}</h5>
              <span className="text-xs text-slate-400 block capitalize">{user?.role} Account</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-500/10 active:scale-[0.98] transition-all border border-rose-500/20"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar Bar */}
        <header className="h-16 sm:h-20 border-b border-slate-200 dark:border-white/5 bg-white dark:bg-slate-900/40 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl border border-slate-200 dark:border-white/10 lg:hidden text-slate-500 hover:text-slate-800 dark:hover:text-white"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-headings font-bold text-lg hidden sm:block">
              {location.pathname === '/dashboard' 
                ? 'Overview' 
                : location.pathname === '/admin' 
                ? 'Admin Statistics' 
                : location.pathname === '/responses'
                ? 'Recruiter Inquiries'
                : 'Workspace'}
            </h1>
          </div>

          {/* Right Header Buttons */}
          <div className="flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-300"
              aria-label="Toggle visual theme"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Quick Profile Summary pill */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5">
              <div className="h-6 w-6 rounded-lg bg-primary/20 text-primary dark:text-accent flex items-center justify-center text-xs font-bold">
                {user?.username?.substring(0, 1).toUpperCase()}
              </div>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 hidden sm:inline">{user?.username}</span>
            </div>

          </div>
        </header>

        {/* Dynamic page contents viewport */}
        <main className="flex-1 p-6 overflow-y-auto relative z-10">
          {children}
        </main>
      </div>

    </div>
  );
};

export default DashboardLayout;
