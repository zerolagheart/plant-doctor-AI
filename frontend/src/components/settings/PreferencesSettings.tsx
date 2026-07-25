import React, { useState } from 'react';
import { Bell, Moon, Cpu, ShieldCheck } from 'lucide-react';
import { Card } from '../common/Card';
import { useThemeStore } from '../../store/useThemeStore';

export const PreferencesSettings: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [highPrecisionAI, setHighPrecisionAI] = useState(true);
  const [autoSaveScans, setAutoSaveScans] = useState(true);

  return (
    <Card className="space-y-6">
      <h3 className="font-bold text-lg text-slate-900 dark:text-white">
        System & AI Preferences
      </h3>

      <div className="space-y-4 text-xs divide-y divide-slate-200 dark:divide-slate-800">
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-0.5">
            <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Moon className="w-4 h-4 text-emerald-500" />
              Dark Mode UI Theme
            </span>
            <p className="text-slate-500">Toggle between high-contrast dark palette and modern light mode</p>
          </div>
          <button
            onClick={toggleTheme}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              theme === 'dark' ? 'bg-emerald-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                theme === 'dark' ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="space-y-0.5">
            <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-teal-500" />
              High-Precision PyTorch Model Threshold
            </span>
            <p className="text-slate-500">Enforces multi-stage OpenCV bounding box contour segmentation</p>
          </div>
          <button
            onClick={() => setHighPrecisionAI(!highPrecisionAI)}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              highPrecisionAI ? 'bg-emerald-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                highPrecisionAI ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="space-y-0.5">
            <span className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-500" />
              Email Care & Recovery Notifications
            </span>
            <p className="text-slate-500">Receive weekly disease recovery reminders and watering schedules</p>
          </div>
          <button
            onClick={() => setEmailAlerts(!emailAlerts)}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              emailAlerts ? 'bg-emerald-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                emailAlerts ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>
      </div>
    </Card>
  );
};
