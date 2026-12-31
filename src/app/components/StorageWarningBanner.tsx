import React from 'react';
import { AlertTriangle, Download, X } from 'lucide-react';
import type { StorageErrorEvent } from '../../utils/saveManager';

interface StorageWarningBannerProps {
  storageError: StorageErrorEvent | null;
  onExportBackup: () => void;
  onDismiss: () => void;
}

export const StorageWarningBanner: React.FC<StorageWarningBannerProps> = ({
  storageError,
  onExportBackup,
  onDismiss,
}) => {
  if (!storageError) return null;

  return (
    <div
      role="alert"
      className="sticky top-0 z-50 bg-amber-950 text-amber-50 border-b border-amber-500/40"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
        <div className="flex items-start sm:items-center gap-2 min-w-0">
          <AlertTriangle
            className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 sm:mt-0"
            aria-hidden="true"
          />
          <p className="leading-snug">{storageError.message}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onExportBackup}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export Backup JSON</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss save warning"
            className="p-1.5 text-amber-200 hover:text-white rounded cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
