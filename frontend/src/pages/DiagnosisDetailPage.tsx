import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Plus, Clock, CheckCircle } from 'lucide-react';
import { DiagnosisHeader } from '../components/diagnosis/DiagnosisHeader';
import { LesionVisualizer } from '../components/diagnosis/LesionVisualizer';
import { TreatmentAccordion } from '../components/diagnosis/TreatmentAccordion';
import { RecoveryTrackerModal } from '../components/history/RecoveryTrackerModal';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Loader } from '../components/common/Loader';
import { ApiService } from '../services/api';
import { ScanResult } from '../types';

export const DiagnosisDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [scan, setScan] = useState<ScanResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRecoveryModalOpen, setIsRecoveryModalOpen] = useState(false);

  useEffect(() => {
    async function loadScan() {
      if (!id) return;
      try {
        const data = await ApiService.getScanById(id);
        setScan(data);
      } finally {
        setIsLoading(false);
      }
    }
    loadScan();
  }, [id]);

  const handleSaveRecoveryLog = async (scanId: string, status: string, notes: string) => {
    const updated = await ApiService.updateRecovery(scanId, status, notes);
    setScan(updated);
  };

  if (isLoading) return <Loader label="Retrieving AI Pathology Record..." />;
  if (!scan) return <div className="p-8 text-center text-slate-400">Scan result not found.</div>;

  return (
    <div className="space-y-8 pb-12">
      {/* Top Header Nav */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-emerald-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Share2 className="w-4 h-4" />}>
            Share Diagnosis
          </Button>
          <Button
            variant="gradient"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsRecoveryModalOpen(true)}
          >
            Update Recovery Log
          </Button>
        </div>
      </div>

      {/* Main Header Banner */}
      <DiagnosisHeader result={scan} />

      {/* Grid Layout: OpenCV Lesion Visualizer + Treatment Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <LesionVisualizer result={scan} />
        <TreatmentAccordion treatment={scan.treatment_plan} />
      </div>

      {/* Recovery Timeline */}
      <Card className="space-y-4">
        <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-emerald-500" />
          <span>Recovery Log History</span>
        </h3>

        <div className="space-y-3 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          {scan.recovery_log?.map((log, idx) => (
            <div key={idx} className="relative pl-8 space-y-1">
              <span className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-emerald-500 ring-4 ring-slate-100 dark:ring-slate-900" />
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span className="text-emerald-500">{log.status}</span>
                <span className="text-slate-400 font-mono">{log.date}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {log.notes}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Recovery Modal */}
      <RecoveryTrackerModal
        isOpen={isRecoveryModalOpen}
        onClose={() => setIsRecoveryModalOpen(false)}
        scan={scan}
        onSave={handleSaveRecoveryLog}
      />
    </div>
  );
};
