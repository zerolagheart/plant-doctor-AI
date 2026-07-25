import React from 'react';
import { AlertCircle, ChevronRight, Bug } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Disease } from '../../types';

interface DiseaseCardProps {
  disease: Disease;
  onClick?: () => void;
}

export const DiseaseCard: React.FC<DiseaseCardProps> = ({ disease, onClick }) => {
  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'Low': return 'emerald';
      case 'Moderate': return 'amber';
      case 'High': return 'rose';
      case 'Critical': return 'purple';
      default: return 'rose';
    }
  };

  return (
    <Card hoverEffect className="group flex flex-col h-full" onClick={onClick}>
      <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 mb-4 border border-slate-200 dark:border-slate-800">
        <img
          src={disease.image_url}
          alt={disease.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 right-2">
          <Badge variant={getSeverityVariant(disease.severity)} size="sm">
            {disease.severity}
          </Badge>
        </div>
      </div>

      <div className="flex-1 space-y-2">
        <h4 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
          {disease.name}
        </h4>
        <p className="text-xs italic text-slate-400 font-mono">{disease.scientific_name}</p>
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {disease.description}
        </p>
      </div>

      <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
        <span className="text-slate-500 font-medium truncate">
          Affects: {disease.affected_plants?.slice(0, 2).join(', ')}
        </span>
        <span className="text-emerald-500 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
          View Guide <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Card>
  );
};
