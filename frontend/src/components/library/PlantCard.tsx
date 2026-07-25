import React from 'react';
import { Sun, Droplets, Wind, Sparkles } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Plant } from '../../types';

interface PlantCardProps {
  plant: Plant;
  onClick?: () => void;
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant, onClick }) => {
  return (
    <Card hoverEffect className="group flex flex-col h-full" onClick={onClick}>
      {/* Cover Image */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 mb-4 border border-slate-200 dark:border-slate-800">
        <img
          src={plant.image_url}
          alt={plant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2">
          <Badge variant="emerald" size="sm">
            {plant.category}
          </Badge>
        </div>
      </div>

      <div className="flex-1 space-y-2">
        <h4 className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
          {plant.name}
        </h4>
        <p className="text-xs italic text-slate-400 font-mono">{plant.scientific_name}</p>
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {plant.description}
        </p>
      </div>

      {/* Botanical Parameters Footer */}
      <div className="grid grid-cols-3 gap-2 pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 text-[11px]">
        <div className="flex items-center gap-1 text-amber-500">
          <Sun className="w-3.5 h-3.5" />
          <span className="truncate">{plant.sunlight}</span>
        </div>
        <div className="flex items-center gap-1 text-blue-500">
          <Droplets className="w-3.5 h-3.5" />
          <span className="truncate">{plant.watering}</span>
        </div>
        <div className="flex items-center gap-1 text-purple-500">
          <Wind className="w-3.5 h-3.5" />
          <span className="truncate">{plant.humidity}</span>
        </div>
      </div>
    </Card>
  );
};
