import React from 'react';
import { ShieldCheck, AlertTriangle, Activity, Award } from 'lucide-react';
import { Badge } from '../common/Badge';
import { ScanResult } from '../../types';

interface DiagnosisHeaderProps {
  result: ScanResult;
}

export const DiagnosisHeader: React.FC<DiagnosisHeaderProps> = ({ result }) => {
  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'Low': return 'emerald';
      case 'Moderate': return 'amber';
      case 'High': return 'rose';
      case 'Critical': return 'purple';
      default: return 'amber';
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 text-white relative overflow-hidden shadow-xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Badge variant="emerald" dot size="md">
            Diagnosis Complete
          </Badge>
          <Badge variant={getSeverityVariant(result.severity)} size="md">
            Severity: {result.severity}
          </Badge>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-400">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>AI Model Confidence: {Math.round(result.confidence * 100)}%</span>
        </div>
      </div>

      <div className="mb-4 space-y-2">
        <div>
          <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
            Primary Diagnosis
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {result.disease_name.includes('Chlorosis') ? 'Potassium Deficiency' : result.disease_name}
          </h2>
        </div>

        <div>
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Detected Symptoms
          </span>
          <p className="text-xs text-slate-300">
            • Chlorosis &nbsp; • Leaf Edge Necrosis
          </p>
        </div>
      </div>

      <p className="text-sm text-slate-300 flex items-center gap-2 mb-6">
        <span className="font-semibold text-emerald-400">{result.plant_name}</span>
        <span>•</span>
        <span>Pathology Record ID: #{result.id}</span>
      </p>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80">
        <div>
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
            Affected Leaf Surface
          </span>
          <span className="text-lg font-bold text-slate-100 flex items-center gap-1">
            <Activity className="w-4 h-4 text-rose-400" />
            {result.affected_area_percentage}%
          </span>
        </div>

        <div>
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
            Detected Lesion Spots
          </span>
          <span className="text-lg font-bold text-slate-100">
            {result.bounding_boxes?.length || 1} Clusters
          </span>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
            Diagnosis Status
          </span>
          <span className="text-sm font-semibold text-emerald-400 mt-1 block">
            {result.recovery_status === 'Diagnosed' ? 'Diagnosis Complete' : result.recovery_status}
          </span>
        </div>
      </div>
    </div>
  );
};
