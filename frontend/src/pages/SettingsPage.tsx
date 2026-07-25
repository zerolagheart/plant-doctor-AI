import React from 'react';
import { Settings } from 'lucide-react';
import { PreferencesSettings } from '../components/settings/PreferencesSettings';

export const SettingsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-emerald-500" />
          <span>System Preferences</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Manage theme preferences and AI inference options.
        </p>
      </div>

      <PreferencesSettings />
    </div>
  );
};
