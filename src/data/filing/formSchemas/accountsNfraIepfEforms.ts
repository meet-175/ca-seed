import type { CompanyLedger } from '../../../types/corp/companyLedger';
import type { FormFeeComputation, FormSchema } from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';
import {
  makeAnnualDueDateRule,
  makeGuide,
  makeWindowDueDateRule,
  stdCompanyDetails,
} from './schemaHelpers';

const SRN_PATTERN = '^(?:(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[0-9]{4}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|SIM-SRN-[0-9A-Z-]{6,14}|[A-Z][A-Z0-9]{7,11})$';
const SRN_MSG = 'Enter a valid MCA V3 SRN (8–12 uppercase alphanumeric characters).';
const FRN_PATTERN = '^(?:DEMO[A-Z0-9_-]{4,20}|[0-9]{6}[A-Z])$';
const FRN_MSG = 'ICAI FRN must follow 6 digits + 1 uppercase letter (e.g., DEMO12W).';
const PAN_PATTERN = '^(?:[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$';
const PAN_MSG = 'Enter a 9-char dummy PAN (e.g., DEMOC123A). Real PANs have 10 chars — shortened by 1 digit for privacy.';
const IFSC_PATTERN = '^(?:(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)0[0-9]{5}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{4}0[A-Z0-9]{6})$';
const IFSC_MSG = 'Enter a 10-char dummy IFSC (e.g., DEMO012345). Real IFSCs have 11 chars — shortened by 1 digit for privacy.';

function formatInr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

function calcTableINormalFee(authorisedCapital: number): number {
  if (authorisedCapital < 100000) return 200;
  if (authorisedCapital < 500000) return 300;
  if (authorisedCapital < 2500000) return 400;
  if (authorisedCapital < 10000000) return 500;
  return 600;
}

function calcAdditionalFeeMultiplier(daysDelayed: number): number {
  if (daysDelayed <= 0) return 0;
  if (daysDelayed <= 30) return 2;
  if (daysDelayed <= 60) return 4;
  if (daysDelayed <= 90) return 6;
  if (daysDelayed <= 180) return 10;
  return 12;
}

function makeUncapped100Fee(verifyNote: string, labelSuffix: string): FormSchema['computeFee'] {
  return (_values, dueDate, filingDate, ledger): FormFeeComputation => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    const baseFee = calcTableINormalFee(ledger.constitution.authorizedCapital || 0);
    const additionalFee = delayed * 100; // Sec. 403 / Rule 12 — ₹100/day UNCAPPED
    const totalFee = baseFee + additionalFee;
    return {
      baseFee,
      additionalFee,
      totalFee,
      displayLabel:
        delayed > 0
          ? `${formatInr(totalFee)} (Base ${formatInr(baseFee)} + ₹100/d × ${delayed}d = ${formatInr(additionalFee)} · ${labelSuffix})`
          : `${formatInr(baseFee)} (Normal Fee · ${labelSuffix})`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  };
}

function makeStandardSlabFee(verifyNote: string, labelSuffix: string, fixedBaseFee?: number): FormSchema['computeFee'] {
  return (_values, dueDate, filingDate, ledger): FormFeeComputation => {
    const delayed = dueDate ? Math.max(0, diffDaysIso(dueDate, filingDate)) : 0;
    const baseFee =
      fixedBaseFee !== undefined
        ? fixedBaseFee
        : calcTableINormalFee(ledger.constitution.authorizedCapital || 0);
    const additionalFee = delayed > 0 ? baseFee * calcAdditionalFeeMultiplier(delayed) : 0;
    const totalFee = baseFee + additionalFee;
    return {
      baseFee,
      additionalFee,
      totalFee,
      displayLabel:
        delayed > 0
          ? `${formatInr(totalFee)} (Base ${formatInr(baseFee)} + Late ${formatInr(additionalFee)}, ${delayed}d late · ${labelSuffix})`
          : `${formatInr(baseFee)} (Normal Fee · ${labelSuffix})`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: delayed > 0,
      daysDelayed: delayed,
    };
  };
}

function getLatestFiledSrn(ledger: CompanyLedger, codePrefix: string): string {
  const match = [...ledger.filings]
    .reverse()
    .find(
      (f) =>
        f.form.toUpperCase().startsWith(codePrefix.toUpperCase()) &&
        Boolean(f.srn)
    );
  return match?.srn || '';
}

// ============================================================================
// 1. AOC-4 (XBRL) — Financial Statements in XBRL Mode
// ============================================================================
const AOC4_XBRL_VERIFY =
  'VERIFY — Normal fee per Table I capital slab (₹200–₹600) PLUS ₹100 per day UNCAPPED additional fee u/s 403 for filing beyond 30 days of AGM (eff. 1 Jul 2018).';

