import { useCallback, useMemo, useState } from 'react';
import type { CompanyLedger, FilingRecord } from '../types/corp/companyLedger';
import type { FormCatalogEntry } from '../types/filing/formSchema';
import { matchFilingRecordToCatalog } from '../data/filing/formCatalogue';
import {
  resolveModuleTrigger,
  type ResolvedModuleTrigger,
} from '../data/filing/moduleFilingTriggers';
import { diffDaysIso } from '../data/filing/utils';

export interface FilingTriggerItem {
  record: FilingRecord;
  catalogEntry: FormCatalogEntry;
  dueDate: string;
  daysRemaining: number | null;
  isOverdue: boolean;
}

export interface UseFilingTriggerResult {
  openDueFilings: FilingTriggerItem[];
  activeModuleTrigger: ResolvedModuleTrigger | null;
  triggerModule: (
    moduleId: string,
    ledgerOverride?: CompanyLedger,
    eventData?: Record<string, string | number | boolean>
  ) => void;
  dismissModuleTrigger: () => void;
}

/**
 * Module-completion filing hook.
 * Computes open ledger filings AND resolves multi-form triggers when any
 * Department 1–6, Chapter III, or Meeting Room module finishes.
 */
export function useFilingTrigger(ledger: CompanyLedger): UseFilingTriggerResult {
  const [activeModuleTrigger, setActiveModuleTrigger] =
    useState<ResolvedModuleTrigger | null>(null);

  const openDueFilings = useMemo<FilingTriggerItem[]>(() => {
    const items: FilingTriggerItem[] = [];
    for (const record of ledger.filings) {
      if (record.status === 'filed' || record.status === 'not_applicable') continue;
      const catalogEntry = matchFilingRecordToCatalog(record);
      if (!catalogEntry) continue;
      const applicability = catalogEntry.applicabilityRule.check(ledger);
      if (!applicability.applicable) continue;
      const daysRemaining = record.dueDate
        ? diffDaysIso(ledger.referenceDate, record.dueDate)
        : null;
      items.push({
        record,
        catalogEntry,
        dueDate: record.dueDate,
        daysRemaining,
        isOverdue:
          record.status === 'overdue' || (daysRemaining !== null && daysRemaining < 0),
      });
    }
    return items.sort((a, b) => (a.daysRemaining ?? 9999) - (b.daysRemaining ?? 9999));
  }, [ledger]);

  const triggerModule = useCallback(
    (
      moduleId: string,
      ledgerOverride?: CompanyLedger,
      eventData?: Record<string, string | number | boolean>
    ) => {
      const targetLedger = ledgerOverride ?? ledger;
      const resolved = resolveModuleTrigger(moduleId, targetLedger, eventData);
      if (resolved) {
        setActiveModuleTrigger(resolved);
      }
    },
    [ledger]
  );

  const dismissModuleTrigger = useCallback(() => {
    setActiveModuleTrigger(null);
  }, []);

  return {
    openDueFilings,
    activeModuleTrigger,
    triggerModule,
    dismissModuleTrigger,
  };
}
