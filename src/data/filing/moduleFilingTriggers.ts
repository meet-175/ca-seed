import type {
  CompanyLedger,
  ComplianceFlag,
  ComplianceFlagType,
  FilingFormCode,
  FilingRecord,
} from '../../types/corp/companyLedger';
import { addDaysIso } from './utils';

export interface ModuleSuggestedForm {
  formId: string;
  formCode: FilingFormCode;
  title: string;
  dueDaysFromEvent: number | null;
  dueLabel: string;
  source: 'ACT' | 'RULE' | 'TRIBUNAL' | 'CONTRACT';
  /** Internal record only (e.g., PAS-4 / PAS-5 — kept in records, not filed with ROC). */
  internalOnly?: boolean;
  /** Already expected to be filed earlier (e.g., SPICe+ Part B on Dept 1 completion). */
  expectedAlreadyFiled?: boolean;
  /** Compliance flag types that map to warnings for this form. */
  relatedFlagTypes?: ComplianceFlagType[];
  note?: string;
}

export interface ModuleTriggerDefinition {
  moduleKey: string;
  label: string;
  matcher: (assignmentId: string, ledger: CompanyLedger) => boolean;
  forms: ModuleSuggestedForm[];
  noFilingTeachingNote?: string;
}

export interface ResolvedModuleFormItem {
  suggestion: ModuleSuggestedForm;
  dueDate: string;
  alreadyFiledRecord?: FilingRecord;
  matchingFlags: ComplianceFlag[];
  prefill: Record<string, string | number | boolean>;
}

export interface ResolvedModuleTrigger {
  moduleId: string;
  moduleLabel: string;
  items: ResolvedModuleFormItem[];
  noFilingTeachingNote?: string;
  warningFlags: ComplianceFlag[];
}

export function resolvePrefill(
  formId: string,
  ledger: CompanyLedger,
  moduleEvent?: Record<string, string | number | boolean>
): Record<string, string | number | boolean> {
  const base: Record<string, string | number | boolean> = {
    cin: ledger.identity.cin || '',
    companyName: ledger.identity.name,
    companyType: ledger.identity.type,
    state: ledger.identity.state,
    fiscalYear: ledger.financials.pnl.fiscalYear,
    eventDate: String(moduleEvent?.eventDate || ledger.referenceDate),
  };

  if (formId === 'pas-3') {
    const lastOffer = ledger.capital.offers?.[ledger.capital.offers.length - 1];
    return {
      ...base,
      allotmentType:
        String(moduleEvent?.allotmentType || '') ||
        (lastOffer?.type === 'private_placement' ? 'private_placement' : 'public_offer'),
      allotmentDate: String(moduleEvent?.allotmentDate || lastOffer?.allotmentDate || ledger.referenceDate),
      faceValue: ledger.capital.shares[0]?.faceValue || 10,
      authorizedCapital: ledger.constitution.authorizedCapital,
      paidUpCapital: ledger.constitution.paidUpCapital,
    };
  }

  if (formId === 'chg-1') {
    const lastCharge = ledger.registers.chargeRecords?.[ledger.registers.chargeRecords.length - 1];
    return {
      ...base,
      chargeDate: String(moduleEvent?.chargeDate || lastCharge?.createdDate || ledger.referenceDate),
      chargeHolder: lastCharge?.chargeHolder || '',
      amountSecured: lastCharge?.amount || 0,
      chargeType: lastCharge?.type || 'fixed',
      assetDescription: lastCharge?.assetDescription || '',
    };
  }

  if (formId === 'spice-part-b') {
    return {
      ...base,
      proposedName: ledger.identity.reservedName || ledger.identity.name,
      reservationDate: ledger.identity.nameReservationDate || ledger.referenceDate,
      authorizedCapital: ledger.constitution.authorizedCapital,
      subscribedCapital: ledger.constitution.paidUpCapital,
      subscriberCount: ledger.constitution.moa.subscriberCount || 2,
      firstDirectorsCount: ledger.directors.length || 2,
    };
  }

  return base;
}

