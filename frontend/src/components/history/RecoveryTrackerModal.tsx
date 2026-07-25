import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { ScanResult } from '../../types';
import { Activity, CheckCircle, Clock } from 'lucide-react';

interface RecoveryTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  scan: ScanResult | null;
  onSave: (scanId: string, status: string, notes: string) => Promise<void>;
}

export const RecoveryTrackerModal: React.FC<RecoveryTrackerModalProps> = ({
  isOpen,
  onClose,
  scan,
  onSave,
}) => {
  const [status, setStatus] = useState<string>(scan?.recovery_status || 'Treating');
  const [notes, setNotes] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  if (!scan) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave(scan.id, status, notes);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Update Plant Recovery Log">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Plant Pathology Target
          </label>
          <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white">
            {scan.disease_name} ({scan.plant_name})
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Current Recovery Status Stage
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'Diagnosed', label: 'Diagnosed', icon: Clock },
              { id: 'Treating', label: 'Treating', icon: Activity },
              { id: 'Recovered', label: 'Recovered', icon: CheckCircle },
            ].map((st) => {
              const Icon = st.icon;
              const isSelected = status === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatus(st.id)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{st.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Care Log Notes & Observations
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Applied copper fungicide spray. Yellow spots shrinking on bottom leaves."
            className="w-full p-3 rounded-xl text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            required
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="gradient" size="sm" type="submit" isLoading={isSaving}>
            Save Log Entry
          </Button>
        </div>
      </form>
    </Modal>
  );
};