export const aoc4XbrlSchema: FormSchema = {
  formId: 'aoc-4-xbrl',
  formCode: 'AOC-4 (XBRL)',
  title: 'Filing of Financial Statements and Other Documents in XBRL Mode',
  category: 'Annual',
  section: 'Sec. 137',
  rulesRef: 'Companies (Filing of Documents and Forms in XBRL) Rules, 2015',
  effectiveFrom: '2015-04-01',
  status: 'VERIFIED',
  verifyNote: AOC4_XBRL_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'pc-5.2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of the AGM adopting financial statements (₹100/day uncapped additional fee thereafter).',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of AGM',
    dateFieldKey: 'agmDate',
    note: 'Banking, Insurance, Power & NBFCs are exempt from XBRL mode.',
  }),
  sections: [
    {
      id: 'aoc4xbrl-app',
      title: 'Part A — XBRL Applicability & Financial Thresholds',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'xbrlSector',
          label: 'Sector Classification (Exemption Check)',
          type: 'dropdown',
          required: true,
          defaultValue: 'general',
          options: [
            { value: 'general', label: 'General Corporate / Ind AS (XBRL Eligible)' },
            { value: 'banking', label: 'Banking Company (Exempt from XBRL)' },
            { value: 'insurance', label: 'Insurance Company (Exempt from XBRL)' },
            { value: 'power', label: 'Power Generation / Distribution (Exempt from XBRL)' },
            { value: 'nbfc', label: 'NBFC (Use AOC-4 NBFC Ind AS — Exempt from XBRL)' },
          ],
        },
        {
          key: 'paidUpCapitalInr',
          label: 'Paid-Up Share Capital (INR — Trigger ≥ ₹5 Cr)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 0,
        },
        {
          key: 'turnoverInr',
          label: 'Annual Turnover (INR — Trigger ≥ ₹100 Cr)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.pnl.revenue || 0,
        },
        {
          key: 'isListedOrSub',
          label: 'Listed in India (or Indian subsidiary of a listed company)?',
          type: 'checkbox',
          defaultValue: false,
        },
        {
          key: 'followsIndAs',
          label: 'Prepares financial statements under Ind AS (Rule 3, Ind AS Rules)?',
          type: 'checkbox',
          defaultValue: true,
        },
      ],
    },
    {
      id: 'aoc4xbrl-val',
      title: 'Part B — Taxonomy Validation & ₹100/Day Additional Fee',
      fields: [
        {
          key: 'agmDate',
          label: 'Date of AGM Adopting Financial Statements',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'taxonomyVersion',
          label: 'MCA XBRL Taxonomy Used',
          type: 'dropdown',
          required: true,
          defaultValue: 'ind_as_2025',
          options: [
            { value: 'ind_as_2025', label: 'Ind AS Taxonomy (2025-26)' },
            { value: 'as_c_and_i', label: 'Commercial & Industrial AS Taxonomy' },
          ],
        },
        {
          key: 'validationToolPassed',
          label: 'MCA XBRL Validation Tool returned 0 fatal errors?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'xbrlApplicabilityCheck',
          label: 'Mandatory XBRL Applicability Check',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const sector = String(v.xbrlSector || 'general');
            if (sector !== 'general') {
              return `EXEMPT — ${sector.toUpperCase()} companies are exempt under XBRL Rules, 2015.`;
            }
            const triggers: string[] = [];
            if (v.isListedOrSub) triggers.push('Listed / Subsidiary');
            if (Number(v.paidUpCapitalInr || 0) >= 50000000) triggers.push('PUC ≥ ₹5 Cr');
            if (Number(v.turnoverInr || 0) >= 1000000000) triggers.push('Turnover ≥ ₹100 Cr');
            if (v.followsIndAs) triggers.push('Ind AS');
            return triggers.length > 0
              ? `MANDATORY XBRL (${triggers.join(' + ')})`
              : 'Optional / Standard AOC-4 applies (no XBRL trigger met).';
          },
        },
        {
          key: 'uncappedDelayFee',
          label: 'Due Date & ₹100/Day Uncapped Additional Fee',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.agmDate || l.referenceDate), 30);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            return late > 0
              ? `Due: ${due} | LATE ${late}d → Additional Fee ${formatInr(late * 100)} (₹100/day UNCAPPED u/s 403)`
              : `Due: ${due} | On Time — ₹0 additional fee`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'aoc4xbrl-instance',
      label: 'Validated XBRL Instance Document (.xml)',
      description: 'Standalone (and Consolidated, if applicable) XBRL XML validated via MCA tool.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['XML', 'PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'AOC4_XBRL_Instance_FY26.pdf',
    },
    {
      id: 'aoc4xbrl-board-report',
      label: 'Board Report, Auditor Report & Sec. 134 Signatures',
      description: 'Signed statutory reports, AOC-1/AOC-2 references, and CSR-2 link where applicable.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'Signed_Annual_Report_FY26.pdf',
    },
  ],
  validators: [
    {
      id: 'aoc4xbrl-exempt-sector',
      description: 'Exempt sectors should not file AOC-4 (XBRL).',
      severity: 'error',
      check: (v) =>
        String(v.xbrlSector || 'general') !== 'general'
          ? {
              ruleId: 'aoc4xbrl-exempt-sector',
              severity: 'error',
              fieldKey: 'xbrlSector',
              message: `Companies in the ${String(v.xbrlSector).toUpperCase()} sector are exempt from XBRL filing (NBFCs must use AOC-4 NBFC (Ind AS)).`,
            }
          : null,
    },
    {
      id: 'aoc4xbrl-tool-pass',
      description: 'MCA XBRL validation tool must pass before filing.',
      severity: 'error',
      check: (v) =>
        v.validationToolPassed
          ? null
          : {
              ruleId: 'aoc4xbrl-tool-pass',
              severity: 'error',
              fieldKey: 'validationToolPassed',
              message: 'Run the MCA XBRL Validation Tool and resolve all fatal schema errors before pre-scrutiny.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'aoc-4-xbrl',
    code: 'AOC-4 (XBRL)',
    legalBasis: 'Sec. 137 read with Companies (Filing of Documents and Forms in XBRL) Rules, 2015.',
    whenRequired:
      'Mandatory for all listed companies & their Indian subsidiaries, companies with PUC ≥ ₹5 Cr, turnover ≥ ₹100 Cr, or companies preparing statements under Ind AS. Exempt: Banking, Insurance, Power & NBFCs.',
    dueDate: 'Within 30 days of AGM (adopting financials).',
    feesNote: 'Table I capital-slab normal fee + ₹100/day UNCAPPED additional fee u/s 403.',
    attachments: [
      'Validated XBRL Instance Document (Standalone & Consolidated XML)',
      'Signed Audited Financial Statements, Board Report & Auditor Report',
      'CSR-2 (linked) & MR-3 Secretarial Audit Report (if applicable)',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon clean XBRL validation & DSC).',
      'Confirm entity is NOT in exempt Banking/Insurance/Power/NBFC category.',
      'Tag Balance Sheet, P&L, Cash Flow, and Notes against latest MCA taxonomy.',
      'Validate XML via MCA XBRL Validation Tool (0 errors) and submit within 30 days of AGM.',
    ],
    errors: [
      {
        error: 'Using regular AOC-4 instead of XBRL (or vice versa for NBFCs)',
        cause: 'Overlooking the ₹5 Cr PUC / ₹100 Cr Turnover / Ind AS / subsidiary trigger.',
        fix: 'Verify XBRL triggers every FY; once XBRL applies, it remains applicable continuously.',
      },
      {
        error: 'Rounding mismatch / unlinked tag in taxonomy XML',
        cause: 'Manual Excel rounding differing from PDF financials.',
        fix: 'Reconcile Balance Sheet & P&L totals to exact rounding scale before pre-scrutiny.',
      },
    ],
    examAngle:
      'Classic trap: If a company once crosses ₹5 Cr PUC or ₹100 Cr turnover, XBRL remains MANDATORY in subsequent FYs even if figures dip below threshold! Also remember ₹100/day uncapped fee u/s 403 + Sec. 137(3) penalty.',
    effectiveFrom: '2015-04-01',
    status: 'VERIFIED',
    verifyNote: AOC4_XBRL_VERIFY,
  }),
  computeFee: makeUncapped100Fee(AOC4_XBRL_VERIFY, 'STP · ₹100/d uncapped'),
  filingPurpose: () => 'AOC-4 (XBRL) Annual Financial Statements Filing',
};

// ============================================================================
// 2. AOC-4 NBFC (Ind AS) — NBFC Financial Statements (Division III)
// ============================================================================
const AOC4_NBFC_VERIFY =
  'VERIFY — Table I capital-slab normal fee PLUS ₹100/day UNCAPPED additional fee u/s 403 for filing beyond 30 days of AGM.';

