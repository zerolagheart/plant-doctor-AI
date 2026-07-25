import React, { useState } from 'react';
import { Eye, Layers, Focus, Sparkles } from 'lucide-react';
import { ScanResult } from '../../types';

interface LesionVisualizerProps {
  result: ScanResult;
}

export const LesionVisualizer: React.FC<LesionVisualizerProps> = ({ result }) => {
  const [showOverlays, setShowOverlays] = useState(true);
  const [activeBoxId, setActiveBoxId] = useState<string | null>(null);

  const boxes = result.bounding_boxes || [
    { id: 'bbox-1', x: 0.2, y: 0.3, width: 0.4, height: 0.3, label: 'Primary Lesion Zone' }
  ];

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 text-white space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Focus className="w-5 h-5 text-emerald-400" />
          <h3 className="font-bold text-slate-100 text-lg">AI Disease Detection</h3>
        </div>
        <button
          onClick={() => setShowOverlays(!showOverlays)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition-colors"
        >
          <Layers className="w-4 h-4 text-emerald-400" />
          <span>{showOverlays ? 'Hide Bounding Boxes' : 'Show Bounding Boxes'}</span>
        </button>
      </div>

      {/* Image Container with Absolute Bounding Box Overlays */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-slate-800 group shadow-lg">
        <img
          src={result.image_url}
          alt="Original Leaf"
          className="w-full h-full object-cover"
        />

        {/* Bounding Box Highlights */}
        {showOverlays &&
          boxes.map((box) => {
            const isActive = activeBoxId === box.id;
            return (
              <div
                key={box.id}
                onMouseEnter={() => setActiveBoxId(box.id)}
                onMouseLeave={() => setActiveBoxId(null)}
                className={`absolute border-2 transition-all cursor-pointer rounded-lg ${
                  isActive
                    ? 'border-emerald-400 bg-emerald-500/20 z-10 shadow-lg shadow-emerald-500/50 scale-105'
                    : 'border-rose-500/90 bg-rose-500/10 hover:border-emerald-400'
                }`}
                style={{
                  left: `${box.x * 100}%`,
                  top: `${box.y * 100}%`,
                  width: `${box.width * 100}%`,
                  height: `${box.height * 100}%`,
                }}
              >
                <span className="absolute -top-7 left-0 bg-slate-950/90 text-emerald-400 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-md whitespace-nowrap shadow-md">
                  {box.label}
                </span>
              </div>
            );
          })}
      </div>

      {/* Bounding Boxes List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
        {boxes.map((box, idx) => (
          <div
            key={box.id}
            onMouseEnter={() => setActiveBoxId(box.id)}
            onMouseLeave={() => setActiveBoxId(null)}
            className={`p-3 rounded-xl border text-xs flex items-center justify-between transition-colors ${
              activeBoxId === box.id
                ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                : 'bg-slate-800/60 border-slate-700/60 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="font-semibold">{box.label || `Cluster #${idx + 1}`}</span>
            </div>
            <span className="text-[11px] font-mono text-slate-400">
              [X:{Math.round(box.x * 100)}%, Y:{Math.round(box.y * 100)}%]
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
