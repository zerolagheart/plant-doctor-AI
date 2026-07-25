import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HelpCircle,
  Camera,
  ScanLine,
  Focus,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Lightbulb,
  AlertTriangle
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const TutorialPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: '01',
      title: 'Capture or Upload a High-Quality Leaf Photo',
      subtitle: 'Proper Lighting & Center Alignment',
      icon: Camera,
      badge: 'Step 1 of 4',
      description: 'Position the plant leaf flat under bright, indirect light. Align the affected area near the center of the camera frame to ensure the neural network receives optimal resolution.',
      doList: [
        'Place leaf on a neutral, solid background if possible',
        'Ensure direct focus on yellowing spots or brown lesions',
        'Use bright daylight or clean indoor LED lighting'
      ],
      dontList: [
        'Avoid blurry or out-of-focus camera angles',
        'Do not shoot under harsh direct sunlight shadows',
        'Avoid capturing multiple distant plants in a single shot'
      ],
      demoImage: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80'
    },
    {
      step: '02',
      title: 'Automated AI Pathology Diagnosis',
      subtitle: 'Neural Network Pathology Analysis',
      icon: ScanLine,
      badge: 'Step 2 of 4',
      description: 'The vision neural network analyzes leaf chlorosis, necrotic tissue boundaries, and symptom patterns to identify the primary pathology and severity rating within seconds.',
      doList: [
        'View Primary Diagnosis classification name',
        'Check AI Model Confidence percentage rating',
        'Review severity indicator (Low, Moderate, High, Critical)'
      ],
      dontList: [
        'Do not mistake symptoms (Chlorosis) for underlying disease diagnosis',
        'Avoid ignoring high-severity warnings for contagious fungal spores'
      ],
      demoImage: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80'
    },
    {
      step: '03',
      title: 'Inspect AI Lesion Detection Map',
      subtitle: 'Bounding Box Pathology Highlights',
      icon: Focus,
      badge: 'Step 3 of 4',
      description: 'Hover or tap over detected bounding box clusters to inspect isolated lesion locations and calculated affected surface percentage across the foliage.',
      doList: [
        'Hover over bounding boxes to highlight specific lesion spots',
        'Toggle bounding box visibility overlay on/off as needed',
        'Check relative coordinates and cluster size metrics'
      ],
      dontList: [
        'Do not assume healthy green areas require pruning'
      ],
      demoImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80'
    },
    {
      step: '04',
      title: 'Execute Agronomic Treatment Protocol',
      subtitle: 'Targeted Remedies & Prevention Guidelines',
      icon: ShieldCheck,
      badge: 'Step 4 of 4',
      description: 'Follow step-by-step organic remedies, chemical fungicide applications, irrigation schedule adjustments, and long-term preventive care to restore plant health.',
      doList: [
        'Apply organic bio-fungicides or copper sprays as recommended',
        'Prune heavily infected lower leaves with sterilized shears',
        'Adjust soil moisture and irrigation methods (drip vs overhead)'
      ],
      dontList: [
        'Do not reuse unsterilized pruning tools across healthy foliage'
      ],
      demoImage: 'https://images.unsplash.com/photo-1534531141161-e49d1182749e?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 text-white overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <Badge variant="emerald" dot size="md">
            Interactive User Guide
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2">
            <HelpCircle className="w-7 h-7 text-emerald-400" />
            <span>How to Use Plant Doctor AI</span>
          </h1>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Master the 4-step workflow to capture leaf photos, review AI disease detection, inspect lesion bounding boxes, and implement precision agronomic treatments.
          </p>

          <div className="pt-2">
            <Button
              variant="gradient"
              size="md"
              leftIcon={<Camera className="w-4 h-4" />}
              onClick={() => navigate('/scanner')}
            >
              Start Scanning Now
            </Button>
          </div>
        </div>
      </div>

      {/* Step Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          const isActive = activeStep === idx;
          return (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden ${
                isActive
                  ? 'bg-emerald-500/15 border-emerald-500 text-slate-900 dark:text-white shadow-lg shadow-emerald-500/10'
                  : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-emerald-500/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-mono font-bold ${isActive ? 'text-emerald-500' : 'text-slate-400'}`}>
                  {s.step}
                </span>
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-500' : 'text-slate-400'}`} />
              </div>
              <p className="text-xs font-bold truncate">{s.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Active Step Tutorial Card */}
      <Card className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Badge variant="emerald" size="md">
            {steps[activeStep].badge}
          </Badge>
          <span className="text-xs font-mono font-bold text-slate-400">
            Tutorial Step {activeStep + 1} of 4
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          {/* Text Description */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {steps[activeStep].title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {steps[activeStep].description}
            </p>

            {/* Best Practice Do's */}
            <div className="space-y-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Best Practices & Do's:
              </span>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 pl-5 list-disc">
                {steps[activeStep].doList.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Don'ts */}
            <div className="space-y-2 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                Common Mistakes to Avoid:
              </span>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 pl-5 list-disc">
                {steps[activeStep].dontList.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Visual Demo Image Frame */}
          <div className="space-y-3">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl group">
              <img
                src={steps[activeStep].demoImage}
                alt={steps[activeStep].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-slate-950/20 pointer-events-none" />
              <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-500/40 text-[11px] font-semibold text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Visual Demonstration</span>
              </div>
            </div>
          </div>
        </div>

        {/* Step Navigation Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
          <Button
            variant="outline"
            size="sm"
            disabled={activeStep === 0}
            onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
          >
            Previous Step
          </Button>

          {activeStep < steps.length - 1 ? (
            <Button
              variant="gradient"
              size="sm"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={() => setActiveStep((prev) => Math.min(steps.length - 1, prev + 1))}
            >
              Next Step
            </Button>
          ) : (
            <Button
              variant="gradient"
              size="sm"
              leftIcon={<Camera className="w-4 h-4" />}
              onClick={() => navigate('/scanner')}
            >
              Launch AI Scanner
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};
