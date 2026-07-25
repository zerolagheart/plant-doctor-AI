import React from 'react';
import { Scan, Activity, Heart, ShieldCheck, Award } from 'lucide-react';
import { Card } from '../common/Card';

interface MetricsGridProps {
  metrics: {
    total_scans: number;
    health_rate_percentage: number;
    active_treatments: number;
    recovered_plants: number;
    avg_ai_confidence: number;
  };
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({ metrics }) => {
  const cards = [
    {
      label: 'Total AI Scans',
      value: metrics.total_scans,
      change: '+18% this month',
      icon: Scan,
      color: 'text-emerald-500 bg-emerald-500/10',
    },
    {
      label: 'Plant Health Rate',
      value: `${metrics.health_rate_percentage}%`,
      change: '+4.2% recovery improvement',
      icon: Heart,
      color: 'text-teal-500 bg-teal-500/10',
    },
    {
      label: 'Active Treatments',
      value: metrics.active_treatments,
      change: 'Ongoing agronomic plans',
      icon: Activity,
      color: 'text-amber-500 bg-amber-500/10',
    },
    {
      label: 'Recovered Plants',
      value: metrics.recovered_plants,
      change: 'Successfully cured',
      icon: ShieldCheck,
      color: 'text-blue-500 bg-blue-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((c, idx) => {
        const Icon = c.icon;
        return (
          <Card key={idx} className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {c.label}
              </span>
              <div className={`p-2 rounded-xl ${c.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div>
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {c.value}
              </span>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                {c.change}
              </p>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
