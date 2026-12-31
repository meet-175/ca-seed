import React, { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

// Mirrors SAVE_FAILED_EVENT in src/utils/saveManager.ts without pulling saveManager/catalog data into entry chunk.
const SAVE_FAILED_EVENT = 'ca-practice-save-failed';

export const SaveFailureToast: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onFailed = () => setVisible(true);
    window.addEventListener(SAVE_FAILED_EVENT, onFailed);
    return () => window.removeEventListener(SAVE_FAILED_EVENT, onFailed);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-4 right-4 z-[9999] max-w-sm rounded-lg border border-amber-400 bg-amber-50 px-4 py-3 text-xs text-amber-950 shadow-lg flex items-start gap-2.5"
    >
      <AlertTriangle
        className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <div className="flex-1 leading-relaxed">
        <p className="font-semibold">Progress could not be saved</p>
        <p className="text-amber-900 mt-0.5">
          Browser storage is full or disabled (private mode). Free space or
          delete old save slots, or progress from this session will be lost on
          refresh.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss save warning"
        className="p-0.5 text-amber-700 hover:text-amber-950 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
