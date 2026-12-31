import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileArchive,
  Landmark,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ResolvedModuleTrigger } from '../../data/filing/moduleFilingTriggers';

export interface FormDueModalProps {
  trigger: ResolvedModuleTrigger | null;
  onFileNow: (formId: string) => void;
  onAddLater: (trigger: ResolvedModuleTrigger) => void;
  onClose: () => void;
}

export const FormDueModal: React.FC<FormDueModalProps> = ({
  trigger,
  onFileNow,
  onAddLater,
  onClose,
}) => {
  if (!trigger) return null;

  const filableItems = trigger.items.filter(
    (i) => !i.suggestion.internalOnly && !i.alreadyFiledRecord
  );
  const firstOpenFormId = filableItems[0]?.suggestion.formId;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Statutory Forms Triggered"
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#2A3D5C] bg-[#0F1829] text-slate-100 shadow-2xl">
        <div className="flex items-start justify-between gap-3 border-b border-[#1E2E4A] px-6 py-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#E7C878]">
              <Landmark className="h-4 w-4" aria-hidden="true" />
              <span>Module Completed · Filing Check</span>
            </div>
            <h3 className="mt-1 text-base font-semibold text-white">
              {trigger.moduleLabel}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 px-6 py-5">
          {/* Compliance Flag Warning Banner */}
          {trigger.warningFlags.length > 0 && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-200">
              <div className="flex items-center gap-2 font-semibold text-red-300">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>Related Compliance Flag Detected</span>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5">
                {trigger.warningFlags.map((fl) => (
                  <li key={fl.id}>{fl.title}</li>
                ))}
              </ul>
            </div>
          )}

          {/* No-Filing Teaching Moment (e.g., D3.5 Prohibited Deposit Refusal) */}
          {trigger.noFilingTeachingNote && trigger.items.length === 0 ? (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-100">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
              <div>
                <p className="font-semibold text-emerald-200">No ROC Filing Required</p>
                <p className="mt-1">{trigger.noFilingTeachingNote}</p>
              </div>
            </div>
          ) : (
            <>
              <p className="text-xs text-slate-300">
                This module triggers <strong>{trigger.items.length}</strong> statutory record(s). File now with ledger pre-fill, or add open forms to your Filing Desk Due Rail for later.
              </p>

              <div className="space-y-2.5">
                {trigger.items.map(({ suggestion, dueDate, alreadyFiledRecord }) => (
                  <div
                    key={`${suggestion.formId}-${suggestion.formCode}`}
                    className={`rounded-xl border p-3.5 ${
                      alreadyFiledRecord
                        ? 'border-emerald-500/35 bg-emerald-950/20'
                        : suggestion.internalOnly
                          ? 'border-slate-700 bg-[#0B1220]'
                          : 'border-[#263854] bg-[#0B1220]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-[#18243A] px-2 py-0.5 font-mono text-xs font-bold text-[#E7C878]">
                          {suggestion.formCode}
                        </span>
                        <span className="text-xs font-semibold text-white">
                          {suggestion.title}
                        </span>
                      </div>

                      {alreadyFiledRecord ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          Already filed — SRN: {alreadyFiledRecord.srn || 'Recorded'}
                        </span>
                      ) : suggestion.internalOnly ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-600 bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                          <FileArchive className="h-3 w-3" aria-hidden="true" />
                          Kept in records, not filed
                        </span>
                      ) : (
                        <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                          Due {dueDate || 'See rule'}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-[11px] text-slate-400">
                      {suggestion.dueLabel}
                      {suggestion.note ? ` · ${suggestion.note}` : ''}
                    </p>

                    {!alreadyFiledRecord && !suggestion.internalOnly && (
                      <div className="mt-2.5 flex justify-end">
                        <button
                          type="button"
                          onClick={() => onFileNow(suggestion.formId)}
                          className="min-h-[30px] rounded-lg border border-[#38BDF8]/50 bg-[#38BDF8]/10 px-3 text-[11px] font-semibold text-[#7DD3FC] hover:bg-[#38BDF8]/20"
                        >
                          Open {suggestion.formCode} →
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#1E2E4A] px-6 py-4">
          {filableItems.length > 0 ? (
            <>
              <button
                type="button"
                onClick={() => onAddLater(trigger)}
                className="min-h-[38px] rounded-lg border border-[#2A3D5C] px-4 text-xs font-semibold text-slate-200 hover:text-white"
              >
                Add to Desk Later
              </button>
              <button
                type="button"
                onClick={() => onFileNow(firstOpenFormId)}
                className="min-h-[38px] rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878]"
              >
                File Form Now →
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[38px] rounded-lg bg-[#D4A448] px-5 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878]"
            >
              Got It
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormDueModal;
