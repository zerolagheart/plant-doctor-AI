import React, { useEffect } from 'react';
import { Camera, RefreshCw, X, AlertCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { useCamera } from '../../hooks/useCamera';

interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (file: File) => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose, onCapture }) => {
  const { videoRef, isStreaming, error, startCamera, stopCamera, capturePhoto } = useCamera();

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen, startCamera, stopCamera]);

  const handleSnap = async () => {
    const file = await capturePhoto();
    if (file) {
      stopCamera();
      onCapture(file);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-emerald-400" />
            <h3 className="font-semibold text-white">Live Plant Leaf Camera Scanner</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Frame */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          {error ? (
            <div className="p-6 text-center text-rose-400 space-y-2">
              <AlertCircle className="w-10 h-10 mx-auto opacity-80" />
              <p className="text-sm">{error}</p>
            </div>
          ) : (
            <video
              ref={videoRef}
              playsInline
              muted
              className="w-full h-full object-cover"
            />
          )}

          {/* Viewfinder Target Guidelines */}
          {isStreaming && (
            <div className="absolute inset-0 pointer-events-none border-[3px] border-emerald-500/30 m-8 rounded-2xl flex items-center justify-center">
              <div className="w-12 h-12 border-t-2 border-l-2 border-emerald-400 absolute top-0 left-0" />
              <div className="w-12 h-12 border-t-2 border-r-2 border-emerald-400 absolute top-0 right-0" />
              <div className="w-12 h-12 border-b-2 border-l-2 border-emerald-400 absolute bottom-0 left-0" />
              <div className="w-12 h-12 border-b-2 border-r-2 border-emerald-400 absolute bottom-0 right-0" />
              <span className="text-xs font-semibold text-emerald-400 bg-slate-950/70 px-3 py-1 rounded-full backdrop-blur-md">
                Align Leaf Center
              </span>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="p-6 flex items-center justify-between bg-slate-900 border-t border-slate-800">
          <Button variant="ghost" onClick={startCamera} leftIcon={<RefreshCw className="w-4 h-4" />}>
            Reset Feed
          </Button>

          <Button
            variant="gradient"
            size="lg"
            disabled={!isStreaming}
            onClick={handleSnap}
            leftIcon={<Camera className="w-5 h-5" />}
          >
            Capture Leaf Photo
          </Button>
        </div>
      </div>
    </div>
  );
};
