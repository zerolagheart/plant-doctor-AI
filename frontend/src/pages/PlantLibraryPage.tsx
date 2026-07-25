import React, { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { PlantCard } from '../components/library/PlantCard';
import { LibraryFilter } from '../components/library/LibraryFilter';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';
import { Loader } from '../components/common/Loader';
import { ApiService } from '../services/api';
import { Plant } from '../types';

export const PlantLibraryPage: React.FC = () => {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  useEffect(() => {
    async function loadPlants() {
      setIsLoading(true);
      try {
        const data = await ApiService.getPlants(category, search);
        setPlants(data);
      } finally {
        setIsLoading(false);
      }
    }
    loadPlants();
  }, [category, search]);

  const categories = ['All', 'Indoor', 'Outdoor', 'Vegetables', 'Fruits', 'Succulents'];

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-emerald-500" />
          <span>Botanical Plant Library</span>
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Explore botanical care guides, optimal light, watering metrics, and species pathology vulnerabilities.
        </p>
      </div>

      <LibraryFilter
        categories={categories}
        activeCategory={category}
        onSelectCategory={setCategory}
        searchValue={search}
        onSearchChange={setSearch}
        placeholder="Search plants by name or scientific genus..."
      />

      {isLoading ? (
        <Loader label="Loading Botanical Library..." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plants.map((plant) => (
            <PlantCard key={plant.id} plant={plant} onClick={() => setSelectedPlant(plant)} />
          ))}
        </div>
      )}

      {/* Plant Detail Modal */}
      <Modal
        isOpen={!!selectedPlant}
        onClose={() => setSelectedPlant(null)}
        title={selectedPlant?.name || 'Plant Guide'}
      >
        {selectedPlant && (
          <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300">
            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">
              <img src={selectedPlant.image_url} alt={selectedPlant.name} className="w-full h-full object-cover" />
            </div>

            <div>
              <span className="font-mono text-emerald-500 italic block">{selectedPlant.scientific_name}</span>
              <p className="mt-2 leading-relaxed">{selectedPlant.description}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Sunlight</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedPlant.sunlight}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Watering</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedPlant.watering}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Humidity</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedPlant.humidity}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                <span className="text-[10px] text-slate-400 uppercase block font-semibold">Care Level</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedPlant.care_level}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
