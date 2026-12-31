import React, { useMemo } from 'react';
import { AlertTriangle, CalendarClock, ChevronRight } from 'lucide-react';
import type { FilingRecord } from '../../types/corp/companyLedger';
import type { FormCatalogEntry } from '../../types/filing/formSchema';
import { matchFilingRecordToCatalog } from '../../data/filing/formCatalogue';
import { diffDaysIso } from '../../data/filing/utils';

export interface FilingDueRailProps {
  filings: FilingRecord[];
  referenceDate: string;
  onOpenFiling: (record: FilingRecord, entry?: FormCatalogEntry) => void;
}

export const FilingDueRail: React.FC<FilingDueRailProps> = ({
  filings,
  referenceDate,
  onOpenFiling,
}) => {
  const openItems = useMemo(() => {
    return filings
      .filter((f) => f.status !== 'filed' && f.status !== 'not_applicable')
      .map((record) => {
        const daysRemaining = record.dueDate
          ? diffDaysIso(referenceDate, record.dueDate)
          : null;
        const catalogEntry = matchFilingRecordToCatalog(record);
        return {
          record,
          daysRemaining,
          catalogEntry,
          isOverdue:
            record.status === 'overdue' || (daysRemaining !== null && daysRemaining < 0),
        };
      })
      .sort((a, b) => {
        const ad = a.daysRemaining ?? 9999;
        const bd = b.daysRemaining ?? 9999;
        return ad - bd;
      });
  }, [filings, referenceDate]);

  return (
    <div className="rounded-xl border border-[#22314B] bg-[#0B1220] p-3">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
          <CalendarClock className="h-3.5 w-3.5 text-[#E7C878]" aria-hidden="true" />
          <span>Due Rail</span>
        </div>
        <span className="rounded-full bg-[#18243A] px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300 tabular-nums">
          {openItems.length}
        </span>
      </div>

      {openItems.length === 0 ? (
        <p className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-2.5 py-2 text-[11px] text-emerald-300">
          No open filings due on {referenceDate}.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {openItems.slice(0, 6).map(({ record, daysRemaining, catalogEntry, isOverdue }) => (
            <li key={record.id}>
              <button
                type="button"
                onClick={() => onOpenFiling(record, catalogEntry)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ${
                  isOverdue
                    ? 'border-red-500/35 bg-red-950/30 hover:bg-red-950/50'
                    : 'border-[#1E2E4A] bg-[#0F1829] hover:border-[#38BDF8]/50'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {isOverdue && (
                      <AlertTriangle
                        className="h-3 w-3 shrink-0 text-red-400"
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate font-mono text-[11px] font-semibold text-white">
                      {record.form}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[10px] text-slate-400">
                    {record.dueDate ? `Due ${record.dueDate}` : 'Event-driven'}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                      isOverdue
                        ? 'bg-red-500/20 text-red-300'
                        : 'bg-amber-500/15 text-amber-200'
                    }`}
                  >
                    {daysRemaining === null
                      ? 'Due'
                      : daysRemaining < 0
                        ? `-${Math.abs(daysRemaining)}d`
                        : `${daysRemaining}d`}
                  </span>
                  <ChevronRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FilingDueRail;