export const MODULE_FILING_TRIGGERS: ModuleTriggerDefinition[] = [
  // Department 1 — Incorporation
  {
    moduleKey: 'dept1-inc',
    label: 'Department 1 · Incorporation & Commencement',
    matcher: (id) => id === 'inc-1-3' || id === 'inc-1-4',
    forms: [
      {
        formId: 'spice-part-b',
        formCode: 'SPICe+ Part B',
        title: 'Integrated Company Incorporation Form',
        dueDaysFromEvent: 20,
        dueLabel: 'Within 20 days of Part A approval',
        source: 'RULE',
        expectedAlreadyFiled: true,
        note: 'Already filed at incorporation stage — verify SRN.',
      },
      {
        formId: 'inc-20a',
        formCode: 'INC-20A',
        title: 'Declaration for Commencement of Business',
        dueDaysFromEvent: 180,
        dueLabel: 'Within 180 days of incorporation (penalty VERIFY)',
        source: 'ACT',
        relatedFlagTypes: ['inc20a_not_filed'],
      },
      {
        formId: 'inc-35',
        formCode: 'INC-35',
        title: 'AGILE-PRO-S (GSTIN, EPFO, ESIC, PT, Bank & Shops)',
        dueDaysFromEvent: 20,
        dueLabel: 'Bundled with SPICe+ Part B (≤20 days of Part A)',
        source: 'RULE',
        expectedAlreadyFiled: true,
        note: 'Mandatory MH/KA/WB Profession Tax & Delhi Shops & Est.',
      },
      {
        formId: 'inc-22a',
        formCode: 'INC-22A',
        title: 'ACTIVE — Geo-Tagged Registered Office Verification',
        dueDaysFromEvent: 0,
        dueLabel: 'Rule 25A window (₹10,000 fixed reactivation fee if overdue)',
        source: 'RULE',
      },
    ],
  },
  // Department 2 — Share Capital
  {
    moduleKey: 'd2-sc-2-1',
    label: 'Department 2.1 · Private Placement',
    matcher: (id) => id === 'sc-2-1',
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment (Private Placement)',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from allotment (Sec. 42(8))',
        source: 'ACT',
        relatedFlagTypes: ['private_placement_pas3_late', 'private_placement_allotment_late_60d'],
      },
      {
        formId: 'pas-4',
        formCode: 'PAS-4',
        title: 'Private Placement Offer Letter',
        dueDaysFromEvent: null,
        dueLabel: 'Kept in records — not e-filed',
        source: 'RULE',
        internalOnly: true,
      },
      {
        formId: 'pas-5',
        formCode: 'PAS-5',
        title: 'Record of Private Placement Offers',
        dueDaysFromEvent: null,
        dueLabel: 'Kept in records — not e-filed',
        source: 'RULE',
        internalOnly: true,
      },
    ],
  },
  {
    moduleKey: 'd2-sc-2-2',
    label: 'Department 2.2 · Rights Issue',
    matcher: (id) => id === 'sc-2-2',
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment (Rights Issue)',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from allotment (Sec. 39(4) / Rule 12)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'd2-sc-2-3',
    label: 'Department 2.3 · Bonus Issue',
    matcher: (id) => id === 'sc-2-3',
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment (Bonus Issue)',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from allotment (Sec. 39(4) / Rule 12)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'd2-sc-2-4',
    label: 'Department 2.4 · Sweat Equity',
    matcher: (id) => id === 'sc-2-4',
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment (Sweat Equity)',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from allotment (Sec. 39(4) / Rule 12)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'd2-sc-2-5',
    label: 'Department 2.5 · Buy-Back of Shares',
    matcher: (id) => id === 'sc-2-5',
    forms: [
      {
        formId: 'sh-9',
        formCode: 'SH-9',
        title: 'Declaration of Solvency (Pre Buy-Back)',
        dueDaysFromEvent: null,
        dueLabel: 'Filed before executing buy-back',
        source: 'ACT',
      },
      {
        formId: 'sh-11',
        formCode: 'SH-11',
        title: 'Return in Respect of Buy-Back (with SH-15)',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from buy-back completion',
        source: 'ACT',
        relatedFlagTypes: ['buyback_sh11_not_filed'],
      },
    ],
  },
  // Department 3 — Charges, Debentures & Deposits
  {
    moduleKey: 'd3-ddc-3-1',
    label: 'Department 3.1 · Creation of Charge (Bank Loan)',
    matcher: (id) => id === 'ddc-3-1',
    forms: [
      {
        formId: 'chg-1',
        formCode: 'CHG-1',
        title: 'Registration of Creation / Modification of Charge',
        dueDaysFromEvent: 30,
        dueLabel: '30 + 30 + 60 days (normal + additional + ad valorem fee = 120d max)',
        source: 'ACT',
        relatedFlagTypes: ['late_charge_filing'],
      },
    ],
  },
  {
    moduleKey: 'd3-ddc-3-2',
    label: 'Department 3.2 · Satisfaction of Charge',
    matcher: (id) => id === 'ddc-3-2',
    forms: [
      {
        formId: 'chg-4',
        formCode: 'CHG-4',
        title: 'Particulars for Satisfaction of Charge',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from full satisfaction',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'd3-ddc-3-3',
    label: 'Department 3.3 · Secured Debentures (NCDs)',
    matcher: (id) => id === 'ddc-3-3',
    forms: [
      {
        formId: 'chg-9',
        formCode: 'CHG-9',
        title: 'Charge for Debentures',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from Debenture Trust Deed',
        source: 'ACT',
      },
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment (Debentures)',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from private placement allotment',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'd3-ddc-3-4',
    label: 'Department 3.4 · Acceptance of Deposits',
    matcher: (id) => id === 'ddc-3-4',
    forms: [
      {
        formId: 'dpt-3',
        formCode: 'DPT-3',
        title: 'Return of Deposits & Exempted Borrowings',
        dueDaysFromEvent: null,
        dueLabel: 'Annual filing due 30 June following FY (VERIFY)',
        source: 'RULE',
        relatedFlagTypes: ['dpt3_not_filed'],
      },
    ],
  },
  {
    moduleKey: 'd3-ddc-3-5',
    label: 'Department 3.5 · Prohibited Deposit Refusal',
    matcher: (id) => id === 'ddc-3-5',
    forms: [],
    noFilingTeachingNote:
      'No filing required — refusing a prohibited deposit avoids the violation completely. Document the refusal in Board minutes and internal compliance logs.',
  },
  // Department 4 — Directors & Accounts
  {
    moduleKey: 'd4-directors',
    label: 'Department 4 · Director Appointment / Resignation',
    matcher: (id) => id === 'd4-a3-directors',
    forms: [
      {
        formId: 'dir-12',
        formCode: 'DIR-12',
        title: 'Particulars of Appointment / Change of Directors & KMP',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from appointment / cessation',
        source: 'ACT',
        relatedFlagTypes: ['dir12_not_filed'],
      },
    ],
  },
  {
    moduleKey: 'd4-annual',
    label: 'Department 4 · Accounts, Audit & Annual Compliance',
    matcher: (id) => id === 'd4-a2-accounts-audit',
    forms: [
      {
        formId: 'aoc-4',
        formCode: 'AOC-4',
        title: 'Filing of Financial Statements',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from AGM (VERIFY)',
        source: 'ACT',
        relatedFlagTypes: ['aoc4_not_filed'],
        note: 'If subsidiaries/associates exist, also file AOC-4 CFS within 30 days of AGM.',
      },
      {
        formId: 'mgt-7',
        formCode: 'MGT-7',
        title: 'Annual Return',
        dueDaysFromEvent: 60,
        dueLabel: '60 days from AGM (VERIFY)',
        source: 'ACT',
        relatedFlagTypes: ['mgt7_not_filed'],
      },
      {
        formId: 'adt-1',
        formCode: 'ADT-1',
        title: 'Notice of Appointment of Auditor',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from AGM / appointment (VERIFY)',
        source: 'RULE',
        relatedFlagTypes: ['adt1_not_filed'],
      },
    ],
  },
  // Chapter III Workbenches
  {
    moduleKey: 'ch3-pa2',
    label: 'Chapter III · PA2 Private Placement',
    matcher: (id) => id.startsWith('pa2') || id.startsWith('ch3-pa2'),
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment (Private Placement)',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from allotment (Sec. 42(8))',
        source: 'ACT',
        relatedFlagTypes: ['private_placement_pas3_late'],
      },
      {
        formId: 'pas-4',
        formCode: 'PAS-4',
        title: 'Private Placement Offer Letter',
        dueDaysFromEvent: null,
        dueLabel: 'Kept in records — not e-filed',
        source: 'RULE',
        internalOnly: true,
      },
      {
        formId: 'pas-5',
        formCode: 'PAS-5',
        title: 'Record of Private Placement Offers',
        dueDaysFromEvent: null,
        dueLabel: 'Kept in records — not e-filed',
        source: 'RULE',
        internalOnly: true,
      },
    ],
  },
  {
    moduleKey: 'ch3-allotment',
    label: 'Chapter III · Public Offer Allotment',
    matcher: (id) => id.startsWith('ch3-10') || id.startsWith('ch3-13'),
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment (Public Offer)',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from allotment (Sec. 39(4))',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'ch3-fraud',
    label: 'Chapter III · Misstatement / Fraud Report',
    matcher: (id) => id.startsWith('ch3-9') || id.startsWith('pa8'),
    forms: [
      {
        formId: 'adt-4',
        formCode: 'ADT-4',
        title: 'Report of Fraud by Auditor to Central Government',
        dueDaysFromEvent: 62,
        dueLabel: '2 days to Board/AC, 45 days for reply, 15 days to CG (ADT-4)',
        source: 'RULE',
        relatedFlagTypes: ['adt4_not_filed', 'prospectus_misstatement'],
      },
    ],
  },
  // Department 5 — Meetings & Committee Meetings (AGM & SR)
  {
    moduleKey: 'd5-agm',
    label: 'Department 5 · Annual General Meeting (AGM)',
    matcher: (id) => /agm/i.test(id),
    forms: [
      {
        formId: 'aoc-4',
        formCode: 'AOC-4',
        title: 'Filing of Financial Statements',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from AGM (VERIFY)',
        source: 'ACT',
        relatedFlagTypes: ['aoc4_not_filed'],
        note: 'If subsidiaries/associates exist, also file AOC-4 CFS within 30 days of AGM.',
      },
      {
        formId: 'mgt-7',
        formCode: 'MGT-7',
        title: 'Annual Return',
        dueDaysFromEvent: 60,
        dueLabel: '60 days from AGM (VERIFY)',
        source: 'ACT',
        relatedFlagTypes: ['mgt7_not_filed'],
      },
      {
        formId: 'adt-1',
        formCode: 'ADT-1',
        title: 'Notice of Appointment of Auditor',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from AGM (VERIFY)',
        source: 'RULE',
        relatedFlagTypes: ['adt1_not_filed'],
      },
    ],
  },
  // =========================================================================
  // INSTRUMENT MODULES (POSH, Maternity Benefit, CSR — 2025/2026 Amendments)
  // =========================================================================
  {
    moduleKey: 'inst-posh',
    label: 'Instruments · POSH Compliance (Rule 8(5)(x), eff. 14 Jul 2025)',
    matcher: (id) => id === 'inst-posh',
    forms: [],
    noFilingTeachingNote:
      'No standalone ROC e-form — disclose POSH Act compliance, IC constitution, complaints received/disposed/pending >90 days in the Board’s Report (Rule 8(5)(x), eff. 14 Jul 2025) filed as part of Form AOC-4.',
  },
  {
    moduleKey: 'inst-maternity',
    label: 'Instruments · Maternity Benefit Compliance (Rule 8(5)(xiii), eff. 14 Jul 2025)',
    matcher: (id) => id === 'inst-maternity',
    forms: [],
    noFilingTeachingNote:
      'No standalone ROC e-form — include the mandatory Maternity Benefit Act compliance statement in the Board’s Report (Rule 8(5)(xiii), eff. 14 Jul 2025) annexed to Form AOC-4.',
  },
  {
    moduleKey: 'inst-csr',
    label: 'Instruments · CSR Governance & ZCZP SSE Cap (eff. 27 May 2026)',
    matcher: (id) => id === 'inst-csr',
    forms: [
      {
        formId: 'csr-1',
        formCode: 'CSR-1',
        title: 'Registration of Entities for CSR Activities',
        dueDaysFromEvent: 0,
        dueLabel: 'Prior to undertaking CSR activities / disbursing funds',
        source: 'RULE',
      },
      {
        formId: 'csr-2',
        formCode: 'CSR-2',
        title: 'Annual Report on CSR (Addendum to AOC-4)',
        dueDaysFromEvent: 30,
        dueLabel: 'Addendum to AOC-4 (ZCZP SSE ≤10% eff. 27 May 2026)',
        source: 'RULE',
      },
    ],
  },
  // =========================================================================
  // LLP ACT, 2008 MODULES
  // =========================================================================
  {
    moduleKey: 'llp-inc',
    label: 'LLP Act · Incorporation & LLP Agreement',
    matcher: (id) => id === 'llp-inc',
    forms: [
      {
        formId: 'llp-fillip',
        formCode: 'FiLLiP',
        title: 'Incorporation of Limited Liability Partnership',
        dueDaysFromEvent: 90,
        dueLabel: 'Within 3 months of RUN-LLP name reservation approval',
        source: 'RULE',
      },
      {
        formId: 'llp-form-3',
        formCode: 'LLP Form 3',
        title: 'Information with regard to LLP Agreement',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of incorporation (Rule 21)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'llp-dp',
    label: 'LLP Act · Designated Partners & Changes',
    matcher: (id) => id === 'llp-dp',
    forms: [
      {
        formId: 'llp-form-4',
        formCode: 'LLP Form 4',
        title: 'Notice of Appointment / Cessation / Change in Partner or DP',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of appointment, cessation, or change',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'llp-capital',
    label: 'LLP Act · Capital Contribution & Agreement Amendments',
    matcher: (id) => id === 'llp-capital',
    forms: [
      {
        formId: 'llp-form-3',
        formCode: 'LLP Form 3',
        title: 'Supplementary LLP Agreement (Contribution / Rights Change)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of amendment',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'llp-accounts',
    label: 'LLP Act · Accounts, Solvency & Annual Return',
    matcher: (id) => id === 'llp-accounts',
    forms: [
      {
        formId: 'llp-form-8',
        formCode: 'LLP Form 8',
        title: 'Statement of Account & Solvency',
        dueDaysFromEvent: null,
        dueLabel: 'Due 30 October every year (audit if >₹40L turnover / >₹25L contribution)',
        source: 'RULE',
      },
      {
        formId: 'llp-form-11',
        formCode: 'LLP Form 11',
        title: 'Annual Return of LLP',
        dueDaysFromEvent: null,
        dueLabel: 'Due 30 May every year (60 days from FY close)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'llp-conversion',
    label: 'LLP Act · Conversion of Company into LLP',
    matcher: (id) => id === 'llp-conversion',
    forms: [
      {
        formId: 'llp-form-18',
        formCode: 'LLP Form 18',
        title: 'Application for Conversion of Pvt / Unlisted Public Co. into LLP',
        dueDaysFromEvent: 90,
        dueLabel: 'Linked with FiLLiP within 3 months of RUN-LLP approval',
        source: 'RULE',
      },
      {
        formId: 'llp-fillip',
        formCode: 'FiLLiP',
        title: 'LLP Incorporation Form (Linked)',
        dueDaysFromEvent: 90,
        dueLabel: 'Linked with LLP Form 18',
        source: 'RULE',
      },
      {
        formId: 'llp-form-3',
        formCode: 'LLP Form 3',
        title: 'LLP Agreement Post-Conversion',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Form 19 Certificate of Conversion',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'llp-small',
    label: 'LLP Act · Small LLP Compliance & Strike-Off',
    matcher: (id) => id === 'llp-small',
    forms: [
      {
        formId: 'llp-form-8',
        formCode: 'LLP Form 8',
        title: 'Statement of Account & Solvency',
        dueDaysFromEvent: null,
        dueLabel: 'Due 30 October every year (up to cessation FY)',
        source: 'RULE',
      },
      {
        formId: 'llp-form-11',
        formCode: 'LLP Form 11',
        title: 'Annual Return of LLP',
        dueDaysFromEvent: null,
        dueLabel: 'Due 30 May every year (up to cessation FY)',
        source: 'ACT',
      },
      {
        formId: 'llp-form-24',
        formCode: 'LLP Form 24',
        title: 'Application for Voluntary Strike-Off of LLP',
        dueDaysFromEvent: 30,
        dueLabel: 'Inactive ≥1 year; CA nil statement ≤30 days old',
        source: 'RULE',
      },
    ],
  },
  // =========================================================================
  // PUBLIC TRACK MODULES (pc-1.1 through pc-6.5)
  // =========================================================================
  {
    moduleKey: 'pc-1-conv',
    label: 'Public Track · Conversion & Constitutional Changes (pc-1.1–1.5)',
    matcher: (id) => ['pc-1.1', 'pc-1.2', 'pc-1.3', 'pc-1.4', 'pc-1.5'].includes(id),
    forms: [
      {
        formId: 'inc-27',
        formCode: 'INC-27',
        title: 'Conversion of Private ↔ Public Company',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of Special Resolution (Rule 33 — VERIFY)',
        source: 'RULE',
      },
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Special Resolution',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Special Resolution',
        source: 'ACT',
      },
      {
        formId: 'rd-1',
        formCode: 'RD-1',
        title: 'Application to Regional Director (Sec. 14 / Sec. 13(4))',
        dueDaysFromEvent: 30,
        dueLabel: 'After MGT-14 SR & INC-25A/INC-26 newspaper notices',
        source: 'RULE',
      },
      {
        formId: 'rd-gnl-5',
        formCode: 'RD-GNL-5',
        title: 'Addendum / Defect Reply to Parent RD-1 SRN',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of RD defect letter (max 2 resubmissions)',
        source: 'RULE',
      },
      {
        formId: 'inc-28',
        formCode: 'INC-28',
        title: 'Notice of Order of RD / NCLT / Court',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of certified order receipt (7d Sec. 441)',
        source: 'ACT',
      },
      {
        formId: 'inc-24',
        formCode: 'INC-24',
        title: 'Approval for Change of Name',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Special Resolution (if name changes)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-1-6',
    label: 'Public Track · Commencement of Business (pc-1.6)',
    matcher: (id) => id === 'pc-1.6',
    forms: [
      {
        formId: 'inc-20a',
        formCode: 'INC-20A',
        title: 'Declaration for Commencement of Business',
        dueDaysFromEvent: 180,
        dueLabel: 'Within 180 days of incorporation (Sec. 10A)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-1-7',
    label: 'Public Track · Annual Filings & First Auditor (pc-1.7)',
    matcher: (id) => id === 'pc-1.7',
    forms: [
      {
        formId: 'aoc-4',
        formCode: 'AOC-4',
        title: 'Filing of Financial Statements',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of AGM',
        source: 'ACT',
      },
      {
        formId: 'mgt-7',
        formCode: 'MGT-7',
        title: 'Annual Return (Public Company)',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days of AGM',
        source: 'ACT',
      },
      {
        formId: 'adt-1',
        formCode: 'ADT-1',
        title: 'Notice of Appointment of Auditor',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of AGM / appointment',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-1-8',
    label: 'Public Track · First Board Meeting Compliance (pc-1.8)',
    matcher: (id) => id === 'pc-1.8',
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Sec. 179(3) / Special Resolutions (Public Co.)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days (public companies are NOT exempt under GSR 464(E))',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-2-1-3',
    label: 'Public Track · Capital Issues & Alteration (pc-2.1–2.3)',
    matcher: (id) => ['pc-2.1', 'pc-2.2', 'pc-2.3'].includes(id),
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment',
        dueDaysFromEvent: 30,
        dueLabel: '30 days (15 days for Sec. 42 private placement)',
        source: 'ACT',
      },
      {
        formId: 'sh-7',
        formCode: 'SH-7',
        title: 'Notice of Alteration of Share Capital',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resolution altering capital',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-2-4',
    label: 'Public Track · Transfer of Securities (pc-2.4)',
    matcher: (id) => id === 'pc-2.4',
    forms: [
      {
        formId: 'sh-4',
        formCode: 'SH-4',
        title: 'Securities Transfer Form (Internal Record)',
        dueDaysFromEvent: 60,
        dueLabel: 'Delivered within 60 days of execution (not e-filed)',
        source: 'ACT',
        internalOnly: true,
      },
    ],
  },
  {
    moduleKey: 'pc-2-5-6',
    label: 'Public Track · Preferential / Private Placement (pc-2.5–2.6)',
    matcher: (id) => ['pc-2.5', 'pc-2.6'].includes(id),
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from allotment (Sec. 42(8))',
        source: 'ACT',
      },
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Special Resolution',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Special Resolution',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-2-7',
    label: 'Public Track · Capital Reduction u/s 66 (pc-2.7)',
    matcher: (id) => id === 'pc-2.7',
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Special Resolution for Reduction of Share Capital',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Special Resolution (followed by NCLT petition)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-2-8',
    label: 'Public Track · Buy-Back of Securities u/s 68 (pc-2.8)',
    matcher: (id) => id === 'pc-2.8',
    forms: [
      {
        formId: 'sh-8',
        formCode: 'SH-8',
        title: 'Letter of Offer for Buy-Back',
        dueDaysFromEvent: 20,
        dueLabel: 'Filed with ROC prior to dispatch (dispatch ≤20 days)',
        source: 'RULE',
      },
      {
        formId: 'sh-9',
        formCode: 'SH-9',
        title: 'Declaration of Solvency',
        dueDaysFromEvent: null,
        dueLabel: 'Filed before executing buy-back',
        source: 'ACT',
      },
      {
        formId: 'sh-10',
        formCode: 'SH-10',
        title: 'Register of Securities Bought Back (Internal)',
        dueDaysFromEvent: 7,
        dueLabel: 'Internal register updated on extinguishment (not e-filed)',
        source: 'RULE',
        internalOnly: true,
      },
      {
        formId: 'sh-11',
        formCode: 'SH-11',
        title: 'Return of Buy-Back (with SH-15)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of completion of buy-back',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-3-1-2',
    label: 'Public Track · Deposits Circular & Annual Return (pc-3.1–3.2)',
    matcher: (id) => id === 'pc-3.1' || id === 'pc-3.2',
    forms: [
      {
        formId: 'dpt-1',
        formCode: 'DPT-1',
        title: 'Circular / Advertisement Inviting Deposits',
        dueDaysFromEvent: -30,
        dueLabel: 'Filed ≥30 days BEFORE issue',
        source: 'RULE',
      },
      {
        formId: 'dpt-3',
        formCode: 'DPT-3',
        title: 'Return of Deposits & Exempted Borrowings',
        dueDaysFromEvent: null,
        dueLabel: 'Due 30 June following FY close',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-3-3',
    label: 'Public Track · Dividend Declaration & Payout (pc-3.3)',
    matcher: (id) => id === 'pc-3.3',
    forms: [],
    noFilingTeachingNote:
      'No ROC e-form on ordinary dividend declaration — maintain dividend register, deposit funds in a separate bank account within 5 days, pay within 30 days, and move unpaid sums after 7 days to the Unpaid Dividend Account.',
  },
  {
    moduleKey: 'pc-3-4',
    label: 'Public Track · Unpaid Dividend & IEPF Compliance (pc-3.4)',
    matcher: (id) => id === 'pc-3.4',
    forms: [
      {
        formId: 'iepf-2',
        formCode: 'IEPF-2',
        title: 'Statement of Unclaimed and Unpaid Amounts',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days after AGM',
        source: 'RULE',
      },
      {
        formId: 'iepf-1',
        formCode: 'IEPF-1',
        title: 'Statement of Amounts Credited to IEPF (7 Years)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of transfer becoming due',
        source: 'RULE',
      },
      {
        formId: 'iepf-1a',
        formCode: 'IEPF-1A',
        title: 'Legacy Sec. 205C (1956 Act) IEPF Statement',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days of reconciliation cut-off',
        source: 'RULE',
      },
      {
        formId: 'iepf-3',
        formCode: 'IEPF-3',
        title: 'Statement of Shares / Amounts Restrained by Court Order',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of FY end',
        source: 'RULE',
      },
      {
        formId: 'iepf-4',
        formCode: 'IEPF-4',
        title: 'Statement of Shares Transferred to IEPF (7 Consecutive Years)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of NSDL/CDSL corporate action',
        source: 'RULE',
      },
      {
        formId: 'iepf-5',
        formCode: 'IEPF-5',
        title: 'Claimant Refund Application to IEPF Authority',
        dueDaysFromEvent: 30,
        dueLabel: 'Nodal Officer e-Verification within 30 days of claim receipt',
        source: 'RULE',
      },
      {
        formId: 'icp',
        formCode: 'ICP',
        title: 'Investor Complaint Form (MCA IPC)',
        dueDaysFromEvent: 30,
        dueLabel: 'Event-driven grievance escalation',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-4-1',
    label: 'Public Track · Annual Return & PCS Certificate (pc-4.1)',
    matcher: (id) => id === 'pc-4.1',
    forms: [
      {
        formId: 'mgt-7',
        formCode: 'MGT-7',
        title: 'Annual Return',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days of AGM',
        source: 'ACT',
      },
      {
        formId: 'mgt-8',
        formCode: 'MGT-8',
        title: 'PCS Certificate on Annual Return (Sec. 92(2))',
        dueDaysFromEvent: 60,
        dueLabel: 'Attached to MGT-7 (listed or ≥₹10 Cr PU / ≥₹50 Cr TO)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-4-2-5',
    label: 'Public Track · General Meetings, Proxies & Resolutions (pc-4.2–4.5)',
    matcher: (id) => ['pc-4.2', 'pc-4.3', 'pc-4.4', 'pc-4.5'].includes(id),
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Resolutions & Agreements',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resolution',
        source: 'ACT',
      },
      {
        formId: 'mgt-11',
        formCode: 'MGT-11',
        title: 'Proxy Form (Internal Record)',
        dueDaysFromEvent: -2,
        dueLabel: 'Deposited ≥48 hours before meeting (not e-filed)',
        source: 'ACT',
        internalOnly: true,
      },
    ],
  },
  {
    moduleKey: 'pc-4-6',
    label: 'Public Track · Listed AGM Report (pc-4.6)',
    matcher: (id) => id === 'pc-4.6',
    forms: [
      {
        formId: 'mgt-15',
        formCode: 'MGT-15',
        title: 'Report on AGM (Listed Public Company)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of conclusion of AGM (Sec. 121)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-5-1',
    label: 'Public Track · Subsidiaries & Consolidated FS (pc-5.1)',
    matcher: (id) => id === 'pc-5.1',
    forms: [
      {
        formId: 'aoc-1',
        formCode: 'AOC-1',
        title: 'Salient Features of Subsidiaries / Associates / JVs',
        dueDaysFromEvent: 30,
        dueLabel: 'Structured linked e-form with AOC-4 (eff. 14 Jul 2025)',
        source: 'ACT',
      },
      {
        formId: 'aoc-4-cfs',
        formCode: 'AOC-4 CFS',
        title: 'Consolidated Financial Statements',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of AGM',
        source: 'ACT',
      },
      {
        formId: 'aoc-4',
        formCode: 'AOC-4',
        title: 'Standalone Financial Statements',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of AGM',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-5-2',
    label: 'Public Track · Financial Statements & RPT Disclosure (pc-5.2)',
    matcher: (id) => id === 'pc-5.2',
    forms: [
      {
        formId: 'aoc-4',
        formCode: 'AOC-4',
        title: 'Financial Statements (MCA V3.2)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of AGM (eff. 14 Jul 2025 linked e-forms)',
        source: 'ACT',
      },
      {
        formId: 'aoc-2',
        formCode: 'AOC-2',
        title: 'Related Party Contracts (Structured e-Form)',
        dueDaysFromEvent: 30,
        dueLabel: 'Structured linked e-form with AOC-4 (eff. 14 Jul 2025)',
        source: 'ACT',
      },
      {
        formId: 'aoc-4-xbrl',
        formCode: 'AOC-4 (XBRL)',
        title: 'Financial Statements in XBRL Mode',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of AGM (₹100/day uncapped fee u/s 403)',
        source: 'ACT',
      },
      {
        formId: 'aoc-4-nbfc',
        formCode: 'AOC-4 NBFC (Ind AS)',
        title: 'NBFC Financial Statements (Division III Ind AS)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of AGM (₹100/day uncapped fee)',
        source: 'ACT',
      },
      {
        formId: 'aoc-5',
        formCode: 'AOC-5',
        title: 'Notice of Alternate Books of Account Location',
        dueDaysFromEvent: 7,
        dueLabel: 'Strict 7 days from Board Resolution (Sec. 128(1) proviso)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-5-3',
    label: 'Public Track · CSR Obligation & Reporting (pc-5.3)',
    matcher: (id) => id === 'pc-5.3',
    forms: [
      {
        formId: 'csr-1',
        formCode: 'CSR-1',
        title: 'CSR Implementing Agency Registration',
        dueDaysFromEvent: 0,
        dueLabel: 'Prior to undertaking CSR activities',
        source: 'RULE',
      },
      {
        formId: 'csr-2',
        formCode: 'CSR-2',
        title: 'Annual Report on CSR (Addendum to AOC-4)',
        dueDaysFromEvent: 30,
        dueLabel: 'Addendum to AOC-4 (ZCZP SSE ≤10% eff. 27 May 2026)',
        source: 'RULE',
      },
      {
        formId: 'cfi-csr',
        formCode: 'CFI (CSR)',
        title: 'Reply to Call for Information on CSR (Sec. 206)',
        dueDaysFromEvent: 30,
        dueLabel: '15–30 days from RoC/MCA notice',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-5-4',
    label: 'Public Track · Internal Auditor Appointment (pc-5.4)',
    matcher: (id) => id === 'pc-5.4',
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Board Resolution Appointing Internal Auditor (Sec. 179(3))',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Board Resolution (Public Co.)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-5-5',
    label: 'Public Track · Statutory Auditor Appointment (pc-5.5)',
    matcher: (id) => id === 'pc-5.5',
    forms: [
      {
        formId: 'adt-1',
        formCode: 'ADT-1',
        title: 'Notice of Appointment of Statutory Auditor',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of AGM / appointment',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-5-6',
    label: 'Public Track · Fraud Reporting u/s 143(12) (pc-5.6)',
    matcher: (id) => id === 'pc-5.6',
    forms: [
      {
        formId: 'adt-4',
        formCode: 'ADT-4',
        title: 'Report of Fraud by Auditor to CG (Electronic eff. 14 Jul 2025)',
        dueDaysFromEvent: 62,
        dueLabel: '2d Board/AC + 45d reply + 15d CG electronic ADT-4',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-6-1-3',
    label: 'Public Track · Directors & Interest Disclosures (pc-6.1–6.3)',
    matcher: (id) => ['pc-6.1', 'pc-6.2', 'pc-6.3'].includes(id),
    forms: [
      {
        formId: 'dir-12',
        formCode: 'DIR-12',
        title: 'Appointment / Change of Directors & KMP',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of change',
        source: 'ACT',
      },
      {
        formId: 'dir-2',
        formCode: 'DIR-2',
        title: 'Consent to Act as Director',
        dueDaysFromEvent: 30,
        dueLabel: 'Attached with DIR-12 within 30 days',
        source: 'RULE',
      },
      {
        formId: 'mbp-1',
        formCode: 'MBP-1',
        title: 'Notice of Interest by Director (Internal)',
        dueDaysFromEvent: null,
        dueLabel: 'Tabled at first BM of FY / change (not e-filed)',
        source: 'ACT',
        internalOnly: true,
      },
    ],
  },
  {
    moduleKey: 'pc-6-4',
    label: 'Public Track · Board Committees Constitution (pc-6.4)',
    matcher: (id) => id === 'pc-6.4',
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Committee / Special Resolution',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resolution',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-6-5',
    label: 'Public Track · Related Party Transactions (pc-6.5)',
    matcher: (id) => id === 'pc-6.5',
    forms: [
      {
        formId: 'aoc-2',
        formCode: 'AOC-2',
        title: 'Related Party Contracts (Structured e-Form)',
        dueDaysFromEvent: 30,
        dueLabel: 'Linked e-form with AOC-4 (eff. 14 Jul 2025)',
        source: 'ACT',
      },
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Sec. 188 Resolution (where required)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resolution',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-1b-1',
    label: 'Public Track · Shelf & RHP Prospectus (pc-1b.1)',
    matcher: (id) => id === 'pc-1b.1',
    forms: [
      {
        formId: 'pas-2',
        formCode: 'PAS-2',
        title: 'Information Memorandum (Shelf Prospectus)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 1 month prior to subsequent offer',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-1b-3',
    label: 'Public Track · Min Subscription & Allotment (pc-1b.3)',
    matcher: (id) => id === 'pc-1b.3',
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of allotment',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-1b-4',
    label: 'Public Track · Demat Reconciliation (pc-1b.4)',
    matcher: (id) => id === 'pc-1b.4',
    forms: [
      {
        formId: 'pas-6',
        formCode: 'PAS-6',
        title: 'Half-Yearly Reconciliation of Share Capital Audit Report',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days of half-year end (30 May / 29 Nov)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-3-5',
    label: 'Public Track · Charge Creation & Modification (pc-3.5)',
    matcher: (id) => id === 'pc-3.5',
    forms: [
      {
        formId: 'chg-1',
        formCode: 'CHG-1',
        title: 'Creation / Modification of Charge (Non-Debenture)',
        dueDaysFromEvent: 30,
        dueLabel: '30d normal (+30d addl. +60d ad valorem = 120d max)',
        source: 'ACT',
      },
      {
        formId: 'chg-9',
        formCode: 'CHG-9',
        title: 'Creation / Modification of Charge for Debentures',
        dueDaysFromEvent: 30,
        dueLabel: '30d normal (+30d addl. +60d ad valorem = 120d max)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-3-6',
    label: 'Public Track · Charge Satisfaction & Condonation (pc-3.6)',
    matcher: (id) => id === 'pc-3.6',
    forms: [
      {
        formId: 'chg-4',
        formCode: 'CHG-4',
        title: 'Intimation of Satisfaction of Charge',
        dueDaysFromEvent: 30,
        dueLabel: '30d normal (extendable up to 300d with addl. fees)',
        source: 'ACT',
      },
      {
        formId: 'chg-8',
        formCode: 'CHG-8',
        title: 'RD Condonation / Rectification of Charge Register',
        dueDaysFromEvent: 0,
        dueLabel: 'Beyond 300d satisfaction or omission/misstatement',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-5-7',
    label: 'Public Track · First Auditor & Casual Vacancy (pc-5.7)',
    matcher: (id) => id === 'pc-5.7',
    forms: [
      {
        formId: 'adt-1',
        formCode: 'ADT-1',
        title: 'Notice of Appointment of Auditor',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of appointment meeting',
        source: 'RULE',
      },
      {
        formId: 'nfra-1',
        formCode: 'NFRA-1',
        title: 'Intimation of Auditor Appointment to NFRA',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of auditor appointment (NFRA Rule 3(2)/(3))',
        source: 'RULE',
      },
      {
        formId: 'nfra-2',
        formCode: 'NFRA-2',
        title: 'Annual Return by Auditor with NFRA',
        dueDaysFromEvent: 244,
        dueLabel: 'Annually on or before 30 November (NFRA Rule 5)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'pc-5-8',
    label: 'Public Track · Auditor Removal & Resignation (pc-5.8)',
    matcher: (id) => id === 'pc-5.8',
    forms: [
      {
        formId: 'adt-2',
        formCode: 'ADT-2',
        title: 'Application to RD for Removal of Auditor',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Board Resolution',
        source: 'ACT',
      },
      {
        formId: 'adt-3',
        formCode: 'ADT-3',
        title: 'Notice of Resignation by Auditor',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resignation',
        source: 'ACT',
      },
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Special Resolution for Auditor Removal',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of passing SR (held ≤60d from RD order)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'pc-5-9',
    label: 'Public Track · Cost Audit Appointment & Report (pc-5.9)',
    matcher: (id) => id === 'pc-5.9',
    forms: [
      {
        formId: 'cra-2',
        formCode: 'CRA-2',
        title: 'Intimation of Appointment of Cost Auditor',
        dueDaysFromEvent: 30,
        dueLabel: 'Earlier of 30d from BM or 180d from FY start',
        source: 'RULE',
      },
      {
        formId: 'cra-4',
        formCode: 'CRA-4',
        title: 'Filing of Cost Audit Report (XBRL)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of receiving CRA-3',
        source: 'RULE',
      },
    ],
  },
  // =========================================================================
  // PRIVATE & SECTION-WISE MODULES (sec-* & rule-2-1-c)
  // =========================================================================
  {
    moduleKey: 'sec-opc',
    label: 'Section-Wise · One Person Company (OPC)',
    matcher: (id) => id === 'sec-opc',
    forms: [
      {
        formId: 'inc-3',
        formCode: 'INC-3',
        title: 'OPC Nominee Consent Form',
        dueDaysFromEvent: 30,
        dueLabel: 'At incorporation or with INC-4 within 30 days',
        source: 'RULE',
      },
      {
        formId: 'inc-4',
        formCode: 'INC-4',
        title: 'OPC Change in Member / Nominee',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of notice / cessation',
        source: 'RULE',
      },
      {
        formId: 'aoc-4',
        formCode: 'AOC-4',
        title: 'OPC Financial Statements',
        dueDaysFromEvent: 180,
        dueLabel: 'Within 180 days from close of FY (no AGM)',
        source: 'ACT',
      },
      {
        formId: 'mgt-7a',
        formCode: 'MGT-7A',
        title: 'Abridged Annual Return (OPC)',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days from FY entry / due date',
        source: 'ACT',
      },
      {
        formId: 'inc-6',
        formCode: 'INC-6',
        title: 'Conversion of OPC ↔ Private / Public Company',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of MGT-14 SR (no 2-yr lock-in post-2021)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'sec-8-inc12',
    label: 'Section 8 Licence Application, Conversion & Revocation',
    matcher: (id) => id === 'ch1ch2-g1-sec8',
    forms: [
      {
        formId: 'inc-12',
        formCode: 'INC-12',
        title: 'Application for Licence under Section 8',
        dueDaysFromEvent: 30,
        dueLabel: 'Event-driven after Special Resolution',
        source: 'RULE',
      },
      {
        formId: 'inc-18',
        formCode: 'INC-18',
        title: 'RD Application for Conversion of Section 8 Company',
        dueDaysFromEvent: 60,
        dueLabel: 'Post-SR MGT-14 + INC-19 newspaper notice (7d)',
        source: 'RULE',
      },
      {
        formId: 'inc-20',
        formCode: 'INC-20',
        title: 'Intimation of Revocation / Surrender of Section 8 Licence',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of RD revocation/surrender order',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'ca-final-rd-nclt-layers',
    label: 'CA Final · RD Applications, Tribunal Orders & Subsidiary Layers',
    matcher: (id) => ['ca-final-ch12', 'ca-final-ch15', 'ca-final-ch27', 'ca-final-ch28'].includes(id),
    forms: [
      {
        formId: 'rd-1',
        formCode: 'RD-1',
        title: 'Application to Regional Director',
        dueDaysFromEvent: 30,
        dueLabel: 'Sec. 2(41) / 14 / 13(4) / 441 / 233',
        source: 'RULE',
      },
      {
        formId: 'rd-gnl-5',
        formCode: 'RD-GNL-5',
        title: 'RD Defect Rectification Addendum',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from defect letter (max 2 attempts)',
        source: 'RULE',
      },
      {
        formId: 'inc-28',
        formCode: 'INC-28',
        title: 'Notice of Order of Court / NCLT / RD / IBBI',
        dueDaysFromEvent: 30,
        dueLabel: '30 days of certified order (7 days Sec. 441)',
        source: 'ACT',
      },
      {
        formId: 'crl-1',
        formCode: 'CRL-1',
        title: 'Return on Number of Layers of Subsidiaries',
        dueDaysFromEvent: 150,
        dueLabel: 'Max 2 layers (+1 WOS exclusion; Rule 2(5) penalty)',
        source: 'RULE',
      },
      {
        formId: 'gnl-1',
        formCode: 'GNL-1',
        title: 'Application to RoC (AGM Ext. / Sec. 441 Compounding)',
        dueDaysFromEvent: 30,
        dueLabel: 'Sec. 96(1) max 3m ext. / Sec. 441 compounding',
        source: 'ACT',
      },
      {
        formId: 'gnl-2',
        formCode: 'GNL-2',
        title: 'Submission of Prospectus / Deposit Circular / Solvency',
        dueDaysFromEvent: 30,
        dueLabel: 'Prospectus 90d validity; RHP ≥3d; DPT-1 ≥30d',
        source: 'ACT',
      },
      {
        formId: 'gnl-3',
        formCode: 'GNL-3',
        title: 'Officer Who Is in Default (Sec. 2(60))',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of BR + written consent',
        source: 'RULE',
      },
      {
        formId: 'gnl-4',
        formCode: 'GNL-4',
        title: 'Addendum for Rectification of RoC Defects',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of defect remark (max 2 tries)',
        source: 'RULE',
      },
      {
        formId: 'scp',
        formCode: 'SCP',
        title: 'Serious Complaint Form (MCA / SFIO)',
        dueDaysFromEvent: 15,
        dueLabel: 'Fraud / siphoning escalation (Sec. 206–212)',
        source: 'ACT',
      },
      {
        formId: 'form-refund',
        formCode: 'Form Refund',
        title: 'Refund of MCA Filing Fees (Rule 10)',
        dueDaysFromEvent: 90,
        dueLabel: 'Multiple / incorrect / excess fee refund',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'ca-final-msme-nidhi',
    label: 'CA Final · MSME Form 1 & Nidhi Companies (NDH-1 to NDH-4)',
    matcher: (id) => ['ca-final-ch25', 'ca-final-ch26'].includes(id),
    forms: [
      {
        formId: 'msme-form-1',
        formCode: 'MSME Form 1',
        title: 'Half-Yearly Dues to Micro & Small Suppliers',
        dueDaysFromEvent: null,
        dueLabel: '30 April & 31 October (Sec. 43B(h) cross-link)',
        source: 'RULE',
      },
      {
        formId: 'ndh-1',
        formCode: 'NDH-1',
        title: 'Return of Statutory Compliances (Nidhi)',
        dueDaysFromEvent: 90,
        dueLabel: '90d post FY1 (200 mem / ₹20L NOF / 1:20 / 10%)',
        source: 'RULE',
      },
      {
        formId: 'ndh-2',
        formCode: 'NDH-2',
        title: 'RD Extension of Time Application (Nidhi)',
        dueDaysFromEvent: 30,
        dueLabel: '30d post FY1 if 200 mem / 1:20 missed',
        source: 'RULE',
      },
      {
        formId: 'ndh-3',
        formCode: 'NDH-3',
        title: 'Half-Yearly Return of Nidhi Company',
        dueDaysFromEvent: 30,
        dueLabel: '30 April & 30 October (Rule 21)',
        source: 'RULE',
      },
      {
        formId: 'ndh-4',
        formCode: 'NDH-4',
        title: 'Nidhi Declaration Application (CG)',
        dueDaysFromEvent: 120,
        dueLabel: '120d from incorp. (no SH-7/PAS-3 pre-approval)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'ca-final-strikeoff-dormant-adj',
    label: 'CA Final · Strike-Off, Part I Conversion, Dormant, ADJ & CG-1',
    matcher: (id) => ['ca-final-ch18', 'ca-final-ch21', 'ca-final-ch29'].includes(id),
    forms: [
      {
        formId: 'stk-2',
        formCode: 'STK-2',
        title: 'Voluntary Strike-Off Application (C-PACE)',
        dueDaysFromEvent: 30,
        dueLabel: '₹10,000 fee; STK-8 ≤30d old (eff. 1 Jan 2026)',
        source: 'RULE',
      },
      {
        formId: 'urc-1',
        formCode: 'URC-1',
        title: 'Part I Registration / Conversion u/s 366',
        dueDaysFromEvent: 30,
        dueLabel: '30d from URC-2 notice (21d objection window)',
        source: 'RULE',
      },
      {
        formId: 'adj',
        formCode: 'ADJ',
        title: 'Appeal Against RoC Adjudication Order (RD)',
        dueDaysFromEvent: 60,
        dueLabel: 'Strict 60 days from receipt of RoC order',
        source: 'ACT',
      },
      {
        formId: 'msc-1',
        formCode: 'MSC-1',
        title: 'Application for Dormant Company Status',
        dueDaysFromEvent: 30,
        dueLabel: 'Sec. 455(1) post SR / 3/4th consent',
        source: 'RULE',
      },
      {
        formId: 'msc-3',
        formCode: 'MSC-3',
        title: 'Return of Dormant Company',
        dueDaysFromEvent: null,
        dueLabel: 'Annually by 30 April (max 5 consecutive FYs)',
        source: 'RULE',
      },
      {
        formId: 'msc-4',
        formCode: 'MSC-4',
        title: 'Application for Seeking Active Company Status',
        dueDaysFromEvent: 7,
        dueLabel: '7d post significant txn / before year 5',
        source: 'RULE',
      },
      {
        formId: 'cg-1',
        formCode: 'CG-1',
        title: 'CG Application / Delay Condonation (Sec. 460)',
        dueDaysFromEvent: 30,
        dueLabel: 'Condonation u/s 460 -> INC-28 -> delayed form',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'ca-final-directors-mr',
    label: 'CA Final · DIN, Director KYC, Resignation & Managerial Remuneration',
    matcher: (id) => ['ca-final-ch11', 'ca-final-ch13'].includes(id),
    forms: [
      {
        formId: 'dir-3',
        formCode: 'DIR-3',
        title: 'DIN Allotment for Existing Company',
        dueDaysFromEvent: 30,
        dueLabel: 'Prior to appointment (1m u/s 154)',
        source: 'ACT',
      },
      {
        formId: 'dir-3-kyc',
        formCode: 'DIR-3 KYC',
        title: 'Annual Director KYC (e-Form / WEB)',
        dueDaysFromEvent: null,
        dueLabel: 'Annually by 30 Sep (₹5,000 flat reactivation fee)',
        source: 'RULE',
      },
      {
        formId: 'dir-3c',
        formCode: 'DIR-3C',
        title: 'Intimation of DIN by Company to RoC',
        dueDaysFromEvent: 15,
        dueLabel: '15 days from receipt of DIR-3B (Sec. 157(2) penalty)',
        source: 'ACT',
      },
      {
        formId: 'dir-5',
        formCode: 'DIR-5',
        title: 'Application for Surrender of DIN',
        dueDaysFromEvent: 30,
        dueLabel: 'Zero active directorships / designated partnerships',
        source: 'RULE',
      },
      {
        formId: 'dir-6',
        formCode: 'DIR-6',
        title: 'Change in Particulars of Director',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from change u/r 12',
        source: 'RULE',
      },
      {
        formId: 'dir-11',
        formCode: 'DIR-11',
        title: 'Notice of Resignation to RoC (Director-Side)',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from resignation (Sec. 168(1) proviso)',
        source: 'ACT',
      },
      {
        formId: 'mr-1',
        formCode: 'MR-1',
        title: 'Return of Appointment of MD / WTD / Manager',
        dueDaysFromEvent: 60,
        dueLabel: '60 days from appointment (GSR 464(E) Pvt exempt)',
        source: 'ACT',
      },
      {
        formId: 'mr-2',
        formCode: 'MR-2',
        title: 'CG Application for Appointment / Remuneration',
        dueDaysFromEvent: 90,
        dueLabel: '90 days from appointment (Sch. V / Rule 7)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'sec-5-entrench',
    label: 'Section 5 · Entrenchment Provisions in AOA',
    matcher: (id) => id === 'sec-5-entrench',
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Special Resolution / Entrenchment Notice',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of amendment (INC-2 / SPICe+ at incorporation)',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-45',
    label: 'Section 45 · Numbering of Shares & Rule 9B Demat',
    matcher: (id) => id === 'sec-45',
    forms: [
      {
        formId: 'pas-6',
        formCode: 'PAS-6',
        title: 'Half-Yearly Demat Reconciliation (Non-Small Pvt. Co.)',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days of half-year end (Rule 9B: 30 Jun 2025 + 18m rolling)',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'sec-46-56',
    label: 'Section 46 / 56 · Share Certificates & Transmission',
    matcher: (id) => id === 'sec-46' || id === 'sec-56-transmission',
    forms: [
      {
        formId: 'sh-4',
        formCode: 'SH-4',
        title: 'Securities Transfer Form (Internal — Not for Transmission)',
        dueDaysFromEvent: 60,
        dueLabel: 'Transfers only: ≤60 days; transmission requires NO SH-4',
        source: 'ACT',
        internalOnly: true,
      },
      {
        formId: 'sh-13',
        formCode: 'SH-13',
        title: 'Nomination Form (Internal Register)',
        dueDaysFromEvent: 30,
        dueLabel: 'Internal register record u/s 72',
        source: 'RULE',
        internalOnly: true,
      },
    ],
  },
  {
    moduleKey: 'sec-61-64-65',
    label: 'Section 61 / 64 / 65 · Alteration of Share Capital',
    matcher: (id) => id === 'sec-61' || id === 'sec-64' || id === 'sec-65',
    forms: [
      {
        formId: 'sh-7',
        formCode: 'SH-7',
        title: 'Notice of Alteration of Share Capital',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resolution',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-62b-c',
    label: 'Section 62(1)(b)/(c) · ESOP & Preferential Offer',
    matcher: (id) => id === 'sec-62b' || id === 'sec-62c',
    forms: [
      {
        formId: 'pas-3',
        formCode: 'PAS-3',
        title: 'Return of Allotment',
        dueDaysFromEvent: 15,
        dueLabel: '15 days (Sec. 42) or 30 days (other allotments)',
        source: 'ACT',
      },
      {
        formId: 'pas-4',
        formCode: 'PAS-4',
        title: 'Private Placement Offer Letter (Internal)',
        dueDaysFromEvent: null,
        dueLabel: 'Internal record — not e-filed',
        source: 'RULE',
        internalOnly: true,
      },
      {
        formId: 'pas-5',
        formCode: 'PAS-5',
        title: 'Record of Private Placement Offers (Internal)',
        dueDaysFromEvent: null,
        dueLabel: 'Internal record — not e-filed',
        source: 'RULE',
        internalOnly: true,
      },
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Special Resolution',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of SR',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-69-70',
    label: 'Section 69–70 · Buy-Back CRR & Prohibitions',
    matcher: (id) => id === 'sec-69-70',
    forms: [
      {
        formId: 'sh-8',
        formCode: 'SH-8',
        title: 'Letter of Offer for Buy-Back',
        dueDaysFromEvent: 20,
        dueLabel: 'Filed prior to dispatch',
        source: 'RULE',
      },
      {
        formId: 'sh-9',
        formCode: 'SH-9',
        title: 'Declaration of Solvency',
        dueDaysFromEvent: null,
        dueLabel: 'Filed prior to buy-back',
        source: 'ACT',
      },
      {
        formId: 'sh-10',
        formCode: 'SH-10',
        title: 'Buy-Back Register (Internal)',
        dueDaysFromEvent: 7,
        dueLabel: 'Internal record (not e-filed)',
        source: 'RULE',
        internalOnly: true,
      },
      {
        formId: 'sh-11',
        formCode: 'SH-11',
        title: 'Return of Buy-Back',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of completion',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-72',
    label: 'Section 72 · Nomination of Securities',
    matcher: (id) => id === 'sec-72',
    forms: [
      {
        formId: 'sh-13',
        formCode: 'SH-13',
        title: 'Nomination Form for Securities (Internal)',
        dueDaysFromEvent: 30,
        dueLabel: 'Internal company register record — not e-filed',
        source: 'RULE',
        internalOnly: true,
      },
    ],
  },
  {
    moduleKey: 'sec-75-rule21c',
    label: 'Section 75 / Rule 2(1)(c) · Deposits & Exempt Receipts',
    matcher: (id) => id === 'sec-75' || id === 'rule-2-1-c',
    forms: [
      {
        formId: 'dpt-3',
        formCode: 'DPT-3',
        title: 'Return of Deposits & Exempted Borrowings',
        dueDaysFromEvent: null,
        dueLabel: 'Annual filing due 30 June following FY',
        source: 'RULE',
      },
      {
        formId: 'dpt-1',
        formCode: 'DPT-1',
        title: 'Circular / Advertisement Inviting Deposits',
        dueDaysFromEvent: -30,
        dueLabel: 'At least 30 days prior to issue',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'sec-84',
    label: 'Section 84 · Receiver or Manager Notice',
    matcher: (id) => id === 'sec-84',
    forms: [
      {
        formId: 'chg-6',
        formCode: 'CHG-6',
        title: 'Notice of Appointment / Cessation of Receiver or Manager',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of order / appointment / cessation',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-charges-group',
    label: 'Sections 78–86 · Registration & Rectification of Charges',
    matcher: (id) => ['sec-78-80', 'sec-81', 'sec-83', 'sec-86'].includes(id),
    forms: [
      {
        formId: 'chg-1',
        formCode: 'CHG-1',
        title: 'Creation / Modification of Charge',
        dueDaysFromEvent: 30,
        dueLabel: '30 + 30 + 60 days (120d max)',
        source: 'ACT',
      },
      {
        formId: 'chg-4',
        formCode: 'CHG-4',
        title: 'Satisfaction of Charge',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of full satisfaction',
        source: 'ACT',
      },
      {
        formId: 'chg-8',
        formCode: 'CHG-8',
        title: 'Condonation Application (RD)',
        dueDaysFromEvent: null,
        dueLabel: 'Event-driven u/s 87',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-94-102',
    label: 'Sections 94–102 · Annual Return & Registers',
    matcher: (id) => id === 'sec-94-102',
    forms: [
      {
        formId: 'mgt-7a',
        formCode: 'MGT-7A',
        title: 'Abridged Annual Return (Small Co. / OPC)',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days of AGM (PU ≤₹10 Cr & TO ≤₹100 Cr)',
        source: 'ACT',
      },
      {
        formId: 'mgt-8',
        formCode: 'MGT-8',
        title: 'PCS Certificate on Annual Return (if applicable)',
        dueDaysFromEvent: 60,
        dueLabel: 'Listed or PU ≥₹10 Cr OR TO ≥₹50 Cr',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-mgt-resolutions',
    label: 'Sections 91–122 · General Meetings & Resolutions',
    matcher: (id) =>
      ['sec-91', 'sec-95', 'sec-109-115', 'sec-116', 'sec-119', 'sec-120', 'sec-122'].includes(id),
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Resolutions & Agreements',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resolution',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-126-127',
    label: 'Sections 126–127 · Dividend Abeyance & IEPF',
    matcher: (id) => id === 'sec-126-127',
    forms: [
      {
        formId: 'iepf-2',
        formCode: 'IEPF-2',
        title: 'Statement of Unclaimed & Unpaid Amounts',
        dueDaysFromEvent: 60,
        dueLabel: 'Within 60 days after AGM',
        source: 'RULE',
      },
      {
        formId: 'iepf-1',
        formCode: 'IEPF-1',
        title: 'Amounts Credited to IEPF (7 Years)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of becoming due',
        source: 'RULE',
      },
    ],
  },
  {
    moduleKey: 'sec-130-131-137',
    label: 'Sections 130–131 / 137 · Financial Statements & Linked e-Forms',
    matcher: (id) => id === 'sec-130-131' || id === 'sec-137',
    forms: [
      {
        formId: 'aoc-4',
        formCode: 'AOC-4',
        title: 'Financial Statements (MCA V3.2)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of AGM (eff. 14 Jul 2025)',
        source: 'ACT',
      },
      {
        formId: 'aoc-1',
        formCode: 'AOC-1',
        title: 'Subsidiaries / Associates Statement',
        dueDaysFromEvent: 30,
        dueLabel: 'Structured linked e-form with AOC-4',
        source: 'ACT',
      },
      {
        formId: 'aoc-2',
        formCode: 'AOC-2',
        title: 'Related Party Contracts Statement',
        dueDaysFromEvent: 30,
        dueLabel: 'Structured linked e-form with AOC-4',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-139-146',
    label: 'Sections 139–148 · Statutory, Fraud & Cost Audit Filings',
    matcher: (id) => id === 'sec-139-146',
    forms: [
      {
        formId: 'adt-1',
        formCode: 'ADT-1',
        title: 'Appointment of Auditor',
        dueDaysFromEvent: 15,
        dueLabel: 'Within 15 days of AGM / appointment',
        source: 'RULE',
      },
      {
        formId: 'adt-2',
        formCode: 'ADT-2',
        title: 'Removal of Auditor Application (RD)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of Board Resolution',
        source: 'RULE',
      },
      {
        formId: 'adt-3',
        formCode: 'ADT-3',
        title: 'Auditor Resignation Notice',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of resignation',
        source: 'ACT',
      },
      {
        formId: 'adt-4',
        formCode: 'ADT-4',
        title: 'Auditor Fraud Report to CG (Electronic)',
        dueDaysFromEvent: 62,
        dueLabel: '2d + 45d + 15d electronic ADT-4 (eff. 14 Jul 2025)',
        source: 'RULE',
      },
      {
        formId: 'cra-2',
        formCode: 'CRA-2',
        title: 'Cost Auditor Appointment Intimation',
        dueDaysFromEvent: 30,
        dueLabel: 'Earlier of 30d from BM or 180d from FY start',
        source: 'RULE',
      },
      {
        formId: 'cra-4',
        formCode: 'CRA-4',
        title: 'Cost Audit Report Filing (XBRL)',
        dueDaysFromEvent: 30,
        dueLabel: 'Within 30 days of receiving CRA-3',
        source: 'ACT',
      },
    ],
  },
  {
    moduleKey: 'sec-ch2-ch4-internal',
    label: 'Private Section-Wise · Internal Compliance Checks',
    matcher: (id) => ['sec-9', 'sec-15', 'sec-17', 'sec-3a', 'sec-44', 'sec-47', 'sec-49-51'].includes(id),
    forms: [],
    noFilingTeachingNote:
      'No standalone ROC e-form is triggered by this statutory rule — record the compliance verification in the company’s statutory registers / Board minutes and update MOA/AOA copies where applicable.',
  },
  {
    moduleKey: 'd5-sr',
    label: 'Meeting Room / Committee · Special Resolution',
    matcher: (id, ledger) => {
      if (id.startsWith('mtg-') || id.startsWith('cm-') || id.startsWith('mgt-')) return true;
      const last = ledger.meetings[ledger.meetings.length - 1];
      return Boolean(last?.resolutions.some((r) => /special/i.test(r.type) || /special/i.test(r.declaredType || '')));
    },
    forms: [
      {
        formId: 'mgt-14',
        formCode: 'MGT-14',
        title: 'Filing of Resolutions & Agreements',
        dueDaysFromEvent: 30,
        dueLabel: '30 days from resolution (GSR 464(E) Pvt. exemption VERIFY)',
        source: 'ACT',
        relatedFlagTypes: ['mgt14_not_filed'],
      },
    ],
  },
];

export function resolveModuleTrigger(
  assignmentId: string,
  ledger: CompanyLedger,
  moduleEvent?: Record<string, string | number | boolean>
): ResolvedModuleTrigger | null {
  const def = MODULE_FILING_TRIGGERS.find((t) => t.matcher(assignmentId, ledger));
  if (!def) return null;

  const eventDate = String(moduleEvent?.eventDate || ledger.referenceDate);
  const allWarningFlags: ComplianceFlag[] = [];

  const items: ResolvedModuleFormItem[] = def.forms.map((suggestion) => {
    const codeLower = suggestion.formCode.toLowerCase();
    const alreadyFiledRecord = ledger.filings.find(
      (f) => f.status === 'filed' && f.form.toLowerCase() === codeLower
    );
    const matchingFlags = ledger.complianceFlags.filter(
      (fl) =>
        !fl.resolved &&
        fl.type &&
        (suggestion.relatedFlagTypes ?? []).includes(fl.type)
    );
    for (const fl of matchingFlags) {
      if (!allWarningFlags.some((x) => x.id === fl.id)) allWarningFlags.push(fl);
    }

    const dueDate =
      suggestion.dueDaysFromEvent !== null
        ? addDaysIso(eventDate, suggestion.dueDaysFromEvent)
        : suggestion.formId === 'dpt-3'
          ? `${eventDate.slice(0, 4)}-06-30`
          : '';

    return {
      suggestion,
      dueDate,
      alreadyFiledRecord,
      matchingFlags,
      prefill: resolvePrefill(suggestion.formId, ledger, moduleEvent),
    };
  });

  return {
    moduleId: assignmentId,
    moduleLabel: def.label,
    items,
    noFilingTeachingNote: def.noFilingTeachingNote,
    warningFlags: allWarningFlags,
  };
}
