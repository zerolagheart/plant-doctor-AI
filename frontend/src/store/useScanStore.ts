import { create } from 'zustand';
import { ScanResult } from '../types';

interface ScanState {
  selectedFile: File | null;
  imagePreviewUrl: string | null;
  isScanning: boolean;
  scanStep: string;
  currentResult: ScanResult | null;
  history: ScanResult[];
  setSelectedFile: (file: File | null) => void;
  setImagePreviewUrl: (url: string | null) => void;
  setIsScanning: (isScanning: boolean) => void;
  setScanStep: (step: string) => void;
  setCurrentResult: (result: ScanResult | null) => void;
  setHistory: (history: ScanResult[]) => void;
  resetScan: () => void;
}

export const useScanStore = create<ScanState>((set) => ({
  selectedFile: null,
  imagePreviewUrl: null,
  isScanning: false,
  scanStep: '',
  currentResult: null,
  history: [],

  setSelectedFile: (file) => set({ selectedFile: file }),
  setImagePreviewUrl: (url) => set({ imagePreviewUrl: url }),
  setIsScanning: (isScanning) => set({ isScanning }),
  setScanStep: (step) => set({ scanStep: step }),
  setCurrentResult: (result) => set({ currentResult: result }),
  setHistory: (history) => set({ history }),

  resetScan: () => set({
    selectedFile: null,
    imagePreviewUrl: null,
    isScanning: false,
    scanStep: '',
    currentResult: null
  })
}));
