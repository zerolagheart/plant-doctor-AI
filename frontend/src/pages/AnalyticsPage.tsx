import React, { useEffect, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { MetricsGrid } from '../components/analytics/MetricsGrid';
import { HealthTrendChart } from '../components/analytics/HealthTrendChart';
import { DiseaseDistributionChart } from '../components/analytics/DiseaseDistributionChart';
import { Loader } from '../components/common/Loader';
import { ApiService } from '../services/api';
import { AnalyticsOverview } from '../types';

export const AnalyticsPage: React.FC = () => {
  const [analytics, setAnalytics] = useState<AnalyticsOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        const data = await ApiService.getAnalytics();
        setAnalytics(data);
      } finally {
        setIsLoading(false);
      }
    }
    loadAnalytics();
  }, []);

  if (isLoading || !analytics) return <Loader label="Computing Agronomic Analytics..." />;

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-emerald-500" />
          <span>Plant Health & AI Pathology Analytics</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Enterprise diagnostic statistics, recovery velocity trends, and disease frequency breakdown.
        </p>
      </div>

      <MetricsGrid metrics={analytics.metrics} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <HealthTrendChart data={analytics.monthly_trends} />
        <DiseaseDistributionChart data={analytics.disease_distribution} />
      </div>
    </div>
  );
};