export const aoc4NbfcSchema: FormSchema = {
  formId: 'aoc-4-nbfc',
  formCode: 'AOC-4 NBFC (Ind AS)',
  title: 'Filing of Financial Statements by NBFCs Following Ind AS (Division III)',
  category: 'Annual',
  section: 'Sec. 137',
  rulesRef: 'Rule 12, Companies (Accounts) Rules, 2014 & Division III, Schedule III',
  effectiveFrom: '2019-04-01',
  status: 'VERIFIED',
  verifyNote: AOC4_NBFC_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'pc-5.2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of the AGM adopting Division III Ind AS financial statements.',
    daysFromEvent: 30,
    source: 'ACT',
    eventLabel: 'Date of AGM',
    dateFieldKey: 'agmDate',
    note: '₹100/day uncapped additional fee applies after 30 days.',
  }),
  sections: [
    {
      id: 'aoc4nbfc-core',
      title: 'Part A — RBI Registration & Scale-Based NBFC Layer',
      fields: [
        {
          key: 'cin',
          label: 'NBFC Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'rbiCorNumber',
          label: 'RBI Certificate of Registration (CoR) Number',
          type: 'text',
          required: true,
          placeholder: 'N-13.02145',
          pattern: '^[A-Z0-9.-]{6,20}$',
          patternMessage: 'Enter valid RBI CoR number (e.g., N-13.02145 or B-13.00456).',
        },
        {
          key: 'nbfcLayer',
          label: 'RBI Scale-Based Regulation (SBR) Layer',
          type: 'dropdown',
          required: true,
          defaultValue: 'middle',
          options: [
            { value: 'base', label: 'Base Layer (BL) — Non-deposit, assets < ₹1,000 Cr' },
            { value: 'middle', label: 'Middle Layer (ML) — Deposit-taking / assets ≥ ₹1,000 Cr' },
            { value: 'upper', label: 'Upper Layer (UL) — Top identified systemic NBFCs' },
          ],
        },
        {
          key: 'division3Compliant',
          label: 'Statements prepared strictly under Division III, Schedule III (Order of Liquidity)?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'isConsolidatedFiled',
          label: 'Are Consolidated Financial Statements (CFS) also required?',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
    {
      id: 'aoc4nbfc-fin',
      title: 'Part B — Key Figures, AGM & Delay Fee',
      fields: [
        {
          key: 'agmDate',
          label: 'Date of AGM Adopting Financial Statements',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'totalAssetsInr',
          label: 'Total Assets (Financial + Non-Financial, INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.balanceSheet?.totalAssets || 0,
        },
        {
          key: 'netWorthInr',
          label: 'Net Worth / Total Equity (INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.balanceSheet?.netWorth || 0,
        },
        {
          key: 'dueAndDelaySummary',
          label: '30-Day Due Date & Division III Status',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.agmDate || l.referenceDate), 30);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            const div = v.division3Compliant ? 'Div III OK' : 'FORMAT ERROR';
            return `${div} | Due: ${due}${late > 0 ? ` | Late ${late}d → ${formatInr(late * 100)} addl fee` : ' | On Time'}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'aoc4nbfc-fs',
      label: 'Signed Division III Ind AS Financial Statements & Auditor Report',
      description: 'Includes Financial/Non-Financial Asset & Liability split, ECL disclosures & CARO 2020.',
      required: true,
      ledgerSource: 'financials',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NBFC_DivIII_IndAS_FS.pdf',
    },
    {
      id: 'aoc4nbfc-rbi-cert',
      label: 'RBI Auditor Exception Report / Certificate (if applicable)',
      description: 'Statutory auditor compliance certificate under RBI Master Directions.',
      required: true,
      ledgerSource: 'meetings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'NBFC_RBI_Auditor_Cert.pdf',
    },
  ],
  validators: [
    {
      id: 'aoc4nbfc-div3',
      description: 'NBFC Ind AS statements must follow Division III of Schedule III.',
      severity: 'error',
      check: (v) =>
        v.division3Compliant
          ? null
          : {
              ruleId: 'aoc4nbfc-div3',
              severity: 'error',
              fieldKey: 'division3Compliant',
              message: 'Ind AS NBFCs must present Balance Sheet in order of liquidity per Division III of Schedule III (not Division II).',
            },
    },
  ],
  guide: makeGuide({
    formId: 'aoc-4-nbfc',
    code: 'AOC-4 NBFC (Ind AS)',
    legalBasis: 'Sec. 137 read with Rule 12, Companies (Accounts) Rules, 2014 & Division III, Schedule III.',
    whenRequired: 'All NBFCs required to comply with Ind AS (listed NBFCs and unlisted NBFCs meeting net worth thresholds). NBFCs are exempt from XBRL filing.',
    dueDate: 'Within 30 days of AGM.',
    feesNote: 'Table I capital-slab normal fee + ₹100/day UNCAPPED additional fee u/s 403.',
    attachments: [
      'Signed Division III Ind AS Financial Statements (Order of Liquidity)',
      'Board Report, Auditor Report (incl. CARO 2020 clauses 3(xvi)) & Secretarial Audit MR-3',
      'RBI CoR copy / Statutory Auditor RBI Directions certificate',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon DSC verification).',
      'Enter valid RBI CoR number and confirm Scale-Based Regulation layer (BL/ML/UL).',
      'Validate Balance Sheet uses Financial vs Non-Financial split (Division III, NOT Current/Non-Current).',
      'Submit within 30 days of AGM (along with CFS variant if holding subsidiaries).',
    ],
    errors: [
      {
        error: 'Presenting Current / Non-Current split (Division II)',
        cause: 'Applying general corporate Ind AS template to an NBFC.',
        fix: 'Reformat strictly per Division III (Financial / Non-Financial items in order of liquidity).',
      },
      {
        error: 'Incorrectly attempting AOC-4 (XBRL)',
        cause: 'Forgetting NBFC XBRL exemption.',
        fix: 'File AOC-4 NBFC (Ind AS) — never XBRL.',
      },
    ],
    examAngle:
      'Schedule III triad: Div I = AS corporates; Div II = Ind AS corporates; Div III = Ind AS NBFCs (also exempt from XBRL!). Cross-link with CARO 2020 Clause 3(xvi) & NFRA-1 (if public PUC/debt ≥ ₹500 Cr).',
    effectiveFrom: '2019-04-01',
    status: 'VERIFIED',
    verifyNote: AOC4_NBFC_VERIFY,
  }),
  computeFee: makeUncapped100Fee(AOC4_NBFC_VERIFY, 'STP · Div III Ind AS'),
  filingPurpose: (v) =>
    `AOC-4 NBFC (Ind AS) — ${String(v.nbfcLayer || 'middle').toUpperCase()} Layer`,
};

// ============================================================================
// 3. AOC-5 — Notice of Address Where Books of Account Are Maintained
// ============================================================================
const AOC5_VERIFY =
  'VERIFY — Table I capital-slab normal fee + 2×–12× additional fee multiplier for filing beyond the strict 7-day window from Board Resolution (Sec. 128(1) First Proviso).';

export const aoc5Schema: FormSchema = {
  formId: 'aoc-5',
  formCode: 'AOC-5',
  title: 'Notice of Address at Which Books of Account Are Maintained',
  category: 'Annual',
  section: 'Sec. 128(1) First Proviso',
  rulesRef: 'Rule 2A & Rule 3(1), Companies (Accounts) Rules, 2014',
  effectiveFrom: '2014-04-01',
  status: 'VERIFIED',
  verifyNote: AOC5_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'pc-5.2',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Strict 7-day window from the date of Board Resolution approving alternate books location.',
    daysFromEvent: 7,
    source: 'ACT',
    eventLabel: 'Date of Board Resolution',
    dateFieldKey: 'boardResDate',
    note: 'Electronic books must maintain daily India-server backup & Rule 3(1) edit-log audit trail.',
  }),
  sections: [
    {
      id: 'aoc5-core',
      title: 'Part A — Alternate Books Address & 7-Day Window',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'boardResDate',
          label: 'Date of Board Resolution Approving Location',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'filingDate',
          label: 'Proposed AOC-5 Filing Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'booksLocationType',
          label: 'Books of Account Location Type',
          type: 'dropdown',
          required: true,
          defaultValue: 'alternate_india',
          options: [
            { value: 'alternate_india', label: 'Alternate Place in India (Corporate Office / Branch)' },
            { value: 'cloud_india', label: 'Electronic Mode — Cloud / ERP Servers in India' },
          ],
        },
        {
          key: 'alternateAddress',
          label: 'Full Address in India (or India Server / Service Provider Address)',
          type: 'textarea',
          required: true,
          placeholder: 'Tower B, 7th Floor, Cyber Hub, Gurugram, Haryana 122002',
        },
        {
          key: 'serviceProviderName',
          label: 'Cloud / ERP Service Provider Name (if electronic)',
          type: 'text',
          placeholder: 'e.g. AWS India Pvt Ltd (ap-south-1 Mumbai)',
        },
        {
          key: 'auditTrailEditLog',
          label: 'Rule 3(1) Audit Trail (edit log) enabled throughout FY & cannot be disabled?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'dailyIndiaBackup',
          label: 'Back-up of electronic books kept on servers physically located in India DAILY?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'due7DayComputed',
          label: 'Strict 7-Day Statutory Filing Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const due = addDaysIso(String(v.boardResDate || l.referenceDate), 7);
            const late = Math.max(0, diffDaysIso(due, String(v.filingDate || l.referenceDate)));
            return late > 0
              ? `Due: ${due} | LATE ${late}d beyond strict 7-day Rule 2A clock!`
              : `Due: ${due} | Within 7-day statutory window`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'aoc5-br',
      label: 'Certified Copy of Board Resolution (Sec. 128(1))',
      description: 'Specific resolution approving alternate place in India to keep books of account.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'AOC5_Board_Resolution.pdf',
    },
    {
      id: 'aoc5-cloud-proof',
      label: 'Address Proof / Cloud Server Hosting Agreement (India Region)',
      description: 'Utility bill/lease deed or cloud contract showing physical server location in India.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'AOC5_India_Server_Proof.pdf',
    },
  ],
  validators: [
    {
      id: 'aoc5-audit-trail',
      description: 'Rule 3(1) edit-log & daily India backup must be confirmed.',
      severity: 'error',
      check: (v) =>
        v.auditTrailEditLog && v.dailyIndiaBackup
          ? null
          : {
              ruleId: 'aoc5-audit-trail',
              severity: 'error',
              fieldKey: 'auditTrailEditLog',
              message: 'Confirm BOTH Rule 3(1) edit-log audit trail AND daily backup on servers physically located in India.',
            },
    },
    {
      id: 'aoc5-7day-warn',
      description: 'Warn if filing misses the strict 7-day Rule 2A window.',
      severity: 'warning',
      check: (v, _a, l) => {
        const due = addDaysIso(String(v.boardResDate || l.referenceDate), 7);
        const late = diffDaysIso(due, String(v.filingDate || l.referenceDate));
        return late > 0
          ? {
              ruleId: 'aoc5-7day-warn',
              severity: 'warning',
              fieldKey: 'filingDate',
              message: `Filing is ${late} day(s) past the strict 7-day window u/s 128(1) proviso.`,
            }
          : null;
      },
    },
  ],
  guide: makeGuide({
    formId: 'aoc-5',
    code: 'AOC-5',
    legalBasis: 'Sec. 128(1) First Proviso read with Rule 2A & Rule 3(1), Companies (Accounts) Rules, 2014 (amended 2022–2023).',
    whenRequired:
      'Whenever the Board resolves to keep all or any books of account at a place in India OTHER than the registered office.',
    dueDate: 'Strict 7 DAYS from the date of Board decision.',
    feesNote: 'Table I capital-slab normal fee + 2×–12× late-fee multiplier + Sec. 128(6) penalty (₹50,000–₹5,00,000 on officer in default).',
    attachments: [
      'Certified copy of Board Resolution deciding alternate place',
      'Proof of alternate address in India / cloud India-server agreement',
    ],
    steps: [
      'Processing Type: STP (Straight Through Processing upon DSC verification).',
      'Pass Board Resolution specifically authorising the alternate India location.',
      'Confirm accounting software maintains Rule 3(1) audit trail (edit log) and daily India-server backup.',
      'Submit AOC-5 within 7 days of the Board Resolution.',
    ],
    errors: [
      {
        error: 'Assuming a 30-day window instead of 7 days',
        cause: 'Confusing AOC-5 with INC-22 or MGT-14.',
        fix: 'AOC-5 has one of the shortest clocks in the Act: strictly 7 days from BR.',
      },
      {
        error: 'Periodic (weekly/monthly) instead of DAILY backup on India servers',
        cause: 'Relying on pre-2022 periodic backup rule.',
        fix: 'Rule 3(5) amendment mandates DAILY backup physically located in India (even for foreign-hosted SaaS ERPs).',
      },
    ],
    examAngle:
      'High-frequency Audit + Law cross-link: Rule 3(1) edit log (reported under Rule 11(g) of Audit Rules / CARO!) + Rule 3(5) DAILY India backup + AOC-5 (7 days). Remember Sec. 128(5): preserve books for 8 preceding FYs.',
    effectiveFrom: '2014-04-01',
    status: 'VERIFIED',
    verifyNote: AOC5_VERIFY,
  }),
  computeFee: makeStandardSlabFee(AOC5_VERIFY, 'STP · Strict 7-day'),
  filingPurpose: () => 'AOC-5 Alternate Books of Account Location Notice',
};

// ============================================================================
// 4. NFRA-1 — Intimation by Body Corporate to NFRA (Auditor Appointment)
// ============================================================================
const NFRA1_VERIFY =
  'VERIFY — ₹0 separate filing fee on the NFRA portal (meetland.admin.hi); non-compliance attracts penalty u/s 450 & NFRA Rules enforcement.';

export const nfra1Schema: FormSchema = {
  formId: 'nfra-1',
  formCode: 'NFRA-1',
  title: 'Intimation by Body Corporate to NFRA Regarding Appointment of Auditor',
  category: 'Annual',
  section: 'Sec. 132',
  rulesRef: 'Rule 3(2) & 3(3), NFRA Rules, 2018',
  effectiveFrom: '2018-11-13',
  status: 'VERIFIED',
  verifyNote: NFRA1_VERIFY,
  version: 'V1.2',
  defaultLinkedAssignment: 'pc-5.7',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 15 days of appointment of an auditor by the body corporate (Rule 3(2)/(3)).',
    daysFromEvent: 15,
    source: 'RULE',
    eventLabel: 'Date of Auditor Appointment',
    dateFieldKey: 'auditorApptDate',
    note: 'Cross-linked with MCA Form ADT-1 (15 days to RoC).',
  }),
  sections: [
    {
      id: 'nfra1-scope',
      title: 'Part A — Rule 3(1) NFRA Domain Applicability Check',
      fields: [
        {
          key: 'cin',
          label: 'Body Corporate CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'nfraCategory',
          label: 'NFRA Rule 3(1) Entity Category',
          type: 'dropdown',
          required: true,
          defaultValue: 'unlisted_public',
          options: [
            { value: 'listed', label: 'Listed Entity (India or Abroad)' },
            { value: 'unlisted_public', label: 'Unlisted Public Co. (PUC ≥₹500 Cr / TO ≥₹1,000 Cr / Debt ≥₹500 Cr)' },
            { value: 'insurance_bank_power', label: 'Insurance / Banking / Electricity Company' },
            { value: 'foreign_sub', label: 'Foreign Sub/Assoc (>20% of Consolidated Income or Net Worth)' },
            { value: 'non_nfra', label: 'Below All Thresholds (Not under NFRA)' },
          ],
        },
        {
          key: 'paidUpCapitalInr',
          label: 'Paid-Up Capital as on 31 March (INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.constitution.paidUpCapital || 0,
        },
        {
          key: 'turnoverInr',
          label: 'Turnover (INR)',
          type: 'amount',
          required: true,
          min: 0,
          ledgerPrefill: (l) => l.financials.pnl.revenue || 0,
        },
        {
          key: 'loansDepositsInr',
          label: 'Aggregate Loans + Debentures + Deposits (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
      ],
    },
    {
      id: 'nfra1-auditor',
      title: 'Part B — Auditor Appointment & ADT-1 Cross-Link',
      fields: [
        {
          key: 'auditorApptDate',
          label: 'Date of Auditor Appointment',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'auditorFrn',
          label: 'Audit Firm ICAI FRN',
          type: 'text',
          required: true,
          pattern: FRN_PATTERN,
          patternMessage: FRN_MSG,
          placeholder: 'DEMO12W',
        },
        {
          key: 'adt1Srn',
          label: 'Linked MCA Form ADT-1 SRN',
          type: 'text',
          required: true,
          pattern: SRN_PATTERN,
          patternMessage: SRN_MSG,
          ledgerPrefill: (l) => getLatestFiledSrn(l, 'ADT-1'),
        },
        {
          key: 'nfraScopeComputed',
          label: 'NFRA Rule 3(1) Jurisdiction & 15-Day Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const cat = String(v.nfraCategory || 'unlisted_public');
            const due = addDaysIso(String(v.auditorApptDate || l.referenceDate), 15);
            const pucHit = Number(v.paidUpCapitalInr || 0) >= 5000000000;
            const toHit = Number(v.turnoverInr || 0) >= 10000000000;
            const debtHit = Number(v.loansDepositsInr || 0) >= 5000000000;
            if (cat === 'unlisted_public' && !pucHit && !toHit && !debtHit) {
              return `Check thresholds: Unlisted public needs PUC ≥₹500 Cr OR TO ≥₹1,000 Cr OR Debt ≥₹500 Cr | Due: ${due}`;
            }
            return cat === 'non_nfra'
              ? 'Not in NFRA domain (no NFRA-1 required).'
              : `IN NFRA DOMAIN (${cat.toUpperCase()}) | File NFRA-1 by ${due}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'nfra1-adt1',
      label: 'ADT-1 Receipt & Auditor Appointment Letter',
      description: 'Cross-link with MCA ADT-1 filing showing exact appointment date & tenure.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'NFRA1_ADT1_And_ApptLetter.pdf',
    },
  ],
  validators: [
    {
      id: 'nfra1-non-nfra-check',
      description: 'Do not file NFRA-1 if outside Rule 3(1) jurisdiction.',
      severity: 'error',
      check: (v) =>
        String(v.nfraCategory) === 'non_nfra'
          ? {
              ruleId: 'nfra1-non-nfra-check',
              severity: 'error',
              fieldKey: 'nfraCategory',
              message: 'Entity falls outside NFRA Rule 3(1) domain — NFRA-1 is not applicable.',
            }
          : null,
    },
  ],
  guide: makeGuide({
    formId: 'nfra-1',
    code: 'NFRA-1',
    legalBasis: 'Sec. 132 read with Rule 3(2) & 3(3), NFRA Rules, 2018.',
    whenRequired:
      'Bodies corporate under NFRA jurisdiction (listed, unlisted public PUC ≥₹500 Cr / TO ≥₹1,000 Cr / Debt ≥₹500 Cr, insurance/banking/power, foreign subsidiaries >20% income/net worth) appointing an auditor.',
    dueDate: 'Within 15 days of appointment of the auditor.',
    feesNote: '₹0 filing fee on NFRA portal (meetland.admin.hi). Delay triggers general penalty u/s 450.',
    attachments: [
      'Copy of MCA Form ADT-1 & challan SRN',
      'Board / GM appointment resolution & auditor consent',
    ],
    steps: [
      'Processing Type: Portal Record (NFRA Portal, separate from MCA V3).',
      'Verify Rule 3(1) threshold as on 31 March of the preceding FY.',
      'File MCA ADT-1 (15d) AND simultaneously submit NFRA-1 (15d) on meetland.admin.hi.',
    ],
    errors: [
      {
        error: 'Assuming ADT-1 covers NFRA intimation automatically',
        cause: 'Overlooking separate NFRA Portal filing.',
        fix: 'Non-company bodies corporate & qualifying entities must file NFRA-1 directly on meetland.admin.hi.',
      },
      {
        error: 'Ignoring >20% foreign subsidiary/associate rule',
        cause: 'Checking only Indian entity thresholds.',
        fix: 'Include foreign subsidiaries/associates contributing >20% of consolidated income or net worth.',
      },
    ],
    examAngle:
      'Classic CA Final Audit + Law question: Unlisted public thresholds = PUC ≥₹500 Cr OR TO ≥₹1,000 Cr OR Aggregate Loans+Debentures+Deposits ≥₹500 Cr (as on 31 March of immediately preceding FY). Once covered, NFRA continues for 3 years even after falling below limits!',
    effectiveFrom: '2018-11-13',
    status: 'VERIFIED',
    verifyNote: NFRA1_VERIFY,
    officialUrl: 'https://meetland.admin.hi/',
  }),
  computeFee: makeStandardSlabFee(NFRA1_VERIFY, 'NFRA Portal · ₹0', 0),
  filingPurpose: (v) => `NFRA-1 Auditor Appointment Intimation (FRN ${String(v.auditorFrn || '')})`,
};

// ============================================================================
// 5. NFRA-2 — Annual Return by Auditor with NFRA
// ============================================================================
const NFRA2_VERIFY =
  'VERIFY — ₹0 filing fee on NFRA portal (meetland.admin.hi); failure exposes audit firm to Sec. 132(4) disciplinary proceedings & penalties.';

export const nfra2Schema: FormSchema = {
  formId: 'nfra-2',
  formCode: 'NFRA-2',
  title: 'Annual Return Filed by Auditor with NFRA',
  category: 'Annual',
  section: 'Sec. 132',
  rulesRef: 'Rule 5, NFRA Rules, 2018',
  effectiveFrom: '2018-11-13',
  status: 'VERIFIED',
  verifyNote: NFRA2_VERIFY,
  version: 'V1.2',
  defaultLinkedAssignment: 'pc-5.7',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeAnnualDueDateRule({
    summary: 'Annually on or before 30 November following the close of the reporting period (1 Apr – 31 Mar).',
    monthDay: '11-30',
    source: 'RULE',
    eventLabel: 'Reporting Period End (31 March)',
  }),
  sections: [
    {
      id: 'nfra2-firm',
      title: 'Part A — Audit Firm Profile & NFRA Auditee Roster',
      fields: [
        {
          key: 'auditorFrn',
          label: 'Audit Firm ICAI FRN',
          type: 'text',
          required: true,
          pattern: FRN_PATTERN,
          patternMessage: FRN_MSG,
          placeholder: 'DEMO12W',
        },
        {
          key: 'firmPan',
          label: 'Audit Firm PAN',
          type: 'text',
          required: true,
          pattern: PAN_PATTERN,
          patternMessage: PAN_MSG,
          placeholder: 'DEMOC123A',
        },
        {
          key: 'reportingFy',
          label: 'Reporting Period (FY)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.financials.pnl.fiscalYear || 'FY 2025-26',
        },
        {
          key: 'nfraAuditeeCount',
          label: 'Number of NFRA-Domain Auditees',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 1,
        },
        {
          key: 'auditeeNamesList',
          label: 'List of NFRA-Domain Auditees & CINs',
          type: 'textarea',
          required: true,
          ledgerPrefill: (l) => `${l.identity.name} (${l.identity.cin || 'CIN pending'})`,
        },
      ],
    },
    {
      id: 'nfra2-fees',
      title: 'Part B — Audit vs Non-Audit Fee Breakup & SQC-1 / EQCR',
      fields: [
        {
          key: 'auditFeesInr',
          label: 'Total Statutory Audit Fees from NFRA Auditees (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 2500000,
        },
        {
          key: 'nonAuditFeesInr',
          label: 'Total Non-Audit Services Fees (Sec. 144 Check, INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'sec144NoProhibited',
          label: 'Confirmed ZERO prohibited non-audit services rendered u/s 144?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'eqcrSq1Compliant',
          label: 'Firm maintains active SQC-1 Quality Control & EQCR documentation?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'feeRatioCheck',
          label: 'Non-Audit / Audit Fee Ratio & 30 Nov Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v) => {
            const a = Number(v.auditFeesInr || 0);
            const na = Number(v.nonAuditFeesInr || 0);
            const pct = a > 0 ? Math.round((na / a) * 100) : 0;
            const flag = pct > 50 ? 'HIGH SCRUTINY FLAG (>50%)' : 'Normal range';
            return `Non-Audit Ratio: ${pct}% (${flag}) | Annual Due Date: 30 November`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'nfra2-sqc1',
      label: 'SQC-1 Quality Control Policies & EQCR Summary Sheet',
      description: 'Summary of partner rotation, independence checks, and quality review procedures.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'NFRA2_SQC1_EQCR_Summary.pdf',
    },
  ],
  validators: [
    {
      id: 'nfra2-sec144',
      description: 'Sec. 144 prohibited non-audit services must be declared absent.',
      severity: 'error',
      check: (v) =>
        v.sec144NoProhibited
          ? null
          : {
              ruleId: 'nfra2-sec144',
              severity: 'error',
              fieldKey: 'sec144NoProhibited',
              message: 'Auditor must confirm zero prohibited non-audit services u/s 144 (internal audit, bookkeeping, design/implementation of IT, etc.).',
            },
    },
    {
      id: 'nfra2-eqcr',
      description: 'SQC-1 / EQCR compliance declaration is compulsory.',
      severity: 'error',
      check: (v) =>
        v.eqcrSq1Compliant
          ? null
          : {
              ruleId: 'nfra2-eqcr',
              severity: 'error',
              fieldKey: 'eqcrSq1Compliant',
              message: 'Active SQC-1 and EQCR documentation must be confirmed u/r 5.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'nfra-2',
    code: 'NFRA-2',
    legalBasis: 'Sec. 132 read with Rule 5, NFRA Rules, 2018.',
    whenRequired: 'Every auditor (individual or firm) of one or more bodies corporate governed by NFRA under Rule 3(1).',
    dueDate: 'Annually on or before 30 November following the reporting period (1 Apr – 31 Mar).',
    feesNote: '₹0 filing fee on NFRA portal. Default invites NFRA Sec. 132(4) action (₹1L–₹10L individual / ₹5L–10× fees firm + debarment).',
    attachments: [
      'Firm network structure & partner roster',
      'Audit vs non-audit fee breakup per auditee',
      'SQC-1 / EQCR compliance summary & prior regulatory orders',
    ],
    steps: [
      'Processing Type: Portal Annual Return (meetland.admin.hi).',
      'Compile all Rule 3(1) auditees and reconcile total fees received.',
      'Screen all non-audit engagements against Sec. 144 prohibited list.',
      'Submit digitally signed NFRA-2 on or before 30 November.',
    ],
    errors: [
      {
        error: 'Omitting global network firm non-audit fees',
        cause: 'Checking only the signing firm’s ledger.',
        fix: 'Disclose network/affiliate entity fees as required by Rule 5 & Sec. 144.',
      },
      {
        error: 'Missing 30 November deadline (confusing with 30 Oct MGT-7)',
        cause: 'Mixing MCA vs NFRA annual calendar.',
        fix: 'NFRA-2 deadline is strictly 30 November.',
      },
    ],
    examAngle:
      'Cross-link: NFRA-1 (company, 15d) → NFRA-2 (auditor, 30 Nov annually) → Sec. 144 prohibited services & SQC-1/SA 220 EQCR.',
    effectiveFrom: '2018-11-13',
    status: 'VERIFIED',
    verifyNote: NFRA2_VERIFY,
    officialUrl: 'https://meetland.admin.hi/',
  }),
  computeFee: makeStandardSlabFee(NFRA2_VERIFY, 'NFRA Portal · ₹0', 0),
  filingPurpose: (v) => `NFRA-2 Auditor Annual Return (FRN ${String(v.auditorFrn || '')})`,
};

// ============================================================================
// 6. IEPF-1A — Statement of Amounts Credited under 1956 Act (Sec. 205C)
// ============================================================================
const IEPF1A_VERIFY =
  'VERIFY — ₹0 separate filing fee for IEPF-1A legacy 1956-Act reconciliation statement; delayed submission attracts Rule 5 / Sec. 124–125 enforcement penalties.';

export const iepf1aSchema: FormSchema = {
  formId: 'iepf-1a',
  formCode: 'IEPF-1A',
  title: 'Statement of Amounts Credited to IEPF (Transferred under Companies Act, 1956 u/s 205C)',
  category: 'Annual',
  section: 'Sec. 124–125 & Sec. 205C (1956 Act)',
  rulesRef: 'Rule 5(4A), IEPF Authority (Accounting, Audit, Transfer & Refund) Rules, 2016',
  effectiveFrom: '2019-08-20',
  status: 'VERIFIED',
  verifyNote: IEPF1A_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'pc-3.4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 60 days of reconciliation notification / cut-off for legacy Sec. 205C transfers.',
    daysFromEvent: 60,
    source: 'RULE',
    eventLabel: 'Date of Legacy Transfer / Notification Cut-Off',
    dateFieldKey: 'legacyTransferDate',
  }),
  sections: [
    {
      id: 'iepf1a-core',
      title: 'Part A — Companies Act, 1956 (Sec. 205C) Legacy Transfer Reconciliation',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'legacyTransferDate',
          label: 'Date of Legacy Sec. 205C Transfer / Notice',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'legacySrnOrChallan',
          label: '1956-Act Form 1INV / Challan / SRN Reference',
          type: 'text',
          required: true,
          pattern: '^[A-Z0-9/-]{5,20}$',
          patternMessage: 'Enter valid legacy SRN or bank challan reference number.',
          placeholder: 'COOL5678 / CH-2013-094',
        },
        {
          key: 'amountTransferredInr',
          label: 'Total Legacy Amount Transferred u/s 205C (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'investorCount',
          label: 'Total Number of Investors in Excel Template',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 10,
        },
        {
          key: 'amountType',
          label: 'Category of Legacy Unclaimed Amount',
          type: 'dropdown',
          required: true,
          defaultValue: 'unpaid_dividend',
          options: [
            { value: 'unpaid_dividend', label: 'Unpaid / Unclaimed Dividend' },
            { value: 'matured_deposits', label: 'Matured Deposits & Interest' },
            { value: 'matured_debentures', label: 'Matured Debentures & Interest' },
            { value: 'app_money_refund', label: 'Application Money Due for Refund' },
          ],
        },
        {
          key: 'excelUploaded',
          label: 'Investor-wise Excel template uploaded & verified against bank challan?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'reconciliationSummary',
          label: '60-Day Reconciliation Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) =>
            `Reconcile ${formatInr(Number(v.amountTransferredInr || 0))} (${String(v.investorCount || 0)} investors) by ${addDaysIso(String(v.legacyTransferDate || l.referenceDate), 60)}`,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'iepf1a-excel',
      label: 'Investor-Wise Excel Reconciliation Template (PDF/XLSX)',
      description: 'Maps every legacy claimant folio/DP-ID to exact amount credited u/s 205C.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF', 'XLSX'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'IEPF1A_Investor_Wise_Sheet.pdf',
    },
    {
      id: 'iepf1a-challan',
      label: 'Copy of Original 1956-Act Challan / Form 1INV Receipt',
      description: 'Historical proof of funds remitted to Central Govt. IEPF account.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'Legacy_205C_Challan.pdf',
    },
  ],
  validators: [
    {
      id: 'iepf1a-excel-check',
      description: 'Investor-wise Excel template must be uploaded & reconciled.',
      severity: 'error',
      check: (v) =>
        v.excelUploaded
          ? null
          : {
              ruleId: 'iepf1a-excel-check',
              severity: 'error',
              fieldKey: 'excelUploaded',
              message: 'Confirm the investor-wise Excel template has been reconciled with the original Sec. 205C challan.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'iepf-1a',
    code: 'IEPF-1A',
    legalBasis: 'Sec. 124–125 (2013 Act) & Sec. 205C (1956 Act) read with Rule 5(4A), IEPF Rules, 2016.',
    whenRequired:
      'Filed by companies that transferred unclaimed amounts to IEPF under the old Companies Act, 1956 (Sec. 205C) WITHOUT investor-wise digital records, to reconcile balances so claimants can file IEPF-5 refunds.',
    dueDate: 'Within 60 days of Rule 5(4A) reconciliation window / notice.',
    feesNote: '₹0 filing fee for legacy reconciliation statement.',
    attachments: [
      'Original 1956-Act Form 1INV / bank deposit challan',
      'Investor-wise Excel template matching exact challan total',
    ],
    steps: [
      'Processing Type: STP / Portal Reconciliation (enables online IEPF-5 claims).',
      'Trace historic Sec. 205C bank challans and extract shareholder-level ledger.',
      'Upload reconciled Excel template matching total rupee amount to the paisa.',
    ],
    errors: [
      {
        error: 'Total in Excel template does not equal original challan',
        cause: 'Rounding differences or missing folio rows.',
        fix: 'Reconcile rupee-for-rupee with the original Form 1INV / bank challan.',
      },
    ],
    examAngle:
      'Distinguish IEPF-1 (transfers under 2013 Act, 30d) vs IEPF-1A (legacy 1956 Act u/s 205C investor-wise catch-up, 60d). Without IEPF-1A, IEPF Authority rejects claimants’ IEPF-5 refunds.',
    effectiveFrom: '2019-08-20',
    status: 'VERIFIED',
    verifyNote: IEPF1A_VERIFY,
  }),
  computeFee: makeStandardSlabFee(IEPF1A_VERIFY, 'Legacy 1956-Act · ₹0', 0),
  filingPurpose: (v) =>
    `IEPF-1A Legacy 1956-Act Reconciliation (${formatInr(Number(v.amountTransferredInr || 0))})`,
};

// ============================================================================
// 7. IEPF-3 — Statement of Shares/Dividend NOT Transferred (Court Restraint)
// ============================================================================
const IEPF3_VERIFY =
  'VERIFY — Normal fee per Table I capital slab; default attracts Sec. 124(7) penalty (₹1L + ₹500/day company, max ₹10L; ₹25k + ₹100/day officer, max ₹2L).';

export const iepf3Schema: FormSchema = {
  formId: 'iepf-3',
  formCode: 'IEPF-3',
  title: 'Statement of Shares and Unclaimed / Unpaid Dividend Not Transferred to IEPF',
  category: 'Annual',
  section: 'Sec. 124(6) Proviso',
  rulesRef: 'Rule 6(3)(b), IEPF Authority Rules, 2016',
  effectiveFrom: '2016-09-07',
  status: 'VERIFIED',
  verifyNote: IEPF3_VERIFY,
  version: 'V3.1',
  defaultLinkedAssignment: 'pc-3.4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of end of the financial year (or receipt of Court / Tribunal restraint order).',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Restraint Order / FY End Date',
    dateFieldKey: 'orderDate',
  }),
  sections: [
    {
      id: 'iepf3-core',
      title: 'Part A — Court / Tribunal Restraint Order Details',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'authorityType',
          label: 'Restraining Authority Type',
          type: 'dropdown',
          required: true,
          defaultValue: 'high_court',
          options: [
            { value: 'high_court', label: 'High Court / Supreme Court' },
            { value: 'nclt', label: 'NCLT / Civil Court' },
            { value: 'statutory_auth', label: 'Statutory Authority (ED / IT / SEBI / CBI)' },
          ],
        },
        {
          key: 'caseOrderNumber',
          label: 'Case / Restraint Order Reference Number',
          type: 'text',
          required: true,
          placeholder: 'WP No. 2145/2026 (HC Bombay)',
        },
        {
          key: 'orderDate',
          label: 'Date of Restraint Order',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'frozenSharesCount',
          label: 'Number of Underlying Shares Frozen (Not Transferred)',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'frozenDividendInr',
          label: 'Frozen Unclaimed Dividend Amount (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 0,
        },
        {
          key: 'stayActiveConfirmed',
          label: 'Confirmed specific Court/Tribunal/Authority stay is currently operative?',
          type: 'checkbox',
          required: true,
          defaultValue: true,
        },
        {
          key: 'orderSummary',
          label: 'Summary of Operative Stay / Freeze Direction',
          type: 'textarea',
          required: true,
          placeholder: 'Describe folio/DP-Client IDs, restraining party, and scope of injunction.',
        },
        {
          key: 'due30Computed',
          label: 'Statutory 30-Day Filing Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => addDaysIso(String(v.orderDate || l.referenceDate), 30),
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'iepf3-order',
      label: 'Certified Copy of Court / Tribunal / Authority Restraint Order',
      description: 'Specific injunction/attachment preventing transfer u/s 124(6) proviso.',
      required: true,
      ledgerSource: 'resolutions',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'IEPF3_Restraint_Order.pdf',
    },
  ],
  validators: [
    {
      id: 'iepf3-stay-active',
      description: 'Withholding transfer requires an active restraint order.',
      severity: 'error',
      check: (v) =>
        v.stayActiveConfirmed
          ? null
          : {
              ruleId: 'iepf3-stay-active',
              severity: 'error',
              fieldKey: 'stayActiveConfirmed',
              message: 'Without an active restraint order, shares/dividends MUST be transferred to IEPF (file IEPF-1 / IEPF-4).',
            },
    },
  ],
  guide: makeGuide({
    formId: 'iepf-3',
    code: 'IEPF-3',
    legalBasis: 'Sec. 124(6) Proviso read with Rule 6(3)(b), IEPF Authority Rules, 2016.',
    whenRequired:
      'Filed where any shares or unclaimed dividends otherwise due for transfer to IEPF are held back solely due to a specific order of a Court, Tribunal, or Statutory Authority restraining transfer.',
    dueDate: 'Within 30 days from the end of the financial year (or order receipt).',
    feesNote: 'Table I capital-slab normal fee + additional late-fee multiplier.',
    attachments: [
      'Certified copy of Court / Tribunal / Authority order restraining transfer',
      'Folio / DP-ID schedule of frozen shares & unpaid dividend amounts',
    ],
    steps: [
      'Processing Type: STP (placed on record with IEPF Authority).',
      'Verify restraint order explicitly covers the specific shares/dividends.',
      'Submit IEPF-3 with frozen counts & certified order copy within 30 days.',
    ],
    errors: [
      {
        error: 'Withholding transfer due to pending informal family dispute',
        cause: 'Treating private correspondence as a statutory stay.',
        fix: 'Only a specific Court / Tribunal / Statutory Authority order exempts transfer.',
      },
    ],
    examAngle:
      'Cross-link: Sec. 124(6) → IEPF-4 (shares transferred) vs IEPF-3 (shares frozen by Court/Tribunal/Authority order). Also file annual update each FY while stay persists.',
    effectiveFrom: '2016-09-07',
    status: 'VERIFIED',
    verifyNote: IEPF3_VERIFY,
  }),
  computeFee: makeStandardSlabFee(IEPF3_VERIFY, 'STP · Rule 6(3)(b)'),
  filingPurpose: (v) =>
    `IEPF-3 Restraint Statement (${String(v.frozenSharesCount || 0)} shares frozen)`,
};

// ============================================================================
// 8. IEPF-4 — Statement of Shares Transferred to IEPF Authority
// ============================================================================
const IEPF4_VERIFY =
  'VERIFY — Normal fee per Table I capital slab; default attracts Sec. 124(7) penalty (₹1L + ₹500/day company, max ₹10L; ₹25k + ₹100/day officer, max ₹2L).';

export const iepf4Schema: FormSchema = {
  formId: 'iepf-4',
  formCode: 'IEPF-4',
  title: 'Statement of Shares Transferred to the IEPF Authority',
  category: 'Annual',
  section: 'Sec. 124(6)',
  rulesRef: 'Rule 6(5) & 6(8), IEPF Authority Rules, 2016',
  effectiveFrom: '2016-09-07',
  status: 'VERIFIED',
  verifyNote: IEPF4_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'pc-3.4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Within 30 days of execution of corporate action transferring shares to IEPF demat account.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Corporate Action Execution Date (NSDL/CDSL)',
    dateFieldKey: 'corpActionDate',
  }),
  sections: [
    {
      id: 'iepf4-core',
      title: 'Part A — 7-Year Dividend Verification & Demat Corporate Action',
      fields: [
        {
          key: 'cin',
          label: 'Company CIN',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'sevenYrUnpaidVerified',
          label: 'Confirmed dividend remained unpaid/unclaimed for 7 CONSECUTIVE years?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'depository',
          label: 'Depository Executing Corporate Action',
          type: 'dropdown',
          required: true,
          defaultValue: 'NSDL',
          options: [
            { value: 'NSDL', label: 'NSDL (National Securities Depository Ltd)' },
            { value: 'CDSL', label: 'CDSL (Central Depository Services Ltd)' },
          ],
        },
        {
          key: 'corpActionDate',
          label: 'Corporate Action Execution Date (Credit to IEPF Demat A/c)',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'sharesTransferredCount',
          label: 'Total Number of Shares Transferred to IEPF Demat A/c',
          type: 'number',
          required: true,
          min: 1,
          defaultValue: 100,
        },
        {
          key: 'nominalValuePerShare',
          label: 'Face / Nominal Value per Share (INR)',
          type: 'amount',
          required: true,
          min: 1,
          defaultValue: 10,
        },
        {
          key: 'nodalOfficerName',
          label: 'Appointed Company Nodal Officer Name (IEPF)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.directors[0]?.name || 'Company Secretary / Nodal Officer',
        },
        {
          key: 'notice3MonthsSent',
          label: 'Individual notice & newspaper ad published 3 months prior u/r 6(3)(a)?',
          type: 'checkbox',
          required: true,
          defaultValue: false,
        },
        {
          key: 'totalValueAndDue',
          label: 'Total Nominal Value & 30-Day Filing Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) => {
            const total = Number(v.sharesTransferredCount || 0) * Number(v.nominalValuePerShare || 10);
            const due = addDaysIso(String(v.corpActionDate || l.referenceDate), 30);
            return `Nominal Value: ${formatInr(total)} | File IEPF-4 by: ${due}`;
          },
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'iepf4-corp-action',
      label: 'NSDL / CDSL Corporate Action Confirmation Letter',
      description: 'Proof of credit of underlying shares to IEPF Authority demat account.',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'IEPF4_NSDL_CorpAction_Proof.pdf',
    },
    {
      id: 'iepf4-shareholder-sheet',
      label: 'Shareholder-Wise Share Transfer Schedule & Newspaper Notice',
      description: 'Excel/PDF list mapped to SRN of prior IEPF-1 & 3-month advance notice proof.',
      required: true,
      ledgerSource: 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'IEPF4_Shareholder_Schedule.pdf',
    },
  ],
  validators: [
    {
      id: 'iepf4-7yr-check',
      description: 'Underlying shares transfer strictly requires 7 consecutive unpaid dividend years.',
      severity: 'error',
      check: (v) =>
        v.sevenYrUnpaidVerified
          ? null
          : {
              ruleId: 'iepf4-7yr-check',
              severity: 'error',
              fieldKey: 'sevenYrUnpaidVerified',
              message: 'Under Sec. 124(6), shares transfer ONLY if dividend remained unpaid for 7 consecutive years.',
            },
    },
    {
      id: 'iepf4-notice-check',
      description: '3-month advance notice to shareholders & newspaper ad required u/r 6(3)(a).',
      severity: 'error',
      check: (v) =>
        v.notice3MonthsSent
          ? null
          : {
              ruleId: 'iepf4-notice-check',
              severity: 'error',
              fieldKey: 'notice3MonthsSent',
              message: 'Send individual shareholder notice & publish newspaper ad 3 months before executing corporate action.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'iepf-4',
    code: 'IEPF-4',
    legalBasis: 'Sec. 124(6) read with Rules 6(5) & 6(8), IEPF Authority Rules, 2016.',
    whenRequired:
      'Filed after transferring ALL shares in respect of which dividend has NOT been paid or claimed for 7 consecutive years to the IEPF Authority demat account.',
    dueDate: 'Within 30 days of corporate action execution date (NSDL/CDSL credit).',
    feesNote: 'Table I capital-slab normal fee + additional late-fee multiplier + Sec. 124(7) penalty.',
    attachments: [
      'NSDL/CDSL corporate action execution confirmation',
      '3-month prior shareholder notice & newspaper ad clippings',
      'Shareholder-wise Excel upload reconciled with IEPF-1',
    ],
    steps: [
      'Processing Type: STP (updates IEPF share registry for future IEPF-5 claims).',
      'Confirm ZERO dividend claims for 7 CONSECUTIVE years (one claimed interim breaks the chain!).',
      'Issue 3-month notice + newspaper ad, then execute NSDL/CDSL corporate action.',
      'Submit IEPF-4 within 30 days verified by Company Nodal Officer.',
    ],
    errors: [
      {
        error: 'Transferring shares after only 1 missed year (confusing 7 yrs total vs 7 consecutive)',
        cause: 'Ignoring an intervening claimed dividend.',
        fix: 'Verify 7 CONSECUTIVE unpaid years before initiating corporate action.',
      },
      {
        error: 'Missing Nodal Officer verification / outdated IEPF-1 SRN',
        cause: 'Not linking cash transfer IEPF-1 SRN.',
        fix: 'Complete IEPF-1 first and ensure Nodal Officer details are active on MCA.',
      },
    ],
    examAngle:
      'Cross-link pipeline: Unpaid Dividend A/c (30d+7d) → IEPF-2 (60d post-AGM) → IEPF-1 (7y cash, 30d) → IEPF-4 (7 consecutive yrs shares, 30d) [or IEPF-3 if Court stay] → Claimant refund via IEPF-5!',
    effectiveFrom: '2016-09-07',
    status: 'VERIFIED',
    verifyNote: IEPF4_VERIFY,
  }),
  computeFee: makeStandardSlabFee(IEPF4_VERIFY, 'STP · Sec. 124(6)'),
  filingPurpose: (v) =>
    `IEPF-4 Share Transfer Statement (${String(v.sharesTransferredCount || 0)} shares)`,
};

// ============================================================================
// 9. IEPF-5 — Claimant Refund Application to IEPF Authority
// ============================================================================
const IEPF5_VERIFY =
  'VERIFY — ₹0 filing fee payable by claimant to IEPF Authority; Company Nodal Officer must submit e-Verification Report within 30 days of claim receipt.';

export const iepf5Schema: FormSchema = {
  formId: 'iepf-5',
  formCode: 'IEPF-5',
  title: 'Application to IEPF Authority for Claiming Unpaid Amounts and Shares',
  category: 'Annual',
  section: 'Sec. 125(3)',
  rulesRef: 'Rule 7, IEPF Authority Rules, 2016',
  effectiveFrom: '2016-09-07',
  status: 'VERIFIED',
  verifyNote: IEPF5_VERIFY,
  version: 'V3.2',
  defaultLinkedAssignment: 'pc-3.4',
  clearsFlagTypes: ['form_due_notification'],
  companyDetailFields: stdCompanyDetails(),
  dueDateRule: makeWindowDueDateRule({
    summary: 'Company Nodal Officer must file e-Verification Report within 30 days of receiving claimant’s IEPF-5 pack.',
    daysFromEvent: 30,
    source: 'RULE',
    eventLabel: 'Date of Claim Receipt by Company Nodal Officer',
    dateFieldKey: 'claimDate',
    note: 'Failure exposes company to ₹50/day penalty (max ₹2,500) + Nodal Officer liability.',
  }),
  sections: [
    {
      id: 'iepf5-claimant',
      title: 'Part A — Claimant Identity, PAN, Aadhaar & Demat Account',
      fields: [
        {
          key: 'companyCin',
          label: 'Company CIN (Against Which Refund Is Claimed)',
          type: 'text',
          required: true,
          ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
        },
        {
          key: 'claimantName',
          label: 'Claimant Full Name (as per PAN & Bank)',
          type: 'text',
          required: true,
          placeholder: 'e.g. Suresh Narayan Iyer',
        },
        {
          key: 'claimantPan',
          label: 'Claimant PAN (Mandatory)',
          type: 'text',
          required: true,
          pattern: PAN_PATTERN,
          patternMessage: PAN_MSG,
          placeholder: 'DEMOC123A',
        },
        {
          key: 'aadhaarLast4',
          label: 'Aadhaar Number (Last 4 Digits — Indian Citizen)',
          type: 'text',
          required: true,
          pattern: '^[0-9]{4}$',
          patternMessage: 'Enter exactly 4 digits.',
          placeholder: '4821',
        },
        {
          key: 'dematDpClientId',
          label: 'Claimant Demat DP-ID / Client-ID (16 chars)',
          type: 'text',
          required: true,
          pattern: '^[A-Z0-9]{16}$',
          patternMessage: 'Enter 16-character NSDL (INxxxxxx...) or CDSL (120xxxxxxxxxxxxx) ID.',
          placeholder: 'IN30021412345678',
        },
      ],
    },
    {
      id: 'iepf5-bank',
      title: 'Part B — Bank Mandate, Entitlement & 30-Day e-Verification',
      fields: [
        {
          key: 'bankIfsc',
          label: 'Bank Account IFSC Code (Aadhaar-linked preferred)',
          type: 'text',
          required: true,
          pattern: IFSC_PATTERN,
          patternMessage: IFSC_MSG,
          placeholder: 'DEMO012345',
        },
        {
          key: 'bankAccountNumber',
          label: 'Bank Account Number',
          type: 'text',
          required: true,
          placeholder: '50100234567890',
        },
        {
          key: 'claimDate',
          label: 'Claim Submission Date',
          type: 'date',
          required: true,
          ledgerPrefill: (l) => l.referenceDate,
        },
        {
          key: 'sharesClaimedCount',
          label: 'Number of Shares Claimed',
          type: 'number',
          required: true,
          min: 0,
          defaultValue: 50,
        },
        {
          key: 'dividendClaimedInr',
          label: 'Unpaid Dividend / Amount Claimed (INR)',
          type: 'amount',
          required: true,
          min: 0,
          defaultValue: 25000,
        },
        {
          key: 'nodalVerificationWindow',
          label: 'Entitlement Summary & 30-Day Nodal Officer Deadline',
          type: 'computed',
          readOnly: true,
          compute: (v, l) =>
            `Claim: ${String(v.sharesClaimedCount || 0)} shares + ${formatInr(Number(v.dividendClaimedInr || 0))} | Nodal Officer e-Verification due: ${addDaysIso(String(v.claimDate || l.referenceDate), 30)}`,
        },
      ],
    },
  ],
  attachments: [
    {
      id: 'iepf5-indemnity',
      label: 'Original Signed Indemnity Bond & Advance Stamped Receipt',
      description: 'Executed on appropriate non-judicial stamp paper (nil stamp duty if claim < ₹10,000 / <100 shares).',
      required: true,
      ledgerSource: 'members',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: 'IEPF5_Indemnity_Receipt.pdf',
    },
    {
      id: 'iepf5-cml-cheque',
      label: 'Demat Client Master List (CML) & Cancelled Cheque',
      description: 'DP-stamped CML matching exact DP-Client ID + cancelled cheque matching bank/IFSC.',
      required: true,
      ledgerSource: 'identity',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 5 MB',
      sampleDocumentLabel: 'IEPF5_CML_And_CancelledCheque.pdf',
    },
  ],
  validators: [
    {
      id: 'iepf5-nonzero-claim',
      description: 'At least one share or unpaid dividend amount must be claimed.',
      severity: 'error',
      check: (v) =>
        Number(v.sharesClaimedCount || 0) > 0 || Number(v.dividendClaimedInr || 0) > 0
          ? null
          : {
              ruleId: 'iepf5-nonzero-claim',
              severity: 'error',
              fieldKey: 'dividendClaimedInr',
              message: 'Enter a non-zero number of shares or unpaid amount being claimed.',
            },
    },
  ],
  guide: makeGuide({
    formId: 'iepf-5',
    code: 'IEPF-5',
    legalBasis: 'Sec. 125(3) read with Rule 7, IEPF Authority Rules, 2016.',
    whenRequired:
      'Filed online on MCA V3 by any shareholder/investor (or legal heir) seeking refund of unpaid dividend, matured deposits/debentures, or shares previously transferred to the IEPF Authority.',
    dueDate: 'No deadline for claimant; Company Nodal Officer MUST file e-Verification Report within 30 days of receiving signed claim pack.',
    feesNote: '₹0 filing fee payable by claimant.',
    attachments: [
      'Printout of submitted IEPF-5 with SRN & signed Indemnity Bond',
      'Advance Stamped Receipt & self-attested PAN / Aadhaar',
      'DP-stamped Client Master List (CML) & original cancelled cheque',
      'Original share certificate / entitlement letter (if physical)',
    ],
    steps: [
      'Processing Type: Non-STP Two-Stage (Company Nodal Officer e-Verification in 30d → IEPF Authority refund order in 60d).',
      'Verify original transfer was reported in IEPF-1 / IEPF-1A / IEPF-4 before claiming.',
      'Submit online IEPF-5 on MCA V3 and send signed physical/digital pack to Company Nodal Officer.',
      'Track Nodal Officer e-Verification Report approval → IEPF Authority credits cash to bank & shares to Demat A/c.',
    ],
    errors: [
      {
        error: 'Name mismatch between PAN, Share Certificate, CML & Bank Account',
        cause: 'Marriage/initial differences without supporting affidavit.',
        fix: 'Attach notarised name-variation affidavit / Gazette notification with claim pack.',
      },
      {
        error: 'Company Nodal Officer misses 30-day e-Verification window',
        cause: 'Unmonitored shareholder grievance inbox.',
        fix: 'Track incoming IEPF-5 SRNs actively; late verification triggers Rule 7(3) penalty.',
      },
    ],
    examAngle:
      'Cross-link: IEPF-1 / IEPF-1A / IEPF-4 (inflow) → IEPF-5 (claimant outflow) → Nodal Officer e-Verification (30d) → IEPF Authority refund (60d). Even after transfer to IEPF, the shareholder’s right to claim NEVER expires!',
    effectiveFrom: '2016-09-07',
    status: 'VERIFIED',
    verifyNote: IEPF5_VERIFY,
  }),
  computeFee: makeStandardSlabFee(IEPF5_VERIFY, 'Claimant · ₹0 fee', 0),
  filingPurpose: (v) =>
    `IEPF-5 Refund Claim — ${String(v.claimantName || 'Claimant')} (${String(v.sharesClaimedCount || 0)} shares)`,
};

export const ACCOUNTS_NFRA_IEPF_SCHEMAS: Record<string, FormSchema> = {
  'aoc-4-xbrl': aoc4XbrlSchema,
  'aoc-4-nbfc': aoc4NbfcSchema,
  'aoc-5': aoc5Schema,
  'nfra-1': nfra1Schema,
  'nfra-2': nfra2Schema,
  'iepf-1a': iepf1aSchema,
  'iepf-3': iepf3Schema,
  'iepf-4': iepf4Schema,
  'iepf-5': iepf5Schema,
};
