import React, { useEffect, useState } from 'react';
import { Bug, ShieldCheck, AlertCircle } from 'lucide-react';
import { DiseaseCard } from '../components/library/DiseaseCard';
import { LibraryFilter } from '../components/library/LibraryFilter';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';
import { Loader } from '../components/common/Loader';
import { ApiService } from '../services/api';
import { Disease } from '../types';

export const DiseaseLibraryPage: React.FC = () => {
  const [diseases, setDiseases] = useState<Disease[]>([]);
  const [severity, setSeverity] = useState('All');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);

  useEffect(() => {
    async function loadDiseases() {
      setIsLoading(true);
      try {
        const data = await ApiService.getDiseases(severity, search);
        setDiseases(data);
      } finally {
        setIsLoading(false);
      }
    }
    loadDiseases();
  }, [severity, search]);

  const severities = ['All', 'Low', 'Moderate', 'High', 'Critical'];

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Bug className="w-6 h-6 text-emerald-500" />
          <span>Plant Disease & Pathology Encyclopedia</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Search plant pathologies, identifying symptoms, causes, organic solutions, and prevention protocols.
        </p>
      </div>

      <LibraryFilter
        categories={severities}
        activeCategory={severity}
        onSelectCategory={setSeverity}
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search diseases by name or pathogen..."
      />

      {isLoading ? (
        <Loader label="Loading Pathology Encyclopedia..." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {diseases.map((d) => (
            <DiseaseCard key={d.id} disease={d} onClick={() => setSelectedDisease(d)} />
          ))}
        </div>
      )}

      {/* Disease Detail Modal */}
      <Modal
        isOpen={!!selectedDisease}
        onClose={() => setSelectedDisease(null)}
        title={selectedDisease?.name || 'Disease Guide'}
        maxWidth="xl"
      >
        {selectedDisease && (
          <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">
              <img src={selectedDisease.image_url} alt={selectedDisease.name} className="w-full h-full object-cover" />
            </div>

            <div>
              <span className="font-mono text-rose-400 italic block">{selectedDisease.scientific_name}</span>
              <p className="mt-2 leading-relaxed">{selectedDisease.description}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">Primary Symptoms</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                {selectedDisease.symptoms?.map((sym, i) => (
                  <li key={i}>{sym}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-900 dark:text-emerald-300 space-y-1">
              <h4 className="font-bold">Organic Treatment Protocol</h4>
              <ul className="list-disc pl-5 space-y-1">
                {selectedDisease.treatment_organic?.map((tr, i) => (
                  <li key={i}>{tr}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
