import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Scan, Sparkles, CheckCircle2, Cpu } from 'lucide-react';

interface ScanningOverlayProps {
  imagePreviewUrl: string;
}

const STEPS = [
  'Segmenting Leaf Contour...',
  'Analyzing Chlorosis & Lesion Masking...',
  'Running Vision Neural Network...',
  'Extracting Pathology Bounding Boxes...',
  'Generating Agronomic Treatment Plan...'
];

export const ScanningOverlay: React.FC<ScanningOverlayProps> = ({ imagePreviewUrl }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIdx((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 700);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative rounded-3xl overflow-hidden border-2 border-emerald-500 bg-slate-950 aspect-video max-h-96 shadow-2xl">
      <img src={imagePreviewUrl} alt="Scanning target" className="w-full h-full object-cover opacity-60" />

      {/* Laser Bar */}
      <div className="laser-line" />

      {/* Overlay Details */}
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[3px] p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold backdrop-blur-md">
            <Cpu className="w-4 h-4 animate-spin" />
            <span>AI Neural Inference Active</span>
          </div>
          <span className="text-xs font-bold text-slate-300 font-mono">
            {Math.min(100, Math.round(((currentStepIdx + 1) / STEPS.length) * 100))}%
          </span>
        </div>

        <div className="space-y-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-800 backdrop-blur-md max-w-md">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>{STEPS[currentStepIdx]}</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentStepIdx + 1) / STEPS.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
