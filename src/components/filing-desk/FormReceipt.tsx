import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  ArrowLeft,
  ShieldAlert,
  X,
} from 'lucide-react';
import type { FilingRecord } from '../../types/corp/companyLedger';
import type { FormAttemptRecord } from '../../types/filing/formSchema';
import { formatDisplayDate } from '../../data/filing/utils';
import { sanitizeDummyCin, sanitizeDummySrn } from '../../utils/dummyIdSanitizer';

export interface FormReceiptProps {
  open: boolean;
  companyName: string;
  cin: string;
  formCode: string;
  formTitle: string;
  filingRecord: FilingRecord;
  attempt?: FormAttemptRecord | null;
  onClose: () => void;
  onBackToDashboard: () => void;
  onOpenGuide: () => void;
}

export const FormReceipt: React.FC<FormReceiptProps> = ({
  open,
  companyName,
  cin,
  formCode,
  formTitle,
  filingRecord,
  attempt,
  onClose,
  onBackToDashboard,
  onOpenGuide,
}) => {
  if (!open) return null;

  const rawSrn = attempt?.srn || filingRecord.srn || 'DEMO1234';
  const srn = sanitizeDummySrn(rawSrn);
  const displayCin = sanitizeDummyCin(cin);
  const score = attempt?.score;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Filing Receipt for ${formCode}`}
    >
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#2A3D5C] bg-[#0B1220] text-slate-100 shadow-2xl">
        {/* Persistent Non-Official Simulation Banner */}
        <div
          role="banner"
          className="sticky top-0 z-20 bg-[#92400E] px-4 py-2 text-center text-[11px] font-mono font-bold tracking-wide text-amber-50 border-b border-amber-400/40"
        >
          PRACTICE SIMULATION ONLY — NOT AN OFFICIAL MCA, SEBI, IBBI, OR ICAI PORTAL
        </div>

        {/* Subtle Diagonal Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none fixed sm:absolute inset-0 z-10 flex items-center justify-center overflow-hidden opacity-[0.06]"
        >
          <span className="-rotate-24 whitespace-nowrap font-mono text-2xl sm:text-3xl font-bold tracking-widest text-amber-200">
            SIMULATION RECEIPT — NOT FOR STATUTORY FILING
          </span>
        </div>

        <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#1E2E4A] px-6 py-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 p-2.5 text-emerald-300">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                Mock MCA V3 Acknowledgement Receipt
              </p>
              <h2 className="mt-0.5 text-lg font-semibold text-white">
                {formCode} Filed — {srn}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">{formTitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close receipt"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-5">
          {/* Core Acknowledgement Table */}
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#22314B] bg-[#0F1829] p-4 sm:grid-cols-2">
            <div>
              <p className="text-[11px] text-slate-400">Service Request Number (SRN)</p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#E7C878]">{srn}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Company &amp; CIN</p>
              <p className="mt-0.5 text-xs font-semibold text-white">{companyName}</p>
              <p className="font-mono text-[11px] text-slate-400">{displayCin || 'CIN Pending'}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Event / Due / Filed Dates</p>
              <p className="mt-0.5 text-xs text-slate-200">
                Event: {formatDisplayDate(filingRecord.eventDate)} · Due:{' '}
                {formatDisplayDate(filingRecord.dueDate)}
              </p>
              <p className="text-xs font-semibold text-emerald-300">
                Filed: {formatDisplayDate(filingRecord.filedDate || filingRecord.eventDate)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-400">Fee Status (Simulated Practice Estimate)</p>
              <p className="mt-0.5 text-xs font-semibold text-amber-200">
                {attempt?.feeDisplay || (filingRecord.fee ? `₹${filingRecord.fee}` : '₹0 (Simulated NIL slab)')}
              </p>
            </div>
          </div>

          {/* Attachments Recorded */}
          <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <FileCheck2 className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>Linked Ledger Attachments ({attempt?.attachedLabels.length ?? filingRecord.attachments?.length ?? 0})</span>
            </div>
            <ul className="mt-2 space-y-1 text-xs text-slate-300">
              {(attempt?.attachedLabels ?? filingRecord.attachments ?? []).length > 0 ? (
                (attempt?.attachedLabels ?? filingRecord.attachments ?? []).map((label, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{label}</span>
                  </li>
                ))
              ) : (
                <li className="text-slate-500">Recorded in ledger without attachment metadata.</li>
              )}
            </ul>
          </div>

          {/* 5x20 Rubric Score Breakdown */}
          {score && (
            <div className="rounded-xl border border-[#22314B] bg-[#0F1829] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <Award className="h-4 w-4 text-[#E7C878]" aria-hidden="true" />
                  <span>Filing Rubric Evaluation (Pass ≥ 65/100 &amp; ≥ 11/20 each)</span>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums ${
                    score.passed
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-amber-500/40 bg-amber-500/15 text-amber-200'
                  }`}
                >
                  {score.total}/100 · {score.passed ? 'PASS' : 'REVIEW'}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(
                  [
                    ['Correct Form Selection', score.correctFormSelection, score.notes.correctFormSelection],
                    ['Field Accuracy', score.fieldAccuracy, score.notes.fieldAccuracy],
                    ['Attachments', score.attachments, score.notes.attachments],
                    ['Due Date & Fee', score.dueDateAndFee, score.notes.dueDateAndFee],
                    ['Cross-Field Consistency', score.crossFieldConsistency, score.notes.crossFieldConsistency],
                  ] as const
                ).map(([label, pts, note]) => (
                  <div
                    key={label}
                    className="rounded-lg border border-[#1E2E4A] bg-[#0B1220] px-3 py-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-300">{label}</span>
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          pts >= 11 ? 'text-emerald-300' : 'text-red-300'
                        }`}
                      >
                        {pts}/20
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Educational Disclaimer */}
          <div className="flex items-start gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-100">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
            <span>
              <strong>SIMULATION RECEIPT — NOT FOR STATUTORY FILING:</strong> Simulated receipt generated deterministically for educational exam practice only. No real filing was submitted to MCA, SEBI, IBBI, or ICAI. Confirm current statutory fee schedules before relying on any figure in real practice.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#1E2E4A] px-6 py-4">
          <button
            type="button"
            onClick={onOpenGuide}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#2A3D5C] px-4 text-xs font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Guide</span>
          </button>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#D4A448] px-4 text-xs font-semibold text-[#090F1D] hover:bg-[#E7C878]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormReceipt;
