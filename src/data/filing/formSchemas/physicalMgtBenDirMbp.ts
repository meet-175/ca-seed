import type { CompanyLedger } from '../../../types/corp/companyLedger';
import type {
  FormCategory,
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
const DIN_PATTERN = '^(?:[0-9]{7}|[0-9]{8}|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16})$';
const DIN_MSG = 'Enter a 7-digit dummy DIN (e.g., 0012345). Sample IDs are 1 digit short for privacy.';

function formatInr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

function getLatestSrn(ledger: CompanyLedger, prefix: string): string {
  const m = [...ledger.filings]
    .reverse()
    .find((f) => f.form.toUpperCase().startsWith(prefix.toUpperCase()) && Boolean(f.srn));
  return m?.srn || '';
}

type PhysicalKind = 'physical' | 'register' | 'certificate' | 'notice' | 'report';

interface PhysicalSpec {
  id: string;
  code: string;
  title: string;
  kind: PhysicalKind;
  category: FormCategory;
  section: string;
  rulesRef: string;
  effectiveFrom?: string;
  linkedAssignment: string;
  windowDays: number;
  windowLabel: string;
  eventLabel: string;
  custodyRule: string;
  inspectionRight: string;
  feesNote: string;
  fixedFee?: number;
  attachmentsList: string[];
  extraFields: FormField[];
  extraValidators?: FormValidator[];
  computeSummary: (v: Record<string, unknown>, l: CompanyLedger) => string;
  steps: string[];
  errors: { error: string; cause: string; fix: string }[];
  examAngle: string;
}

function makePhysicalSchema(spec: PhysicalSpec): FormSchema {
  const verifyNote = `VERIFY — ${spec.feesNote} (${spec.kind.toUpperCase()} · Custody: ${spec.custodyRule}).`;
  const kindLabel =
    spec.kind === 'register'
      ? 'Statutory Register'
      : spec.kind === 'certificate'
      ? 'RoC / Statutory Certificate'
      : spec.kind === 'notice'
      ? 'Statutory / Gazette Notice'
      : spec.kind === 'report'
      ? 'Statutory / Audit Report'
      : 'Physical Statutory Form';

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
      label: 'Company Legal Name',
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
      key: 'custodyLocation',
      label: 'Custody Location & Retention Rule',
      type: 'text',
      required: true,
      defaultValue: `Registered Office — ${spec.custodyRule}`,
    },
    {
      key: 'auditTrailNote',
      label: 'Audit / Inspection Verification Remarks',
      type: 'textarea',
      required: true,
      placeholder: `${spec.inspectionRight} Document signatory authority, serial numbering, and board minute cross-ref.`,
    },
    {
      key: 'complianceSummary',
      label: `${kindLabel} Statutory Check & Custody Summary`,
      type: 'computed',
      readOnly: true,
      compute: (v, l) => `${spec.computeSummary(v, l)} | Custody: ${spec.custodyRule}`,
    },
  ];

  const defaultValidator: FormValidator = {
    id: `${spec.id}-audit-confirm`,
    description: `Verify ${spec.code} record/custody remarks and statutory particulars.`,
    severity: 'warning',
    check: (v) =>
      String(v.auditTrailNote || '').trim().length < 10
        ? {
            ruleId: `${spec.id}-audit-confirm`,
            severity: 'warning',
            fieldKey: 'auditTrailNote',
            message: `Document custody, inspection, and verification remarks (≥10 chars) for ${spec.code}.`,
          }
        : null,
  };

  return {
    formId: spec.id,
    formCode: spec.code,
    title: spec.title,
    category: spec.category,
    section: spec.section,
    rulesRef: spec.rulesRef,
    effectiveFrom: spec.effectiveFrom || '2014-04-01',
    status: 'VERIFIED',
    verifyNote,
    version: 'V3.2',
    defaultLinkedAssignment: spec.linkedAssignment,
    clearsFlagTypes: ['form_due_notification'],
    companyDetailFields: stdCompanyDetails(),
    dueDateRule: makeWindowDueDateRule({
      summary: `${spec.windowLabel} | Custody: ${spec.custodyRule} | Inspection: ${spec.inspectionRight}`,
      daysFromEvent: spec.windowDays,
      source: 'RULE',
      eventLabel: spec.eventLabel,
      dateFieldKey: 'recordDate',
      note: `${kindLabel} — ${spec.inspectionRight}`,
    }),
    sections: [
      {
        id: `${spec.id}-part-a`,
        title: `Part A — ${kindLabel} Particulars & Statutory Columns`,
        fields: [...baseFields, ...spec.extraFields.slice(0, Math.ceil(spec.extraFields.length / 2))],
      },
      {
        id: `${spec.id}-part-b`,
        title: `Part B — Verification, Custody & Inspection Rights`,
        fields: [...spec.extraFields.slice(Math.ceil(spec.extraFields.length / 2)), ...governanceFields],
      },
    ],
    attachments: spec.attachmentsList.slice(0, 2).map((label, idx) => ({
      id: `${spec.id}-att-${idx + 1}`,
      label,
      description: `Statutory supporting record for ${spec.code} (${kindLabel}).`,
      required: true,
      ledgerSource: idx === 0 ? 'resolutions' : 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 10 MB',
      sampleDocumentLabel: `${spec.code.replace(/[^A-Za-z0-9]/g, '_')}_Doc_${idx + 1}.pdf`,
    })),
    validators: [...(spec.extraValidators || []), defaultValidator],
    guide: makeGuide({
      formId: spec.id,
      code: spec.code,
      legalBasis: `${spec.section} read with ${spec.rulesRef}.`,
      whenRequired: `${spec.title} (${kindLabel}). ${spec.windowLabel}`,
      dueDate: spec.windowLabel,
      feesNote: `${spec.feesNote} Inspection: ${spec.inspectionRight}. Custody: ${spec.custodyRule}.`,
      attachments: spec.attachmentsList,
      steps: [
        `Processing Type: ${kindLabel} (Physical / Internal / Issued Record — not a standalone STP e-form).`,
        ...spec.steps,
      ],
      errors: spec.errors,
      examAngle: spec.examAngle,
      effectiveFrom: spec.effectiveFrom || '2014-04-01',
      status: 'VERIFIED',
      verifyNote,
    }),
    computeFee: (): FormFeeComputation => ({
      baseFee: spec.fixedFee || 0,
      additionalFee: 0,
      totalFee: spec.fixedFee || 0,
      displayLabel: spec.fixedFee
        ? `${formatInr(spec.fixedFee)} (${kindLabel} · Stamp / Statutory Estimate)`
        : `₹0 (${kindLabel} · Internal / RoC Issued / Notice)`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: false,
      daysDelayed: 0,
    }),
    filingPurpose: () => `${spec.code} — ${spec.title} (${kindLabel})`,
  };
}

// ============================================================================
// A. MEETINGS & SIGNIFICANT BENEFICIAL OWNERS (8 forms)
// ============================================================================
export const mgt1Schema = makePhysicalSchema({
  id: 'mgt-1',
  code: 'MGT-1',
  title: 'Register of Members (Equity & Preference Shareholders)',
  kind: 'register',
  category: 'Meetings',
  section: 'Sec. 88(1)(a)',
  rulesRef: 'Rule 3 & Rule 5, Companies (Management and Administration) Rules, 2014',
  linkedAssignment: 'pc-4.1',
  windowDays: 7,
  windowLabel: 'Enter particulars within 7 DAYS of Board/Committee approval of allotment or transfer.',
  eventLabel: 'Date of Allotment / Transfer Approval',
  custodyRule: 'PERMANENT (in custody of CS or Board-authorised person; may shift by SR)',
  inspectionRight: 'Members / Debenture holders: FREE (min 2 hrs/day). Outsiders: Max ₹50/inspection; copies ₹10/page within 7 days.',
  feesNote: '₹0 (internal statutory register maintained at Registered Office).',
  attachmentsList: ['Authenticated MGT-1 Folio Extract (with Index if ≥50 members)', 'Board Resolution Approving Allotment / SH-4 Transfer'],
  extraFields: [
    { key: 'totalMembers', label: 'Total Members in Register (Index mandatory if ≥50)', type: 'number', required: true, min: 1, defaultValue: 2 },
    { key: 'entryDate', label: 'Date Entry Made in MGT-1', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'keptAtRo', label: 'Kept at Registered Office (or alternate place approved by SR u/s 94(1))?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'authByCsOrDir', label: 'Entries authenticated by CS or authorised person u/r 8?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'mgt1-7d',
      description: 'Rule 5(1) mandates entries in MGT-1 within 7 days of approval.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.entryDate || l.referenceDate));
        return gap > 7
          ? { ruleId: 'mgt1-7d', severity: 'warning', fieldKey: 'entryDate', message: `Entry delayed ${gap} days after Board approval (>7-day Rule 5(1) limit!).` }
          : null;
      },
    },
  ],
  computeSummary: (v) => `Members: ${String(v.totalMembers || 0)} | Index Req.: ${Number(v.totalMembers || 0) >= 50 ? 'YES (≥50)' : 'NO (<50)'}`,
  steps: [
    'Maintain member folio, distinctive numbers, PAN, email, nomination (SH-13), lien & pledge particulars.',
    'Prepare separate alphabetical Index of Names if total members ≥50 (Rule 6).',
    'Preserve PERMANENTLY; allow free inspection to members & max ₹50 to outsiders u/s 94(2).',
  ],
  errors: [
    { error: 'Destroying MGT-1 after 8 years', cause: 'Confusing with annual returns (MGT-7).', fix: 'Rule 15(1): MGT-1 is preserved PERMANENTLY; MGT-7 & copies kept 8 years.' },
    { error: 'Shifting register outside RO without Special Resolution', cause: 'Moving records to consultant office casually.', fix: 'Sec. 94(1) allows another city place with >1/10th members ONLY via SR + advance MGT-14!' },
  ],
  examAngle: 'Classic Sec. 88/94 distinction: MGT-1 = PERMANENT (₹50 outsider fee) | MGT-7 = 8 years | Index mandatory ≥50 members | Penalty u/s 88(5): ₹3L co. + ₹50k officer!',
});

export const mgt2Schema = makePhysicalSchema({
  id: 'mgt-2',
  code: 'MGT-2',
  title: 'Register of Debenture Holders and Other Security Holders',
  kind: 'register',
  category: 'Meetings',
  section: 'Sec. 88(1)(b) & (c)',
  rulesRef: 'Rule 4 & Rule 5, Companies (Management and Administration) Rules, 2014',
  linkedAssignment: 'pc-4.1',
  windowDays: 7,
  windowLabel: 'Enter particulars within 7 DAYS of Board approval of allotment / transfer of debentures or other securities.',
  eventLabel: 'Date of Allotment / Transfer Approval',
  custodyRule: '8 YEARS from date of redemption of debentures / securities (Rule 15(2))',
  inspectionRight: 'Members / Debenture holders: FREE. Outsiders: Max ₹50/inspection; copy ₹10/page within 7 days.',
  feesNote: '₹0 (internal statutory register maintained separately for each security class).',
  attachmentsList: ['Signed Form MGT-2 Extract', 'Debenture Allotment / Redemption Board Resolution'],
  extraFields: [
    {
      key: 'securityClass',
      label: 'Security Class',
      type: 'dropdown',
      required: true,
      defaultValue: 'ncd_secured',
      options: [
        { value: 'ncd_secured', label: 'Secured Non-Convertible Debentures' },
        { value: 'ccd', label: 'Compulsorily Convertible Debentures' },
        { value: 'other_sec', label: 'Other Securities (Sec. 88(1)(c))' },
      ],
    },
    { key: 'totalHolders', label: 'Number of Security Holders (Index if ≥50)', type: 'number', required: true, min: 1, defaultValue: 5 },
    { key: 'entryDate', label: 'Date Entered in MGT-2', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'redemptionDate', label: 'Scheduled Redemption Date (starts 8-yr clock)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 365) },
  ],
  extraValidators: [
    {
      id: 'mgt2-7d',
      description: 'Entries in MGT-2 must be recorded within 7 days.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.entryDate || l.referenceDate));
        return gap > 7
          ? { ruleId: 'mgt2-7d', severity: 'warning', fieldKey: 'entryDate', message: `MGT-2 entry delayed ${gap} days (>7-day Rule 5(1) limit!).` }
          : null;
      },
    },
  ],
  computeSummary: (v) => `Class: ${String(v.securityClass || '').toUpperCase()} | Keep 8 yrs post ${String(v.redemptionDate || 'redemption')}`,
  steps: [
    'Maintain separate register for each class of debentures or other securities.',
    'Record folio, certificate/demat details, coupon rate, nomination (SH-13/14) & charge/trust deed link (SH-12).',
    'Preserve for 8 years from the date of full redemption of the respective securities.',
  ],
  errors: [
    { error: 'Confusing MGT-1 (permanent) vs MGT-2 (8 yrs post-redemption)', cause: 'Treating all Sec. 88 registers identically.', fix: 'Rule 15: MGT-1 = PERMANENT; MGT-2 = 8 years from redemption date!' },
    { error: 'Ignoring demat depository records u/s 88(3)', cause: 'Duplicating stale physical entries for demat debentures.', fix: 'Depository Beneficial Owner records are deemed the register u/s 88(3).' },
  ],
  examAngle: 'Retention comparison: MGT-1 (Permanent) vs MGT-2 (8 yrs after redemption) vs Foreign Register copy (Permanent for MGT-1 / 8 yrs for MGT-2).',
});

