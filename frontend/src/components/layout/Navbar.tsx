import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Camera, Search, Bell, Menu, X, User as UserIcon, LogOut, LogIn, Leaf } from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';
import { Button } from '../common/Button';
import { useAuthStore } from '../../store/useAuthStore';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-4 sm:px-8 py-3 flex items-center justify-between">
      {/* Mobile Brand / Toggle */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <div className="p-2 bg-emerald-500 rounded-lg text-white">
            <Leaf className="w-5 h-5" />
          </div>
          <span className="font-bold text-slate-900 dark:text-white">PlantDoctor AI</span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="hidden md:flex items-center relative w-72">
        <Search className="w-4 h-4 absolute left-3 text-slate-400" />
        <input
          type="text"
          placeholder="Search plants, diseases, treatments..."
          className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {!location.pathname.includes('/scanner') && (
          <Button
            variant="gradient"
            size="sm"
            leftIcon={<Camera className="w-4 h-4" />}
            onClick={() => navigate('/scanner')}
          >
            Scan Plant
          </Button>
        )}

        <ThemeToggle />

        {/* Notifications */}
        <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-slate-600 dark:text-slate-300 hover:text-emerald-500 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
        </button>
      </div>
    </header>
  );
};
