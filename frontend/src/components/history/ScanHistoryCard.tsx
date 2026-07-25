import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, ChevronRight, Activity } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ScanResult } from '../../types';

interface ScanHistoryCardProps {
  scan: ScanResult;
  onUpdateRecovery?: (scan: ScanResult) => void;
}

export const ScanHistoryCard: React.FC<ScanHistoryCardProps> = ({ scan, onUpdateRecovery }) => {
  const navigate = useNavigate();

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Recovered': return 'emerald';
      case 'Treating': return 'amber';
      case 'Diagnosed': return 'rose';
      default: return 'slate';
    }
  };

  return (
    <Card hoverEffect className="group" onClick={() => navigate(`/scans/${scan.id}`)}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Leaf Thumbnail */}
        <div className="w-full sm:w-28 h-28 rounded-2xl overflow-hidden bg-slate-900 shrink-0 border border-slate-200 dark:border-slate-800">
          <img
            src={scan.image_url}
            alt={scan.disease_name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Scan Details */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge variant={getStatusVariant(scan.recovery_status)} dot size="sm">
              {scan.recovery_status}
            </Badge>
            <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {scan.created_at.split('T')[0]}
            </span>
          </div>

          <h4 className="font-bold text-base text-slate-900 dark:text-white truncate group-hover:text-emerald-500 transition-colors">
            {scan.disease_name}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Plant Species: <span className="text-slate-700 dark:text-slate-200">{scan.plant_name}</span>
          </p>

          <div className="flex items-center gap-3 pt-1 text-xs text-slate-500">
            <span>Confidence: {(scan.confidence * 100).toFixed(1)}%</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-rose-500" />
              {scan.affected_area_percentage}% Surface Area
            </span>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex sm:flex-col items-center gap-2 shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-slate-800">
          {onUpdateRecovery && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUpdateRecovery(scan);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-emerald-500 hover:text-white transition-colors"
            >
              Update Log
            </button>
          )}
          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition-transform hidden sm:block" />
        </div>
      </div>
    </Card>
  );
};
