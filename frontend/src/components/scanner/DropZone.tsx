import React, { useRef } from 'react';
import { Upload, Camera, Image as ImageIcon, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';

interface DropZoneProps {
  onFileSelect: (file: File) => void;
  onOpenCamera: () => void;
  previewUrl: string | null;
  onClearPreview: () => void;
}

export const DropZone: React.FC<DropZoneProps> = ({
  onFileSelect,
  onOpenCamera,
  previewUrl,
  onClearPreview,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        onFileSelect(file);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />

      {previewUrl ? (
        <div className="relative rounded-3xl overflow-hidden border-2 border-emerald-500/50 bg-slate-900 aspect-video max-h-96 group shadow-xl">
          <img src={previewUrl} alt="Leaf Preview" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
            <Button variant="secondary" size="sm" onClick={onClearPreview}>
              Change Photo
            </Button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 dark:border-slate-700/80 hover:border-emerald-500 dark:hover:border-emerald-500 rounded-3xl p-8 sm:p-12 text-center bg-slate-100/50 dark:bg-slate-900/40 hover:bg-emerald-500/5 transition-all cursor-pointer group"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            Drag & Drop Leaf Photo Here
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 max-w-sm mx-auto">
            Supports high-resolution JPEG, PNG, or WEBP leaf photos for instant PyTorch pathology analysis.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <Button
              variant="gradient"
              size="md"
              leftIcon={<Camera className="w-4 h-4" />}
              onClick={onOpenCamera}
            >
              Take Picture (Camera)
            </Button>
            <Button
              variant="outline"
              size="md"
              leftIcon={<ImageIcon className="w-4 h-4" />}
              onClick={() => fileInputRef.current?.click()}
            >
              Browse Computer
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
