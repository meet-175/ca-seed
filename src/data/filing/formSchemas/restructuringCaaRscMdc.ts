import type { CompanyLedger } from '../../../types/corp/companyLedger';
import type {
  FormFeeComputation,
  FormField,
  FormSchema,
  FormValidator,
} from '../../../types/filing/formSchema';
import { addDaysIso, diffDaysIso } from '../utils';
import { makeGuide, makeWindowDueDateRule, stdCompanyDetails } from './schemaHelpers';

const CIN_PATTERN = '^(?:[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|OPC|NPL|GAP|SGC|PLN)[0-9A-Z]{5}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6})$';
const CIN_MSG = 'Enter a 20-char dummy CIN (e.g., U72900MH2021PTC0DEMO). Real CINs have 21 chars — shortened by 1 digit for privacy.';
const SRN_PATTERN = '^(?:(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[0-9]{4}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|SIM-SRN-[0-9A-Z-]{6,14}|[A-Z][A-Z0-9]{7,11})$';
const SRN_MSG = 'Enter a valid MCA V3 SRN (8–12 uppercase alphanumeric characters).';

function formatInr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

function getLatestSrn(ledger: CompanyLedger, prefix: string): string {
  const m = [...ledger.filings]
    .reverse()
    .find((f) => f.form.toUpperCase().startsWith(prefix.toUpperCase()) && Boolean(f.srn));
  return m?.srn || '';
}

type RestructuringMode = 'e-form' | 'physical' | 'tribunal';

interface RestructuringSpec {
  id: string;
  code: string;
  title: string;
  mode: RestructuringMode;
  section: string;
  rulesRef: string;
  effectiveFrom?: string;
  linkedAssignment: string;
  windowDays: number;
  windowLabel: string;
  eventLabel: string;
  processingNote: string;
  feesNote: string;
  baseFee?: number;
  attachmentsList: string[];
  extraFields: FormField[];
  extraValidators?: FormValidator[];
  computeSummary: (v: Record<string, unknown>, l: CompanyLedger) => string;
  steps: string[];
  errors: { error: string; cause: string; fix: string }[];
  examAngle: string;
}

function makeRestructuringSchema(spec: RestructuringSpec): FormSchema {
  const verifyNote = `VERIFY — ${spec.feesNote} (${spec.mode.toUpperCase()} · ${spec.processingNote}).`;
  const modeLabel =
    spec.mode === 'tribunal'
      ? 'NCLT / Tribunal Filing'
      : spec.mode === 'e-form'
      ? 'MCA V3 e-Form'
      : 'Physical / Statutory Notice';

  const baseFields: FormField[] = [
    {
      key: 'cin',
      label: 'Company CIN',
      type: 'text',
      required: true,
      pattern: CIN_PATTERN,
      patternMessage: CIN_MSG,
      ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO',
    },
    {
      key: 'companyName',
      label: 'Applicant / Transferor Company Name',
      type: 'text',
      required: true,
      ledgerPrefill: (l) => l.identity.name || 'Example Company Pvt Ltd',
    },
    {
      key: 'recordDate',
      label: spec.eventLabel,
      type: 'date',
      required: true,
      ledgerPrefill: (l) => l.referenceDate,
    },
  ];

  const governanceFields: FormField[] = [
    {
      key: 'authorityBench',
      label: 'Jurisdictional Bench / RD / RoC Authority',
      type: 'text',
      required: true,
      defaultValue: spec.mode === 'tribunal' ? 'NCLT Mumbai Bench' : 'Regional Director (WR) / RoC Mumbai',
    },
    {
      key: 'schemeNotes',
      label: 'Scheme Rationale / Cross-Filing Audit Trail',
      type: 'textarea',
      required: true,
      placeholder: 'Summarise appointed date, swap ratio / reduction rationale, and connected INC-28 / MGT-14 SRNs.',
    },
    {
      key: 'complianceSummary',
      label: `${modeLabel} Threshold & Deadline Summary`,
      type: 'computed',
      readOnly: true,
      compute: (v, l) => `${spec.computeSummary(v, l)} | Mode: ${spec.mode.toUpperCase()}`,
    },
  ];

  const defaultValidator: FormValidator = {
    id: `${spec.id}-rationale-check`,
    description: `Document statutory rationale and cross-filing trail for ${spec.code}.`,
    severity: 'warning',
    check: (v) =>
      String(v.schemeNotes || '').trim().length < 10
        ? {
            ruleId: `${spec.id}-rationale-check`,
            severity: 'warning',
            fieldKey: 'schemeNotes',
            message: `Provide brief scheme rationale and cross-filing reference (≥10 chars) for ${spec.code}.`,
          }
        : null,
  };

  return {
    formId: spec.id,
    formCode: spec.code,
    title: spec.title,
    category: 'Mergers & Reduction',
    section: spec.section,
    rulesRef: spec.rulesRef,
    effectiveFrom: spec.effectiveFrom || '2016-12-15',
    status: 'VERIFIED',
    verifyNote,
    version: 'V3.2',
    defaultLinkedAssignment: spec.linkedAssignment,
    clearsFlagTypes: ['form_due_notification'],
    companyDetailFields: stdCompanyDetails(),
    dueDateRule: makeWindowDueDateRule({
      summary: `${spec.windowLabel} | Processing: ${spec.processingNote}`,
      daysFromEvent: spec.windowDays,
      source: 'RULE',
      eventLabel: spec.eventLabel,
      dateFieldKey: 'recordDate',
      note: `${modeLabel} — ${spec.processingNote}`,
    }),
    sections: [
      {
        id: `${spec.id}-part-a`,
        title: `Part A — ${modeLabel} Core Particulars`,
        fields: [...baseFields, ...spec.extraFields.slice(0, Math.ceil(spec.extraFields.length / 2))],
      },
      {
        id: `${spec.id}-part-b`,
        title: `Part B — Statutory Checks, Thresholds & Filing Governance`,
        fields: [...spec.extraFields.slice(Math.ceil(spec.extraFields.length / 2)), ...governanceFields],
      },
    ],
    attachments: spec.attachmentsList.slice(0, 2).map((label, idx) => ({
      id: `${spec.id}-att-${idx + 1}`,
      label,
      description: `Mandatory supporting enclosure for ${spec.code} (${modeLabel}).`,
      required: true,
      ledgerSource: idx === 0 ? 'resolutions' : 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 20 MB',
      sampleDocumentLabel: `${spec.code.replace(/[^A-Za-z0-9]/g, '_')}_Doc_${idx + 1}.pdf`,
    })),
    validators: [...(spec.extraValidators || []), defaultValidator],
    guide: makeGuide({
      formId: spec.id,
      code: spec.code,
      legalBasis: `${spec.section} read with ${spec.rulesRef}.`,
      whenRequired: `${spec.title} (${modeLabel}). ${spec.windowLabel}`,
      dueDate: spec.windowLabel,
      feesNote: `${spec.feesNote} Processing: ${spec.processingNote}.`,
      attachments: spec.attachmentsList,
      steps: [
        `Processing Route: ${modeLabel} — ${spec.processingNote}.`,
        ...spec.steps,
      ],
      errors: spec.errors,
      examAngle: spec.examAngle,
      effectiveFrom: spec.effectiveFrom || '2016-12-15',
      status: 'VERIFIED',
      verifyNote,
    }),
    computeFee: (): FormFeeComputation => ({
      baseFee: spec.baseFee || 0,
      additionalFee: 0,
      totalFee: spec.baseFee || 0,
      displayLabel: spec.baseFee
        ? `${formatInr(spec.baseFee)} (${modeLabel} · Illustrative Filing Fee)`
        : `₹0 (${modeLabel} · Notice / Order / Internal Record)`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: false,
      daysDelayed: 0,
    }),
    filingPurpose: () => `${spec.code} — ${spec.title} (${modeLabel})`,
  };
}

// ============================================================================
// A. COMPROMISES, ARRANGEMENTS & AMALGAMATIONS — SEC. 230–236 (14 forms)
//    (CAA-2 is already built in chargesAndOtherExtras.ts — NOT duplicated!)
// ============================================================================
export const caa1Schema = makeRestructuringSchema({
  id: 'caa-1',
  code: 'CAA-1',
  title: "Creditor's Responsibility Statement (Corporate Debt Restructuring u/s 230(2)(c))",
  mode: 'tribunal',
  section: 'Sec. 230(2)(c)',
  rulesRef: 'Rule 4, Companies (Compromises, Arrangements and Amalgamations) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 0,
  windowLabel: 'Filed along with first-motion NCLT application whenever scheme involves Corporate Debt Restructuring (CDR).',
  eventLabel: 'Date of Signing CAA-1',
  processingNote: 'Non-STP — NCLT First-Motion Judicial Scrutiny',
  feesNote: '₹5,000 illustrative NCLT petition fee component (Schedule of Fees, NCLT Rules, 2016).',
  baseFee: 5000,
  attachmentsList: [
    'Signed Form CAA-1 (Secured Creditors Holding ≥75% Value)',
    'Auditor Report on Safeguards & Liquidity Projection (Sec. 230(2)(c)(iii))',
  ],
  extraFields: [
    { key: 'securedDebtTotalInr', label: 'Total Secured Debt Outstanding (INR)', type: 'amount', required: true, min: 1, defaultValue: 500000000 },
    { key: 'consentingCreditorsPct', label: 'Secured Creditors Consenting to CDR (%) — min 75%', type: 'number', required: true, min: 0, max: 100, defaultValue: 80 },
    { key: 'auditorSafeguardReport', label: 'Independent Auditor Report affirming liquidity & asset safeguards attached?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'caa1-75pct',
      description: 'Sec. 230(2)(c) requires ≥75% secured creditor consent for CDR.',
      severity: 'error',
      check: (v) =>
        Number(v.consentingCreditorsPct || 0) < 75
          ? { ruleId: 'caa1-75pct', severity: 'error', fieldKey: 'consentingCreditorsPct', message: `Only ${String(v.consentingCreditorsPct)}% secured creditors consented — Sec. 230(2)(c) mandates ≥75% in value for CDR!` }
          : !v.auditorSafeguardReport
          ? { ruleId: 'caa1-auditor', severity: 'error', fieldKey: 'auditorSafeguardReport', message: 'CDR application requires auditor report covering safeguards for creditors & liquidity valuation!' }
          : null,
    },
  ],
  computeSummary: (v) => `CDR Consent: ${String(v.consentingCreditorsPct || 0)}% (min 75%) | Secured Debt: ${formatInr(Number(v.securedDebtTotalInr || 0))}`,
  steps: [
    'Obtain written CDR consent from secured creditors representing ≥75% in value.',
    'Prepare CAA-1 stating creditor responsibility, safeguards for non-consenting creditors & CDR guidelines compliance.',
    'File with NCLT first-motion application → CAA-2 meeting notice → CAA-3 regulatory notices.',
  ],
  errors: [
    { error: 'Omitting CAA-1 in CDR schemes', cause: 'Treating debt restructuring like ordinary merger.', fix: 'Sec. 230(2)(c) mandates CAA-1 whenever ≥75% secured creditor CDR scheme is proposed.' },
    { error: 'Confusing CDR 75% filing threshold with voting threshold', cause: 'Skipping meeting after CAA-1.', fix: 'Still hold NCLT-directed meeting unless dispensed u/s 230(9) (≥90% creditor affidavit!).' },
  ],
  examAngle: 'Sec. 230(2)(c) CDR requires 75% secured creditors + CAA-1 + safeguards report + liquidity valuation report + RBI/CDR guidelines compliance!',
});

