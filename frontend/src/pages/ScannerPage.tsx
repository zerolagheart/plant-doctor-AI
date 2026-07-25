import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ScanLine, Sparkles, Camera, ArrowLeft } from 'lucide-react';
import { DropZone } from '../components/scanner/DropZone';
import { CameraModal } from '../components/scanner/CameraModal';
import { ScanningOverlay } from '../components/scanner/ScanningOverlay';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ApiService } from '../services/api';
import { useScanStore } from '../store/useScanStore';

export const ScannerPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    selectedFile,
    imagePreviewUrl,
    isScanning,
    setSelectedFile,
    setImagePreviewUrl,
    setIsScanning,
    setCurrentResult,
  } = useScanStore();

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [notes, setNotes] = useState('');

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setImagePreviewUrl(URL.createObjectURL(file));
  };

  const handleClear = () => {
    setSelectedFile(null);
    setImagePreviewUrl(null);
  };

  const handleStartScan = async () => {
    if (!selectedFile) return;
    setIsScanning(true);

    try {
      // Simulate real-time scanning steps timer, then trigger API call
      const result = await ApiService.analyzeImage(selectedFile, notes);
      setTimeout(() => {
        setIsScanning(false);
        setCurrentResult(result);
        navigate(`/scans/${result.id}`);
      }, 2400);
    } catch (err) {
      console.error("Scan error:", err);
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Top Navigation Back Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-emerald-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <Sparkles className="w-3.5 h-3.5" />
          <span>OpenCV & PyTorch Pathology Engine</span>
        </div>
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          AI Plant Leaf Scanner
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Upload a high-resolution photo or capture a live camera shot of any plant leaf showing chlorosis or lesion spots.
        </p>
      </div>

      {/* Main Scanner Container */}
      <Card className="space-y-6">
        {isScanning && imagePreviewUrl ? (
          <ScanningOverlay imagePreviewUrl={imagePreviewUrl} />
        ) : (
          <DropZone
            onFileSelect={handleFileSelect}
            onOpenCamera={() => setIsCameraOpen(true)}
            previewUrl={imagePreviewUrl}
            onClearPreview={handleClear}
          />
        )}

        {/* Optional Notes Input & Submit Action */}
        {imagePreviewUrl && !isScanning && (
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Context Notes (Optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Indoor Monstera leaf turned yellow after 2 days of heavy rain."
                className="w-full p-3 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={handleClear}>
                Reset Photo
              </Button>
              <Button
                variant="gradient"
                size="lg"
                leftIcon={<ScanLine className="w-5 h-5" />}
                onClick={handleStartScan}
              >
                Execute AI Pathology Diagnosis
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Camera Capture Modal */}
      <CameraModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={(file) => handleFileSelect(file)}
      />
    </div>
  );
};
