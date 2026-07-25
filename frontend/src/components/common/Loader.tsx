import React from 'react';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

interface LoaderProps {
  label?: string;
}

export const Loader: React.FC<LoaderProps> = ({ label = 'Analyzing Plant Pathology...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
      <div className="relative flex items-center justify-center w-16 h-16">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-500/40 border-t-emerald-500"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="p-3 bg-emerald-500/10 rounded-full text-emerald-500"
        >
          <Leaf className="w-8 h-8" />
        </motion.div>
      </div>
      {label && <p className="text-sm font-medium text-slate-600 dark:text-slate-400 animate-pulse">{label}</p>}
    </div>
  );
};
