import { create } from 'zustand';
import { Plant, Disease } from '../types';

interface LibraryState {
  plantCategory: string;
  plantSearch: string;
  diseaseSeverity: string;
  diseaseSearch: string;
  selectedPlant: Plant | null;
  selectedDisease: Disease | null;
  setPlantCategory: (category: string) => void;
  setPlantSearch: (search: string) => void;
  setDiseaseSeverity: (severity: string) => void;
  setDiseaseSearch: (search: string) => void;
  setSelectedPlant: (plant: Plant | null) => void;
  setSelectedDisease: (disease: Disease | null) => void;
}

export const useLibraryStore = create<LibraryState>((set) => ({
  plantCategory: 'All',
  plantSearch: '',
  diseaseSeverity: 'All',
  diseaseSearch: '',
  selectedPlant: null,
  selectedDisease: null,

  setPlantCategory: (category) => set({ plantCategory: category }),
  setPlantSearch: (search) => set({ plantSearch: search }),
  setDiseaseSeverity: (severity) => set({ diseaseSeverity: severity }),
  setDiseaseSearch: (search) => set({ diseaseSearch: search }),
  setSelectedPlant: (plant) => set({ selectedPlant: plant }),
  setSelectedDisease: (disease) => set({ selectedDisease: disease }),
}));
