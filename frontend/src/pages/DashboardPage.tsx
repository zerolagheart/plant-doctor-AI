import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Scan, ShieldCheck, ArrowRight, Activity, Sparkles, Heart } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { MetricsGrid } from '../components/analytics/MetricsGrid';
import { HealthTrendChart } from '../components/analytics/HealthTrendChart';
import { ScanHistoryCard } from '../components/history/ScanHistoryCard';
import { ApiService } from '../services/api';
import { ScanResult, AnalyticsOverview } from '../types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [scans, setScans] = useState<ScanResult[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [scansData, analyticsData] = await Promise.all([
          ApiService.getScans(),
          ApiService.getAnalytics(),
        ]);
        setScans(scansData);
        setAnalytics(analyticsData);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Hero Welcome Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950 border border-slate-800 p-6 sm:p-10 text-white overflow-hidden shadow-2xl">
        <div className="absolute -top-12 -right-12 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4">
          <Badge variant="emerald" dot size="md">
            PyTorch + OpenCV Powered SaaS Engine
          </Badge>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Protect Your Plant Canopy with <span className="text-emerald-400">AI Pathology</span>
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed">
            Instantly diagnose leaf chlorosis, fungal spots, bacterial lesions, and nutrient deficiencies. Receive precision treatment protocols generated in seconds.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              variant="gradient"
              size="lg"
              leftIcon={<Camera className="w-5 h-5" />}
              onClick={() => navigate('/scanner')}
            >
              Launch Live Camera Scanner
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/tutorial')}
            >
              View User Tutorial
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Metrics */}
      {analytics && <MetricsGrid metrics={analytics.metrics} />}

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Recent Scans */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Scan className="w-5 h-5 text-emerald-500" />
              <span>Recent AI Scans</span>
            </h2>
            <button
              onClick={() => navigate('/history')}
              className="text-xs font-semibold text-emerald-500 hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {scans.slice(0, 3).map((scan) => (
              <ScanHistoryCard key={scan.id} scan={scan} />
            ))}
          </div>
        </div>

        {/* Right Column: Health Trend Graph & Quick Tips */}
        <div className="space-y-6">
          {analytics && <HealthTrendChart data={analytics.monthly_trends} />}

          <Card className="space-y-3 bg-gradient-to-br from-emerald-950/40 to-slate-900 border-emerald-500/30">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Agronomist Tip of the Day</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Always sterilize pruning shears with 70% isopropyl alcohol between cut leaves to stop fungal spore transmission across healthy branches!
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
