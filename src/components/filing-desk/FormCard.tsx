import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  Layers,
} from 'lucide-react';
import type { FilingRecord } from '../../types/corp/companyLedger';
import type {
  ApplicabilityResult,
  FormCatalogEntry,
} from '../../types/filing/formSchema';
import { diffDaysIso } from '../../data/filing/utils';

export type DerivedCardStatus =
  | 'filed'
  | 'overdue'
  | 'due'
  | 'playable'
  | 'catalogued'
  | 'locked';

export interface FormCardProps {
  entry: FormCatalogEntry;
  ledgerRecord?: FilingRecord;
  applicability: ApplicabilityResult;
  referenceDate: string;
  onSelect: (entry: FormCatalogEntry, status: DerivedCardStatus) => void;
  onOpenGuide: (entry: FormCatalogEntry) => void;
}

export function deriveFormCardStatus(
  entry: FormCatalogEntry,
  ledgerRecord: FilingRecord | undefined,
  applicability: ApplicabilityResult,
  referenceDate: string
): { status: DerivedCardStatus; daysDelta: number | null } {
  if (!applicability.applicable) {
    return { status: 'locked', daysDelta: null };
  }
  if (ledgerRecord?.status === 'filed') {
    return { status: 'filed', daysDelta: null };
  }
  if (ledgerRecord?.status === 'overdue') {
    const days = ledgerRecord.dueDate
      ? diffDaysIso(ledgerRecord.dueDate, referenceDate)
      : null;
    return { status: 'overdue', daysDelta: days };
  }
  if (ledgerRecord?.status === 'due' || ledgerRecord?.status === 'pending') {
    const days = ledgerRecord.dueDate
      ? diffDaysIso(referenceDate, ledgerRecord.dueDate)
      : null;
    if (days !== null && days < 0) {
      return { status: 'overdue', daysDelta: Math.abs(days) };
    }
    return { status: 'due', daysDelta: days };
  }
  if (entry.hasBuilderSchema) {
    return { status: 'playable', daysDelta: null };
  }
  return { status: 'catalogued', daysDelta: null };
}

export const FormCard: React.FC<FormCardProps> = ({
  entry,
  ledgerRecord,
  applicability,
  referenceDate,
  onSelect,
  onOpenGuide,
}) => {
  const { status, daysDelta } = deriveFormCardStatus(
    entry,
    ledgerRecord,
    applicability,
    referenceDate
  );

  const statusMeta: Record<
    DerivedCardStatus,
    { label: string; className: string; icon: React.ReactNode }
  > = {
    filed: {
      label: ledgerRecord?.srn ? `Filed · ${ledgerRecord.srn}` : 'Filed',
      className: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
      icon: <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    playable: {
      label: 'Playable',
      className: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
      icon: <Play className="h-3 w-3" aria-hidden="true" />,
    },
    due: {
      label:
        daysDelta !== null ? `Due · ${daysDelta}d left` : 'Due',
      className: 'border-amber-500/40 bg-amber-500/15 text-amber-200',
      icon: <Clock className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    overdue: {
      label:
        daysDelta !== null && daysDelta > 0
          ? `Overdue · ${daysDelta}d`
          : 'Overdue',
      className: 'border-red-500/40 bg-red-500/15 text-red-300',
      icon: <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    catalogued: {
      label: 'Catalogued',
      className: 'border-slate-600/60 bg-slate-700/30 text-slate-300',
      icon: <Layers className="h-3 w-3" aria-hidden="true" />,
    },
    locked: {
      label: 'Locked',
      className: 'border-slate-700 bg-slate-800/70 text-slate-400',
      icon: <Lock className="h-3 w-3" aria-hidden="true" />,
    },
  };

  const badge = statusMeta[status];

  return (
    <div
      className={`group flex flex-col justify-between rounded-xl border p-4 transition-all ${
        status === 'locked'
          ? 'border-[#1E2B42] bg-[#0B1220]/70 opacity-85'
          : entry.hasBuilderSchema
            ? 'border-[#2D4263] bg-[#0F1829] hover:border-[#38BDF8]/70 hover:bg-[#132037]'
            : 'border-[#22314B] bg-[#0F1829]/80 hover:border-[#365078]'
      }`}
    >
      <div>
        <div className="mb-2.5 flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-slate-800 px-2.5 py-0.5 font-mono text-sm font-semibold text-amber-300">
              {entry.formCode}
            </span>
            {entry.status === 'VERIFY' && (
              <span
                title={entry.verifyFlagNote || 'This amount / deadline is marked VERIFY — confirm against the current MCA V3 fee schedule before relying on it.'}
                className="rounded border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-200"
              >
                ⚑ Verify
              </span>
            )}
          </div>

          <span
            title={status === 'locked' ? applicability.lockedReason : undefined}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.className}`}
          >
            {badge.icon}
            <span className="max-w-[150px] truncate">{badge.label}</span>
          </span>
        </div>

        <h3 className="text-sm font-semibold leading-snug text-white">
          {entry.title}
        </h3>
        <p className="mt-1.5 text-xs text-slate-300">
          {entry.section} · <span className="text-slate-400">{entry.category}</span>
        </p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-200">
          {entry.purpose}
        </p>

        {status === 'locked' && applicability.lockedReason && (
          <p className="mt-2.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300">
            {applicability.lockedReason}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800 pt-3">
        <button
          type="button"
          onClick={() => onOpenGuide(entry)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-600 px-3 text-sm font-medium text-slate-200 hover:border-slate-400 hover:text-white cursor-pointer"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Guide</span>
        </button>

        <button
          type="button"
          onClick={() => onSelect(entry, status)}
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold transition-colors cursor-pointer ${
            status === 'filed'
              ? 'bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
              : status === 'locked'
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                : entry.hasBuilderSchema
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  : 'border border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700'
          }`}
        >
          {status === 'filed'
            ? 'View Receipt'
            : status === 'locked'
              ? 'Why Locked?'
              : entry.hasBuilderSchema
                ? 'Open Builder'
                : 'Preview Details'}
        </button>
      </div>
    </div>
  );
};

export default FormCard;
