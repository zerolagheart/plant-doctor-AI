import React, { useState } from 'react';
import { ShieldCheck, Droplets, Leaf, FlaskConical, AlertCircle, CheckCircle2 } from 'lucide-react';
import { TreatmentPlan } from '../../types';

interface TreatmentAccordionProps {
  treatment: TreatmentPlan;
}

export const TreatmentAccordion: React.FC<TreatmentAccordionProps> = ({ treatment }) => {
  const [activeTab, setActiveTab] = useState<'organic' | 'chemical' | 'watering' | 'prevention'>('organic');

  return (
    <div className="rounded-3xl glass-card p-6 space-y-6">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <ShieldCheck className="w-6 h-6 text-emerald-500" />
        <span>Agronomic Treatment Plan</span>
      </h3>

      {/* Immediate Actions Box */}
      {treatment.immediate_actions && treatment.immediate_actions.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-300 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span>Immediate First-Aid Actions (Next 24 Hours)</span>
          </div>
          <ul className="space-y-1.5 pl-6 text-xs list-disc">
            {treatment.immediate_actions.map((act, idx) => (
              <li key={idx}>{act}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Tab Selectors */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('organic')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'organic'
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Leaf className="w-4 h-4" />
          <span>Organic Remedy</span>
        </button>

        <button
          onClick={() => setActiveTab('chemical')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'chemical'
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <FlaskConical className="w-4 h-4" />
          <span>Chemical Option</span>
        </button>

        <button
          onClick={() => setActiveTab('watering')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'watering'
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Droplets className="w-4 h-4" />
          <span>Watering Schedule</span>
        </button>

        <button
          onClick={() => setActiveTab('prevention')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'prevention'
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Prevention Guidelines</span>
        </button>
      </div>

      {/* Tab Content Panels */}
      <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/60 min-h-[120px]">
        {activeTab === 'organic' && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-emerald-600 dark:text-emerald-400">Biological & Eco-Friendly Protocol</h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {treatment.organic_remedy}
            </p>
          </div>
        )}

        {activeTab === 'chemical' && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-blue-600 dark:text-blue-400">Systemic & Chemical Fungicide Option</h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {treatment.chemical_option}
            </p>
          </div>
        )}

        {activeTab === 'watering' && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-teal-600 dark:text-teal-400">Irrigation & Moisture Adjustment</h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {treatment.watering_adjustment}
            </p>
          </div>
        )}

        {activeTab === 'prevention' && (
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-purple-600 dark:text-purple-400">Long-term Disease Prevention</h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-5">
              {treatment.preventive_care?.map((prev, idx) => (
                <li key={idx}>{prev}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