export const caa3Schema = makeRestructuringSchema({
  id: 'caa-3',
  code: 'CAA-3',
  title: 'Notice of Scheme to Central Government and Statutory Authorities (Sec. 230(5))',
  mode: 'physical',
  section: 'Sec. 230(5)',
  rulesRef: 'Rule 8, Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'Serve forthwith along with CAA-2; authorities have EXACTLY 30 DAYS to send representations (else deemed NO objection!).',
  eventLabel: 'Date of Dispatch of CAA-3',
  processingNote: 'Non-STP — Served on CG/RD, IT Dept, RBI, SEBI, RoC, OL & CCI',
  feesNote: '₹0 filing fee (dispatch cost via registered post / speed post / courier).',
  attachmentsList: [
    'Signed Form CAA-3 + Complete Scheme Copy & Explanatory Statement',
    'Speed-Post Dispatch Receipts to RD, IT, RoC, OL, RBI/SEBI/CCI',
  ],
  extraFields: [
    {
      key: 'authoritiesServed',
      label: 'Primary Authority Served (plus IT/RoC/OL)',
      type: 'dropdown',
      required: true,
      defaultValue: 'all_standard',
      options: [
        { value: 'all_standard', label: 'CG (RD), Income Tax, RoC & Official Liquidator' },
        { value: 'listed_sebi', label: 'All Standard + SEBI & Stock Exchanges' },
        { value: 'regulated_rbi_cci', label: 'All Standard + RBI / CCI / Sectoral Regulator' },
      ],
    },
    { key: 'representationDate', label: 'Representation Receipt Date (blank if none)', type: 'date' },
    { key: 'servedAlongWithCaa2', label: 'Dispatched simultaneously with CAA-2 meeting notice u/r 8(1)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'caa3-30d',
      description: 'Sec. 230(5) gives 30 days for representations; silence = deemed no objection.',
      severity: 'warning',
      check: (v, _a, l) => {
        if (v.representationDate) return null;
        const elapsed = diffDaysIso(String(v.recordDate || l.referenceDate), l.referenceDate);
        return elapsed > 30
          ? { ruleId: 'caa3-30d', severity: 'warning', fieldKey: 'representationDate', message: `${elapsed} days elapsed since CAA-3 dispatch with no representation — record DEEMED NO OBJECTION u/s 230(5) in CAA-5 petition!` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `30d Window Ends: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | Scope: ${String(v.authoritiesServed || '').toUpperCase()}`,
  steps: [
    'Serve CAA-3 + scheme + valuation report to CG (RD), Income Tax, RoC, OL (for transferor), and RBI/SEBI/CCI if applicable.',
    'Wait 30 days from date of receipt for representations/objections.',
    'Attach dispatch proof affidavit to NCLT before final hearing (CAA-5).',
  ],
  errors: [
    { error: 'Omitting Income Tax Authority or Official Liquidator', cause: 'Serving only RoC/RD.', fix: 'Sec. 230(5) explicitly mandates Income Tax Dept. & OL (for amalgamations u/s 232)!' },
    { error: 'Waiting indefinitely after 30 days', cause: 'Unaware of deemed presumption.', fix: 'If no representation received within 30 days, it is PRESUMED they have NO representation!' },
  ],
  examAngle: 'HUGE exam point: 30-day statutory clock u/s 230(5) — silence from CG/IT/RoC/RBI/SEBI/CCI/OL = deemed no objection!',
});

export const caa4Schema = makeRestructuringSchema({
  id: 'caa-4',
  code: 'CAA-4',
  title: "Report of Result of Meeting by Chairperson (Dual Majority Check)",
  mode: 'tribunal',
  section: 'Sec. 230(6)',
  rulesRef: 'Rule 14, Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 3,
  windowLabel: 'Submit signed CAA-4 to NCLT within the time fixed by Tribunal (default: 3 days after conclusion of meeting).',
  eventLabel: 'Date of Class / Creditor / Member Meeting',
  processingNote: 'Non-STP — Tribunal Chairperson Report Filing',
  feesNote: '₹0 court filing fee (Chairperson fee per NCLT first-motion order).',
  attachmentsList: [
    'Signed Form CAA-4 Report (with Affidavit)',
    'Attendance Sheet, Scrutinizer Report & Ballot Reconciliation',
  ],
  extraFields: [
    { key: 'totalVotersNumber', label: 'Total Persons Present & Voting (Headcount)', type: 'number', required: true, min: 1, defaultValue: 10 },
    { key: 'inFavourNumber', label: 'Persons Voting IN FAVOUR (need >50%)', type: 'number', required: true, min: 0, defaultValue: 7 },
    { key: 'totalValueInr', label: 'Total Value of Shares / Debt Voting (INR)', type: 'amount', required: true, min: 1, defaultValue: 10000000 },
    { key: 'inFavourValueInr', label: 'Value Voting IN FAVOUR (need ≥75%)', type: 'amount', required: true, min: 0, defaultValue: 8200000 },
  ],
  extraValidators: [
    {
      id: 'caa4-dual-majority',
      description: 'Sec. 230(6) requires BOTH >50% in number AND ≥75% in value.',
      severity: 'error',
      check: (v) => {
        const numOk = Number(v.inFavourNumber || 0) > Number(v.totalVotersNumber || 1) / 2;
        const valOk = Number(v.inFavourValueInr || 0) >= Number(v.totalValueInr || 1) * 0.75;
        if (!numOk) {
          return { ruleId: 'caa4-num', severity: 'error', fieldKey: 'inFavourNumber', message: `Number test FAILED (${String(v.inFavourNumber)}/${String(v.totalVotersNumber)} ≤ 50%)! Sec. 230(6) requires STRICT majority in NUMBER!` };
        }
        if (!valOk) {
          return { ruleId: 'caa4-val', severity: 'error', fieldKey: 'inFavourValueInr', message: `Value test FAILED (${((Number(v.inFavourValueInr) / Math.max(1, Number(v.totalValueInr))) * 100).toFixed(1)}% < 75%)! Sec. 230(6) requires ≥3/4th in VALUE!` };
        }
        return null;
      },
    },
  ],
  computeSummary: (v) => {
    const nPct = ((Number(v.inFavourNumber || 0) / Math.max(1, Number(v.totalVotersNumber || 1))) * 100).toFixed(1);
    const vPct = ((Number(v.inFavourValueInr || 0) / Math.max(1, Number(v.totalValueInr || 1))) * 100).toFixed(1);
    return `Headcount: ${nPct}% | Value: ${vPct}% → ${Number(nPct) > 50 && Number(vPct) >= 75 ? 'SCHEME APPROVED' : 'FAILED!'}`;
  },
  steps: [
    'Verify proxies, corporate representatives (Sec. 113) & e-voting/postal ballot votes per class separately.',
    'Confirm DUAL MAJORITY: >50% in NUMBER + ≥75% in VALUE of persons present and voting.',
    'File CAA-4 with NCLT within order deadline → triggers 7-day clock for second-motion petition CAA-5!',
  ],
  errors: [
    { error: 'Clubbing secured and unsecured creditors into one vote', cause: 'Ignoring separate class meetings.', fix: 'Separate dual majority MUST pass in EACH class independently!' },
    { error: 'Counting abstained / absent holders in denominator', cause: 'Distorting 3/4th threshold.', fix: 'Test applies strictly to persons PRESENT AND VOTING.' },
  ],
  examAngle: 'Classic numerical question: >50% in NUMBER AND ≥75% in VALUE! (Note: Objection to scheme u/s 230(4) needs ≥10% shareholding or ≥5% total outstanding debt!)',
});

export const caa5Schema = makeRestructuringSchema({
  id: 'caa-5',
  code: 'CAA-5',
  title: 'Petition to NCLT for Confirming Compromise / Arrangement (Second Motion)',
  mode: 'tribunal',
  section: 'Sec. 230–232',
  rulesRef: 'Rule 15(1), Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 7,
  windowLabel: 'File within 7 DAYS of filing Chairperson Report (CAA-4) with NCLT!',
  eventLabel: 'Date CAA-4 Report Was Filed',
  processingNote: 'Non-STP — NCLT Second-Motion Confirmation Hearing',
  feesNote: '₹5,000 illustrative NCLT second-motion petition fee.',
  baseFee: 5000,
  attachmentsList: [
    'Signed Form CAA-5 Petition + Final Scheme & CAA-4 Report',
    'Statutory Auditor Certificate on Sec. 133 AS Compliance (Sec. 230(7) Proviso)',
  ],
  extraFields: [
    { key: 'petitionFilingDate', label: 'Actual / Planned CAA-5 Filing Date', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 5) },
    { key: 'as133CertAttached', label: 'Auditor Certificate confirming accounting treatment conforms to Sec. 133 AS?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'publicNotice10dAck', label: 'Noted Rule 16: publish hearing notice ≥10 days before NCLT hearing?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'caa5-7d',
      description: 'Rule 15(1) mandates filing CAA-5 within 7 days of CAA-4.',
      severity: 'error',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.petitionFilingDate || l.referenceDate));
        return gap > 7
          ? { ruleId: 'caa5-7d', severity: 'error', fieldKey: 'petitionFilingDate', message: `CAA-5 filed ${gap} days after CAA-4 (>7-day Rule 15(1) ceiling — condonation required!).` }
          : !v.as133CertAttached
          ? { ruleId: 'caa5-as133', severity: 'error', fieldKey: 'as133CertAttached', message: 'Sec. 230(7) Proviso prohibits sanction unless Auditor Certificate on Sec. 133 Accounting Standards compliance is filed!' }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `7d Deadline: ${addDaysIso(String(v.recordDate || l.referenceDate), 7)} | AS-133 Cert: ${v.as133CertAttached ? 'OK' : 'MISSING'}`,
  steps: [
    'Prepare CAA-5 petition citing passed dual majority (CAA-4) & regulatory replies/deemed no objection (CAA-3).',
    'Enclose mandatory Statutory Auditor Certificate u/s 230(7) proviso (Ind AS 103 / AS 14 accounting compliance).',
    'File within 7 days of CAA-4; publish Rule 16 final hearing ad ≥10 days prior to hearing date.',
  ],
  errors: [
    { error: 'Omitting Sec. 133 Accounting Standards Auditor Certificate', cause: 'Treating accounting note as post-order.', fix: 'NCLT CANNOT sanction any scheme without Auditor Certificate confirming Sec. 133 compliance!' },
    { error: 'Missing 7-day Rule 15(1) deadline', cause: 'Waiting for RD reply before filing petition.', fix: 'File CAA-5 within 7 days of CAA-4 (RD/OL replies are heard at second-motion hearing).' },
  ],
  examAngle: 'Full NCLT flow: CAA-1 (CDR) → CAA-2 (Notice) → CAA-3 (30d Authorities) → CAA-4 (Dual Maj.) → CAA-5 (7d Petition) → CAA-6/7 (Order) → INC-28 (30d)!',
});

export const caa6Schema = makeRestructuringSchema({
  id: 'caa-6',
  code: 'CAA-6',
  title: 'NCLT Order on Petition for Compromise / Arrangement (Sec. 230)',
  mode: 'tribunal',
  section: 'Sec. 230(7)',
  rulesRef: 'Rule 17(2), Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'File certified copy of CAA-6 Order with RoC via Form INC-28 within 30 DAYS of receipt!',
  eventLabel: 'Date of Receipt of Certified CAA-6 Order',
  processingNote: 'Non-STP — NCLT Certified Order → RoC Filing via INC-28',
  feesNote: '₹0 court issuance fee (INC-28 RoC filing fee applies separately).',
  attachmentsList: [
    'Certified True Copy of NCLT Order in Form CAA-6',
    'Sanctioned Scheme Copy & INC-28 SRN',
  ],
  extraFields: [
    { key: 'ncltCaseNo', label: 'NCLT C.P. (CAA) Case Number', type: 'text', required: true, placeholder: 'C.P.(CAA)/45/MB/2026' },
    { key: 'appointedDate', label: 'Scheme Appointed Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'inc28FilingDate', label: 'INC-28 Filing Date (within 30d of receipt)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 15) },
  ],
  extraValidators: [
    {
      id: 'caa6-inc28-30d',
      description: 'Sec. 230(8) requires filing certified order with RoC within 30 days.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.inc28FilingDate || l.referenceDate));
        return gap > 30
          ? { ruleId: 'caa6-inc28-30d', severity: 'warning', fieldKey: 'inc28FilingDate', message: `INC-28 filed ${gap} days after receipt of CAA-6 (>30-day Sec. 230(8) limit!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `INC-28 Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | Appointed: ${String(v.appointedDate || '')}`,
  steps: [
    'Apply for certified true copy of signed NCLT Order in Form CAA-6.',
    'File certified copy with RoC inside Form INC-28 within 30 days of RECEIPT (scheme takes legal effect upon filing!).',
    'Comply with any Tribunal exit offer / share capital / preference conversion directions.',
  ],
  errors: [
    { error: 'Counting 30 days from pronouncement instead of receipt of certified copy', cause: 'Ignoring NCLT copy delay.', fix: 'Sec. 230(8) / 232(5): Clock runs from RECEIPT of certified copy of order!' },
    { error: 'Assuming order works without INC-28', cause: 'Treating scheme effective automatically.', fix: 'Order takes effect strictly when certified copy is filed with RoC!' },
  ],
  examAngle: 'Distinguish CAA-6 (Sec. 230 Compromise/Arrangement) vs CAA-7 (Sec. 232 Merger/Amalgamation/Demerger)!',
});

export const caa7Schema = makeRestructuringSchema({
  id: 'caa-7',
  code: 'CAA-7',
  title: 'NCLT Order of Merger, Amalgamation or Demerger (Sec. 232)',
  mode: 'tribunal',
  section: 'Sec. 232(3)',
  rulesRef: 'Rule 20, Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'File certified copy of CAA-7 Order with RoC via INC-28 within 30 DAYS of receipt (triggers CAA-8 annual tracking!).',
  eventLabel: 'Date of Receipt of Certified CAA-7 Order',
  processingNote: 'Non-STP — NCLT Sec. 232 Order (Dissolution Without Winding Up)',
  feesNote: '₹0 order issuance (state stamp duty on vesting & INC-28 RoC fee apply separately).',
  attachmentsList: [
    'Certified True Copy of NCLT CAA-7 Order + Schedule of Assets',
    'INC-28 SRN & State Stamp Duty Adjudication',
  ],
  extraFields: [
    { key: 'transferorCin', label: 'Transferor Company CIN', type: 'text', required: true, pattern: CIN_PATTERN, patternMessage: CIN_MSG, ledgerPrefill: (l) => l.identity.cin || 'U72900MH2021PTC0DEMO' },
    { key: 'dissolutionWithoutWindingUp', label: 'Transferor dissolved WITHOUT winding up u/s 232(3)(d)?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'feeSetOffClaimed', label: 'Transferee claims set-off of Transferor authorised capital fee u/s 232(3)(i)?', type: 'checkbox', defaultValue: true },
    { key: 'inc28FilingDate', label: 'Planned INC-28 Filing Date (≤30d)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 20) },
  ],
  extraValidators: [
    {
      id: 'caa7-inc28-30d',
      description: 'Sec. 232(5) requires certified order filed within 30 days.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.inc28FilingDate || l.referenceDate));
        return gap > 30
          ? { ruleId: 'caa7-inc28-30d', severity: 'warning', fieldKey: 'inc28FilingDate', message: `INC-28 gap is ${gap} days (>30-day Sec. 232(5) deadline — penalty ₹20k–₹3L!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `INC-28 Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | Set-off 232(3)(i): ${v.feeSetOffClaimed ? 'YES' : 'NO'}`,
  steps: [
    'File certified CAA-7 with RoC via INC-28 within 30 days of receipt (both transferor & transferee!).',
    'Set off fees already paid by dissolved transferor on its authorised capital u/s 232(3)(i) before filing SH-7.',
    'Calendar annual Form CAA-8 filing with RoC within 210 days of every FY end until scheme completes!',
  ],
  errors: [
    { error: 'Forgetting fee set-off rule u/s 232(3)(i)', cause: 'Overpaying fresh SH-7 capital fee on merger.', fix: 'Deduct fees already paid by Transferor on its authorised capital from Transferee SH-7 fee!' },
    { error: 'Paying dividend to self on cross-holding / treasury shares', cause: 'Ignoring Sec. 232(3)(b) proviso.', fix: 'Transferee CANNOT hold shares in its own name / trust post-merger — cancel such shares!' },
  ],
  examAngle: 'HUGE Sec. 232 rules: Appointed date (MCA circular 2019), NO treasury shares u/s 232(3)(b), fee set-off u/s 232(3)(i), annual CAA-8 within 210d of FY end!',
});

export const caa8Schema = makeRestructuringSchema({
  id: 'caa-8',
  code: 'CAA-8',
  title: 'Statement to be Filed with Registrar (Annual M&A Scheme Compliance u/s 232(7))',
  mode: 'e-form',
  section: 'Sec. 232(7)',
  rulesRef: 'Rule 21, Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 210,
  windowLabel: 'File annually with RoC within 210 DAYS from the end of EVERY financial year until scheme is fully implemented!',
  eventLabel: 'Financial Year End Date (e.g. 31 Mar)',
  processingNote: 'STP / RoC Filing (Certified by CA / CS / CMA in Practice)',
  feesNote: 'Normal Companies Registration Offices & Fees Rules slab (₹200–₹600 illustrative) + additional late fee.',
  baseFee: 400,
  attachmentsList: [
    'Signed Form CAA-8 Certified by PCA / PCS / PCMA',
    'Scheme Implementation Progress Report & INC-28 SRN',
  ],
  extraFields: [
    { key: 'inc28Srn', label: 'Original Merger INC-28 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'INC-28') },
    { key: 'filingDate', label: 'CAA-8 Filing Date (within 210d of FY end)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 150) },
    { key: 'schemeFullyCompleted', label: 'Has scheme been fully implemented in all respects?', type: 'checkbox', defaultValue: false },
  ],
  extraValidators: [
    {
      id: 'caa8-210d',
      description: 'Sec. 232(7) mandates filing CAA-8 within 210 days of FY end.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.filingDate || l.referenceDate));
        return gap > 210
          ? { ruleId: 'caa8-210d', severity: 'warning', fieldKey: 'filingDate', message: `CAA-8 filed ${gap} days after FY close (>210-day Rule 21 deadline — typically 27 Oct!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `210d Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 210)} | Status: ${v.schemeFullyCompleted ? 'COMPLETED' : 'IN PROGRESS'}`,
  steps: [
    'Verify compliance with every clause of NCLT CAA-7 order (allotments, stamp duty, asset mutations, employee transfers).',
    'Obtain certification from CA / CS / CMA in practice.',
    'File CAA-8 with RoC within 210 days from end of FY (approx. 27 October every year) until scheme completes!',
  ],
  errors: [
    { error: 'Stopping after INC-28 and forgetting annual CAA-8', cause: 'Assuming merger closes post-INC-28.', fix: 'Sec. 232(7) requires CAA-8 EVERY year until scheme completion!' },
    { error: 'Missing 210-day statutory deadline', cause: 'Aligning with 30 Nov instead of 27 Oct.', fix: '210 days from 31 March = 27 October (26 Oct in leap year).' },
  ],
  examAngle: 'Classic numeric trap: CAA-8 = 210 days from FY end (certified by CA/CS/CMA in practice) — continues every FY until scheme fully completed!',
});

export const caa9Schema = makeRestructuringSchema({
  id: 'caa-9',
  code: 'CAA-9',
  title: 'Notice of Fast-Track Merger Scheme Inviting Objections (Sec. 233(1)(a))',
  mode: 'physical',
  section: 'Sec. 233(1)(a)',
  rulesRef: 'Rule 25(1), Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'Serve to RoC, OL & persons affected — 30 DAYS window to submit objections/suggestions BEFORE convening GM!',
  eventLabel: 'Date CAA-9 Notice Issued',
  processingNote: 'Non-STP — Fast-Track Sec. 233 (No NCLT Required!)',
  feesNote: '₹0 RoC filing fee (served physically/e-mail on RoC, OL & affected persons).',
  attachmentsList: [
    'Signed Form CAA-9 Notice + Draft Fast-Track Scheme',
    'Dispatch Proofs to RoC, Official Liquidator & Regulators',
  ],
  extraFields: [
    {
      key: 'sec233Eligibility',
      label: 'Eligible Sec. 233 Pair (Rule 25(1A))',
      type: 'dropdown',
      required: true,
      defaultValue: 'small_cos',
      options: [
        { value: 'small_cos', label: 'Two or more Small Companies' },
        { value: 'holding_wos', label: 'Holding Company & Wholly-Owned Subsidiary (WOS)' },
        { value: 'startup_pair', label: 'Two+ Start-Ups OR One Start-Up + One+ Small Co.' },
      ],
    },
    { key: 'gmDate', label: 'Proposed General Meeting Date (≥30d after CAA-9)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 35) },
    { key: 'objectionsConsidered', label: 'Committed to consider RoC/OL suggestions at GM u/s 233(1)(b)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'caa9-30d',
      description: 'Allow 30 days for RoC/OL objections before GM.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.gmDate || l.referenceDate));
        return gap < 30
          ? { ruleId: 'caa9-30d', severity: 'warning', fieldKey: 'gmDate', message: `Only ${gap} days before GM (<30-day objection window for RoC/OL u/s 233(1)(a)!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `30d Window Ends: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | Pair: ${String(v.sec233Eligibility || '').toUpperCase()}`,
  steps: [
    'Confirm strict Sec. 233 eligibility (Small+Small | Holding+WOS | Start-up+Start-up | Start-up+Small).',
    'Issue CAA-9 to RoC, Official Liquidator & affected persons allowing 30 days for objections.',
    'Prepare CAA-10 Declaration of Solvency BEFORE holding members/creditors meetings (CAA-11 follows within 7 days!).',
  ],
  errors: [
    { error: 'Using Sec. 233 for Holding + Non-WOS Subsidiary', cause: 'Ignoring 100% ownership requirement.', fix: 'Subsidiary must be WHOLLY-OWNED (100%!) for Holding-Sub fast-track merger!' },
    { error: 'Skipping OL notice for fast-track merger', cause: 'Thinking Sec. 233 skips Official Liquidator.', fix: 'RoC AND Official Liquidator both receive CAA-9 & CAA-11!' },
  ],
  examAngle: 'Fast-Track Sec. 233 timeline: CAA-9 (30d objections) → CAA-10 (Solvency) → 90% Members + 9/10th Creditors → CAA-11 (7d) → RD CAA-12 (or CAA-13 NCLT 60d)!',
});

export const caa10Schema = makeRestructuringSchema({
  id: 'caa-10',
  code: 'CAA-10',
  title: 'Declaration of Solvency for Fast-Track Merger (Sec. 233(1)(c))',
  mode: 'e-form',
  section: 'Sec. 233(1)(c)',
  rulesRef: 'Rule 25(2), Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 0,
  windowLabel: 'Filed with RoC (along with INC-28 / GNL-1 / CAA-10 pack) PRIOR to holding members/creditors meeting!',
  eventLabel: 'Date of Board Declaration of Solvency',
  processingNote: 'STP / RoC Filing (Separate Declaration by EACH Merging Company)',
  feesNote: 'Normal Companies Registration Offices & Fees Rules slab (₹200–₹600 illustrative).',
  baseFee: 400,
  attachmentsList: [
    'Signed Form CAA-10 Declaration of Solvency (Majority Directors)',
    'Audited / Provisional Balance Sheet & Auditor Report (≤1 Month Old)',
  ],
  extraFields: [
    { key: 'totalAssetsInr', label: 'Total Assets (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => l.financials.balanceSheet.totalAssets || 10000000 },
    { key: 'totalLiabilitiesInr', label: 'Total Liabilities (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => l.financials.balanceSheet.totalLiabilities || 4000000 },
    { key: 'solventConfirmed', label: 'Company able to pay ALL debts in full as they fall due?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'caa10-solvent',
      description: 'Sec. 233 fast-track merger requires full solvency.',
      severity: 'error',
      check: (v) =>
        !v.solventConfirmed || Number(v.totalAssetsInr || 0) < Number(v.totalLiabilitiesInr || 0)
          ? { ruleId: 'caa10-solvent', severity: 'error', fieldKey: 'solventConfirmed', message: 'Assets < Liabilities or solvency unconfirmed! Insolvent companies CANNOT use fast-track merger u/s 233 — must route via NCLT u/s 230–232!' }
          : null,
    },
  ],
  computeSummary: (v) => `Net Worth: ${formatInr(Number(v.totalAssetsInr || 0) - Number(v.totalLiabilitiesInr || 0))} | ${v.solventConfirmed ? 'SOLVENT' : 'BLOCKED!'}`,
  steps: [
    'Prepare CAA-10 separately for EACH transferor and transferee company.',
    'Have declaration verified by affidavit from majority directors with latest audited/provisional BS.',
    'File with RoC BEFORE convening the 90% member / 9/10th creditor approval meetings.',
  ],
  errors: [
    { error: 'Filing combined CAA-10 for both merging entities', cause: 'Submitting single PDF under transferee CIN.', fix: 'BOTH Transferor and Transferee must file separate CAA-10 declarations!' },
    { error: 'Negative net worth disguised in CAA-10', cause: 'False solvency declaration.', fix: 'Triggers criminal liability + RD referral to NCLT via CAA-13.' },
  ],
  examAngle: 'Sec. 233(1)(c) strictly mandates CAA-10 solvency declaration by EACH company — unlike Sec. 230–232 where sick cos can also merge!',
});

export const caa11Schema = makeRestructuringSchema({
  id: 'caa-11',
  code: 'CAA-11',
  title: 'Notice of Approval of Fast-Track Merger Scheme (Sec. 233(2))',
  mode: 'e-form',
  section: 'Sec. 233(2)',
  rulesRef: 'Rule 25(4), Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 7,
  windowLabel: 'Transferee MUST file CAA-11 with CG (RD), RoC & OL within 7 DAYS of conclusion of member/creditor meeting!',
  eventLabel: 'Date of Conclusion of Meeting',
  processingNote: 'Non-STP — Filed with RD (via GNL-1), RoC & Official Liquidator',
  feesNote: 'Normal Companies Registration Offices & Fees Rules slab (₹200–₹600 illustrative) + RD fee.',
  baseFee: 500,
  attachmentsList: [
    'Signed Form CAA-11 + Copy of Approved Fast-Track Scheme',
    'Meeting Minutes (90% Members + 9/10th Creditors Value) & CAA-10',
  ],
  extraFields: [
    { key: 'membersApprovalPct', label: 'Members Approval (% of TOTAL Number of Shares — need ≥90%!)', type: 'number', required: true, min: 0, max: 100, defaultValue: 95 },
    { key: 'creditorsApprovalPct', label: 'Creditors Approval (% of Value — need ≥90% / 9/10th!)', type: 'number', required: true, min: 0, max: 100, defaultValue: 92 },
    { key: 'filingDate', label: 'Date CAA-11 Filed with RD / RoC / OL', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 5) },
  ],
  extraValidators: [
    {
      id: 'caa11-thresholds',
      description: 'Sec. 233 requires ≥90% of total shares (members) AND ≥9/10th in value (creditors) within 7 days.',
      severity: 'error',
      check: (v, _a, l) => {
        if (Number(v.membersApprovalPct || 0) < 90) {
          return { ruleId: 'caa11-mem', severity: 'error', fieldKey: 'membersApprovalPct', message: `Member approval ${String(v.membersApprovalPct)}% < 90% of TOTAL shares (NOT just present & voting!) u/s 233(1)(b)!` };
        }
        if (Number(v.creditorsApprovalPct || 0) < 90) {
          return { ruleId: 'caa11-cred', severity: 'error', fieldKey: 'creditorsApprovalPct', message: `Creditor approval ${String(v.creditorsApprovalPct)}% < 9/10th (90%) in value u/s 233(1)(d)!` };
        }
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.filingDate || l.referenceDate));
        return gap > 7
          ? { ruleId: 'caa11-7d', severity: 'error', fieldKey: 'filingDate', message: `CAA-11 filed ${gap} days after meeting (>7-day Rule 25(4) limit!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `Mem: ${String(v.membersApprovalPct || 0)}% | Cred: ${String(v.creditorsApprovalPct || 0)}% | 7d Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 7)}`,
  steps: [
    'Confirm ≥90% of TOTAL number of shares approved (NOT merely present & voting!) AND ≥9/10th in value of creditors.',
    'File CAA-11 within 7 days of conclusion of meeting with CG (Regional Director via GNL-1), RoC & OL.',
    'Deemed approval applies if RoC/OL issue NO objection within 30 days → RD issues CAA-12 within 15 days thereafter!',
  ],
  errors: [
    { error: 'Applying 90% only to members present & voting', cause: 'Confusing Sec. 230(6) with Sec. 233(1)(b).', fix: 'Sec. 233 requires 90% of TOTAL number of shares (whole register!)!' },
    { error: 'Missing 7-day filing deadline post-meeting', cause: 'Waiting for minutes to be typed.', fix: 'File CAA-11 strictly within 7 days of meeting conclusion.' },
  ],
  examAngle: '#1 CA Final distinction! Sec. 230 = >50% no. + ≥75% value of PRESENT & VOTING. Sec. 233 = ≥90% of TOTAL shares + ≥9/10th value of creditors + 7d CAA-11!',
});

export const caa12Schema = makeRestructuringSchema({
  id: 'caa-12',
  code: 'CAA-12',
  title: 'Confirmation Order of Scheme by Regional Director (Fast-Track Sec. 233)',
  mode: 'physical',
  section: 'Sec. 233(3)',
  rulesRef: 'Rule 25(5), Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'File RD Confirmation Order (CAA-12) with RoC via Form INC-28 within 30 DAYS of receipt!',
  eventLabel: 'Date of Receipt of RD CAA-12 Order',
  processingNote: 'Non-STP — Regional Director Confirmation Order (15d Deemed Approval Rule)',
  feesNote: '₹0 RD issuance (INC-28 RoC filing fee applies within 30 days).',
  attachmentsList: [
    'Certified RD Confirmation Order in Form CAA-12',
    'INC-28 SRN & Transferor Dissolution Confirmation',
  ],
  extraFields: [
    { key: 'rdOrderRef', label: 'Regional Director Order Ref. No.', type: 'text', required: true, placeholder: 'RD(WR)/Sec.233/2026/104' },
    { key: 'noObj30dExpired', label: 'RoC & OL raised NO objections within 30 days of CAA-11 (2023 Amendment)?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'inc28DueDateNote', label: 'Planned INC-28 Filing Date (≤30d)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 15) },
  ],
  computeSummary: (v, l) => `INC-28 Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | RD Order: ${String(v.rdOrderRef || 'pending')}`,
  steps: [
    'Track 2023 Amendment deemed approval: if RoC/OL send no objection within 30d & RD does not issue CAA-12/CAA-13 within 60d total, scheme is deemed approved!',
    'Obtain certified CAA-12 from Regional Director.',
    'File CAA-12 with RoC via Form INC-28 within 30 days of receipt (both companies!).',
  ],
  errors: [
    { error: 'Forgetting INC-28 after RD CAA-12 order', cause: 'Assuming RD communicates automatically to dissolve Transferor.', fix: 'File Form INC-28 within 30 days so RoC updates master data & fee set-off!' },
    { error: 'Unaware of 2023 Rule 25(5)-(6) deemed confirmation', cause: 'Relying on pre-2023 open-ended clock.', fix: 'Post-June 2023: 60-day total ceiling triggers deemed approval if no RD order/CAA-13 issued!' },
  ],
  examAngle: '2023 Amendment hotspot (Rule 25(5)/(6)): 30d RoC/OL objections → 15d RD CAA-12 (or 60d total → deemed approval if silent)!',
});

export const caa13Schema = makeRestructuringSchema({
  id: 'caa-13',
  code: 'CAA-13',
  title: 'Application by CG / RD to NCLT Against Fast-Track Merger (Sec. 233(5))',
  mode: 'tribunal',
  section: 'Sec. 233(5)',
  rulesRef: 'Rule 25(6), Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 60,
  windowLabel: 'CG / RD MUST apply to NCLT within 60 DAYS of receiving scheme (CAA-11) if RoC/OL object or not in public interest!',
  eventLabel: 'Date RD Received CAA-11 Scheme',
  processingNote: 'Non-STP — RD → NCLT Referral (Converts Sec. 233 into Sec. 232!)',
  feesNote: '₹0 government application (NCLT judicial proceeding).',
  attachmentsList: [
    'Signed Form CAA-13 Application by Regional Director',
    'RoC / Official Liquidator Written Objections & CAA-11 Copy',
  ],
  extraFields: [
    { key: 'objectingAuthority', label: 'Objection Raised By', type: 'dropdown', required: true, defaultValue: 'roc', options: [{ value: 'roc', label: 'Registrar of Companies (RoC)' }, { value: 'ol', label: 'Official Liquidator (OL)' }, { value: 'cg_public', label: 'RD / CG (Public Interest / Creditor Interest)' }] },
    { key: 'applicationDate', label: 'Date CAA-13 Filed with NCLT (≤60d of CAA-11)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 45) },
  ],
  extraValidators: [
    {
      id: 'caa13-60d',
      description: 'Sec. 233(5) gives CG/RD strictly 60 days to apply to NCLT.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.applicationDate || l.referenceDate));
        return gap > 60
          ? { ruleId: 'caa13-60d', severity: 'warning', fieldKey: 'applicationDate', message: `CAA-13 filed ${gap} days after CAA-11 receipt (>60-day statutory cap u/s 233(5) — deemed approval risk u/r 25(6)!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `60d NCLT Referral Limit: ${addDaysIso(String(v.recordDate || l.referenceDate), 60)}`,
  steps: [
    'RD reviews RoC/OL objections received within 30 days of CAA-11.',
    'If scheme not in public interest / creditors’ interest, RD files CAA-13 before NCLT within 60 days of receiving CAA-11.',
    'NCLT may order scheme to be considered under full Sec. 232 procedure!',
  ],
  errors: [
    { error: 'Company trying to file CAA-13 itself', cause: 'Misreading applicant identity.', fix: 'CAA-13 is filed strictly by the Central Government / Regional Director — NOT the company!' },
    { error: 'Missing 60-day statutory bar', cause: 'Delayed RD scrutiny.', fix: 'Beyond 60 days with no order/CAA-13, deemed confirmation applies under 2023 amendment!' },
  ],
  examAngle: 'Exact applicant trap: Who files CAA-13? CG/RD (within 60 days of CAA-11 receipt), requesting NCLT to examine scheme under Sec. 232!',
});

export const caa14Schema = makeRestructuringSchema({
  id: 'caa-14',
  code: 'CAA-14',
  title: 'Notice to Dissenting Shareholders for Acquisition of Shares (Sec. 235(1))',
  mode: 'physical',
  section: 'Sec. 235(1)',
  rulesRef: 'Rule 26, Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 60,
  windowLabel: 'Issue within 2 MONTHS after expiry of 4-month offer period (once ≥90% non-promoter holders approve)!',
  eventLabel: 'Date 4-Month Offer Window Expired',
  processingNote: 'Non-STP — Squeeze-Out Notice (1-Month NCLT Objection Window)',
  feesNote: '₹0 filing fee (served by Transferee on dissenting shareholders).',
  attachmentsList: [
    'Signed Form CAA-14 Notice + Original Scheme Offer Copy',
    'Proof of ≥90% Approval (Excluding Transferee & Nominees)',
  ],
  extraFields: [
    { key: 'independentShareApprovalPct', label: 'Approval by Non-Transferee Shareholders (%) — need ≥90%', type: 'number', required: true, min: 0, max: 100, defaultValue: 93 },
    { key: 'noticeDate', label: 'Date CAA-14 Served on Dissenting Holders', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 30) },
    { key: 'dissentingValueInr', label: 'Aggregate Value of Dissenting Shares (INR)', type: 'amount', required: true, min: 1, defaultValue: 5000000 },
  ],
  extraValidators: [
    {
      id: 'caa14-90pct',
      description: 'Sec. 235(1) mandates ≥90% approval within 4 months excluding shares already held by transferee/nominees.',
      severity: 'error',
      check: (v) =>
        Number(v.independentShareApprovalPct || 0) < 90
          ? { ruleId: 'caa14-90pct', severity: 'error', fieldKey: 'independentShareApprovalPct', message: `Only ${String(v.independentShareApprovalPct)}% approved — Sec. 235(1) mandates ≥90% in value (excluding transferee/nominees/subsidiaries)!` }
          : null,
    },
  ],
  computeSummary: (v, l) => `Approval: ${String(v.independentShareApprovalPct || 0)}% | NCLT objection ends: ${addDaysIso(String(v.noticeDate || l.referenceDate), 30)}`,
  steps: [
    'Confirm ≥90% in value of shares (excluding shares already held by transferee/subsidiary/nominee!) approved within 4 months.',
    'Serve CAA-14 within next 2 months on dissenting shareholders.',
    'Dissenting shareholders get 1 month to apply to NCLT; absent contrary order, transferee pays into separate bank account & registers transfer!',
  ],
  errors: [
    { error: 'Counting transferee’s own existing shareholding in the 90%', cause: 'Miscalculating independent denominator.', fix: 'Sec. 235(1) expressly EXCLUDES shares held at offer date by transferee, subsidiary, or nominee!' },
    { error: 'Holding payout directly instead of separate bank account', cause: 'Ignoring Sec. 235(3).', fix: 'Consideration MUST be deposited in a separate bank account held in trust for dissenting holders!' },
  ],
  examAngle: 'Classic Sec. 235 clocks: 4 months (offer acceptance) → 2 months (CAA-14 notice) → 1 month (dissenting holder NCLT petition)!',
});

export const caa15Schema = makeRestructuringSchema({
  id: 'caa-15',
  code: 'CAA-15',
  title: 'Information Circular Accompanied With Offer to Acquire Shares (Sec. 235(2))',
  mode: 'physical',
  section: 'Sec. 235(2)',
  rulesRef: 'Rule 26A, Companies (CAA) Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'Every offer/circular u/s 235 (or Sec. 236 minority buyout) must be accompanied by CAA-15 — registered with RoC within 30 days!',
  eventLabel: 'Date of Issue of Offer Circular',
  processingNote: 'Non-STP — Minority Acquisition Circular (Valuation & Separate Bank Account)',
  feesNote: '₹0 standalone fee (attached via GNL-2/RoC filing with normal fee).',
  attachmentsList: [
    'Signed Form CAA-15 Information Circular',
    'Registered Valuer Report & Separate Bank Account Confirmation',
  ],
  extraFields: [
    { key: 'offerPricePerShareInr', label: 'Offered Price per Share (INR)', type: 'amount', required: true, min: 1, defaultValue: 250 },
    { key: 'registeredValuerName', label: 'IBBI Registered Valuer Name', type: 'text', required: true, placeholder: 'IBBI/RV/01/2020/12345' },
    { key: 'separateBankConfirmed', label: 'Cash sum kept in separate bank account before issuing circular (Sec. 236(4))?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'caa15-bank',
      description: 'Offer funds must be ring-fenced in a separate bank account.',
      severity: 'error',
      check: (v) =>
        v.separateBankConfirmed
          ? null
          : { ruleId: 'caa15-bank', severity: 'error', fieldKey: 'separateBankConfirmed', message: 'Confirm sufficient cash is placed in a separate bank account to pay minority shareholders u/s 235/236!' },
    },
  ],
  computeSummary: (v) => `Offer: ${formatInr(Number(v.offerPricePerShareInr || 0))}/sh | Bank Escrowed: ${v.separateBankConfirmed ? 'YES' : 'NO'}`,
  steps: [
    'Obtain valuation report from IBBI Registered Valuer under Rule 27 (Sec. 236).',
    'Draft CAA-15 disclosing complete transferee details, shareholding, cash availability & valuation basis.',
    'Register circular with RoC before/upon issue to minority shareholders (disbursement within 60 days u/s 236(5)!).',
  ],
  errors: [
    { error: 'Missing IBBI Registered Valuer report', cause: 'Using informal CA certificate.', fix: 'Sec. 236(2) requires price determined by a Registered Valuer!' },
    { error: 'Delayed payout beyond 60 days', cause: 'Weak escrow setup.', fix: 'Deposit total cash in separate bank account & pay within 60 days u/s 236(5).' },
  ],
  examAngle: 'Pair check: CAA-14 (Dissenting notice u/s 235(1)) + CAA-15 (Information Circular with Registered Valuer & escrow confirmation)!',
});

// ============================================================================
// B. REDUCTION OF SHARE CAPITAL — SEC. 66 (7 forms)
// ============================================================================
export const rsc1Schema = makeRestructuringSchema({
  id: 'rsc-1',
  code: 'RSC-1',
  title: 'Application to NCLT for Confirmation of Reduction of Share Capital (Sec. 66)',
  mode: 'tribunal',
  section: 'Sec. 66(1)',
  rulesRef: 'Rule 2(1), NCLT (Procedure for Reduction of Share Capital) Rules, 2016',
  linkedAssignment: 'pc-1b.3',
  windowDays: 30,
  windowLabel: 'File after passing Special Resolution (MGT-14 within 30d); ZERO deposit/interest default bar applies!',
  eventLabel: 'Date of Special Resolution (Sec. 66)',
  processingNote: 'Non-STP — NCLT Judicial Petition (Sec. 66 Capital Reduction)',
  feesNote: '₹5,000 illustrative NCLT petition fee (NCLT Rules, 2016 Schedule).',
  baseFee: 5000,
  attachmentsList: [
    'Signed Form RSC-1 + Special Resolution & MGT-14 SRN',
    'Auditor Certificate on Sec. 133 AS Compliance + Deposit No-Default Decl. + Creditor List (≤15d old)',
  ],
  extraFields: [
    { key: 'mgt14Srn', label: 'Linked Special Resolution MGT-14 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'MGT-14') },
    { key: 'reductionAmountInr', label: 'Proposed Capital Reduction Amount (INR)', type: 'amount', required: true, min: 1, ledgerPrefill: (l) => Math.round((l.constitution.paidUpCapital || 1000000) * 0.25) },
    { key: 'as133CertAttached', label: 'Auditor Certificate confirming accounting treatment conforms to Sec. 133 AS?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'noDepositDefaultDecl', label: 'Director Decl. + Auditor Cert.: NO default in repayment of deposits or interest?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'rsc1-statutory-locks',
      description: 'Sec. 66(1) Proviso bars capital reduction if deposit default exists; Sec. 66(3) mandates Sec. 133 AS cert.',
      severity: 'error',
      check: (v) =>
        !v.noDepositDefaultDecl
          ? { ruleId: 'rsc1-deposit', severity: 'error', fieldKey: 'noDepositDefaultDecl', message: 'Sec. 66(1) Proviso STRICTLY BARS capital reduction if company is in arrears in repayment of any deposits or interest!' }
          : !v.as133CertAttached
          ? { ruleId: 'rsc1-as133', severity: 'error', fieldKey: 'as133CertAttached', message: 'Sec. 66(3) Proviso forbids NCLT confirmation without Statutory Auditor Certificate confirming Sec. 133 AS compliance!' }
          : null,
    },
  ],
  computeSummary: (v) => `Reduction: ${formatInr(Number(v.reductionAmountInr || 0))} | Deposit Clear: ${v.noDepositDefaultDecl ? 'YES' : 'BARRED!'}`,
  steps: [
    'Confirm NO arrears in deposits/interest (Sec. 66(1) proviso) and pass Special Resolution (file MGT-14 in 30d).',
    'Prepare creditor list (drawn NOT earlier than 15 days before filing!) certified by MD/2 Directors + Auditor.',
    'Attach Auditor Sec. 133 AS Certificate & file RSC-1 before jurisdictional NCLT Bench.',
  ],
  errors: [
    { error: 'Using Sec. 66 when buy-back (Sec. 68) or redemption applies', cause: 'Ignoring Sec. 66(6).', fix: 'Sec. 66 does NOT apply to buy-back u/s 68 — NCLT rejects misrouted petitions!' },
    { error: 'Creditor list older than 15 days on RSC-1 filing date', cause: 'Stale cut-off date.', fix: 'Rule 2(2)(a): List of creditors must be drawn ≤15 days prior to RSC-1!' },
  ],
  examAngle: 'HUGE Sec. 66 sequence: SR (MGT-14) → RSC-1 (+ ≤15d creditor list + Sec. 133 AS cert + no deposit default!) → RSC-2/3 (3m!) → RSC-4 (7d ad) → RSC-5 → RSC-6 → RSC-7!',
});

export const rsc2Schema = makeRestructuringSchema({
  id: 'rsc-2',
  code: 'RSC-2',
  title: 'Notice to Central Government, Registrar & SEBI (Reduction of Capital)',
  mode: 'physical',
  section: 'Sec. 66(2)',
  rulesRef: 'Rule 3(1)(i) & (ii), NCLT Reduction Rules, 2016',
  linkedAssignment: 'pc-1b.3',
  windowDays: 90,
  windowLabel: 'Serve within 15 days of NCLT direction — CG, RoC & SEBI get 3 MONTHS (90 days) to send representations!',
  eventLabel: 'Date RSC-2 Notice Served',
  processingNote: 'Non-STP — 3-Month Regulatory Representation Window',
  feesNote: '₹0 RoC fee (dispatch cost to RD, RoC & SEBI).',
  attachmentsList: ['Signed Form RSC-2 + RSC-1 Application Copy', 'Speed-Post Dispatch Proofs to CG/RD, RoC & SEBI'],
  extraFields: [
    { key: 'isListedEntity', label: 'Company is Listed (SEBI notice MANDATORY)?', type: 'checkbox', defaultValue: false },
    { key: 'dispatchDate', label: 'Date Served (≤15d of NCLT Direction)', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'representationReceived', label: 'Any representation received within 3 months?', type: 'checkbox', defaultValue: false },
  ],
  computeSummary: (v, l) => `3-Mo Window Closes: ${addDaysIso(String(v.dispatchDate || v.recordDate || l.referenceDate), 90)} | SEBI: ${v.isListedEntity ? 'REQUIRED' : 'N/A'}`,
  steps: [
    'Issue RSC-2 within 15 days of NCLT order directing service on CG (RD), RoC & SEBI (if listed).',
    'Allow full 3 months from receipt for representations; if none received, presumed NO objection u/s 66(2)!',
    'Document dispatch proofs inside Affidavit RSC-5.',
  ],
  errors: [
    { error: 'Confusing Sec. 230 (30 days) with Sec. 66 (3 MONTHS)', cause: 'Mixing M&A and capital reduction clocks.', fix: 'CAA-3 = 30 days | RSC-2 = 3 MONTHS!' },
    { error: 'Omitting SEBI notice for listed company', cause: 'Serving only RoC & RD.', fix: 'Sec. 66(2) explicitly mandates SEBI notice for listed companies!' },
  ],
  examAngle: 'Classic comparison trap: Authority notice in Sec. 230 (CAA-3) = 30 days | Authority notice in Sec. 66 (RSC-2) = 3 MONTHS!',
});

export const rsc3Schema = makeRestructuringSchema({
  id: 'rsc-3',
  code: 'RSC-3',
  title: 'Notice to Every Creditor of Reduction of Share Capital (Sec. 66(2))',
  mode: 'physical',
  section: 'Sec. 66(2)',
  rulesRef: 'Rule 3(1)(iii), NCLT Reduction Rules, 2016',
  linkedAssignment: 'pc-1b.3',
  windowDays: 90,
  windowLabel: 'Dispatch individually to every creditor within 15 days of NCLT direction (3-MONTH objection window!).',
  eventLabel: 'Date RSC-3 Sent to Creditors',
  processingNote: 'Non-STP — 3-Month Creditor Objection Window',
  feesNote: '₹0 filing fee (registered post / speed post / courier cost).',
  attachmentsList: ['Signed Form RSC-3 + Certified Creditor List', 'Registered Post / Speed Post Receipts'],
  extraFields: [
    { key: 'totalCreditorsServed', label: 'Total Creditors Served Individual RSC-3 Notice', type: 'number', required: true, min: 0, defaultValue: 18 },
    { key: 'objectionsCount', label: 'Number of Creditor Objections Received', type: 'number', required: true, min: 0, defaultValue: 0 },
    { key: 'totalDebtCoveredInr', label: 'Total Debt Value Covered (INR)', type: 'amount', required: true, min: 0, defaultValue: 25000000 },
  ],
  computeSummary: (v, l) => `Objection window ends: ${addDaysIso(String(v.recordDate || l.referenceDate), 90)} | Objections: ${String(v.objectionsCount || 0)}`,
  steps: [
    'Serve RSC-3 individually to every creditor named in the certified list (even NIL creditors noted in RSC-5!).',
    'Grant 3 months from receipt to lodge any objection before NCLT.',
    'Confirm every objecting creditor is paid, secured, or consented before NCLT passes RSC-6 order!',
  ],
  errors: [
    { error: 'Skipping minor trade creditors', cause: 'Serving only banks/secured lenders.', fix: 'RSC-3 must go to EVERY creditor on the list unless NCLT specifically dispenses!' },
    { error: 'Sending uncertified debt totals', cause: 'Mismatched RSC-1 list vs RSC-3 notice.', fix: 'Ensure amounts match audited books & RSC-1 certified list exactly.' },
  ],
  examAngle: 'Sec. 66(3) rule: NCLT can confirm reduction ONLY once every creditor debt/claim is discharged, determined, secured, or consented!',
});

export const rsc4Schema = makeRestructuringSchema({
  id: 'rsc-4',
  code: 'RSC-4',
  title: 'Publication of Notice of Reduction of Capital in Newspapers',
  mode: 'physical',
  section: 'Sec. 66(2)',
  rulesRef: 'Rule 3(3), NCLT Reduction Rules, 2016',
  linkedAssignment: 'pc-1b.3',
  windowDays: 7,
  windowLabel: 'Publish in English + vernacular newspapers & company website within 7 DAYS of NCLT direction!',
  eventLabel: 'Date of NCLT Direction',
  processingNote: 'Non-STP — Public Newspaper & Website Notice',
  feesNote: '₹0 RoC fee (direct newspaper publication cost).',
  attachmentsList: ['English & Vernacular Full-Page Newspaper Clippings', 'Website Upload Screenshot'],
  extraFields: [
    { key: 'publicationDate', label: 'Actual Newspaper Publication Date (≤7d of order)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 5) },
    { key: 'englishPaper', label: 'English Daily Newspaper', type: 'text', required: true, placeholder: 'Business Standard' },
    { key: 'vernacularPaper', label: 'Vernacular Daily Newspaper', type: 'text', required: true, placeholder: 'Loksatta' },
  ],
  extraValidators: [
    {
      id: 'rsc4-7d',
      description: 'Rule 3(3) mandates publishing RSC-4 within 7 days of Tribunal direction.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.publicationDate || l.referenceDate));
        return gap > 7
          ? { ruleId: 'rsc4-7d', severity: 'warning', fieldKey: 'publicationDate', message: `RSC-4 published ${gap} days after NCLT direction (>7-day Rule 3(3) window!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `7d Publication Deadline: ${addDaysIso(String(v.recordDate || l.referenceDate), 7)}`,
  steps: [
    'Publish RSC-4 in 1 English + 1 vernacular daily circulating in the state of Registered Office within 7 days.',
    'Simultaneously upload notice on company website (if any).',
    'Include clippings and website screenshot inside Affidavit RSC-5.',
  ],
  errors: [
    { error: 'Publishing past 7-day Rule 3(3) deadline', cause: 'Delayed ad booking.', fix: 'Request NCLT condonation or re-publication direction immediately.' },
    { error: 'Missing website publication', cause: 'Printing only in newspapers.', fix: 'Rule 3(3) mandates website upload alongside newspaper ads!' },
  ],
  examAngle: 'Quick recall: RSC-4 newspaper + website ad = 7 days from NCLT direction (Rule 3(3))!',
});

export const rsc5Schema = makeRestructuringSchema({
  id: 'rsc-5',
  code: 'RSC-5',
  title: 'Affidavit Confirming Dispatch & Publication of Notices (Sec. 66)',
  mode: 'tribunal',
  section: 'Sec. 66(2)',
  rulesRef: 'Rule 3(5), NCLT Reduction Rules, 2016',
  linkedAssignment: 'pc-1b.3',
  windowDays: 7,
  windowLabel: 'File Affidavit RSC-5 with NCLT within 7 DAYS from date of completion of dispatch (RSC-2/3) & publication (RSC-4)!',
  eventLabel: 'Date Notices & Ads Completed',
  processingNote: 'Non-STP — Sworn Compliance Affidavit before NCLT',
  feesNote: '₹0 filing fee (notarisation/stamp paper cost applies).',
  attachmentsList: ['Sworn & Notarised Form RSC-5 Affidavit', 'Consolidated Postal Receipts & Newspaper Clippings'],
  extraFields: [
    { key: 'affidavitFilingDate', label: 'Date RSC-5 Filed with NCLT', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 5) },
    { key: 'allReceiptsIndexed', label: 'All RSC-2, RSC-3 postal receipts & RSC-4 clippings annexed & sworn?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'rsc5-indexed',
      description: 'Confirm complete dispatch proofs annexed.',
      severity: 'error',
      check: (v) =>
        v.allReceiptsIndexed
          ? null
          : { ruleId: 'rsc5-indexed', severity: 'error', fieldKey: 'allReceiptsIndexed', message: 'RSC-5 Affidavit must annex postal dispatch receipts for RSC-2/3 and newspaper clippings for RSC-4!' },
    },
  ],
  computeSummary: (v, l) => `7d Filing Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 7)} | Proofs: ${v.allReceiptsIndexed ? 'ATTACHED' : 'MISSING'}`,
  steps: [
    'Compile indexed annexures: RD/RoC/SEBI receipts (RSC-2), creditor receipts (RSC-3), newspaper clippings (RSC-4).',
    'Swear RSC-5 affidavit before Notary / Oath Commissioner.',
    'File with NCLT within 7 days of completion; submit rejoinder to any objections before final RSC-6 hearing.',
  ],
  errors: [
    { error: 'Missing original speed-post tracking delivery proofs', cause: 'Attaching booking slip only.', fix: 'Attach tracking delivery confirmation showing actual receipt date (starts 3-month clock!).' },
    { error: 'Filing un-notarised RSC-5', cause: 'Signing without oath commissioner.', fix: 'Rule 3(5) requires a duly sworn affidavit.' },
  ],
  examAngle: 'RSC-5 bridges the notice phase (RSC-2/3/4) to the final NCLT confirmation order (RSC-6)!',
});

export const rsc6Schema = makeRestructuringSchema({
  id: 'rsc-6',
  code: 'RSC-6',
  title: 'NCLT Order Confirming Reduction of Share Capital & Approved Minute',
  mode: 'tribunal',
  section: 'Sec. 66(3) & (4)',
  rulesRef: 'Rule 6(2), NCLT Reduction Rules, 2016',
  linkedAssignment: 'pc-1b.3',
  windowDays: 30,
  windowLabel: 'Publish order as directed & deliver certified copy + approved minute to RoC via INC-28 within 30 DAYS of receipt!',
  eventLabel: 'Date of Receipt of Certified RSC-6 Order',
  processingNote: 'Non-STP — NCLT Final Confirmation Order & Minute',
  feesNote: '₹0 court issuance (INC-28 RoC filing fee applies within 30 days).',
  attachmentsList: ['Certified True Copy of NCLT Order (Form RSC-6)', 'Approved Minute Showing Altered Share Capital'],
  extraFields: [
    { key: 'postReductionCapitalInr', label: 'Post-Reduction Paid-Up Capital per Minute (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => Math.round((l.constitution.paidUpCapital || 1000000) * 0.75) },
    { key: 'addAndReducedFlag', label: 'NCLT ordered "and reduced" suffix to company name (optional u/s 66)?', type: 'checkbox', defaultValue: false },
    { key: 'inc28FilingDate', label: 'Planned INC-28 Filing Date (≤30d)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 15) },
  ],
  extraValidators: [
    {
      id: 'rsc6-30d',
      description: 'Sec. 66(5) mandates delivering certified order & minute to RoC within 30 days.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.inc28FilingDate || l.referenceDate));
        return gap > 30
          ? { ruleId: 'rsc6-30d', severity: 'warning', fieldKey: 'inc28FilingDate', message: `INC-28 filed ${gap} days after RSC-6 receipt (>30-day Sec. 66(5) limit!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `INC-28 Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | Post-Red. Capital: ${formatInr(Number(v.postReductionCapitalInr || 0))}`,
  steps: [
    'Verify Approved Minute accurately records post-reduction capital, share count, face value & paid-up value.',
    'File certified RSC-6 + Minute inside Form INC-28 with RoC within 30 days of receipt.',
    'Obtain conclusive RoC registration certificate in Form RSC-7!',
  ],
  errors: [
    { error: 'Omitting Approved Minute in INC-28 attachment', cause: 'Attaching only operative order page.', fix: 'Sec. 66(5) mandates filing BOTH certified order AND approved minute!' },
    { error: 'Ignoring Tribunal publication directive u/s 66(4)', cause: 'Forgetting post-order ad.', fix: 'Publish confirmation order in the manner directed by NCLT.' },
  ],
  examAngle: 'Sec. 66(5): Reduction becomes effective ONLY upon registration of Order + Minute by RoC (RSC-7 certificate)!',
});

export const rsc7Schema = makeRestructuringSchema({
  id: 'rsc-7',
  code: 'RSC-7',
  title: 'RoC Certificate of Registration of Reduction Order and Minute (Sec. 66(5))',
  mode: 'physical',
  section: 'Sec. 66(5)',
  rulesRef: 'Rule 6(3), NCLT Reduction Rules, 2016',
  linkedAssignment: 'pc-1b.3',
  windowDays: 0,
  windowLabel: 'Issued by RoC upon registering Form INC-28 carrying RSC-6 Order & Minute — conclusive proof of reduction!',
  eventLabel: 'Date of RSC-7 Certificate',
  processingNote: 'Non-STP — RoC Issued Conclusive Registration Certificate',
  feesNote: '₹0 (RoC-issued upon INC-28 approval).',
  attachmentsList: ['Official Form RSC-7 Certificate PDF', 'Updated MOA Capital Clause & MGT-1 Register Extract'],
  extraFields: [
    { key: 'inc28Srn', label: 'Parent INC-28 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'INC-28') },
    { key: 'updatedPaidUpCapitalInr', label: 'Registered Post-Reduction Paid-Up Capital (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => Math.round((l.constitution.paidUpCapital || 1000000) * 0.75) },
  ],
  computeSummary: (v) => `Capital Reduction EFFECTIVE! INC-28: ${String(v.inc28Srn || 'pending')} | PUC: ${formatInr(Number(v.updatedPaidUpCapitalInr || 0))}`,
  steps: [
    'Save RSC-7 permanently — constitutes conclusive proof of compliance & capital reduction u/s 66(5).',
    'Update Register of Members (MGT-1), Share Certificates (SH-1), and MOA/AOA copies u/s 15.',
    'Record capital reduction accounting entries strictly per Sec. 133 AS Certificate.',
  ],
  errors: [
    { error: 'Passing reduction journal entries before RSC-7', cause: 'Recording at SR or NCLT pronouncement date.', fix: 'Reduction legally takes effect strictly upon RoC registration (RSC-7)!' },
    { error: 'Not updating NSDL/CDSL ISIN corporate action', cause: 'Physical update only.', fix: 'Execute depository corporate action matching approved minute immediately.' },
  ],
  examAngle: 'Conclusive certificate trio in Companies Act: INC-11 (Incorporation) | CHG-2 (Charge) | RSC-7 (Capital Reduction)!',
});

// ============================================================================
// C. MEDIATION & CONCILIATION — SEC. 442 (2 forms)
// ============================================================================
export const mdc1Schema = makeRestructuringSchema({
  id: 'mdc-1',
  code: 'MDC-1',
  title: 'Application for Empanelment as a Mediator or Conciliator (Sec. 442)',
  mode: 'physical',
  section: 'Sec. 442(1)',
  rulesRef: 'Rule 3(2), Companies (Mediation and Conciliation) Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 30,
  windowLabel: 'Submitted to Central Government / Regional Director inviting empanelment on the Mediation & Conciliation Panel.',
  eventLabel: 'Date of Empanelment Application',
  processingNote: 'Non-STP — CG / Regional Director Panel Scrutiny',
  feesNote: '₹0 application fee (submitted physically to CG / Regional Director).',
  attachmentsList: ['Signed Form MDC-1 Application + Experience Proof', 'ICAI / ICSI / ICMAI / Bar Council COP & No-Disciplinary Cert.'],
  extraFields: [
    {
      key: 'qualificationCategory',
      label: 'Eligible Category u/r 4',
      type: 'dropdown',
      required: true,
      defaultValue: 'prof_15yr',
      options: [
        { value: 'prof_15yr', label: 'CA / CS / CMA / Advocate with ≥15 yrs continuous practice' },
        { value: 'retired_judge', label: 'Retired Supreme Court / High Court / District Judge' },
        { value: 'clb_nclt', label: 'Former CLB / NCLT / NCLAT Member or Officer' },
      ],
    },
    { key: 'yearsExperience', label: 'Years of Continuous Practice / Service (min 15 for prof.)', type: 'number', required: true, min: 0, defaultValue: 16 },
    { key: 'noDisciplinaryPending', label: 'Declares NO pending disciplinary proceeding / conviction u/r 5?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'mdc1-exp',
      description: 'Rule 4 requires ≥15 years continuous practice for CA/CS/CMA/Advocate empanelment.',
      severity: 'error',
      check: (v) =>
        v.qualificationCategory === 'prof_15yr' && Number(v.yearsExperience || 0) < 15
          ? { ruleId: 'mdc1-exp', severity: 'error', fieldKey: 'yearsExperience', message: `Only ${String(v.yearsExperience)} years experience — Rule 4(f)/(g) requires minimum 15 YEARS continuous practice for professionals!` }
          : !v.noDisciplinaryPending
          ? { ruleId: 'mdc1-disc', severity: 'error', fieldKey: 'noDisciplinaryPending', message: 'Rule 5 disqualifies applicants with pending disciplinary proceedings or moral turpitude convictions!' }
          : null,
    },
  ],
  computeSummary: (v) => `Cat: ${String(v.qualificationCategory || '').toUpperCase()} | Exp: ${String(v.yearsExperience || 0)} yrs`,
  steps: [
    'Verify Rule 4 eligibility (e.g., ≥15 yrs continuous practice for Advocate/CA/CS/CMA) and zero Rule 5 disqualifications.',
    'Submit MDC-1 with certified practice/COP proofs to Regional Director / Central Government.',
    'Maintain strict independence/impartiality disclosures (Rule 10) upon every panel assignment.',
  ],
  errors: [
    { error: 'Applying with 10 years practice under CA/CS/CMA route', cause: 'Confusing NCLT technical member vs mediator rules.', fix: 'Mediation Panel mandates 15 YEARS continuous practice under Rule 4!' },
    { error: 'Ignoring Rule 5 disqualification', cause: 'Omitting pending Bar/ICAI enquiry.', fix: 'Full disclosure required; conviction involving moral turpitude permanently bars empanelment.' },
  ],
  examAngle: 'Sec. 442 Rule 4: CA/CS/CMA/Advocate need ≥15 years continuous practice to join Mediation & Conciliation Panel!',
});

export const mdc2Schema = makeRestructuringSchema({
  id: 'mdc-2',
  code: 'MDC-2',
  title: 'Application to Refer Pending Proceeding to Mediation / Conciliation (Sec. 442(2))',
  mode: 'tribunal',
  section: 'Sec. 442(2)',
  rulesRef: 'Rule 6, Companies (Mediation and Conciliation) Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 90,
  windowLabel: 'Mediation MUST be disposed within 3 MONTHS from appointment of Mediator (Sec. 442(4)); file objections within 20 days of report!',
  eventLabel: 'Date Proceeding Referred to Mediation',
  processingNote: 'Non-STP — CG / NCLT / NCLAT Mediation Referral (3-Month Disposal Clock)',
  feesNote: '₹1,000 illustrative application fee (Sec. 442 Rules Schedule).',
  baseFee: 1000,
  attachmentsList: [
    'Signed Form MDC-2 Application + Pending Case Details',
    'Joint Consent of Parties / Draft Settlement Terms Outline',
  ],
  extraFields: [
    { key: 'pendingForum', label: 'Forum Where Proceeding Is Pending', type: 'dropdown', required: true, defaultValue: 'nclt', options: [{ value: 'nclt', label: 'NCLT' }, { value: 'nclat', label: 'NCLAT' }, { value: 'cg', label: 'Central Government (RD/MCA)' }] },
    { key: 'caseReferenceNo', label: 'Pending Proceeding / Appeal Case No.', type: 'text', required: true, placeholder: 'C.P. 112/MB/2026 (Sec. 241–242)' },
    { key: 'nonCompoundableCheck', label: 'Confirmed matter is NOT prohibited u/r 30 (fraud, prosecution, Sec. 206–212 investigation)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'mdc2-rule30',
      description: 'Rule 30 excludes serious fraud, SFIO investigations, and prosecution matters from mediation.',
      severity: 'error',
      check: (v) =>
        v.nonCompoundableCheck
          ? null
          : { ruleId: 'mdc2-rule30', severity: 'error', fieldKey: 'nonCompoundableCheck', message: 'Rule 30 BARS mediation for inspection/investigation (Sec. 206–212), serious fraud, or criminal prosecution proceedings!' },
    },
  ],
  computeSummary: (v, l) => `3-Mo Mediation Ends: ${addDaysIso(String(v.recordDate || l.referenceDate), 90)} | Forum: ${String(v.pendingForum || '').toUpperCase()}`,
  steps: [
    'Confirm matter is NOT barred under Rule 30 (e.g., Sec. 241–242 oppression disputes qualify; SFIO/criminal fraud does NOT!).',
    'File MDC-2 before CG / NCLT / NCLAT (or authority may refer suo motu u/s 442(3)).',
    'Complete mediation within 3 months u/s 442(4) (parties may file objections to report within 20 days u/s 442(6)!).',
  ],
  errors: [
    { error: 'Referring SFIO investigation / Sec. 447 fraud to mediation', cause: 'Ignoring Rule 30 exclusions.', fix: 'Rule 30 strictly excludes prosecution, fraud & Sec. 206–212 investigation cases!' },
    { error: 'Forgetting 20-day objection window u/s 442(6)', cause: 'Assuming mediation report is unchallengeable.', fix: 'Any aggrieved party may file objections within 20 days of receiving the recommendation!' },
  ],
  examAngle: 'Sec. 442 exact numbers: 3 months to dispose (442(4)) | 20 days for objections (442(6)) | 15 yrs practice (MDC-1 Rule 4) | Rule 30 excludes fraud/prosecution!',
});

export const RESTRUCTURING_CAA_RSC_MDC_SCHEMAS: Record<string, FormSchema> = {
  // CAA — Sec. 230–236 (14 forms; CAA-2 already built!)
  'caa-1': caa1Schema,
  'caa-3': caa3Schema,
  'caa-4': caa4Schema,
  'caa-5': caa5Schema,
  'caa-6': caa6Schema,
  'caa-7': caa7Schema,
  'caa-8': caa8Schema,
  'caa-9': caa9Schema,
  'caa-10': caa10Schema,
  'caa-11': caa11Schema,
  'caa-12': caa12Schema,
  'caa-13': caa13Schema,
  'caa-14': caa14Schema,
  'caa-15': caa15Schema,
  // RSC — Sec. 66 (7 forms)
  'rsc-1': rsc1Schema,
  'rsc-2': rsc2Schema,
  'rsc-3': rsc3Schema,
  'rsc-4': rsc4Schema,
  'rsc-5': rsc5Schema,
  'rsc-6': rsc6Schema,
  'rsc-7': rsc7Schema,
  // MDC — Sec. 442 (2 forms)
  'mdc-1': mdc1Schema,
  'mdc-2': mdc2Schema,
};
