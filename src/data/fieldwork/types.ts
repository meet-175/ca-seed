import type { SpecializedClientId } from '../../types/careerHub';

export type FlagKind =
  | 'cutoff'
  | 'overstatement'
  | 'understatement'
  | 'missing_approval'
  | 'missing_evidence'
  | 'related_party'
  | 'capital_revenue'
  | 'fake_or_altered'
  | 'ownership'
  | 'classification';

export const FLAG_KIND_LABEL: Record<FlagKind, string> = {
  cutoff: 'Cut-off / Period Error',
  overstatement: 'Overstatement / Valuation',
  understatement: 'Understatement / Omission',
  missing_approval: 'Missing Authorisation / Control Bypass',
  missing_evidence: 'Insufficient / Missing Evidence',
  related_party: 'Undisclosed Related Party / Conflict',
  capital_revenue: 'Capital vs Revenue Misclassification',
  fake_or_altered: 'Fictitious / Altered Document',
  ownership: 'Rights & Obligations / Ownership',
  classification: 'Presentation / Disclosure Classification',
};

export type DocKind =
  | 'ledger'
  | 'invoice'
  | 'grn'
  | 'po'
  | 'bank'
  | 'confirmation'
  | 'count_sheet'
  | 'payroll'
  | 'hr'
  | 'email'
  | 'contract'
  | 'memo'
  | 'statement'
  | 'register';

export interface FwFlag {
  kind: FlagKind;
  why: string;
  ref: string;
}

export interface FwField {
  id: string;
  label: string;
  value: string;
  note?: string;
  flag?: FwFlag;
}

export interface FwDoc {
  id: string;
  title: string;
  kind: DocKind;
  source: string;
  refNo?: string;
  date?: string;
  summary?: string;
  fields: FwField[];
  opensFree?: boolean;
}

export type Conclusion = 'clean' | 'exception' | 'fraud_indicator';

export interface FwItem {
  id: string;
  code: string;
  title: string;
  amountLabel: string;
  ledgerSummary: string;
  materialityTag?: 'above' | 'below' | 'qualitative';
  docs: FwDoc[];
  correctConclusion: Conclusion;
  managerNote: string;
  saRef: string;
}

export interface FwDecisionOption {
  id: string;
  label: string;
  correct: boolean;
  explanation: string;
}

export interface FwDecision {
  id: string;
  prompt: string;
  saRef: string;
  options: FwDecisionOption[];
}

export interface FwInspiredBy {
  headline: string;
  summary: string;
  disclaimer: string;
}

export interface FwCase {
  clientId: SpecializedClientId;
  title: string;
  subtitle: string;
  clientName: string;
  auditType: string;
  financialYear: string;
  materialityLabel: string;
  level: 'CA_INTER' | 'CA_FINAL';
  standards: string[];
  hoursBudget: number;
  briefing: string;
  roleTitle: string;
  managerName: string;
  inspiredBy?: FwInspiredBy;
  items: FwItem[];
  decisions: FwDecision[];
}

export type Tick = 'ok' | 'query' | 'flag';

export interface FieldMark {
  tick: Tick;
  kind?: FlagKind;
}

export type MarkMap = Record<string, FieldMark>;

export function markKey(itemId: string, docId: string, fieldId: string): string {
  return `${itemId}::${docId}::${fieldId}`;
}