export const mgt3Schema = makePhysicalSchema({
  id: 'mgt-3',
  code: 'MGT-3',
  title: 'Notice of Situation or Change of Situation / Discontinuance of Foreign Register',
  kind: 'physical',
  category: 'Meetings',
  section: 'Sec. 88(4)',
  rulesRef: 'Rule 7(2), Companies (Management and Administration) Rules, 2014',
  linkedAssignment: 'pc-4.1',
  windowDays: 30,
  windowLabel: 'File with RoC within 30 DAYS of opening, changing situation, or discontinuing Foreign Register.',
  eventLabel: 'Date of Opening / Change / Discontinuance',
  custodyRule: '8 years minimum (attached via GNL-2; duplicate kept permanently at RO for members)',
  inspectionRight: 'Public filing record on MCA; foreign register open to inspection like principal register',
  feesNote: '₹0 standalone physical template (uploaded as attachment to Form GNL-2 with filing fee).',
  attachmentsList: ['Signed Form MGT-3 Notice', 'AOA Authorisation Extract & GNL-2 SRN'],
  extraFields: [
    {
      key: 'noticeAction',
      label: 'Action Reported',
      type: 'dropdown',
      required: true,
      defaultValue: 'opening',
      options: [
        { value: 'opening', label: 'Opening of Foreign Register' },
        { value: 'change', label: 'Change of Situation / Address' },
        { value: 'discontinuance', label: 'Discontinuance of Foreign Register' },
      ],
    },
    { key: 'countryAndAddress', label: 'Overseas Country & Register Address', type: 'text', required: true, placeholder: 'London, United Kingdom — 10 Bishopsgate' },
    { key: 'filingDate', label: 'Planned Filing Date (via GNL-2)', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'aoaAuthorises', label: 'Articles of Association (AOA) explicitly authorise Foreign Register?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'mgt3-aoa',
      description: 'Foreign Register requires AOA authorisation u/s 88(4).',
      severity: 'error',
      check: (v) =>
        v.aoaAuthorises
          ? null
          : { ruleId: 'mgt3-aoa', severity: 'error', fieldKey: 'aoaAuthorises', message: 'Sec. 88(4) allows keeping a Foreign Register ONLY if expressly authorised by the Articles (AOA)!' },
    },
    {
      id: 'mgt3-30d',
      description: 'MGT-3 must be filed within 30 days.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.filingDate || l.referenceDate));
        return gap > 30
          ? { ruleId: 'mgt3-30d', severity: 'warning', fieldKey: 'filingDate', message: `MGT-3 filing gap is ${gap} days (>30-day Rule 7(2) deadline!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `Action: ${String(v.noticeAction || '').toUpperCase()} | Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)}`,
  steps: [
    'Confirm AOA expressly permits maintaining a Foreign Register for members/security holders resident outside India.',
    'Prepare MGT-3 and attach to Form GNL-2 within 30 days of opening, shifting, or discontinuing.',
    'Transmit entries made in Foreign Register to India RO within 15 days (Rule 7(4)) to update duplicate register!',
  ],
  errors: [
    { error: 'Missing 15-day transmission rule to Indian RO', cause: 'Keeping overseas register isolated from India.', fix: 'Rule 7(4): Every entry made abroad must be sent to RO in India within 15 days!' },
    { error: 'Opening Foreign Register without AOA clause', cause: 'Relying solely on Board resolution.', fix: 'Amend AOA first u/s 14 if no enabling clause exists.' },
  ],
  examAngle: 'Two clocks in Rule 7: MGT-3 to RoC = 30 days (via GNL-2) | Overseas entry → India RO duplicate = 15 days!',
});

export const mgt12Schema = makePhysicalSchema({
  id: 'mgt-12',
  code: 'MGT-12',
  title: 'Polling Paper (Poll at General Meeting u/s 109)',
  kind: 'physical',
  category: 'Meetings',
  section: 'Sec. 109',
  rulesRef: 'Rule 21(1)(c), Companies (Management and Administration) Rules, 2014',
  linkedAssignment: 'pc-4.1',
  windowDays: 0,
  windowLabel: 'Distributed at the General Meeting immediately after valid poll demand u/s 109.',
  eventLabel: 'Date of General Meeting Poll',
  custodyRule: '8 years minimum (sealed ballot papers in scrutinizer/CS custody until minutes signed & dispute ends)',
  inspectionRight: 'Locked ballot box sealed in presence of members/proxies; not public during counting',
  feesNote: '₹0 (internal meeting instrument prepared per resolution).',
  attachmentsList: ['Sample Serially Numbered Form MGT-12', 'Poll Demand Record & Scrutinizer Seal Sheet'],
  extraFields: [
    { key: 'meetingType', label: 'General Meeting Type', type: 'dropdown', required: true, defaultValue: 'agm', options: [{ value: 'agm', label: 'AGM' }, { value: 'egm', label: 'EGM' }, { value: 'class', label: 'Class Meeting' }] },
    { key: 'ballotsIssued', label: 'Total Serially Numbered Polling Papers Issued', type: 'number', required: true, min: 1, defaultValue: 25 },
    { key: 'seriallyNumbered', label: 'Polling papers serially numbered & stamped with company details?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'emptyBoxShown', label: 'Empty locked ballot box shown to members/proxies before sealing u/r 21(1)(b)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'mgt12-serial',
      description: 'Polling papers must be serially numbered and box sealed.',
      severity: 'error',
      check: (v) =>
        v.seriallyNumbered && v.emptyBoxShown
          ? null
          : { ruleId: 'mgt12-serial', severity: 'error', fieldKey: 'seriallyNumbered', message: 'Rule 21(1) mandates serially numbered MGT-12 ballots and an empty locked box shown before sealing!' },
    },
  ],
  computeSummary: (v) => `Ballots Issued: ${String(v.ballotsIssued || 0)} | Box Sealed: ${v.emptyBoxShown ? 'YES' : 'MISSING'}`,
  steps: [
    'Verify valid poll demand u/s 109 (1/10th voting power OR shares paid-up ≥₹5L).',
    'Print serially numbered MGT-12 with Member/Proxy name, Folio/DP ID, Shares, Assent/Dissent columns.',
    'Seal ballot box in presence of 2 witnesses (non-employees) and hand to Scrutinizer for MGT-13 report.',
  ],
  errors: [
    { error: 'Allowing voting on poll for shares with unpaid calls', cause: 'Ignoring Sec. 106/AOA restriction.', fix: 'Exclude shares with calls in arrears before issuing MGT-12 vote weight!' },
    { error: 'Using company employees as witnesses to open ballot box', cause: 'Convenience at venue.', fix: 'Rule 21(1)(f): Box MUST be opened in presence of 2 witnesses NOT in employment of company!' },
  ],
  examAngle: 'Poll sequence: Sec. 109 valid demand (48 hrs to complete!) → MGT-12 ballots → 2 non-employee witnesses → MGT-13 (7 days).',
});

export const mgt13Schema = makePhysicalSchema({
  id: 'mgt-13',
  code: 'MGT-13',
  title: "Report of Scrutinizer on Poll to Chairman",
  kind: 'report',
  category: 'Meetings',
  section: 'Sec. 109(5)',
  rulesRef: 'Rule 21(2), Companies (Management and Administration) Rules, 2014',
  linkedAssignment: 'pc-4.1',
  windowDays: 7,
  windowLabel: 'Submit signed Scrutinizer Report in Form MGT-13 to Chairman within 7 DAYS from date poll is taken.',
  eventLabel: 'Date Poll Was Taken',
  custodyRule: '8 years minimum (attached to GM minutes file)',
  inspectionRight: 'Enclosed with minutes; result declared on company website & stock exchanges (if listed)',
  feesNote: '₹0 RoC filing fee (internal report submitted to Chairman; Scrutinizer professional fee private).',
  attachmentsList: ['Signed Form MGT-13 Scrutinizer Report (with UDIN)', 'Poll Papers Reconciliation Sheet & Invalid Votes Log'],
  extraFields: [
    { key: 'scrutinizerName', label: 'Scrutinizer Name (Independent PCS / PCA / Advocate)', type: 'text', required: true, placeholder: 'CS Priya Nair, FCS 10421' },
    { key: 'reportDate', label: 'Date MGT-13 Submitted to Chairman', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 2) },
    { key: 'votesInFavour', label: 'Valid Votes Cast IN FAVOUR', type: 'number', required: true, min: 0, defaultValue: 85000 },
    { key: 'votesAgainst', label: 'Valid Votes Cast AGAINST', type: 'number', required: true, min: 0, defaultValue: 15000 },
  ],
  extraValidators: [
    {
      id: 'mgt13-7d',
      description: 'MGT-13 must be submitted within 7 days of poll.',
      severity: 'error',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.reportDate || l.referenceDate));
        return gap > 7
          ? { ruleId: 'mgt13-7d', severity: 'error', fieldKey: 'reportDate', message: `MGT-13 submitted ${gap} days after poll (>7-day mandatory Rule 21(2) ceiling!).` }
          : null;
      },
    },
  ],
  computeSummary: (v) => {
    const f = Number(v.votesInFavour || 0);
    const a = Number(v.votesAgainst || 0);
    const pct = f + a > 0 ? ((f / (f + a)) * 100).toFixed(1) : '0.0';
    return `Favour: ${pct}% (${f}/${f + a}) | ${Number(pct) >= 75 ? 'SR & OR PASS' : Number(pct) > 50 ? 'OR PASS / SR FAIL' : 'DEFEATED'}`;
  },
  steps: [
    'Count valid votes (excluding invalid/double/unpaid-call ballots) and record dissent separately.',
    'Prepare MGT-13 in prescribed format signed by Scrutinizer & counter-signed by Chairman (or authorised person).',
    'Submit to Chairman within 7 days & keep MGT-12 ballots in safe custody until minutes are signed.',
  ],
  errors: [
    { error: 'Confusing MGT-13 (7 days poll) with listed Reg. 44(3) (2 working days)', cause: 'Applying Companies Act timeline to listed companies.', fix: 'Listed entities must disclose voting results to exchanges within 2 working days under SEBI LODR!' },
    { error: 'Counting abstained / invalid votes inside denominator', cause: 'Distorting 3× Special Resolution test.', fix: 'Sec. 114 compares votes IN FAVOUR vs votes AGAINST (excluding invalid/abstentions).' },
  ],
  examAngle: 'MGT-13 (7d physical report u/s 109) + counter-signed by Chairman; listed companies also disclose Reg. 44(3) results within 2 working days!',
});

export const ben1Schema = makePhysicalSchema({
  id: 'ben-1',
  code: 'BEN-1',
  title: 'Declaration by Significant Beneficial Owner (SBO) to Company',
  kind: 'physical',
  category: 'Meetings',
  section: 'Sec. 90(1)',
  rulesRef: 'Rule 3, Companies (Significant Beneficial Owners) Rules, 2018',
  effectiveFrom: '2018-06-14',
  linkedAssignment: 'pc-4.1',
  windowDays: 30,
  windowLabel: 'Submit to Company within 30 DAYS of acquiring or changing Significant Beneficial Ownership (≥10% indirect).',
  eventLabel: 'Date of Acquiring / Change in SBO Interest',
  custodyRule: '8 years minimum (permanent recommended with BEN-3 register & BEN-2 SRN)',
  inspectionRight: 'Internal declaration retained by Company; drives BEN-2 RoC filing within 30 days of receipt',
  feesNote: '₹0 (physical declaration delivered by individual SBO to Company).',
  attachmentsList: ['Signed Form BEN-1 Declaration (Individual SBO)', 'Chain of Corporate / Trust Holding Chart'],
  extraFields: [
    { key: 'sboName', label: 'Individual SBO Full Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Promoter Individual' },
    { key: 'indirectHoldingPct', label: 'Combined Direct + Indirect Shares / Voting Rights (%)', type: 'number', required: true, min: 0, max: 100, defaultValue: 25 },
    { key: 'declarationDate', label: 'Date BEN-1 Received by Company', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'hasIndirectHolding', label: 'Holds at least PARTLY INDIRECTLY (via body corp / HUF / trust / partnership)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'ben1-threshold',
      description: 'SBO requires ≥10% holding with at least some indirect holding.',
      severity: 'error',
      check: (v) =>
        Number(v.indirectHoldingPct || 0) >= 10 && Boolean(v.hasIndirectHolding)
          ? null
          : { ruleId: 'ben1-threshold', severity: 'error', fieldKey: 'indirectHoldingPct', message: 'SBO u/r 2(1)(h) requires ≥10% shares/VR/dividend OR significant influence WITH at least some indirect holding!' },
    },
    {
      id: 'ben1-30d',
      description: 'BEN-1 due within 30 days of acquiring/changing SBO.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.declarationDate || l.referenceDate));
        return gap > 30
          ? { ruleId: 'ben1-30d', severity: 'warning', fieldKey: 'declarationDate', message: `BEN-1 submitted ${gap} days after acquisition/change (>30-day Rule 3 limit!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `BEN-2 due to RoC: ${addDaysIso(String(v.declarationDate || l.referenceDate), 30)} | Holding: ${String(v.indirectHoldingPct || 0)}%`,
  steps: [
    'Verify indirect holding threshold (≥10% shares/VR/dividend via company/HUF/trust/firm — pure direct holding is NOT SBO!).',
    'Receive signed BEN-1 within 30 days of acquisition or change.',
    'Trigger Form BEN-2 filing with RoC within 30 days of RECEIVING BEN-1, and update BEN-3 register!',
  ],
  errors: [
    { error: 'Filing BEN-1 for a 100% direct individual shareholder', cause: 'Misreading SBO definition.', fix: 'Rule 2(1)(h): Individual holding 100% DIRECTLY in own name is NOT an SBO — indirect holding is mandatory!' },
    { error: 'Missing downstream BEN-2 clock', cause: 'Filing BEN-1 in drawer only.', fix: 'Company MUST file BEN-2 with RoC within 30 days of receiving BEN-1 u/s 90(4).' },
  ],
  examAngle: 'Two-step SBO chain: Individual → BEN-1 (30d of acquisition) → Company files BEN-2 (30d of receipt) → BEN-3 register! Penalty u/s 90(10): ₹50k + ₹1k/day.',
});

export const ben3Schema = makePhysicalSchema({
  id: 'ben-3',
  code: 'BEN-3',
  title: 'Register of Significant Beneficial Owners',
  kind: 'register',
  category: 'Meetings',
  section: 'Sec. 90(2)',
  rulesRef: 'Rule 5, Companies (Significant Beneficial Owners) Rules, 2018',
  effectiveFrom: '2018-06-14',
  linkedAssignment: 'pc-4.1',
  windowDays: 7,
  windowLabel: 'Update forthwith upon receiving BEN-1 declaration or change in SBO particulars.',
  eventLabel: 'Date of Latest BEN-3 Update',
  custodyRule: 'PERMANENT (kept at Registered Office)',
  inspectionRight: 'Members: FREE during business hours (min 2 hrs/day). Rule 5(2): copies ₹50/page within 7 days (outsiders NOT listed free!).',
  feesNote: '₹0 (internal statutory register maintained at Registered Office).',
  attachmentsList: ['Authenticated BEN-3 Register Extract', 'Underlying BEN-1 Declarations & BEN-2 SRN'],
  extraFields: [
    { key: 'sboCount', label: 'Active SBOs Recorded in BEN-3', type: 'number', required: true, min: 0, defaultValue: 1 },
    { key: 'ben2Srn', label: 'Linked Form BEN-2 SRN', type: 'text', pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'BEN-2') },
    { key: 'openToMembersOnly', label: 'Confirmed inspection restricted to members u/s 90(3) (not public outsiders)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Active SBOs: ${String(v.sboCount || 0)} | BEN-2: ${String(v.ben2Srn || 'pending')}`,
  steps: [
    'Record SBO name, address, DOB, nationality, PAN/passport, nature & date of acquiring significant beneficial interest.',
    'Cross-reference every entry to received BEN-1 and filed BEN-2 SRN.',
    'Allow inspection by ANY MEMBER during business hours u/s 90(3) (fee ₹50 per inspection / ₹10 per page copy as prescribed).',
  ],
  errors: [
    { error: 'Failing to update BEN-3 on cessation of SBO', cause: 'Recording only acquisitions.', fix: 'Record cessation/changes within 30 days matching fresh BEN-1 & BEN-2.' },
    { error: 'Treating BEN-3 as confidential even from members', cause: 'Withholding promoter ownership details.', fix: 'Sec. 90(3) explicitly entitles members to inspect BEN-3!' },
  ],
  examAngle: 'Sec. 90 trio: BEN-1 (SBO → Co.) | BEN-2 (Co. → RoC) | BEN-3 (Permanent Register at RO) | BEN-4 (Co. → Suspected SBO notice).',
});

export const ben4Schema = makePhysicalSchema({
  id: 'ben-4',
  code: 'BEN-4',
  title: 'Company Notice to Suspected Significant Beneficial Owner (Sec. 90(5))',
  kind: 'notice',
  category: 'Meetings',
  section: 'Sec. 90(5) & Sec. 90(7)',
  rulesRef: 'Rule 6, Companies (Significant Beneficial Owners) Rules, 2018',
  effectiveFrom: '2018-06-14',
  linkedAssignment: 'pc-4.1',
  windowDays: 30,
  windowLabel: 'Mandatory notice giving addressee 30 DAYS to furnish SBO particulars (failure triggers NCLT application u/s 90(7)!).',
  eventLabel: 'Date of BEN-4 Notice Issued',
  custodyRule: '8 years minimum (permanent recommended with NCLT litigation dossier)',
  inspectionRight: 'Confidential statutory notice served on suspected SBO / registered non-individual member',
  feesNote: '₹0 (company statutory notice; NCLT application u/s 90(7) attracts separate NCLT fee).',
  attachmentsList: ['Signed Form BEN-4 Notice & Speed-Post Receipt', 'Reply Received / Non-Reply Affidavit for NCLT'],
  extraFields: [
    { key: 'recipientName', label: 'Addressee (Suspected SBO / Holding Entity)', type: 'text', required: true, placeholder: 'Alpha Holdings Pte Ltd' },
    { key: 'replyReceivedDate', label: 'Reply Received Date (leave blank if overdue)', type: 'date' },
    { key: 'nclt15dClockTracked', label: 'Will apply to NCLT u/s 90(7) within 15 days of 30d expiry if unsatisfactory/no reply?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'ben4-nclt-clock',
      description: 'Sec. 90(7) NCLT restriction application must follow unanswered BEN-4.',
      severity: 'warning',
      check: (v, _a, l) => {
        if (v.replyReceivedDate) return null;
        const elapsed = diffDaysIso(String(v.recordDate || l.referenceDate), l.referenceDate);
        return elapsed > 30
          ? { ruleId: 'ben4-nclt-clock', severity: 'warning', fieldKey: 'replyReceivedDate', message: `30-day reply window EXPIRED (${elapsed}d elapsed)! Apply to NCLT u/s 90(7) within 15 days to freeze transfer/voting/dividend rights!` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `Reply due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | NCLT deadline: ${addDaysIso(String(v.recordDate || l.referenceDate), 45)}`,
  steps: [
    'MANDATORY: Issue BEN-4 to ALL non-individual members holding ≥10% shares/VR/dividend (Rule 2A duty!).',
    'Grant 30 days from date of notice to furnish complete beneficial ownership particulars.',
    'If no/unsatisfactory reply → apply to NCLT u/s 90(7) within 15 days of expiry to restrict transfer, voting, and dividend rights!',
  ],
  errors: [
    { error: 'Ignoring Rule 2A mandatory inquiry for ≥10% corporate shareholders', cause: 'Waiting for individuals to volunteer BEN-1.', fix: 'Rule 2A obligates the company to proactively send BEN-4 to EVERY non-individual member holding ≥10%!' },
    { error: 'Missing 15-day NCLT filing window after 30-day expiry', cause: 'Sending casual reminders instead of NCLT petition.', fix: 'Rule 7 requires NCLT application within 15 days of expiry of BEN-4 reply period.' },
  ],
  examAngle: 'Classic CA Final case study: BEN-4 (30d reply) → Failure → NCLT u/s 90(7) (15d) → Restraint on transfer/voting/dividend! Unclaimed shares → IEPF after 1 yr!',
});

// ============================================================================
// B. ACCOUNTS & COST AUDIT (4 forms)
// ============================================================================
export const aoc3Schema = makePhysicalSchema({
  id: 'aoc-3',
  code: 'AOC-3',
  title: 'Statement Containing Salient Features of Balance Sheet and P&L (Abridged FS — AS)',
  kind: 'report',
  category: 'Annual',
  section: 'Sec. 136(1) Proviso',
  rulesRef: 'Rule 10, Companies (Accounts) Rules, 2014',
  linkedAssignment: 'pc-5.2',
  windowDays: 21,
  windowLabel: 'Circulate to members ≥21 CLEAR DAYS before AGM (listed companies ONLY; full FS open for inspection!).',
  eventLabel: 'Date of Dispatch / AGM Notice',
  custodyRule: '8 years minimum (alongside full audited financial statements)',
  inspectionRight: 'Full FS available at RO for inspection during business hrs ≥21d before AGM; copy sent free on member request',
  feesNote: '₹0 (internal shareholder circulation; AOC-4 still requires FULL FS!).',
  attachmentsList: ['Signed Form AOC-3 Abridged Financial Statements', 'Board Approval & Auditor Opinion Extract'],
  extraFields: [
    { key: 'isListedCompany', label: 'Is the Company Listed on a Recognised Stock Exchange?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'fullFsAvailableOnDemand', label: 'Full audited FS available free on member request & at RO ≥21d before AGM?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'turnoverInr', label: 'Total Revenue / Turnover (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => l.financials.pnl.revenue || 100000000 },
  ],
  extraValidators: [
    {
      id: 'aoc3-listed-only',
      description: 'Sec. 136(1) abridged FS circulation applies ONLY to listed companies.',
      severity: 'error',
      check: (v) =>
        v.isListedCompany
          ? null
          : { ruleId: 'aoc3-listed-only', severity: 'error', fieldKey: 'isListedCompany', message: 'Unlisted companies CANNOT circulate abridged FS (AOC-3) — Sec. 136(1) Proviso restricts this option to LISTED companies!' },
    },
    {
      id: 'aoc3-demand',
      description: 'Full FS must be supplied free on member request.',
      severity: 'error',
      check: (v) =>
        v.fullFsAvailableOnDemand
          ? null
          : { ruleId: 'aoc3-demand', severity: 'error', fieldKey: 'fullFsAvailableOnDemand', message: 'Must maintain full FS for free inspection/copies whenever requested by any member u/s 136(1).' },
    },
  ],
  computeSummary: (v) => `AS Abridged FS | Listed: ${v.isListedCompany ? 'ELIGIBLE' : 'BARRED'} | Revenue: ${formatInr(Number(v.turnoverInr || 0))}`,
  steps: [
    'Confirm entity follows AS (non-Ind AS); if Ind AS, use Form AOC-3A instead!',
    'Obtain auditor report on abridged FS & approve in Board Meeting.',
    'Dispatch ≥21 days prior to AGM; always attach FULL FS when filing AOC-4 with RoC.',
  ],
  errors: [
    { error: 'Uploading AOC-3 instead of full FS inside AOC-4', cause: 'Assuming abridged FS satisfies RoC filing.', fix: 'AOC-3 is only for member circulation — AOC-4 ALWAYS requires full audited FS!' },
    { error: 'Unlisted company using AOC-3', cause: 'Reducing printing cost unlawfully.', fix: 'Only listed companies may dispatch AOC-3/AOC-3A.' },
  ],
  examAngle: 'Distinguish AOC-3 (AS) vs AOC-3A (Ind AS) — ONLY for listed companies u/s 136(1) proviso!',
});

export const aoc3aSchema = makePhysicalSchema({
  id: 'aoc-3a',
  code: 'AOC-3A',
  title: 'Statement Containing Salient Features of Balance Sheet and P&L (Abridged FS — Ind AS)',
  kind: 'report',
  category: 'Annual',
  section: 'Sec. 136(1) Proviso',
  rulesRef: 'Rule 10, Companies (Accounts) Rules, 2014 (Ind AS Division II)',
  effectiveFrom: '2016-04-01',
  linkedAssignment: 'pc-5.2',
  windowDays: 21,
  windowLabel: 'Circulate ≥21 CLEAR DAYS before AGM (listed Ind AS companies ONLY).',
  eventLabel: 'Date of Dispatch / AGM Notice',
  custodyRule: '8 years minimum',
  inspectionRight: 'Full Ind AS FS open for inspection at RO ≥21d before AGM; website upload mandatory',
  feesNote: '₹0 (internal shareholder circulation).',
  attachmentsList: ['Signed Form AOC-3A (Ind AS Salient Features)', 'Auditor Certification & OCI Summary'],
  extraFields: [
    { key: 'isListedIndAs', label: 'Company is Listed AND prepares Ind AS (Division II) FS?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'includesOciAndSocie', label: 'Includes Statement of Changes in Equity (SOCIE) & OCI highlights?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'totalAssetsInr', label: 'Total Assets (Ind AS, INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => l.financials.balanceSheet.totalAssets || 200000000 },
  ],
  extraValidators: [
    {
      id: 'aoc3a-listed',
      description: 'AOC-3A is restricted to listed Ind AS entities.',
      severity: 'error',
      check: (v) =>
        v.isListedIndAs
          ? null
          : { ruleId: 'aoc3a-listed', severity: 'error', fieldKey: 'isListedIndAs', message: 'Form AOC-3A applies strictly to LISTED companies preparing Ind AS financial statements!' },
    },
  ],
  computeSummary: (v) => `Ind AS Abridged | Assets: ${formatInr(Number(v.totalAssetsInr || 0))} | OCI/SOCIE: ${v.includesOciAndSocie ? 'OK' : 'MISSING'}`,
  steps: [
    'Verify Ind AS Division II mapping (incl. OCI, EPS, and SOCIE equity movement).',
    'Include website URL pointing directly to full standalone & consolidated Ind AS FS.',
    'Keep full signed Ind AS FS ready for AOC-4 XBRL filing within 30 days of AGM.',
  ],
  errors: [
    { error: 'Using AOC-3 (AS) for an Ind AS listed company', cause: 'Ignoring Division II OCI/SOCIE requirements.', fix: 'Ind AS listed companies MUST use Form AOC-3A!' },
    { error: 'Omitting CFS abridged highlights', cause: 'Circulating standalone only.', fix: 'Include both standalone & consolidated salient features u/s 129(3).' },
  ],
  examAngle: 'Pair check: AOC-3 = AS (Div I) | AOC-3A = Ind AS (Div II) | Listed cos only | ≥21 clear days before AGM.',
});

export const cra1Schema = makePhysicalSchema({
  id: 'cra-1',
  code: 'CRA-1',
  title: 'Maintenance of Cost Records (31-Item Checklist u/s 148)',
  kind: 'register',
  category: 'Annual',
  section: 'Sec. 148(1)',
  rulesRef: 'Rule 3 & Rule 5, Companies (Cost Records and Audit) Rules, 2014',
  linkedAssignment: 'pc-5.9',
  windowDays: 0,
  windowLabel: 'Maintain continuously during every FY where preceding FY overall turnover ≥ ₹35 Crore (regulated/non-regulated sectors).',
  eventLabel: 'Financial Year End Date',
  custodyRule: '8 financial years immediately preceding current FY (u/s 128(5))',
  inspectionRight: 'Open for inspection by Cost Auditor, Statutory Auditor, Board & CG/NFRA (NOT public)',
  feesNote: '₹0 (internal statutory cost records; NOT filed with RoC!).',
  attachmentsList: ['CRA-1 31-Item Cost Accounting Control Sheet', 'Product-Wise Turnover Threshold Calculation'],
  extraFields: [
    { key: 'overallTurnoverCr', label: 'Preceding FY Overall Turnover (₹ Crore; ≥₹35 Cr trigger)', type: 'number', required: true, min: 0, defaultValue: 45 },
    {
      key: 'sectorClass',
      label: 'Cost Records Sector (Rule 3)',
      type: 'dropdown',
      required: true,
      defaultValue: 'regulated',
      options: [
        { value: 'regulated', label: 'Regulated Sector (Table A — e.g., Pharma, Power, Telecom)' },
        { value: 'non_regulated', label: 'Non-Regulated Sector (Table B — e.g., Steel, Machinery, Textile)' },
        { value: 'micro_small_exempt', label: 'Micro / Small Enterprise (MSMED Act — Exempt!)' },
      ],
    },
    { key: 'itemsCoveredCount', label: 'CRA-1 Items Covered (out of 31 mandatory heads)', type: 'number', required: true, min: 0, max: 31, defaultValue: 31 },
  ],
  extraValidators: [
    {
      id: 'cra1-31items',
      description: 'CRA-1 prescribes 31 cost heads (material, employee, utility, overhead, royalty, R&D, etc.).',
      severity: 'warning',
      check: (v) =>
        v.sectorClass !== 'micro_small_exempt' && Number(v.overallTurnoverCr || 0) >= 35 && Number(v.itemsCoveredCount || 0) < 31
          ? { ruleId: 'cra1-31items', severity: 'warning', fieldKey: 'itemsCoveredCount', message: `Only ${String(v.itemsCoveredCount)}/31 CRA-1 heads documented — ensure all applicable cost heads are maintained & reconciled to financial books!` }
          : null,
    },
  ],
  computeSummary: (v) =>
    v.sectorClass === 'micro_small_exempt'
      ? 'EXEMPT (Micro/Small MSMED)'
      : `Turnover ₹${String(v.overallTurnoverCr || 0)} Cr | Records: ${Number(v.overallTurnoverCr || 0) >= 35 ? 'MANDATORY' : 'BELOW ₹35 Cr'} (${String(v.itemsCoveredCount || 0)}/31)`,
  steps: [
    'Check Rule 3 applicability: Table A/B products + preceding FY overall turnover ≥₹35 Cr (Micro/Small MSMED exempt!).',
    'Maintain 31 CRA-1 cost heads (Material, Employee, Utilities, Depreciation, Overheads, R&D, Royalty, Reconciliation).',
    'Disclose in Board Report u/s 134 & CARO 2020 clause 3(vi) whether cost records are properly maintained!',
  ],
  errors: [
    { error: 'Applying Cost Records (₹35 Cr) rules only to Cost Audit entities', cause: 'Confusing Rule 3 with Rule 4.', fix: 'CRA-1 applies at ₹35 Cr even when Cost Audit (CRA-2/3/4) does NOT apply!' },
    { error: 'Trying to file CRA-1 on MCA V3', cause: 'Mistaking records for e-Form.', fix: 'CRA-1 is internal maintenance only — e-Forms are CRA-2 (appoint) & CRA-4 (report)!' },
  ],
  examAngle: 'CARO 2020 Cl. 3(vi) audit trap! Cost Records = ₹35 Cr overall TO (Micro/Small exempt). Cost Audit = Regulated (₹50 Cr overall / ₹25 Cr indiv.) | Non-Regulated (₹100 Cr overall / ₹35 Cr indiv.).',
});

export const cra3Schema = makePhysicalSchema({
  id: 'cra-3',
  code: 'CRA-3',
  title: 'Form of Cost Audit Report (Submitted by Cost Auditor to Board)',
  kind: 'report',
  category: 'Annual',
  section: 'Sec. 148(5) & (6)',
  rulesRef: 'Rule 6(5), Companies (Cost Records and Audit) Rules, 2014',
  linkedAssignment: 'pc-5.9',
  windowDays: 180,
  windowLabel: 'Cost Auditor MUST submit signed CRA-3 to Board within 180 DAYS of closure of the financial year!',
  eventLabel: 'Financial Year End Date (e.g. 31 Mar)',
  custodyRule: '8 financial years minimum (attached in XBRL inside Form CRA-4)',
  inspectionRight: 'Internal report to Board; filed publicly in XBRL via CRA-4 within 30 days of Board receipt',
  feesNote: '₹0 standalone fee (attached to Form CRA-4 with filing fee).',
  attachmentsList: ['Signed Form CRA-3 Cost Audit Report (with UDIN)', 'Abridged Cost Statements & Reconciliation Table'],
  extraFields: [
    { key: 'costAuditorFrn', label: 'Cost Auditor / Firm Membership No.', type: 'text', required: true, placeholder: 'M/s Sharma Cost Accountants (001234)' },
    { key: 'submissionDate', label: 'Date CRA-3 Submitted to Board', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 120) },
    { key: 'cra2Srn', label: 'Linked CRA-2 Appointment SRN', type: 'text', pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'CRA-2') },
    { key: 'qualifiedOpinion', label: 'Contains any Qualification / Reservation / Adverse Remark?', type: 'checkbox', defaultValue: false },
  ],
  extraValidators: [
    {
      id: 'cra3-180d',
      description: 'Rule 6(5) requires CRA-3 submission within 180 days of FY closure.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.submissionDate || l.referenceDate));
        return gap > 180
          ? { ruleId: 'cra3-180d', severity: 'warning', fieldKey: 'submissionDate', message: `CRA-3 submitted ${gap} days after FY close (>180-day Rule 6(5) ceiling!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `180d limit: ${addDaysIso(String(v.recordDate || l.referenceDate), 180)} | CRA-4 due: ${addDaysIso(String(v.submissionDate || l.referenceDate), 30)}`,
  steps: [
    'Verify Cost Auditor eligibility (NOT statutory auditor / internal auditor of same company u/s 148(3)!).',
    'Receive signed CRA-3 with Annexures (Part A–D) within 180 days from end of FY (typically 27 Sep).',
    'Company MUST file CRA-3 in XBRL via Form CRA-4 within 30 days of receiving report (with full explanations to any qualifications!).',
  ],
  errors: [
    { error: 'Missing 30-day CRA-4 clock post-receipt', cause: 'Waiting for AGM date instead of Board receipt date.', fix: 'CRA-4 clock = 30 days from RECEIPT of CRA-3 by Company (NOT AGM date!).' },
    { error: 'Appointing internal auditor as Cost Auditor', cause: 'Overlooking Sec. 148(3) independence bar.', fix: 'Statutory auditor AND internal auditor are strictly disqualified from being Cost Auditor.' },
  ],
  examAngle: 'Cost Audit timeline: CRA-2 (180d from FY start / 30d from BM) → CRA-3 (180d from FY end) → CRA-4 (30d from receipt of CRA-3)!',
});

// ============================================================================
// C. DIRECTORS, REGISTERS & SECRETARIAL AUDIT (9 forms)
// ============================================================================
export const dir3aSchema = makePhysicalSchema({
  id: 'dir-3a',
  code: 'DIR-3A',
  title: 'Declaration for Single-Name Director (No Surname)',
  kind: 'physical',
  category: 'Directors',
  section: 'Sec. 153',
  rulesRef: 'Rule 9, Companies (Appointment and Qualification of Directors) Rules, 2014',
  linkedAssignment: 'ca-final-ch11',
  windowDays: 0,
  windowLabel: 'Attached inside DIR-3 / SPICe+ Part B when applicant has only a single name (no surname) on PAN/ID.',
  eventLabel: 'Date of Signing DIR-3A',
  custodyRule: 'Permanent (part of DIN dossier)',
  inspectionRight: 'Attached to DIN filing with MCA DIN Cell',
  feesNote: '₹0 standalone fee (attached to DIR-3 / SPICe+).',
  attachmentsList: ['Signed DIR-3A Single-Name Declaration', 'PAN / Passport / Aadhaar Copy'],
  extraFields: [
    { key: 'applicantSingleName', label: 'Applicant Single Name (exactly matching PAN)', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Subramanian' },
    { key: 'panNumber', label: 'Applicant PAN', type: 'text', required: true, pattern: '^(?:[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$', patternMessage: '9-char dummy PAN (e.g., DEMOC123A; real PAN is 10 chars).', placeholder: 'DEMOC123A' },
    { key: 'fatherNameMatches', label: 'Confirmed Father Name entered in Father Name field (and single name in Surname field)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'dir3a-format',
      description: 'Confirm PAN surname format matches single-name rule.',
      severity: 'error',
      check: (v) =>
        v.fatherNameMatches
          ? null
          : { ruleId: 'dir3a-format', severity: 'error', fieldKey: 'fatherNameMatches', message: 'MCA V3 requires single-name applicants to put their name in the Surname field with signed DIR-3A declaration!' },
    },
  ],
  computeSummary: (v) => `Single Name: ${String(v.applicantSingleName || '')} | PAN Format: ${v.fatherNameMatches ? 'VERIFIED' : 'CHECK'}`,
  steps: [
    'Confirm applicant has no surname/middle name on PAN & ID proof.',
    'Fill single name in Surname column (leave First Name blank) or follow current MCA V3 DIN instruction.',
    'Attach signed DIR-3A to SPICe+ Part B or Form DIR-3 to prevent DIN Cell rejection.',
  ],
  errors: [
    { error: 'Using initials or dot (".") in Surname field', cause: 'Trying to bypass mandatory form field.', fix: 'Never use dots/initials — attach DIR-3A declaration matching PAN exactly!' },
    { error: 'Mismatch with Income Tax PAN database', cause: 'Adding surname not on PAN.', fix: 'DIR-3 fails automated PAN verification if name differs.' },
  ],
  examAngle: 'Practical MCA V3 DIN tip: DIR-3A resolves single-name PAN mismatches during DIR-3 / SPICe+ incorporation.',
});

export const dir3bSchema = makePhysicalSchema({
  id: 'dir-3b',
  code: 'DIR-3B',
  title: 'Intimation of DIN by Director to Company',
  kind: 'physical',
  category: 'Directors',
  section: 'Sec. 156',
  rulesRef: 'Rule 10A(1), Companies (Appointment and Qualification of Directors) Rules, 2014',
  linkedAssignment: 'ca-final-ch11',
  windowDays: 30,
  windowLabel: 'Director MUST intimate allotted DIN to ALL companies where appointed within 1 MONTH (30 days) of receipt from CG!',
  eventLabel: 'Date of DIN Allotment / Receipt from CG',
  custodyRule: '8 years minimum (permanent recommended in Director KYC dossier)',
  inspectionRight: 'Internal notice to Company; triggers Company Form DIR-3C within 15 days!',
  feesNote: '₹0 (physical notice by Director to Company).',
  attachmentsList: ['Signed Form DIR-3B Intimation Letter', 'MCA DIN Allotment Letter PDF'],
  extraFields: [
    { key: 'directorName', label: 'Director Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Director' },
    { key: 'din', label: 'Allotted 7-Digit Dummy DIN (Real: 8 digits)', type: 'text', required: true, pattern: DIN_PATTERN, patternMessage: DIN_MSG, ledgerPrefill: (l) => l.directors[0]?.din || '0012345' },
    { key: 'intimationDate', label: 'Date Intimated to Company', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
  ],
  extraValidators: [
    {
      id: 'dir3b-30d',
      description: 'Sec. 156 mandates intimation within 1 month of receiving DIN.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.intimationDate || l.referenceDate));
        return gap > 30
          ? { ruleId: 'dir3b-30d', severity: 'warning', fieldKey: 'intimationDate', message: `DIR-3B submitted ${gap} days after DIN receipt (>1-month Sec. 156 deadline!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `DIN ${String(v.din || '')} | Co. DIR-3C due: ${addDaysIso(String(v.intimationDate || l.referenceDate), 15)}`,
  steps: [
    'Receive DIN allotment letter from MCA DIN Cell.',
    'Submit signed DIR-3B to EVERY company in which individual is a director within 1 month.',
    'Company immediately calendars Form DIR-3C filing to RoC within 15 days of receiving DIR-3B!',
  ],
  errors: [
    { error: 'Forgetting to file downstream DIR-3C', cause: 'Assuming DIR-3B completes Sec. 156/157 compliance.', fix: 'DIR-3B (Director → Co., 1m) triggers DIR-3C (Co. → RoC, 15d)!' },
    { error: 'Not intimating ALL companies where directorship exists', cause: 'Sending only to appointing company.', fix: 'Sec. 156 requires intimation to every company where the person is a director.' },
  ],
  examAngle: 'Two-step DIN clock: Sec. 156 DIR-3B (1 month Director→Co.) → Sec. 157 DIR-3C (15 days Co.→RoC)! Penalty u/s 157(2): ₹25k + ₹100/day (max ₹1L).',
});

export const dir8Schema = makePhysicalSchema({
  id: 'dir-8',
  code: 'DIR-8',
  title: 'Intimation by Director of Non-Disqualification u/s 164(2)',
  kind: 'physical',
  category: 'Directors',
  section: 'Sec. 164(2)',
  rulesRef: 'Rule 14(1), Companies (Appointment and Qualification of Directors) Rules, 2014',
  linkedAssignment: 'ca-final-ch11',
  windowDays: 0,
  windowLabel: 'Submit BEFORE appointment or re-appointment as director (and annually at first BM of FY — best practice).',
  eventLabel: 'Date of DIR-8 Declaration',
  custodyRule: '8 years minimum (alongside DIR-2 consent & MBP-1)',
  inspectionRight: 'Internal Board document; verified by Statutory Auditor u/s 143(3)(g)!',
  feesNote: '₹0 (internal written intimation by Director to Company).',
  attachmentsList: ['Signed Form DIR-8 Declaration', 'List of Active Directorships & Filing Status Check'],
  extraFields: [
    { key: 'directorName', label: 'Director / Appointee Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Director' },
    { key: 'din', label: 'Director DIN', type: 'text', required: true, pattern: DIN_PATTERN, patternMessage: DIN_MSG, ledgerPrefill: (l) => l.directors[0]?.din || '0012345' },
    { key: 'noSec164Default', label: 'Declares NO disqualifying default u/s 164(2) (3-yr FS/AR or 1-yr deposit/debenture/dividend default)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'dir8-disqual',
      description: 'Director attracting Sec. 164(2) cannot be appointed/re-appointed for 5 years.',
      severity: 'error',
      check: (v) =>
        v.noSec164Default
          ? null
          : { ruleId: 'dir8-disqual', severity: 'error', fieldKey: 'noSec164Default', message: 'Director is DISQUALIFIED u/s 164(2) for 5 years! Company must file DIR-9 & Director vacates ALL other offices u/s 167(1)(a) (except defaulting co.!).' },
    },
  ],
  computeSummary: (v) => `DIN ${String(v.din || '')} | Sec. 164(2): ${v.noSec164Default ? 'ELIGIBLE' : 'DISQUALIFIED (5 YRS!)'}`,
  steps: [
    'Collect signed DIR-8 BEFORE Board/GM appointment or re-appointment (paired with DIR-2 consent).',
    'Cross-check MCA master data of ALL companies where director sits for 3-yr FS/AR defaults.',
    'Retain on file for Statutory Auditor written representation check u/s 143(3)(g)!',
  ],
  errors: [
    { error: 'Forgetting newly appointed director 6-month grace period', cause: 'Penalising fresh incoming director instantly.', fix: 'Sec. 164(2) Proviso: Newly appointed director gets 6 MONTHS from appointment before disqualification hits!' },
    { error: 'Applying Sec. 167 vacation to the DEFAULTING company itself', cause: 'Misreading 2017 Amendment.', fix: 'Office vacates in ALL companies EXCEPT the company that committed the default!' },
  ],
  examAngle: 'HUGE CA Final topic: Sec. 143(3)(g) audit report relies on DIR-8! Plus 6-month grace period + Sec. 167 exception for defaulting company!',
});

export const dir9Schema = makePhysicalSchema({
  id: 'dir-9',
  code: 'DIR-9',
  title: 'Report by Company to Registrar on Director Disqualification u/s 164(2)',
  kind: 'report',
  category: 'Directors',
  section: 'Sec. 164(2)',
  rulesRef: 'Rule 14(2), Companies (Appointment and Qualification of Directors) Rules, 2014',
  linkedAssignment: 'ca-final-ch11',
  windowDays: 30,
  windowLabel: 'Company MUST file DIR-9 with RoC within 30 DAYS of becoming aware / default u/s 164(2)!',
  eventLabel: 'Date of Default / Failure u/s 164(2)',
  custodyRule: '8 years minimum (permanent recommended)',
  inspectionRight: 'Filed with RoC (attached via GNL-2/e-form process); triggers RoC DIN flagging',
  feesNote: '₹0 standalone physical template (filed to RoC alongside GNL-2 fee if physical).',
  attachmentsList: ['Signed Form DIR-9 Report', 'DIR-8 Intimation / Default Ledger Schedule'],
  extraFields: [
    { key: 'disqualifiedDirectorName', label: 'Affected Director Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Director' },
    { key: 'din', label: 'Director DIN', type: 'text', required: true, pattern: DIN_PATTERN, patternMessage: DIN_MSG, ledgerPrefill: (l) => l.directors[0]?.din || '0012345' },
    { key: 'filingDate', label: 'Date DIR-9 Submitted to RoC', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    {
      key: 'defaultType',
      label: 'Disqualification Trigger u/s 164(2)',
      type: 'dropdown',
      required: true,
      defaultValue: 'fs_ar_3yr',
      options: [
        { value: 'fs_ar_3yr', label: '164(2)(a) — Non-filing FS/AR for 3 continuous FYs' },
        { value: 'deposit_1yr', label: '164(2)(b) — Deposit/Debenture/Dividend default >1 yr' },
      ],
    },
  ],
  extraValidators: [
    {
      id: 'dir9-30d',
      description: 'Rule 14(2) mandates filing DIR-9 within 30 days.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.filingDate || l.referenceDate));
        return gap > 30
          ? { ruleId: 'dir9-30d', severity: 'warning', fieldKey: 'filingDate', message: `DIR-9 delayed ${gap} days after default (>30-day Rule 14(2) window!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `Trigger: ${String(v.defaultType || '').toUpperCase()} | Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)}`,
  steps: [
    'Confirm failure u/s 164(2)(a) (3 continuous FYs FS/AR) or 164(2)(b) (1 yr unpaid deposit/debenture/dividend).',
    'List names, addresses, and DINs of all directors holding office during default period.',
    'Submit DIR-9 to RoC within 30 days — failure renders every Officer in Default liable u/r 14(4)!',
  ],
  errors: [
    { error: 'Omitting recently resigned directors who held office during default', cause: 'Listing only current Board.', fix: 'Include ALL directors who served during the period of disqualifying default.' },
    { error: 'Ignoring 5-year cooling period', cause: 'Assuming curing default immediately lifts bar.', fix: 'Disqualification continues for 5 years from default date unless court grants stay (Rule 14(5) DIR-10).' },
  ],
  examAngle: 'Rule 14 chain: DIR-8 (Director → Co.) → DIR-9 (Co. → RoC, 30d) → DIR-10 (Application for removal of disqualification).',
});

export const dir10Schema = makePhysicalSchema({
  id: 'dir-10',
  code: 'DIR-10',
  title: 'Application for Removal of Disqualification of Directors',
  kind: 'physical',
  category: 'Directors',
  section: 'Sec. 164(2)',
  rulesRef: 'Rule 14(5), Companies (Appointment and Qualification of Directors) Rules, 2014',
  linkedAssignment: 'ca-final-ch11',
  windowDays: 30,
  windowLabel: 'Filed with Regional Director / MCA only after default is cured & statutory period (5 yrs) or Court/Tribunal order permits.',
  eventLabel: 'Date of Default Cure / Application',
  custodyRule: 'Permanent (DIN restoration record)',
  inspectionRight: 'Filed before Regional Director (RD) / RoC (via GNL-1 / physical filing)',
  feesNote: '₹0 physical template (statutory RD/GNL-1 application fee applies).',
  attachmentsList: ['Signed Form DIR-10 Application', 'High Court / NCLT Order or 5-Yr Cure Proof & SRNs'],
  extraFields: [
    { key: 'din', label: 'Affected Director DIN', type: 'text', required: true, pattern: DIN_PATTERN, patternMessage: DIN_MSG, ledgerPrefill: (l) => l.directors[0]?.din || '0012345' },
    { key: 'yearsElapsedSinceDefault', label: 'Years Elapsed Since Disqualification Date', type: 'number', required: true, min: 0, defaultValue: 5 },
    { key: 'defaultsCuredProof', label: 'All overdue FS/AR filings cured or Court/Tribunal stay order attached?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'dir10-5yr',
      description: 'Sec. 164(2) disqualification runs 5 years unless Court/Tribunal orders otherwise.',
      severity: 'warning',
      check: (v) =>
        Number(v.yearsElapsedSinceDefault || 0) < 5
          ? { ruleId: 'dir10-5yr', severity: 'warning', fieldKey: 'yearsElapsedSinceDefault', message: `Only ${String(v.yearsElapsedSinceDefault)} yr(s) elapsed (<5-yr Sec. 164(2) period). Attach High Court / NCLT stay order or condonation!` }
          : null,
    },
  ],
  computeSummary: (v) => `DIN ${String(v.din || '')} | Elapsed: ${String(v.yearsElapsedSinceDefault || 0)} yrs | Cured: ${v.defaultsCuredProof ? 'YES' : 'NO'}`,
  steps: [
    'Verify all pending annual returns / financials of defaulting company are filed (or company dissolved).',
    'Confirm 5-year bar expired (or High Court writ / NCLT order attached).',
    'File DIR-10 with Regional Director (via GNL-1 where portal requires) for DIN reactivation.',
  ],
  errors: [
    { error: 'Assuming paying DIR-3 KYC reactivates a disqualified DIN', cause: 'Mixing KYC deactivation with Sec. 164(2) bar.', fix: 'DIR-3 KYC fixes non-KYC deactivation; Sec. 164(2) requires DIR-10 / 5-yr expiry / Court order!' },
    { error: 'Omitting defaulting company filing SRNs', cause: 'Incomplete evidence pack.', fix: 'Attach AOC-4/MGT-7 SRNs proving complete cure of default.' },
  ],
  examAngle: 'Distinguish DIR-3 KYC (annual ₹5k late fee) vs Sec. 164(2) DIR-10 (5-year statutory bar removal via RD/Court).',
});

export const mbp2Schema = makePhysicalSchema({
  id: 'mbp-2',
  code: 'MBP-2',
  title: 'Register of Loans, Guarantees, Security and Acquisitions (Sec. 186)',
  kind: 'register',
  category: 'Directors',
  section: 'Sec. 186(9)',
  rulesRef: 'Rule 12, Companies (Meetings of Board and its Powers) Rules, 2014',
  linkedAssignment: 'pc-6.5',
  windowDays: 7,
  windowLabel: 'Enter chronologically within 7 DAYS of making loan, giving guarantee/security, or acquiring securities.',
  eventLabel: 'Date of Loan / Guarantee / Investment',
  custodyRule: 'PERMANENT (in custody of CS or authorised person at RO)',
  inspectionRight: 'Members: FREE during business hrs (copies ₹10/page within 7 days). Outsiders: No inspection right!',
  feesNote: '₹0 (internal statutory register maintained at Registered Office).',
  attachmentsList: ['Authenticated Form MBP-2 Extract', 'Unanimous Board Resolution (u/s 186(5)) & SR (if limit exceeded)'],
  extraFields: [
    { key: 'transactionAmountInr', label: 'Loan / Guarantee / Investment Amount (INR)', type: 'amount', required: true, min: 1, defaultValue: 5000000 },
    { key: 'sec186CeilingInr', label: 'Higher of 60% (PUC+FR+SP) OR 100% (FR+SP) (INR)', type: 'amount', required: true, min: 0, ledgerPrefill: (l) => (l.constitution.paidUpCapital + l.capital.reserves + l.capital.premiumAccount) * 0.6 },
    { key: 'unanimousBrPassed', label: 'Unanimous consent of ALL directors present at BM (Sec. 186(5))?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'entryDate', label: 'Date Entered in MBP-2', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
  ],
  extraValidators: [
    {
      id: 'mbp2-limit',
      description: 'Exceeding Sec. 186(2) limit requires prior Special Resolution.',
      severity: 'warning',
      check: (v) =>
        Number(v.transactionAmountInr || 0) > Number(v.sec186CeilingInr || 0)
          ? { ruleId: 'mbp2-limit', severity: 'warning', fieldKey: 'transactionAmountInr', message: `Amount (${formatInr(Number(v.transactionAmountInr))}) exceeds Sec. 186(2) limit (${formatInr(Number(v.sec186CeilingInr))})! Prior Special Resolution (MGT-14) + PFI approval (if loan default) required!` }
          : null,
    },
    {
      id: 'mbp2-ubr',
      description: 'Sec. 186(5) mandates unanimous Board approval.',
      severity: 'error',
      check: (v) =>
        v.unanimousBrPassed
          ? null
          : { ruleId: 'mbp2-ubr', severity: 'error', fieldKey: 'unanimousBrPassed', message: 'Every Sec. 186 transaction requires consent of ALL directors PRESENT at a physical/VC Board Meeting (NOT circulation!) u/s 186(5).' },
    },
  ],
  computeSummary: (v) => `Tx: ${formatInr(Number(v.transactionAmountInr || 0))} vs Limit ${formatInr(Number(v.sec186CeilingInr || 0))}`,
  steps: [
    'Verify Sec. 186(2) ceiling (60% of PUC+FR+SP or 100% of FR+SP — note: securities premium IS included!).',
    'Pass UNANIMOUS Board Resolution (NO circulation!) + prior SR (if limit exceeded) + PFI NOC (if term loan exists).',
    'Enter chronologically in MBP-2 within 7 days & keep PERMANENTLY at Registered Office (free for members!).',
  ],
  errors: [
    { error: 'Passing Sec. 186 approval by circular resolution', cause: 'Ignoring Sec. 179(3) & 186(5).', fix: 'Must be unanimous consent of ALL directors present at a Board Meeting!' },
    { error: 'Missing G-Sec yield floor on loans (Sec. 186(7))', cause: 'Giving interest-free inter-corporate loans.', fix: 'Interest cannot be lower than prevailing 1/3/5/10-yr G-Sec yield closest to loan tenure!' },
  ],
  examAngle: 'HUGE CA Final section! MBP-2 = PERMANENT | Members free | 60%/100% ceiling (incl. SP!) | Unanimous BR | G-Sec yield rate | WOS exemption for 186(3) SR!',
});

export const mbp3Schema = makePhysicalSchema({
  id: 'mbp-3',
  code: 'MBP-3',
  title: 'Register of Investments Not Held in Company Own Name (Sec. 187)',
  kind: 'register',
  category: 'Directors',
  section: 'Sec. 187(3)',
  rulesRef: 'Rule 14, Companies (Meetings of Board and its Powers) Rules, 2014',
  linkedAssignment: 'pc-6.5',
  windowDays: 7,
  windowLabel: 'Enter chronologically forthwith upon acquiring investment held in nominee / third-party name.',
  eventLabel: 'Date of Acquisition in Third-Party Name',
  custodyRule: 'PERMANENT (in custody of CS or Board-authorised person at RO)',
  inspectionRight: 'Members & Debenture holders: FREE during business hours (2 hrs/day). Penalty ₹500–₹1,000/day on refusal.',
  feesNote: '₹0 (internal statutory register maintained at Registered Office).',
  attachmentsList: ['Authenticated Form MBP-3 Extract', 'Nominee Declaration / Beneficial Interest Proof'],
  extraFields: [
    { key: 'nomineeName', label: 'Nominee / Holder Name (Registered Holder)', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Nominee Director' },
    {
      key: 'exceptionClause',
      label: 'Permitted Exception u/s 187(2)',
      type: 'dropdown',
      required: true,
      defaultValue: 'wos_min_members',
      options: [
        { value: 'wos_min_members', label: '187(2)(a) — Nominees holding WOS shares for statutory min (2/7)' },
        { value: 'deposit_bank', label: '187(2)(b) — Deposited with bank for collection/security' },
        { value: 'demat', label: '187(2)(c) — Held in name of Depository (NSDL/CDSL)' },
      ],
    },
    { key: 'investmentValueInr', label: 'Market / Cost Value of Investment (INR)', type: 'amount', required: true, min: 1, defaultValue: 100000 },
  ],
  computeSummary: (v) => `Holder: ${String(v.nomineeName || '')} | Value: ${formatInr(Number(v.investmentValueInr || 0))}`,
  steps: [
    'Confirm investment falls strictly within permitted exceptions u/s 187(2) (e.g., WOS nominee shares, demat).',
    'Record nature, value, date, and reason in MBP-3 chronologically.',
    'Note: If nominee holds shares in a WOS, ALSO comply with Sec. 89 (MGT-4, MGT-5, MGT-6)!',
  ],
  errors: [
    { error: 'Omitting MGT-4/5/6 beneficial interest filings for WOS nominee', cause: 'Recording only in MBP-3.', fix: 'Cross-link nominee shareholdings with Sec. 89 MGT-4/5/6!' },
    { error: 'Holding general investments in promoter name outside Sec. 187(2)', cause: 'Informal structuring.', fix: 'Strictly illegal u/s 187(1) — penalty ₹5L co. / ₹50k officer!' },
  ],
  examAngle: 'CARO 2020 & Sec. 187 link: MBP-3 = PERMANENT | Free for members & debenture holders | Cross-triggers Sec. 89 (MGT-6)!',
});

export const mbp4Schema = makePhysicalSchema({
  id: 'mbp-4',
  code: 'MBP-4',
  title: 'Register of Contracts / Arrangements in Which Directors Are Interested (Sec. 189)',
  kind: 'register',
  category: 'Directors',
  section: 'Sec. 189(1)',
  rulesRef: 'Rule 16, Companies (Meetings of Board and its Powers) Rules, 2014',
  linkedAssignment: 'pc-6.5',
  windowDays: 7,
  windowLabel: 'Enter chronologically & place before NEXT Board Meeting to be SIGNED by ALL directors present!',
  eventLabel: 'Date of Contract / Disclosure (MBP-1)',
  custodyRule: 'PERMANENT (in custody of CS or Board-authorised person at RO)',
  inspectionRight: 'Members: FREE during business hours; copies within 7 days (₹10/page). Produced at EVERY AGM u/s 189(4)!',
  feesNote: '₹0 (internal statutory register at Registered Office).',
  attachmentsList: ['Signed Form MBP-4 Extract (with Next BM Director Signatures)', 'Linked MBP-1 Disclosure / Sec. 188 Contract'],
  extraFields: [
    { key: 'counterpartyName', label: 'Contracting Entity / Related Party Name', type: 'text', required: true, placeholder: 'ABC Traders LLP' },
    { key: 'contractValueInr', label: 'Transaction / Aggregate Value (INR)', type: 'amount', required: true, min: 0, defaultValue: 2500000 },
    { key: 'placedAtNextBmSigned', label: 'Placed before next BM & SIGNED by ALL directors present u/s 189(1)?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'armLengthAndOrdinary', label: 'In Ordinary Course & at Arm’s Length? (still enter in MBP-4 if u/s 184(2)!)', type: 'checkbox', defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'mbp4-signed',
      description: 'Sec. 189(1) requires signature of all directors present at next BM.',
      severity: 'error',
      check: (v) =>
        v.placedAtNextBmSigned
          ? null
          : { ruleId: 'mbp4-signed', severity: 'error', fieldKey: 'placedAtNextBmSigned', message: 'Every entry in MBP-4 MUST be placed before the next Board Meeting and signed by ALL directors present u/s 189(1)!' },
    },
  ],
  computeSummary: (v) => `Party: ${String(v.counterpartyName || '')} | Value: ${formatInr(Number(v.contractValueInr || 0))} | BM Signed: ${v.placedAtNextBmSigned ? 'YES' : 'MISSING'}`,
  steps: [
    'Enter particulars of all Sec. 184(2) disclosures & Sec. 188 RPTs chronologically (except sale/purchase ≤₹5L in aggregate in a yr!).',
    'Place before the NEXT Board Meeting and get SIGNED by ALL directors present.',
    'Produce MBP-4 at EVERY AGM (kept open throughout the meeting for member inspection u/s 189(4))!',
  ],
  errors: [
    { error: 'Skipping MBP-4 for Arm’s Length / Ordinary Course RPTs', cause: 'Confusing Sec. 188 exemption with Sec. 184(2).', fix: 'Even arm’s-length contracts MUST be entered in MBP-4 if a director is interested u/s 184(2)!' },
    { error: 'Forgetting to carry MBP-4 to the AGM venue', cause: 'Leaving register locked in cabinet.', fix: 'Sec. 189(4): Must be produced at commencement of EVERY AGM and remain open throughout!' },
  ],
  examAngle: 'Classic exam trio: MBP-1 (annual disclosure u/s 184) → MBP-4 (permanent register u/s 189 signed at next BM + open at AGM!) → AOC-2 (Board Report annexure u/s 134).',
});

export const mr3Schema = makePhysicalSchema({
  id: 'mr-3',
  code: 'MR-3',
  title: 'Secretarial Audit Report by Practising Company Secretary (Sec. 204)',
  kind: 'report',
  category: 'Annual',
  section: 'Sec. 204(1)',
  rulesRef: 'Rule 9, Companies (Appointment and Remuneration of Managerial Personnel) Rules, 2014',
  linkedAssignment: 'ca-final-ch13',
  windowDays: 30,
  windowLabel: 'Annexed to Board Report (filed with Form AOC-4 within 30 days of AGM).',
  eventLabel: 'Date of Signing MR-3 Report',
  custodyRule: '8 years minimum (part of signed Board Report & AOC-4 archive)',
  inspectionRight: 'Public document annexed to Board Report & filed inside Form AOC-4',
  feesNote: '₹0 standalone RoC fee (PCS audit fee private; attached to Board Report / AOC-4).',
  attachmentsList: ['Signed Form MR-3 Secretarial Audit Report (with ICSI UDIN)', 'Board Report Explanation to Any Qualifications'],
  extraFields: [
    {
      key: 'applicabilityTrigger',
      label: 'Sec. 204(1) / Rule 9 Trigger',
      type: 'dropdown',
      required: true,
      defaultValue: 'listed',
      options: [
        { value: 'listed', label: 'Listed Company (Mandatory)' },
        { value: 'public_puc_50', label: 'Public Co. — Paid-Up Capital ≥ ₹50 Cr' },
        { value: 'public_to_250', label: 'Public Co. — Turnover ≥ ₹250 Cr' },
        { value: 'borrowings_100', label: 'ANY Co. (incl. Pvt!) — Bank/FI Borrowings ≥ ₹100 Cr' },
      ],
    },
    { key: 'pcsCopNo', label: 'Practising Company Secretary (PCS) COP Number', type: 'text', required: true, placeholder: 'CP No. DEMOCOP123457' },
    { key: 'icsiUdin', label: 'ICSI UDIN (Mandatory for MR-3)', type: 'text', required: true, placeholder: 'F012345E000123456' },
    { key: 'boardExplanationIncluded', label: 'Board Report addresses every MR-3 qualification/observation u/s 204(3)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'mr3-udin',
      description: 'PCS COP and valid ICSI UDIN are mandatory on MR-3.',
      severity: 'error',
      check: (v) =>
        String(v.icsiUdin || '').trim().length >= 8
          ? null
          : { ruleId: 'mr3-udin', severity: 'error', fieldKey: 'icsiUdin', message: 'Signed MR-3 MUST carry a valid ICSI UDIN generated by the Practising Company Secretary!' },
    },
  ],
  computeSummary: (v) => `Trigger: ${String(v.applicabilityTrigger || '').toUpperCase()} | UDIN: ${String(v.icsiUdin || 'MISSING')}`,
  steps: [
    'Verify applicability: Listed | Public (PUC ≥₹50 Cr / TO ≥₹250 Cr) | ANY company (incl. Private!) with Bank/FI borrowings ≥₹100 Cr.',
    'Review compliance across Companies Act, SCRA, Depositories, FEMA, SEBI Regulations & Secretarial Standards (SS-1 & SS-2).',
    'Generate ICSI UDIN, sign MR-3, and annex to Board Report u/s 204(1) (file inside AOC-4).',
  ],
  errors: [
    { error: 'Assuming Private companies are ALWAYS exempt from MR-3', cause: 'Reading only PUC/TO thresholds.', fix: 'Amended Rule 9(1)(c): ANY company (including Private!) with bank/FI borrowings ≥₹100 Cr MUST undergo MR-3 Secretarial Audit!' },
    { error: 'Confusing MR-3 with SEBI Reg. 24A Annual Secretarial Compliance Report', cause: 'Mixing Companies Act vs LODR.', fix: 'MR-3 goes in Board Report; Reg. 24A goes to Stock Exchanges by 30 May (Peer-Reviewed PCS)!' },
  ],
  examAngle: 'Classic CA Final trap: Private Co. with ₹110 Cr bank loan → MR-3 APPLIES u/r 9(1)(c)! Also compare MR-3 vs SEBI Reg. 24A (30 May)!',
});

// ============================================================================
// D. STRIKE-OFF, FOREIGN, URC & DORMANT PHYSICAL (9 forms)
// ============================================================================
export const fc5Schema = makePhysicalSchema({
  id: 'fc-5',
  code: 'FC-5',
  title: 'Nomination Form for Indian Depository Receipts (IDR)',
  kind: 'physical',
  category: 'Foreign Companies',
  section: 'Sec. 390 & Sec. 72',
  rulesRef: 'Rule 13, Companies (Registration of Foreign Companies) Rules, 2014',
  linkedAssignment: 'ca-final-ch22',
  windowDays: 30,
  windowLabel: 'Submitted by IDR holder to Domestic Depository / Company; record nomination promptly.',
  eventLabel: 'Date of FC-5 Nomination',
  custodyRule: '8 years from cessation of IDR holding',
  inspectionRight: 'Confidential holder nomination record maintained by Domestic Depository',
  feesNote: '₹0 (physical shareholder/IDR nomination form).',
  attachmentsList: ['Signed Form FC-5 (with Witness Signature)', 'IDR Folio / Demat Statement'],
  extraFields: [
    { key: 'idrHolderName', label: 'IDR Holder Full Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'IDR Holder' },
    { key: 'nomineeName', label: 'Nominee Full Name', type: 'text', required: true, placeholder: 'Nominee Individual' },
    { key: 'witnessSigned', label: 'Signed by independent witness with full name & address?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'fc5-witness',
      description: 'Nomination form requires witness attestation.',
      severity: 'error',
      check: (v) =>
        v.witnessSigned
          ? null
          : { ruleId: 'fc5-witness', severity: 'error', fieldKey: 'witnessSigned', message: 'FC-5 nomination must be attested by an independent witness!' },
    },
  ],
  computeSummary: (v) => `Holder: ${String(v.idrHolderName || '')} → Nominee: ${String(v.nomineeName || '')}`,
  steps: [
    'Verify IDR holder signature matches Domestic Depository specimen.',
    'Confirm nominee details (plus guardian details if nominee is a minor).',
    'Record nomination in IDR holder register & send written confirmation.',
  ],
  errors: [
    { error: 'Using domestic SH-13 instead of FC-5 for IDRs', cause: 'Confusing Indian shares vs foreign IDRs.', fix: 'IDR nominations specifically use Form FC-5 under Foreign Company Rules.' },
    { error: 'Omitting guardian signature when nominee is minor', cause: 'Incomplete minor nomination.', fix: 'Appoint an adult guardian u/s 72 to hold during minority.' },
  ],
  examAngle: 'Form series match: Domestic securities = SH-13 (new) / SH-14 (cancel/vary) | Indian Depository Receipts (IDR) = FC-5.',
});

export const urc2Schema = makePhysicalSchema({
  id: 'urc-2',
  code: 'URC-2',
  title: 'Advertisement Giving Notice About Registration u/s 366 (Part I Conversion)',
  kind: 'notice',
  category: 'Other',
  section: 'Sec. 366 & Sec. 374',
  rulesRef: 'Rule 4(1), Companies (Authorised to Register) Rules, 2014',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 21,
  windowLabel: 'Publish in English + vernacular newspaper giving 21 DAYS for objections before filing URC-1!',
  eventLabel: 'Date of URC-2 Newspaper Publication',
  custodyRule: '8 years minimum (permanent recommended with URC-1 dossier)',
  inspectionRight: 'Public newspaper notice in district of proposed Registered Office',
  feesNote: '₹0 RoC fee (direct newspaper publication cost; clippings attached to URC-1).',
  attachmentsList: ['English & Vernacular Newspaper Full-Page Clippings', 'Objection Reply Log (if any) for URC-1'],
  extraFields: [
    { key: 'convertingEntityName', label: 'Existing Partnership / LLP / Society Name', type: 'text', required: true, placeholder: 'ABC Traders LLP' },
    { key: 'urc1FilingDate', label: 'Planned URC-1 Filing Date (≥21d after ad)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 25) },
    { key: 'vernacularPaper', label: 'Vernacular Newspaper Name', type: 'text', required: true, placeholder: 'Maharashtra Times' },
  ],
  extraValidators: [
    {
      id: 'urc2-21d',
      description: 'Allow 21 clear days for objections prior to filing URC-1.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.urc1FilingDate || l.referenceDate));
        return gap < 21
          ? { ruleId: 'urc2-21d', severity: 'warning', fieldKey: 'urc1FilingDate', message: `Only ${gap} days between URC-2 publication and URC-1 (wait full 21 clear days for public objections u/r 4(1)!).` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => {
    const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.urc1FilingDate || l.referenceDate));
    return `Objection window: ${gap}d (${gap >= 21 ? 'OK ≥21d' : 'SHORTFALL!'})`;
  },
  steps: [
    'Publish URC-2 in 1 English + 1 vernacular daily circulating in proposed RO district.',
    'Wait full 21 days for public/creditor objections & address any raised objections.',
    'Attach newspaper clippings directly to Form URC-1 alongside secured creditor NOC & SPICe+.',
  ],
  errors: [
    { error: 'Filing URC-1 within 21 days of ad', cause: 'Submitting simultaneously with publication.', fix: 'Keep minimum 21-day objection period prior to URC-1 filing!' },
    { error: 'Omitting secured creditor NOC', cause: 'Relying only on newspaper ad.', fix: 'URC-1 requires written NOC from secured creditors as well!' },
  ],
  examAngle: 'Part I conversion chain (Sec. 366): URC-2 (21d ad) → URC-1 + SPICe+ Part B → Fresh COI (with automatic vesting of assets/liabilities u/s 368)!',
});

export const msc2Schema = makePhysicalSchema({
  id: 'msc-2',
  code: 'MSC-2',
  title: 'Certificate of Status of a Dormant Company',
  kind: 'certificate',
  category: 'Other',
  section: 'Sec. 455(2)',
  rulesRef: 'Rule 4, Companies (Miscellaneous) Rules, 2014',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 0,
  windowLabel: 'Issued electronically by RoC upon approving Form MSC-1.',
  eventLabel: 'Date of MSC-2 Certificate',
  custodyRule: 'Permanent (until restored to Active status via MSC-5)',
  inspectionRight: 'Public document; RoC updates Register of Dormant Companies u/s 455(3)',
  feesNote: '₹0 (RoC-issued upon MSC-1 approval).',
  attachmentsList: ['Official Form MSC-2 Certificate PDF', 'Linked MSC-1 SRN & SR (MGT-14)'],
  extraFields: [
    { key: 'msc1Srn', label: 'Parent MSC-1 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'MSC-1') },
    { key: 'dormantYearsPlanned', label: 'Planned Dormancy Duration (max 5 yrs u/s 455(6))', type: 'number', required: true, min: 1, max: 5, defaultValue: 3 },
    { key: 'minBmCalendarSet', label: 'Calendared 1 Board Meeting every half-year (≥90d gap) & annual MSC-3?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v, l) => `5-Yr Strike-Off Horizon: ${addDaysIso(String(v.recordDate || l.referenceDate), 365 * 5)}`,
  steps: [
    'Verify company status switches to "Dormant" on MCA master data.',
    'Continue holding 1 Board Meeting in each half of calendar year (gap ≥90 days) & file annual MSC-3 within 30 days of FY end!',
    'Apply for active status (MSC-4) BEFORE 5 consecutive years elapse to avoid suo motu strike-off u/s 455(6)!',
  ],
  errors: [
    { error: 'Assuming Dormant company has ZERO annual filings', cause: 'Skipping MSC-3 & half-yearly BM.', fix: 'Dormant company MUST still file annual MSC-3 (30 Apr) and hold 2 BMs/yr (≥90d gap)!' },
    { error: 'Remaining dormant >5 consecutive years', cause: 'Ignoring Sec. 455(6).', fix: 'RoC may strike off a company dormant for 5 consecutive years!' },
  ],
  examAngle: 'Dormant lifecycle: MSC-1 → MSC-2 (Cert.) → Annual MSC-3 (30 Apr) → MSC-4 → MSC-5 (Active Cert.) | Max 5 yrs!',
});

export const msc5Schema = makePhysicalSchema({
  id: 'msc-5',
  code: 'MSC-5',
  title: 'Certificate of Status of an Active Company (Post-Dormancy)',
  kind: 'certificate',
  category: 'Other',
  section: 'Sec. 455(5)',
  rulesRef: 'Rule 8(2), Companies (Miscellaneous) Rules, 2014',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 0,
  windowLabel: 'Issued electronically by RoC upon approving Form MSC-4.',
  eventLabel: 'Date of MSC-5 Active Certificate',
  custodyRule: 'Permanent',
  inspectionRight: 'Public document on MCA master file',
  feesNote: '₹0 (RoC-issued post-MSC-4 approval).',
  attachmentsList: ['Official Form MSC-5 Certificate PDF', 'Linked MSC-4 SRN & Return in MSC-3'],
  extraFields: [
    { key: 'msc4Srn', label: 'Parent MSC-4 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'MSC-4') },
    { key: 'normalComplianceActive', label: 'Re-enabled 4 BMs/yr, full AOC-4 & MGT-7/7A annual filing calendar?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Status: ACTIVE | MSC-4: ${String(v.msc4Srn || 'pending')} | Calendar: ${v.normalComplianceActive ? 'UPDATED' : 'PENDING'}`,
  steps: [
    'Verify MCA master data reflects "Active" status upon MSC-5 issuance.',
    'Resume full Board Meeting cadence (4 BMs/yr, max 120d gap) and normal AOC-4 / MGT-7 compliance.',
    'Notify banks, GST, and statutory auditors of active restoration.',
  ],
  errors: [
    { error: 'Continuing to file MSC-3 after MSC-5', cause: 'Outdated compliance tracker.', fix: 'Switch immediately back to normal AOC-4 & MGT-7/7A filings!' },
    { error: 'Resuming significant accounting transactions before MSC-5', cause: 'Acting upon filing MSC-4 before RoC approval.', fix: 'Wait for formal MSC-5 certificate from RoC.' },
  ],
  examAngle: 'Pair check: MSC-2 = Certificate of Dormant status | MSC-5 = Certificate of Active status.',
});

export const stk1Schema = makePhysicalSchema({
  id: 'stk-1',
  code: 'STK-1',
  title: 'Notice by Registrar for Suo Motu Removal of Name (Sec. 248(1))',
  kind: 'notice',
  category: 'Other',
  section: 'Sec. 248(1)',
  rulesRef: 'Rule 3(2), Companies (Removal of Names of Companies from Register) Rules, 2016',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 30,
  windowLabel: 'Company & Directors have EXACTLY 30 DAYS from date of STK-1 notice to send representation & copies of relevant documents!',
  eventLabel: 'Date of STK-1 Notice Issued by RoC',
  custodyRule: '8 years minimum (permanent if contested / struck off)',
  inspectionRight: 'Served by RoC to Company AND all directors at registered office / email',
  feesNote: '₹0 (RoC suo motu notice; reply filed with supporting proofs).',
  attachmentsList: ['Original Form STK-1 Notice PDF', 'Representation Reply + Proof of Active Business / Filings'],
  extraFields: [
    {
      key: 'rocGround',
      label: 'Ground Cited in STK-1 u/s 248(1)',
      type: 'dropdown',
      required: true,
      defaultValue: 'not_carrying_business_2fy',
      options: [
        { value: '1yr_no_commence', label: '248(1)(a) — Failed to commence business within 1 yr' },
        { value: 'not_carrying_business_2fy', label: '248(1)(c) — No business for 2 preceding FYs & no Dormant app.' },
        { value: 'no_inc20a', label: '248(1)(d) — Subscription not paid / no INC-20A within 180d' },
        { value: 'sec12_9_physical', label: '248(1)(e) — No physical RO found on inspection u/s 12(9)' },
      ],
    },
    { key: 'replySentDate', label: 'Date Reply Sent to RoC (leave blank if overdue)', type: 'date' },
  ],
  extraValidators: [
    {
      id: 'stk1-30d',
      description: 'Sec. 248(1) provides strictly 30 days to reply to STK-1.',
      severity: 'error',
      check: (v, _a, l) => {
        if (v.replySentDate) {
          const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.replySentDate));
          return gap > 30
            ? { ruleId: 'stk1-30d', severity: 'error', fieldKey: 'replySentDate', message: `STK-1 reply sent ${gap} days after notice (>30-day statutory deadline u/s 248(1)!).` }
            : null;
        }
        const elapsed = diffDaysIso(String(v.recordDate || l.referenceDate), l.referenceDate);
        return elapsed > 30
          ? { ruleId: 'stk1-30d', severity: 'error', fieldKey: 'replySentDate', message: `30-day STK-1 reply window EXPIRED (${elapsed}d elapsed)! RoC can proceed to STK-5 public notice & STK-7 strike-off!` }
          : null;
      },
    },
  ],
  computeSummary: (v, l) => `Reply due: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)} | Ground: ${String(v.rocGround || '')}`,
  steps: [
    'Verify which Sec. 248(1) ground triggered STK-1 (incl. INC-20A / Sec. 12(9) physical RO visit!).',
    'Draft representation attaching bank statements, GST returns, active invoices, or pending FS/AR SRNs.',
    'Submit response to RoC strictly within 30 days to prevent STK-5 public notice & STK-7 dissolution.',
  ],
  errors: [
    { error: 'Ignoring STK-1 because company has assets / pending litigation', cause: 'Assuming RoC checks GST/bank records.', fix: 'Unanswered STK-1 causes silent dissolution via STK-7 — freezing bank accounts & disqualifying access!' },
    { error: 'Confusing STK-1 (RoC suo motu) with STK-2 (voluntary)', cause: 'Mixing strike-off tracks.', fix: 'STK-1 → STK-5 → STK-7 (suo motu); STK-2 → STK-6 → STK-7 (voluntary)!' },
  ],
  examAngle: 'Two Sec. 248 tracks: Suo Motu (STK-1 → 30d reply → STK-5 → STK-7) | Voluntary (SR → STK-2 + STK-3 + STK-8 → STK-6 → STK-7)!',
});

export const stk3Schema = makePhysicalSchema({
  id: 'stk-3',
  code: 'STK-3',
  title: 'Indemnity Bond by Every Director for Voluntary Strike-Off',
  kind: 'physical',
  category: 'Other',
  section: 'Sec. 248(2)',
  rulesRef: 'Rule 4(3)(i), Companies (Removal of Names of Companies) Rules, 2016',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 0,
  windowLabel: 'Notarised Indemnity Bond signed by EVERY director — attached to Form STK-2.',
  eventLabel: 'Date of Execution / Notarisation',
  custodyRule: 'Permanent (attached to STK-2 strike-off dossier)',
  inspectionRight: 'Public attachment to STK-2 on MCA master file',
  feesNote: 'Non-judicial stamp paper + notary cost (varies by state; attached to ₹10,000 STK-2).',
  fixedFee: 500,
  attachmentsList: ['Notarised Form STK-3 Indemnity Bond (Stamp Paper)', 'STK-4 Affidavit (Every Director) & STK-2 SRN'],
  extraFields: [
    { key: 'totalDirectors', label: 'Total Active Directors on Board', type: 'number', required: true, min: 1, defaultValue: 2 },
    { key: 'directorsSignedCount', label: 'Number of Directors Who Signed STK-3', type: 'number', required: true, min: 0, defaultValue: 2 },
    { key: 'dulyNotarised', label: 'Executed on non-judicial stamp paper & duly NOTARISED?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'stk3-all-dirs',
      description: 'Every single director must execute and notarise STK-3.',
      severity: 'error',
      check: (v) =>
        Number(v.directorsSignedCount || 0) < Number(v.totalDirectors || 0)
          ? { ruleId: 'stk3-all-dirs', severity: 'error', fieldKey: 'directorsSignedCount', message: `All ${String(v.totalDirectors)} directors MUST sign STK-3 (only ${String(v.directorsSignedCount)} signed)! RoC rejects incomplete bonds.` }
          : !v.dulyNotarised
          ? { ruleId: 'stk3-notary', severity: 'error', fieldKey: 'dulyNotarised', message: 'STK-3 Indemnity Bond MUST be executed on state stamp paper & notarised!' }
          : null,
    },
  ],
  computeSummary: (v) => `Signed: ${String(v.directorsSignedCount || 0)}/${String(v.totalDirectors || 0)} | Notarised: ${v.dulyNotarised ? 'YES' : 'NO'}`,
  steps: [
    'Prepare STK-3 on appropriate state non-judicial stamp paper (jointly or individually by EVERY director).',
    'Get notarised with witness signatures (or apostilled if executed abroad!).',
    'Attach with STK-4 affidavits & STK-8 statement of accounts inside Form STK-2 (CPACE centre processing!).',
  ],
  errors: [
    { error: 'Missing apostille for NRI / foreign director STK-3', cause: 'Using local Indian notary for overseas signature.', fix: 'Documents executed outside India MUST be notarised & apostilled/consularised!' },
    { error: 'Directors thinking strike-off extinguishes personal tax/debt liability', cause: 'Misreading indemnity scope.', fix: 'Sec. 248(7) & STK-3 make directors/officers personally liable to settle future discovered liabilities!' },
  ],
  examAngle: 'STK-2 pack checklist: SR (75% paid-up / 3/4th members) + STK-3 (notarised indemnity) + STK-4 (affidavit) + STK-8 (CA-certified ≤30d old)!',
});

export const stk56Schema = makePhysicalSchema({
  id: 'stk-5-6',
  code: 'STK-5/6',
  title: 'Public Notice of Proposed Removal of Name (STK-5 Suo Motu / STK-6 Voluntary)',
  kind: 'notice',
  category: 'Other',
  section: 'Sec. 248(4)',
  rulesRef: 'Rule 7, Companies (Removal of Names of Companies) Rules, 2016',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 30,
  windowLabel: 'Published by RoC/CPACE on MCA website, Official Gazette & newspapers — 30 DAYS objection window!',
  eventLabel: 'Date of Publication (STK-5 / STK-6)',
  custodyRule: 'Permanent (part of dissolution record)',
  inspectionRight: 'Public Gazette, MCA website & English/vernacular newspapers',
  feesNote: '₹0 (published by RoC / CPACE; objections filed directly with RoC/IT/GST).',
  attachmentsList: ['Official Gazette / MCA STK-5 or STK-6 Public Notice PDF', 'Intimation to Income Tax / GST / Regulators'],
  extraFields: [
    {
      key: 'noticeFormVariant',
      label: 'Public Notice Form Type',
      type: 'dropdown',
      required: true,
      defaultValue: 'stk_5',
      options: [
        { value: 'stk_5', label: 'STK-5 — Suo Motu Removal u/s 248(1)' },
        { value: 'stk_6', label: 'STK-6 — Voluntary Application Removal u/s 248(2) (CPACE)' },
      ],
    },
    { key: 'gazetteNumber', label: 'Official Gazette / Notice Ref.', type: 'text', required: true, placeholder: 'RoC-MUM/248/STK-5/2026/04' },
    { key: 'objectionReceived', label: 'Any objection received from IT Dept / GST / Creditors within 30 days?', type: 'checkbox', defaultValue: false },
  ],
  computeSummary: (v, l) => `${v.noticeFormVariant === 'stk_6' ? 'STK-6 (Voluntary)' : 'STK-5 (Suo Motu)'} | 30d window closes: ${addDaysIso(String(v.recordDate || l.referenceDate), 30)}`,
  steps: [
    'Track MCA website & Official Gazette publication date immediately.',
    'Monitor Income Tax / GST / regulatory authority objections during the 30-day window.',
    'Note: Once 30 days lapse without valid objection & liabilities covered, RoC issues final Form STK-7!',
  ],
  errors: [
    { error: 'Ignoring STK-5 thinking RoC will remind again', cause: 'Missing Gazette notification.', fix: 'STK-5/6 is the FINAL 30-day objection gate before dissolution via STK-7!' },
    { error: 'Assuming CPACE does not send IT Dept notice', cause: 'Hiding pending tax demands.', fix: 'CPACE routinely intimates Income Tax, GST & sectoral regulators under Rule 7(2).' },
  ],
  examAngle: 'Distinguish STK-5 (RoC suo motu 248(1)) vs STK-6 (Company voluntary 248(2)) — both carry 30-day objection window before STK-7!',
});

export const stk7Schema = makePhysicalSchema({
  id: 'stk-7',
  code: 'STK-7',
  title: 'Notice of Striking Off and Dissolution (Official Gazette)',
  kind: 'notice',
  category: 'Other',
  section: 'Sec. 248(5)',
  rulesRef: 'Rule 9, Companies (Removal of Names of Companies) Rules, 2016',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 0,
  windowLabel: 'Published in Official Gazette — company stands DISSOLVED from date of publication!',
  eventLabel: 'Date of STK-7 Gazette Publication',
  custodyRule: 'Permanent (dissolution & NCLT revival clock baseline)',
  inspectionRight: 'Official Gazette of India & MCA master data ("Strike Off")',
  feesNote: '₹0 (published by RoC / CPACE upon dissolution).',
  attachmentsList: ['Official Gazette STK-7 Dissolution Notice', 'CIN Status Screenshot ("Strike Off")'],
  extraFields: [
    { key: 'gazetteDate', label: 'Official Gazette Publication Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'gazetteRef', label: 'STK-7 Gazette Notification No.', type: 'text', required: true, placeholder: 'S.O. 1234(E) / RoC-MUM/STK-7' },
    { key: 'revivalWindowAck', label: 'Noted Sec. 252 appeal clocks (3 yrs any person / 20 yrs co., member, creditor, workman)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v, l) => {
    const d = String(v.gazetteDate || v.recordDate || l.referenceDate);
    return `Dissolved! Sec. 252(1) 3yr: ${addDaysIso(d, 365 * 3)} | Sec. 252(3) 20yr: ${addDaysIso(d, 365 * 20)}`;
  },
  steps: [
    'Save Gazette copy permanently — company ceases to exist u/s 250 EXCEPT for realising dues & discharging obligations!',
    'Note Sec. 252(1) appeal to NCLT: Any aggrieved person within 3 YEARS of RoC order.',
    'Note Sec. 252(3) appeal to NCLT: Company / Member / Creditor / Workman within 20 YEARS of Gazette publication!',
  ],
  errors: [
    { error: 'Confusing 3-year vs 20-year NCLT revival clocks', cause: 'Mixing Sec. 252(1) and 252(3).', fix: '252(1) Any person = 3 yrs from order | 252(3) Co./Member/Creditor/Workman = 20 yrs from Gazette!' },
    { error: 'Assuming director liability ends upon STK-7', cause: 'Misreading Sec. 250.', fix: 'Sec. 248(7): Liability of every director, manager, officer & member CONTINUES & may be enforced!' },
  ],
  examAngle: 'Classic CA Final favourite: STK-7 → Sec. 250 effect → Sec. 248(7) continuing liability → Sec. 252 NCLT revival (3 yrs vs 20 yrs)!',
});

export const stk8Schema = makePhysicalSchema({
  id: 'stk-8',
  code: 'STK-8',
  title: 'Statement of Accounts for Strike-Off (CA-Certified, ≤30 Days Old)',
  kind: 'report',
  category: 'Other',
  section: 'Sec. 248(2)',
  rulesRef: 'Rule 4(3)(ii), Companies (Removal of Names of Companies) Rules, 2016',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 30,
  windowLabel: 'Statement of Accounts MUST NOT be older than 30 DAYS preceding the date of filing Form STK-2!',
  eventLabel: 'Date of Statement of Accounts (Cut-Off)',
  custodyRule: 'Permanent (attached to Form STK-2)',
  inspectionRight: 'Public attachment to Form STK-2 on MCA master file',
  feesNote: '₹0 RoC standalone fee (CA certification fee private; attached to STK-2).',
  attachmentsList: ['Signed Form STK-8 Statement of Accounts (with ICAI UDIN)', 'Bank Closure Certificate Showing ₹0 Balance'],
  extraFields: [
    { key: 'stk2FilingDate', label: 'Actual / Planned STK-2 Filing Date', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 10) },
    { key: 'caUdin', label: 'Certifying CA ICAI UDIN', type: 'text', required: true, placeholder: '26123456AAAAAA1234' },
    { key: 'totalLiabilitiesInr', label: 'Total Unpaid Liabilities on Cut-Off Date (must be ₹0!)', type: 'amount', required: true, min: 0, defaultValue: 0 },
  ],
  extraValidators: [
    {
      id: 'stk8-30d-fresh',
      description: 'Rule 4(3)(ii) strictly prohibits STK-8 older than 30 days on STK-2 date.',
      severity: 'error',
      check: (v, _a, l) => {
        const age = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.stk2FilingDate || l.referenceDate));
        return age > 30
          ? { ruleId: 'stk8-30d-fresh', severity: 'error', fieldKey: 'stk2FilingDate', message: `STK-8 Statement is ${age} days old on STK-2 filing date (>30-day Rule 4(3)(ii) ceiling — CPACE WILL REJECT)!` }
          : null;
      },
    },
    {
      id: 'stk8-zero-liab',
      description: 'All liabilities must be extinguished before filing STK-2.',
      severity: 'warning',
      check: (v) =>
        Number(v.totalLiabilitiesInr || 0) > 0
          ? { ruleId: 'stk8-zero-liab', severity: 'warning', fieldKey: 'totalLiabilitiesInr', message: `Liabilities of ${formatInr(Number(v.totalLiabilitiesInr))} remain unpaid! Settle all creditors & close bank account before strike-off.` }
          : null,
    },
  ],
  computeSummary: (v, l) => {
    const age = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.stk2FilingDate || l.referenceDate));
    return `Age at STK-2: ${age}d (${age <= 30 ? 'FRESH ≤30d' : 'STALE >30d!'}) | Liab: ${formatInr(Number(v.totalLiabilitiesInr || 0))}`;
  },
  steps: [
    'Clear all statutory dues, creditors, loans, and close company bank account (NIL balance).',
    'Prepare Statement of Accounts in exact Form STK-8 format certified by CA in practice WITH valid ICAI UDIN.',
    'Ensure STK-2 is filed STRICTLY within 30 days from STK-8 cut-off date (NOT last audited FY balance sheet!).',
  ],
  errors: [
    { error: 'Attaching last audited 31 March Balance Sheet as STK-8', cause: 'Ignoring 30-day freshness rule.', fix: 'Rule 4(3)(ii): STK-8 must be drawn NOT earlier than 30 days before STK-2 date!' },
    { error: 'Omitting ICAI UDIN on CA certificate', cause: 'Forgetting mandatory ICAI rule.', fix: 'CPACE rejects STK-8 missing valid CA UDIN!' },
  ],
  examAngle: '#1 CPACE rejection reason for STK-2: STK-8 statement older than 30 days or showing non-zero liabilities/open bank account!',
});

export const PHYSICAL_MGT_BEN_DIR_MBP_SCHEMAS: Record<string, FormSchema> = {
  // Meetings & SBO (8)
  'mgt-1': mgt1Schema,
  'mgt-2': mgt2Schema,
  'mgt-3': mgt3Schema,
  'mgt-12': mgt12Schema,
  'mgt-13': mgt13Schema,
  'ben-1': ben1Schema,
  'ben-3': ben3Schema,
  'ben-4': ben4Schema,
  // Accounts & Cost Audit (4)
  'aoc-3': aoc3Schema,
  'aoc-3a': aoc3aSchema,
  'cra-1': cra1Schema,
  'cra-3': cra3Schema,
  // Directors, Registers & Secretarial Audit (9)
  'dir-3a': dir3aSchema,
  'dir-3b': dir3bSchema,
  'dir-8': dir8Schema,
  'dir-9': dir9Schema,
  'dir-10': dir10Schema,
  'mbp-2': mbp2Schema,
  'mbp-3': mbp3Schema,
  'mbp-4': mbp4Schema,
  'mr-3': mr3Schema,
  // Strike-Off, Foreign, URC & Dormant Physical (9)
  'fc-5': fc5Schema,
  'urc-2': urc2Schema,
  'msc-2': msc2Schema,
  'msc-5': msc5Schema,
  'stk-1': stk1Schema,
  'stk-3': stk3Schema,
  'stk-5-6': stk56Schema,
  'stk-7': stk7Schema,
  'stk-8': stk8Schema,
};
