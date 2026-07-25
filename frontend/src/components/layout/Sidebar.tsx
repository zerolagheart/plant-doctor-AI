import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  ScanLine, 
  HelpCircle, 
  BookOpen, 
  Bug, 
  BarChart3, 
  Settings, 
  Leaf,
  ShieldCheck
} from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/scanner', label: 'AI Scanner', icon: ScanLine, highlight: true },
  { path: '/tutorial', label: 'Tutorial', icon: HelpCircle },
  { path: '/plants', label: 'Plant Library', icon: BookOpen },
  { path: '/diseases', label: 'Disease Library', icon: Bug },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col border-r border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl h-screen sticky top-0 z-30">
      {/* Brand Header */}
      <div className="p-6 flex items-center gap-3 border-b border-slate-200/60 dark:border-slate-800/60">
        <div className="p-2.5 bg-gradient-to-tr from-emerald-600 to-teal-400 rounded-xl text-white shadow-lg shadow-emerald-500/25">
          <Leaf className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-none tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
            PlantDoctor <span className="text-emerald-500 font-extrabold">AI</span>
          </h1>
          <span className="text-[10px] font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
            SaaS Edition v1.0
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                clsx(
                  'relative flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group',
                  isActive
                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/15 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800/60',
                  item.highlight && !location.pathname.includes('/scanner') && 'border border-emerald-500/30 bg-emerald-500/5'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute left-0 top-2 bottom-2 w-1.5 bg-emerald-500 rounded-r-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <Icon className={clsx("w-5 h-5 shrink-0 transition-transform group-hover:scale-110", isActive ? "text-emerald-500" : "text-slate-400 dark:text-slate-500")} />
                  <span>{item.label}</span>
                  {item.highlight && (
                    <span className="ml-auto px-2 py-0.5 text-[10px] font-bold uppercase rounded-full bg-emerald-500 text-white animate-pulse">
                      Live AI
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Model Engine Status Card */}
      <div className="p-4 m-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">AI Vision Model</span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          Neural network active. Real-time vision bounding box & pathology detection enabled.
        </p>
      </div>
    </aside>
  );
};
