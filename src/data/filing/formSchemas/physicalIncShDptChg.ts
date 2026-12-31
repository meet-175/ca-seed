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

function formatInr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

function getLatestSrn(ledger: CompanyLedger, prefix: string): string {
  const m = [...ledger.filings]
    .reverse()
    .find((f) => f.form.toUpperCase().startsWith(prefix.toUpperCase()) && Boolean(f.srn));
  return m?.srn || '';
}

type PhysicalKind = 'physical' | 'register' | 'certificate' | 'notice' | 'deed';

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
      ? 'Newspaper Notice / Ad'
      : spec.kind === 'deed'
      ? 'Statutory Trust Deed'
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
        `Processing Type: ${kindLabel} (Physical / Internal / Issued Record — not standalone STP e-form).`,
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
// A. INCORPORATION & CONVERSION (12 forms)
// ============================================================================
export const inc8Schema = makePhysicalSchema({
  id: 'inc-8',
  code: 'INC-8',
  title: 'Declaration by Professional on Incorporation Compliance',
  kind: 'physical',
  category: 'Incorporation',
  section: 'Sec. 7(1)(b)',
  rulesRef: 'Rule 14, Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'inc-1-3',
  windowDays: 0,
  windowLabel: 'Submitted concurrently with SPICe+ Part B at incorporation.',
  eventLabel: 'Date of Declaration',
  custodyRule: 'Permanent (part of incorporation records)',
  inspectionRight: 'Public document on MCA master file post-incorporation',
  feesNote: '₹0 standalone fee (attached inside SPICe+ Part B).',
  attachmentsList: ['Signed INC-8 Declaration by Advocate / CA / CS / CMA', 'COP / Bar Council Enrolment Proof'],
  extraFields: [
    {
      key: 'professionalType',
      label: 'Certifying Professional Role',
      type: 'dropdown',
      required: true,
      defaultValue: 'pca',
      options: [
        { value: 'pca', label: 'Chartered Accountant in Practice (PCA)' },
        { value: 'pcs', label: 'Company Secretary in Practice (PCS)' },
        { value: 'pcma', label: 'Cost Accountant in Practice (PCMA)' },
        { value: 'advocate', label: 'Advocate (Supreme Court / High Court)' },
      ],
    },
    { key: 'copNumber', label: 'Membership / COP / Bar Enrolment No.', type: 'text', required: true, placeholder: 'e.g. 123456' },
    { key: 'spiceSrn', label: 'Linked SPICe+ Part B SRN', type: 'text', pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'SPICe') },
    { key: 'actRulesVerified', label: 'Confirmed all Sec. 7 & Incorporation Rules requirements met?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'inc8-verified',
      description: 'Declaration must affirm full statutory compliance.',
      severity: 'error',
      check: (v) =>
        v.actRulesVerified ? null : { ruleId: 'inc8-verified', severity: 'error', fieldKey: 'actRulesVerified', message: 'INC-8 requires unconditional declaration of compliance with the Act & Rules.' },
    },
  ],
  computeSummary: (v) => `Professional: ${String(v.professionalType || 'pca').toUpperCase()} | Compliance: ${v.actRulesVerified ? 'AFFIRMED' : 'INCOMPLETE'}`,
  steps: ['Verify KYC of all subscribers & first directors.', 'Sign INC-8 declaring all Sec. 7 requirements satisfied (now embedded in SPICe+ declaration too).', 'Retain signed copy permanently with incorporation dossier.'],
  errors: [
    { error: 'False declaration in INC-8', cause: 'Certifying without checking subscriber identity/address.', fix: 'Conduct physical KYC verification — false certification attracts Sec. 447 fraud liability!' },
    { error: 'Non-practising member signing', cause: 'Using CA/CS without active COP.', fix: 'Only a professional IN PRACTICE (active COP) or Advocate may sign u/s 7(1)(b).' },
  ],
  examAngle: 'Sec. 7(1)(b) pairs Professional Declaration (INC-8) with Subscriber/Director Affidavit/Declaration (INC-9). False info triggers Sec. 7(5)/(6) → Sec. 447!',
});

export const inc11Schema = makePhysicalSchema({
  id: 'inc-11',
  code: 'INC-11',
  title: 'Certificate of Incorporation (COI)',
  kind: 'certificate',
  category: 'Incorporation',
  section: 'Sec. 7(2)',
  rulesRef: 'Rule 18, Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'inc-1-3',
  windowDays: 0,
  windowLabel: 'Issued electronically by CRC upon SPICe+ Part B approval.',
  eventLabel: 'Date of Incorporation',
  custodyRule: 'Permanent (charter document)',
  inspectionRight: 'Public document; inspectable at RO & MCA portal',
  feesNote: '₹0 (system-generated RoC/CRC certificate with PAN & TAN).',
  attachmentsList: ['Official INC-11 COI PDF with CIN, PAN & TAN', 'Linked SPICe+ Part B / e-MOA / e-AOA Copies'],
  extraFields: [
    { key: 'panNumber', label: 'Allotted Company PAN (printed on COI)', type: 'text', required: true, pattern: '^(?:[A-Z]{5}[0-9]{3}[A-Z]|(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[A-Z0-9_-]{3,16}|[A-Z]{5}[0-9]{4}[A-Z])$', patternMessage: '9-char dummy PAN (e.g., DEMOC123A; real PAN is 10 chars).', placeholder: 'DEMOC123A' },
    { key: 'tanNumber', label: 'Allotted Company TAN', type: 'text', required: true, placeholder: 'DEMO1234A' },
    { key: 'rocOffice', label: 'Issuing RoC / CRC Jurisdiction', type: 'text', required: true, defaultValue: 'Central Registration Centre (CRC), Manesar' },
  ],
  computeSummary: (v, l) => `COI Active | CIN: ${String(v.cin || l.identity.cin)} | INC-20A due: ${addDaysIso(String(v.recordDate || l.referenceDate), 180)}`,
  steps: ['Download signed COI from MCA V3 immediately upon approval.', 'Verify exact spelling of legal name, CIN, PAN, and TAN.', 'Calendar 180-day INC-20A commencement clock & 30-day first auditor appointment (Sec. 139(6)).'],
  errors: [
    { error: 'Ignoring 180-day INC-20A clock post-COI', cause: 'Assuming COI alone permits borrowing/business.', fix: 'File INC-20A within 180 days of COI date u/s 10A.' },
    { error: 'Misreading legal status of COI', cause: 'Assuming COI cannot be challenged for illegal objects.', fix: 'COI is conclusive proof of registration — NOT legality of objects (Sec. 7(6) NCLT powers).' },
  ],
  examAngle: 'Classic Company Law: COI creates body corporate (Sec. 9), starts 30-day RO verification (if not chosen), 30-day first BM (Sec. 173), 30-day first auditor, and 180-day INC-20A!',
});

export const inc11aSchema = makePhysicalSchema({
  id: 'inc-11a',
  code: 'INC-11A',
  title: 'Certificate of Incorporation (Conversion: Unlimited → Limited)',
  kind: 'certificate',
  category: 'Incorporation',
  section: 'Sec. 18 & Sec. 65',
  rulesRef: 'Rule 37, Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'pc-1.1',
  windowDays: 0,
  windowLabel: 'Issued by RoC after approving Form INC-27 conversion.',
  eventLabel: 'Date of Fresh COI (INC-11A)',
  custodyRule: 'Permanent',
  inspectionRight: 'Public document on MCA master file',
  feesNote: '₹0 (issued by RoC after INC-27 fee paid).',
  attachmentsList: ['Fresh INC-11A COI PDF', 'INC-27 SRN & Newspaper Notice Clippings'],
  extraFields: [
    { key: 'inc27Srn', label: 'Parent INC-27 Conversion SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'INC-27') },
    { key: 'previousName', label: 'Former Unlimited Company Name', type: 'text', required: true, placeholder: 'ABC Unlimited Co' },
    { key: 'netWorthCertified', label: 'Positive Net Worth Certified by CA (no dividend/reduction bar)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Unlimited → Limited | INC-27: ${String(v.inc27Srn || 'pending')} | Net Worth OK: ${v.netWorthCertified ? 'YES' : 'NO'}`,
  steps: ['Pass SR (MGT-14), publish newspaper notice, send creditor/debenture notice.', 'File INC-27 with solvency declaration & auditor certificate.', 'Update letterheads, GST, PAN, bank mandates & share certificates with fresh Limited name.'],
  errors: [
    { error: 'Ignoring pre-conversion unlimited liability for past debts', cause: 'Assuming conversion extinguishes historic member liability.', fix: 'Sec. 18(3): Conversion does NOT affect debts/liabilities incurred before conversion!' },
    { error: 'Failing to update statutory registers & MOA/AOA', cause: 'Continuing old name post-INC-11A.', fix: 'Update every copy of MOA/AOA immediately u/s 15.' },
  ],
  examAngle: 'Cross-link: MGT-14 → Newspaper Notice → INC-27 → INC-11A. Pre-conversion liabilities remain untouched u/s 18(3).',
});

export const inc11bSchema = makePhysicalSchema({
  id: 'inc-11b',
  code: 'INC-11B',
  title: 'Certificate of Incorporation (Conversion: Guarantee → Shares)',
  kind: 'certificate',
  category: 'Incorporation',
  section: 'Sec. 18',
  rulesRef: 'Rule 39, Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'pc-1.1',
  windowDays: 0,
  windowLabel: 'Issued by RoC post-approval of Form INC-27 (Rule 39).',
  eventLabel: 'Date of Fresh COI (INC-11B)',
  custodyRule: 'Permanent',
  inspectionRight: 'Public document on MCA master file',
  feesNote: '₹0 (RoC-issued upon INC-27 approval).',
  attachmentsList: ['Fresh INC-11B COI PDF', 'Altered MOA/AOA & Share Capital Structure'],
  extraFields: [
    { key: 'inc27Srn', label: 'Parent INC-27 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'INC-27') },
    { key: 'initialShareCapitalInr', label: 'Converted Share Capital Amount (INR)', type: 'amount', required: true, min: 1, ledgerPrefill: (l) => l.constitution.paidUpCapital || 100000 },
    { key: 'noPendingDefault', label: 'No default in filing FS/AR or repayment of debts?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Guarantee → Shares | Capital: ${formatInr(Number(v.initialShareCapitalInr || 0))} | Clean Record: ${v.noPendingDefault ? 'YES' : 'NO'}`,
  steps: ['Pass SR adopting altered MOA/AOA with share capital clause.', 'File MGT-14 and INC-27 with creditor list & solvency affidavit.', 'Issue SH-1 share certificates within 2 months & open Register of Members (MGT-1).'],
  errors: [
    { error: 'Omitting stamp duty on newly adopted share capital', cause: 'Treating Rule 39 conversion as duty-exempt.', fix: 'Pay differential state stamp duty on authorised share capital.' },
    { error: 'Not issuing SH-1 certificates post-conversion', cause: 'Leaving guarantee members without share folios.', fix: 'Issue SH-1 within 2 months and update MGT-1.' },
  ],
  examAngle: 'Distinguish INC-11A (Unlimited → Limited) vs INC-11B (Guarantee → Shares) vs INC-25 (Name change COI).',
});

export const inc13Schema = makePhysicalSchema({
  id: 'inc-13',
  code: 'INC-13',
  title: 'Memorandum of Association (Section 8 Company)',
  kind: 'physical',
  category: 'Incorporation',
  section: 'Sec. 8(1)',
  rulesRef: 'Rule 19(2), Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'ch1ch2-g1-sec8',
  windowDays: 0,
  windowLabel: 'Physical PDF template attached with SPICe+ Part B / INC-12.',
  eventLabel: 'Date of Signing INC-13',
  custodyRule: 'Permanent (charter document)',
  inspectionRight: 'Members free u/s 17 (within 7d copy on ₹10/page fee); public on MCA',
  feesNote: '₹0 standalone fee (no e-MOA INC-33 used for Sec. 8 — physical INC-13 required!).',
  attachmentsList: ['Signed Physical Form INC-13 MOA (Charitable Objects)', 'Subscriber Signature Witness Page'],
  extraFields: [
    {
      key: 'charitableObject',
      label: 'Primary Sec. 8 Object',
      type: 'dropdown',
      required: true,
      defaultValue: 'education',
      options: [
        { value: 'education', label: 'Education / Research / Sports' },
        { value: 'social_welfare', label: 'Social Welfare / Charity / Religion' },
        { value: 'environment', label: 'Protection of Environment / Science / Art' },
        { value: 'commerce', label: 'Promotion of Commerce' },
      ],
    },
    { key: 'dividendProhibitedClause', label: 'Clause X explicitly prohibits dividend distribution to members?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'subscriberCount', label: 'Number of Subscribers (min 2 Pvt / 7 Pub)', type: 'number', required: true, min: 2, defaultValue: 2 },
  ],
  extraValidators: [
    {
      id: 'inc13-no-div',
      description: 'Sec. 8 MOA must strictly prohibit dividend.',
      severity: 'error',
      check: (v) =>
        v.dividendProhibitedClause ? null : { ruleId: 'inc13-no-div', severity: 'error', fieldKey: 'dividendProhibitedClause', message: 'Section 8 MOA (INC-13) MUST prohibit payment of any dividend to members u/s 8(1)(c).' },
    },
  ],
  computeSummary: (v) => `Sec. 8 MOA | Object: ${String(v.charitableObject || '').toUpperCase()} | No-Div Clause: ${v.dividendProhibitedClause ? 'OK' : 'MISSING'}`,
  steps: ['Draft objects strictly aligned with Sec. 8(1)(a) using prescribed INC-13 format (NOT INC-33!).', 'Obtain wet signatures of all subscribers & independent witness.', 'Attach PDF to SPICe+ Part B (new) or INC-12 (existing converting to Sec. 8).'],
  errors: [
    { error: 'Using INC-33 (e-MOA) instead of physical INC-13', cause: 'Applying standard private company incorporation flow.', fix: 'Section 8 companies MUST attach physical PDF Form INC-13.' },
    { error: 'Commercial profit-sharing clause inside objects', cause: 'Drafting broad ancillary clauses.', fix: 'State profits will be applied SOLELY to promote objects with zero dividend.' },
  ],
  examAngle: 'Important trap: Sec. 8 cannot alter MOA/AOA without prior CG/RoC approval u/s 8(4), and CANNOT amalgamate with non-similar-object company!',
});

export const inc14Schema = makePhysicalSchema({
  id: 'inc-14',
  code: 'INC-14',
  title: 'Declaration by Advocate / CA / CS / CMA for Section 8 Company',
  kind: 'physical',
  category: 'Incorporation',
  section: 'Sec. 8',
  rulesRef: 'Rule 19(3)(b) & 20(2)(b), Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'ch1ch2-g1-sec8',
  windowDays: 0,
  windowLabel: 'Attached with SPICe+ Part B or INC-12 (Licence application).',
  eventLabel: 'Date of INC-14 Declaration',
  custodyRule: 'Permanent',
  inspectionRight: 'Public document on MCA portal',
  feesNote: '₹0 standalone fee (attached to SPICe+ / INC-12).',
  attachmentsList: ['Signed Form INC-14 Declaration', 'Draft INC-13 MOA & 3-Year Income/Expenditure Projection'],
  extraFields: [
    { key: 'certifierRole', label: 'Practising Professional', type: 'dropdown', required: true, defaultValue: 'pcs', options: [{ value: 'pcs', label: 'PCS' }, { value: 'pca', label: 'PCA' }, { value: 'pcma', label: 'PCMA' }, { value: 'advocate', label: 'Advocate' }] },
    { key: 'copNo', label: 'COP / Enrolment Number', type: 'text', required: true, placeholder: 'FCS 9876' },
    { key: 'moaReviewed', label: 'Confirmed draft MOA/AOA strictly conforms to Sec. 8 & Rules?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Sec. 8 Certifier: ${String(v.certifierRole || 'pcs').toUpperCase()} | Draft Conforms: ${v.moaReviewed ? 'YES' : 'NO'}`,
  steps: ['Scrutinise draft INC-13 MOA and AOA for zero commercial distribution clauses.', 'Check 3-year projected income & expenditure statement.', 'Execute INC-14 on professional letterhead/prescribed format alongside subscriber INC-15.'],
  errors: [
    { error: 'Omitting INC-14 on existing company conversion (INC-12)', cause: 'Thinking it only applies to new incorporations.', fix: 'INC-14 is mandatory for BOTH SPICe+ (Rule 19) AND INC-12 (Rule 20).' },
    { error: 'Mismatch in professional COP validity date', cause: 'Outdated certificate of practice.', fix: 'Verify active COP before signing.' },
  ],
  examAngle: 'Pair check: Sec. 8 licence needs INC-13 (MOA) + INC-14 (Professional) + INC-15 (Subscribers) → INC-16/17 (Licence).',
});

export const inc15Schema = makePhysicalSchema({
  id: 'inc-15',
  code: 'INC-15',
  title: 'Declaration by Each Person Making Section 8 Application',
  kind: 'physical',
  category: 'Incorporation',
  section: 'Sec. 8',
  rulesRef: 'Rule 19(3)(d) & 20(2)(d), Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'ch1ch2-g1-sec8',
  windowDays: 0,
  windowLabel: 'Signed by each applicant/subscriber & filed with SPICe+ / INC-12.',
  eventLabel: 'Date of Signing INC-15',
  custodyRule: 'Permanent',
  inspectionRight: 'Public document on MCA portal',
  feesNote: '₹0 standalone fee.',
  attachmentsList: ['Individual INC-15 Declarations (Every Applicant)', 'Identity & Address Proofs'],
  extraFields: [
    { key: 'applicantName', label: 'Applicant / Promoter Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Promoter' },
    { key: 'applicantsTotal', label: 'Total Applicants Signing Separate INC-15s', type: 'number', required: true, min: 2, defaultValue: 2 },
    { key: 'conformsToSec8', label: 'Each applicant declares zero personal profit/dividend?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `${String(v.applicantsTotal || 2)} Individual Declarations | Confirmed: ${v.conformsToSec8 ? 'YES' : 'NO'}`,
  steps: ['Prepare a SEPARATE INC-15 declaration for each promoter/subscriber (not a combined sheet if CRC flags it).', 'Collect wet signatures with date & place.', 'Attach merged PDF inside SPICe+ Part B or INC-12.'],
  errors: [
    { error: 'Uploading only 1 applicant’s INC-15', cause: 'Assuming first director suffices.', fix: 'Every single person making the application must sign INC-15.' },
    { error: 'Missing date/place or outdated prescribed text', cause: 'Using pre-2014 format.', fix: 'Use latest Rule 19/20 INC-15 template.' },
  ],
  examAngle: 'Check Rule 19 vs Rule 20: Rule 19 = new Sec. 8 (INC-16 licence); Rule 20 = existing co. converting to Sec. 8 (INC-17 licence).',
});

export const inc1617Schema = makePhysicalSchema({
  id: 'inc-16-17',
  code: 'INC-16/17',
  title: 'Section 8 Licence (INC-16 New Company / INC-17 Existing Company)',
  kind: 'certificate',
  category: 'Incorporation',
  section: 'Sec. 8(1) & Sec. 8(5)',
  rulesRef: 'Rule 19(4) & Rule 20(3), Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'ch1ch2-g1-sec8',
  windowDays: 0,
  windowLabel: 'Issued by CRC / RoC upon approving SPICe+ (INC-16) or INC-12 (INC-17).',
  eventLabel: 'Date of Licence Issuance',
  custodyRule: 'Permanent (charter licence)',
  inspectionRight: 'Public document; display licence number at RO & filings',
  feesNote: '₹0 (issued by RoC/CRC post-application approval).',
  attachmentsList: ['Official INC-16 or INC-17 Section 8 Licence PDF', 'Conditions Schedule Attached to Licence'],
  extraFields: [
    { key: 'licenceVariant', label: 'Licence Type', type: 'dropdown', required: true, defaultValue: 'inc_16', options: [{ value: 'inc_16', label: 'INC-16 — New Sec. 8 Company (u/s 8(1))' }, { value: 'inc_17', label: 'INC-17 — Existing Co. Converted to Sec. 8 (u/s 8(5))' }] },
    { key: 'licenceNumber', label: 'Allotted Licence Number', type: 'text', required: true, placeholder: 'e.g. 123456' },
    { key: 'exemptLimitedWord', label: 'Exempt from adding "Limited" / "Private Limited" suffix?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `${v.licenceVariant === 'inc_17' ? 'INC-17 (Existing)' : 'INC-16 (New)'} | Licence #${String(v.licenceNumber || 'pending')}`,
  steps: ['Record licence number permanently in statutory registers & website disclosures.', 'Comply strictly with attached CG conditions (no dividend, prior approval for MOA/AOA alteration).', 'Remember: Sec. 8 licence can be REVOKED u/s 8(6) by CG for fraud/breach!'],
  errors: [
    { error: 'Swapping INC-16 and INC-17 references', cause: 'Confusing new incorporation vs conversion.', fix: 'INC-16 = new company (SPICe+); INC-17 = existing company conversion (INC-12).' },
    { error: 'Forgetting RD approval before converting OUT of Sec. 8', cause: 'Attempting ordinary SR conversion.', fix: 'Exiting Sec. 8 requires INC-18 (RD) + INC-19 newspaper ad + INC-20.' },
  ],
  examAngle: 'Sec. 8(6) revocation leads to winding up or amalgamation with another Sec. 8 co. with similar objects — surplus NEVER goes to members!',
});

export const inc19Schema = makePhysicalSchema({
  id: 'inc-19',
  code: 'INC-19',
  title: 'Newspaper Notice for Conversion of Section 8 Company',
  kind: 'notice',
  category: 'Incorporation',
  section: 'Sec. 8(4)(ii)',
  rulesRef: 'Rule 22(1), Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'ch1ch2-g1-sec8',
  windowDays: 7,
  windowLabel: 'Publish within 1 WEEK from date of filing INC-18 with Regional Director (30-day objection window).',
  eventLabel: 'Date of Filing INC-18',
  custodyRule: '8 years minimum (permanent recommended with conversion file)',
  inspectionRight: 'Published publicly in English + vernacular newspapers & website',
  feesNote: '₹0 RoC fee (newspaper publication cost paid directly).',
  attachmentsList: ['Vernacular Newspaper Full-Page Clipping', 'English Newspaper Clipping & INC-18 Copy'],
  extraFields: [
    { key: 'inc18Srn', label: 'Linked INC-18 RD Application SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'INC-18') },
    { key: 'publicationDate', label: 'Newspaper Publication Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'vernacularPaper', label: 'Vernacular Newspaper Name', type: 'text', required: true, placeholder: 'e.g. Loksatta / Gujarat Samachar' },
  ],
  extraValidators: [
    {
      id: 'inc19-7d',
      description: 'INC-19 must be published within 1 week of filing INC-18.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.publicationDate || l.referenceDate));
        return gap > 7 ? { ruleId: 'inc19-7d', severity: 'warning', fieldKey: 'publicationDate', message: `INC-19 published ${gap} days after INC-18 (>7-day Rule 22 limit!).` } : null;
      },
    },
  ],
  computeSummary: (v, l) => `Obj. window closes: ${addDaysIso(String(v.publicationDate || l.referenceDate), 30)} | INC-18: ${String(v.inc18Srn || '')}`,
  steps: ['Publish in 1 vernacular + 1 English newspaper circulating in the RO district.', 'Simultaneously upload notice on company website & send to Chief Commissioner IT / Charity Commissioner.', 'File proof of publication with RD to process INC-18 → INC-20.'],
  errors: [
    { error: 'Missing 7-day publication window post INC-18', cause: 'Waiting for RD query before publishing.', fix: 'Publish INC-19 within 1 week of INC-18 filing date.' },
    { error: 'Publishing only in English newspaper', cause: 'Skipping vernacular district circulation.', fix: 'Both vernacular & English editions are mandatory u/r 22.' },
  ],
  examAngle: 'Sec. 8 exit chain: SR (MGT-14) → INC-18 (RD) → INC-19 (1 week ad; 30d objections) → RD Order → INC-20 (30d).',
});

export const inc25Schema = makePhysicalSchema({
  id: 'inc-25',
  code: 'INC-25',
  title: 'Fresh Certificate of Incorporation Consequent Upon Change of Name',
  kind: 'certificate',
  category: 'Incorporation',
  section: 'Sec. 13(3)',
  rulesRef: 'Rule 29, Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'pc-1.1',
  windowDays: 0,
  windowLabel: 'Issued by RoC upon approval of Form INC-24 (name change).',
  eventLabel: 'Date of Fresh COI (INC-25)',
  custodyRule: 'Permanent',
  inspectionRight: 'Public document on MCA master file',
  feesNote: '₹0 (RoC-issued post-INC-24 approval).',
  attachmentsList: ['Fresh INC-25 Certificate of Incorporation PDF', 'INC-24 Approval & Altered MOA/AOA'],
  extraFields: [
    { key: 'oldName', label: 'Former Company Name', type: 'text', required: true, placeholder: 'Old Ventures Pvt Ltd' },
    { key: 'inc24Srn', label: 'Parent INC-24 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'INC-24') },
    { key: 'dualNameDisplayed', label: 'Former name displayed alongside new name for 2 years u/s 12(3)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Former: ${String(v.oldName || '')} | 2-Yr Display: ${v.dualNameDisplayed ? 'TRACKED' : 'REQUIRED'}`,
  steps: ['Download INC-25 and attach to every MOA/AOA copy u/s 15.', 'Display BOTH new and former name for 2 years outside office & on letterheads/invoices (Sec. 12(3)).', 'Update GST, PAN, banks, trademarks, and stock exchanges (if listed).'],
  errors: [
    { error: 'Dropping former name immediately', cause: 'Ignoring Sec. 12(3) 2-year display rule.', fix: 'Paint/print "Formerly known as ..." for 2 full years post INC-25.' },
    { error: 'Using new name before INC-25 issuance', cause: 'Assuming SR passage completes name change.', fix: 'Name change takes legal effect strictly from the date of INC-25.' },
  ],
  examAngle: 'Rule 29 bars name change if company defaulted in filing AR/FS or repaying matured deposits/debentures!',
});

export const inc25aSchema = makePhysicalSchema({
  id: 'inc-25a',
  code: 'INC-25A',
  title: 'Newspaper Advertisement for Conversion of Public Company to Private Company',
  kind: 'notice',
  category: 'Incorporation',
  section: 'Sec. 14(1) Proviso',
  rulesRef: 'Rule 41(5), Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'pc-1.1',
  windowDays: 21,
  windowLabel: 'Publish at least 21 DAYS before filing RD-1 application with Regional Director.',
  eventLabel: 'Date of INC-25A Publication',
  custodyRule: '8 years minimum (permanent with conversion file)',
  inspectionRight: 'Public newspaper notice & registered office copy',
  feesNote: '₹0 RoC fee (direct newspaper ad cost).',
  attachmentsList: ['Vernacular & English Newspaper Clippings (INC-25A)', 'Proof of Service to Creditors & Debenture Holders'],
  extraFields: [
    { key: 'rd1FilingDate', label: 'Planned RD-1 Filing Date (≥21d after ad)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 25) },
    { key: 'englishPaper', label: 'English Newspaper Name', type: 'text', required: true, placeholder: 'Financial Express' },
    { key: 'vernacularPaper', label: 'Vernacular Newspaper Name', type: 'text', required: true, placeholder: 'Navshakti' },
  ],
  extraValidators: [
    {
      id: 'inc25a-21d',
      description: 'INC-25A must be published ≥21 days before RD-1.',
      severity: 'error',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.rd1FilingDate || l.referenceDate));
        return gap < 21 ? { ruleId: 'inc25a-21d', severity: 'error', fieldKey: 'rd1FilingDate', message: `Only ${gap} days between INC-25A ad and RD-1 (minimum 21 clear days required u/r 41(5)!).` } : null;
      },
    },
  ],
  computeSummary: (v, l) => {
    const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.rd1FilingDate || l.referenceDate));
    return `Gap before RD-1: ${gap}d (${gap >= 21 ? 'OK ≥21d' : 'SHORTFALL <21d!'})`;
  },
  steps: ['Pass SR (MGT-14) approving Public → Private conversion.', 'Publish INC-25A in 1 vernacular + 1 English newspaper ≥21 days before RD-1.', 'Serve individual notices to every creditor, debenture holder & RoC/SEBI (if applicable).'],
  errors: [
    { error: 'Filing RD-1 before 21 clear days lapse', cause: 'Counting publication day inside 21 days.', fix: 'Keep at least 21 clear days between INC-25A publication and RD-1.' },
    { error: 'Omitting individual creditor notice', cause: 'Assuming newspaper ad alone suffices.', fix: 'Rule 41(5)(b) mandates registered post / speed post notices to creditors.' },
  ],
  examAngle: 'Post-2018 Amendment: Public → Private approval shifted from NCLT to Regional Director (RD-1)! Chain: MGT-14 → INC-25A (21d) → RD-1 → INC-28.',
});

export const inc26Schema = makePhysicalSchema({
  id: 'inc-26',
  code: 'INC-26',
  title: 'Newspaper Advertisement for Inter-State Shifting of Registered Office',
  kind: 'notice',
  category: 'Incorporation',
  section: 'Sec. 13(4)',
  rulesRef: 'Rule 30(5), Companies (Incorporation) Rules, 2014',
  linkedAssignment: 'pc-1.1',
  windowDays: 30,
  windowLabel: 'Publish at least 30 DAYS before filing INC-23 with Regional Director (RD).',
  eventLabel: 'Date of INC-26 Publication',
  custodyRule: '8 years minimum (permanent with RO shifting file)',
  inspectionRight: 'Public newspaper notice; creditor objection copy at RO',
  feesNote: '₹0 RoC fee (direct newspaper ad cost).',
  attachmentsList: ['Vernacular & English Newspaper Clippings (INC-26)', 'Individual Creditor Notice Speed-Post Receipts'],
  extraFields: [
    { key: 'fromToStates', label: 'Shifting From State → To State', type: 'text', required: true, placeholder: 'Maharashtra → Gujarat' },
    { key: 'inc23FilingDate', label: 'Planned INC-23 Filing Date (≥30d after ad)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 32) },
    { key: 'creditorListAgeDays', label: 'Creditor List Age (must be ≤1 month old)', type: 'number', required: true, min: 0, defaultValue: 15 },
  ],
  extraValidators: [
    {
      id: 'inc26-30d',
      description: 'INC-26 must be published at least 30 days prior to INC-23.',
      severity: 'error',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.inc23FilingDate || l.referenceDate));
        return gap < 30 ? { ruleId: 'inc26-30d', severity: 'error', fieldKey: 'inc23FilingDate', message: `Only ${gap} days between INC-26 ad and INC-23 (strictly ≥30 days prior required u/r 30(5)!).` } : null;
      },
    },
  ],
  computeSummary: (v, l) => {
    const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.inc23FilingDate || l.referenceDate));
    return `${String(v.fromToStates || '')} | Gap: ${gap}d (${gap >= 30 ? 'OK ≥30d' : 'SHORTFALL!'})`;
  },
  steps: ['Pass SR (MGT-14) and prepare creditor list ≤1 month old.', 'Publish INC-26 in 1 vernacular + 1 English daily at least 30 days before INC-23.', 'Serve individual notices to creditors, debenture holders, RoC & Chief Secretary of State.'],
  errors: [
    { error: 'Confusing INC-25A (21 days) with INC-26 (30 days)', cause: 'Mixing Rule 41 and Rule 30 windows.', fix: 'INC-25A (Pub→Pvt) = 21d; INC-26 (Inter-State RO) = 30d!' },
    { error: 'Creditor list older than 1 month on INC-23 date', cause: 'Delay during newspaper process.', fix: 'Refresh creditor list & director affidavit if >30 days old.' },
  ],
  examAngle: 'Classic comparison: INC-26 (30d prior to INC-23) → RD Order (60d) → INC-28 (30d) → INC-22 (15/30d).',
});

// ============================================================================
// B. PROSPECTUS & SHARE CAPITAL (9 forms)
// ============================================================================
export const pas1Schema = makePhysicalSchema({
  id: 'pas-1',
  code: 'PAS-1',
  title: 'Advertisement for Varying Prospectus Terms / Objects (Sec. 27)',
  kind: 'notice',
  category: 'Share Capital',
  section: 'Sec. 27(1)',
  rulesRef: 'Rule 7(2), Companies (Prospectus and Allotment of Securities) Rules, 2014',
  linkedAssignment: 'pc-1b.1',
  windowDays: 1,
  windowLabel: 'Publish simultaneously with notice of General Meeting proposing variation (SR required).',
  eventLabel: 'Date of GM Notice / PAS-1 Ad',
  custodyRule: '8 years minimum',
  inspectionRight: 'Public newspaper notice + company website disclosure',
  feesNote: '₹0 RoC fee (direct newspaper ad cost).',
  attachmentsList: ['PAS-1 Newspaper Advertisements (English + Vernacular)', 'Special Resolution & Explanatory Statement (Postal Ballot)'],
  extraFields: [
    { key: 'originalIssueInr', label: 'Unutilised IPO / Prospectus Funds (INR)', type: 'amount', required: true, min: 1, defaultValue: 50000000 },
    { key: 'postalBallotUsed', label: 'Approval obtained via Postal Ballot Special Resolution?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'exitOptionOffered', label: 'Dissenting shareholders offered promoter EXIT option u/s 27(2)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'pas1-exit',
      description: 'Sec. 27(2) mandates exit opportunity to dissenting shareholders.',
      severity: 'error',
      check: (v) =>
        v.exitOptionOffered ? null : { ruleId: 'pas1-exit', severity: 'error', fieldKey: 'exitOptionOffered', message: 'Dissenting shareholders MUST be given an exit offer by promoters/controlling shareholders u/s 27(2)!' },
    },
  ],
  computeSummary: (v) => `Unutilised: ${formatInr(Number(v.originalIssueInr || 0))} | Exit Offer: ${v.exitOptionOffered ? 'PROVIDED' : 'MISSING'}`,
  steps: ['Pass Special Resolution via Postal Ballot (mandatory if >200 members).', 'Publish PAS-1 in 1 English + 1 vernacular newspaper highlighting unutilised funds & justification.', 'Ensure promoters provide SEBI-priced exit opportunity to dissenting shareholders.'],
  errors: [
    { error: 'Using varied funds for equity trading of listed companies', cause: 'Ignoring Sec. 27(1) Proviso.', fix: 'Unutilised prospectus proceeds can NEVER be used to buy/trade equity shares of any listed company!' },
    { error: 'Omitting dissenting shareholder exit offer', cause: 'Focusing only on SR vote.', fix: 'Confirm promoter exit offer under SEBI ICDR rules.' },
  ],
  examAngle: 'Sec. 27 triple lock: Postal Ballot SR + PAS-1 newspaper ad + Promoter Exit Offer + prohibition on buying listed equity shares!',
});

export const sh1Schema = makePhysicalSchema({
  id: 'sh-1',
  code: 'SH-1',
  title: 'Share Certificate',
  kind: 'certificate',
  category: 'Share Capital',
  section: 'Sec. 46 & Sec. 56(4)',
  rulesRef: 'Rule 5(2) & Rule 7, Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 60,
  windowLabel: 'Issue within 2 MONTHS of incorporation/allotment (1 month for transfer/transmission; 6 months for debentures).',
  eventLabel: 'Date of Allotment / Incorporation',
  custodyRule: 'Permanent counterfoil / register custody (30 yrs / permanent u/r 7)',
  inspectionRight: 'Member holds original certificate; duplicate requires Board approval & SH-2 entry',
  feesNote: 'State Stamp Duty payable within 30 days of issue (e.g., 0.1% Maharashtra).',
  fixedFee: 500,
  attachmentsList: ['Signed Form SH-1 Certificate Counterfoil', 'Board Resolution & Stamp Duty Challan'],
  extraFields: [
    { key: 'folioNumber', label: 'Member Folio & Certificate Serial No.', type: 'text', required: true, placeholder: 'Folio 001 / Cert #001' },
    { key: 'distinctiveNumbers', label: 'Distinctive Numbers (From – To)', type: 'text', required: true, placeholder: '1 – 10,000' },
    { key: 'signedByTwoDirectors', label: 'Signed by 2 Directors (or 1 Dir + CS) / Common Seal rules?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'issueDate', label: 'Actual Certificate Issue Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
  ],
  extraValidators: [
    {
      id: 'sh1-2mo',
      description: 'Sec. 56(4) mandates delivery within 2 months of allotment.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.issueDate || l.referenceDate));
        return gap > 60 ? { ruleId: 'sh1-2mo', severity: 'warning', fieldKey: 'issueDate', message: `SH-1 issued ${gap} days after allotment (>2-month Sec. 56(4) limit! Penalty ₹50,000 co. / ₹50,000 officer).` } : null;
      },
    },
    {
      id: 'sh1-sigs',
      description: 'Two directors (or 1 director + CS) must sign SH-1.',
      severity: 'error',
      check: (v) =>
        v.signedByTwoDirectors ? null : { ruleId: 'sh1-sigs', severity: 'error', fieldKey: 'signedByTwoDirectors', message: 'SH-1 must be signed by 2 directors (or 1 director + Company Secretary) u/r 5(3).' },
    },
  ],
  computeSummary: (v, l) => `Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 60)} | Folio: ${String(v.folioNumber || '')}`,
  steps: ['Check distinctive numbers against Register of Members (MGT-1) & PAS-3.', 'Affix state stamp duty within 30 days & obtain 2 director signatures (or 1 Dir + CS).', 'Deliver within 2 months (allotment) or 1 month (transfer/transmission) and preserve counterfoil 30 yrs/permanently.'],
  errors: [
    { error: 'Overlooking Rule 9A/9B mandatory demat rules', cause: 'Issuing physical SH-1 for non-small private / public cos.', fix: 'Verify ISIN/demat mandate before issuing fresh physical share certificates!' },
    { error: 'Missing stamp duty adjudication', cause: 'Delivering unstamped SH-1.', fix: 'Pay state stamp duty within 30 days of execution.' },
  ],
  examAngle: 'Sec. 56(4) golden clocks: 2 months (incorporation/allotment) | 1 month (transfer/transmission) | 6 months (debenture allotment). Plus Rule 9B private co. demat!',
});

export const sh2Schema = makePhysicalSchema({
  id: 'sh-2',
  code: 'SH-2',
  title: 'Register of Renewed and Duplicate Share Certificates',
  kind: 'register',
  category: 'Share Capital',
  section: 'Sec. 46(2)',
  rulesRef: 'Rule 6(3), Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 7,
  windowLabel: 'Enter details in SH-2 IMMEDIATELY (within 7 days) upon issuing renewed/duplicate certificate.',
  eventLabel: 'Date of Duplicate Issue',
  custodyRule: 'PERMANENT (in custody of CS or Board-authorised person)',
  inspectionRight: 'Members: Free during business hrs (min 2 hrs/day). Outsiders: Max ₹50/inspection.',
  feesNote: '₹0 (internal statutory register; max ₹50/copy fee for duplicates).',
  attachmentsList: ['Signed SH-2 Register Extract', 'Indemnity Bond, Board Resolution & Newspaper Notice (if lost)'],
  extraFields: [
    { key: 'originalCertNo', label: 'Original Certificate Serial No.', type: 'text', required: true, placeholder: 'Cert #001' },
    { key: 'duplicateCertNo', label: 'New Duplicate / Renewed Cert. No.', type: 'text', required: true, placeholder: 'DUP #001' },
    { key: 'reasonForIssue', label: 'Reason for Issue', type: 'dropdown', required: true, defaultValue: 'lost', options: [{ value: 'lost', label: 'Lost / Destroyed (Prior consent of Board)' }, { value: 'defaced', label: 'Defaced / Mutilated / Torn' }, { value: 'subdivision', label: 'Sub-division / Consolidation' }] },
    { key: 'boardAuthVerified', label: 'Authenticated by CS / authorised person?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `${String(v.originalCertNo || '')} → ${String(v.duplicateCertNo || '')} (${String(v.reasonForIssue || '')})`,
  steps: ['Keep SH-2 PERMANENTLY at Registered Office (or approved place).', 'Record Folio, original vs duplicate cert no., distinctive nos., and date.', 'Stamp "DUPLICATE issued in lieu of Share Certificate No..." boldly across face of new certificate!'],
  errors: [
    { error: 'Destroying SH-2 after 8 years', cause: 'Confusing with ordinary accounting records.', fix: 'Rule 6(3)(b) mandates PERMANENT preservation of SH-2!' },
    { error: 'Missing "DUPLICATE" endorsement', cause: 'Reprinting normal SH-1 template.', fix: 'Boldly endorse DUPLICATE & reference original certificate number.' },
  ],
  examAngle: 'Classic Rule 6(3) audit trap: SH-2 is kept PERMANENTLY (never 8 years!) + duplicate must be issued within 45 days (unlisted) / 15 days (listed) of complete application.',
});

export const sh3Schema = makePhysicalSchema({
  id: 'sh-3',
  code: 'SH-3',
  title: 'Register of Sweat Equity Shares',
  kind: 'register',
  category: 'Share Capital',
  section: 'Sec. 54',
  rulesRef: 'Rule 8(14), Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 7,
  windowLabel: 'Enter particulars forthwith at Registered Office upon allotment of sweat equity shares.',
  eventLabel: 'Date of Sweat Equity Allotment',
  custodyRule: 'PERMANENT (in custody of CS or Board-authorised person)',
  inspectionRight: 'Members: Free during business hrs. Outsiders: ₹50 max inspection fee.',
  feesNote: '₹0 (internal statutory register; linked to PAS-3 & MGT-14).',
  attachmentsList: ['SH-3 Register Folio Extract', 'Registered Valuer Report & SR (MGT-14)'],
  extraFields: [
    { key: 'allotteeName', label: 'Director / Employee Allottee Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Key Employee' },
    { key: 'considerationType', label: 'Consideration (Know-how / IP / Value Addition)', type: 'text', required: true, placeholder: 'Proprietary AI Architecture IP' },
    { key: 'fairValueInr', label: 'Registered Valuer Fair Price (INR)', type: 'amount', required: true, min: 1, defaultValue: 1000000 },
    { key: 'lockIn3YrNoted', label: '3-Year Non-Transferable Lock-In stamped on SH-1 & SH-3?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Fair Value: ${formatInr(Number(v.fairValueInr || 0))} | 3-Yr Lock-In: ${v.lockIn3YrNoted ? 'ENFORCED' : 'MISSING'}`,
  steps: ['Verify statutory caps: ≤15% of existing paid-up equity OR ₹5 Cr per FY (total ≤25% overall; 50% for Start-ups for 10 yrs!).', 'Record SR date, valuer report, know-how value, and 3-year lock-in period.', 'Preserve SH-3 PERMANENTLY at Registered Office.'],
  errors: [
    { error: 'Ignoring 3-year lock-in endorsement', cause: 'Allotting unrestricted shares.', fix: 'Sweat equity is locked in for 3 years from allotment u/r 8(5).' },
    { error: 'Missing Registered Valuer report', cause: 'Pricing sweat equity arbitrarily.', fix: 'Value BOTH the IP/know-how AND the shares via Registered Valuer.' },
  ],
  examAngle: 'Sec. 54 limits: 15% PUC or ₹5 Cr/yr; overall 25% (Startup: 50% for 10 yrs from incorp.); 3-year lock-in; PERMANENT register SH-3.',
});

export const sh5Schema = makePhysicalSchema({
  id: 'sh-5',
  code: 'SH-5',
  title: 'Notice by Company for Transfer of Partly Paid-Up Shares',
  kind: 'notice',
  category: 'Share Capital',
  section: 'Sec. 56(3)',
  rulesRef: 'Rule 11(3), Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 14,
  windowLabel: 'Give notice to transferee; transferee has 2 WEEKS (14 days) to lodge any objection before registration!',
  eventLabel: 'Date of Notice SH-5',
  custodyRule: '8 years minimum',
  inspectionRight: 'Served individually on transferee (proof kept with SH-4 transfer pack)',
  feesNote: '₹0 (internal compliance notice before approving SH-4).',
  attachmentsList: ['Signed SH-5 Notice & Dispatch Proof', 'SH-4 Share Transfer Deed'],
  extraFields: [
    { key: 'sh4Date', label: 'SH-4 Lodgement Date (by Transferor)', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'unpaidAmountInr', label: 'Unpaid Call Amount per Share (INR)', type: 'amount', required: true, min: 1, defaultValue: 5 },
    { key: 'sharesCount', label: 'Number of Partly Paid Shares', type: 'number', required: true, min: 1, defaultValue: 1000 },
    { key: 'noObjectionReceived', label: 'Confirmed 2-week objection window expired with NO objection?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v, l) => `Objection closes: ${addDaysIso(String(v.recordDate || l.referenceDate), 14)} | Unpaid: ${formatInr(Number(v.unpaidAmountInr || 0) * Number(v.sharesCount || 0))}`,
  steps: ['Check SH-4 is duly stamped & lodged by transferor for PARTLY paid shares.', 'Dispatch SH-5 notice giving transferee 2 weeks to object.', 'Register transfer in MGT-1 only after 2 weeks expire with no objection!'],
  errors: [
    { error: 'Registering partly paid transfer without SH-5', cause: 'Processing SH-4 like fully paid shares.', fix: 'Sec. 56(3) strictly voids premature registration if transferee objects.' },
    { error: 'Forgetting SH-5 is NOT required when transferee applies', cause: 'Over-applying SH-5.', fix: 'SH-5 applies ONLY when transferor makes the application for partly paid shares!' },
  ],
  examAngle: 'Classic MCQ trap: Transferor + Partly Paid → SH-5 required (2 weeks!). Fully paid OR Transferee applies → NO SH-5.',
});

export const sh6Schema = makePhysicalSchema({
  id: 'sh-6',
  code: 'SH-6',
  title: 'Register of Employee Stock Options (ESOP)',
  kind: 'register',
  category: 'Share Capital',
  section: 'Sec. 62(1)(b)',
  rulesRef: 'Rule 12(10), Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 7,
  windowLabel: 'Enter particulars forthwith upon grant, vesting, exercise, or lapse of ESOP options.',
  eventLabel: 'Date of Grant / Update',
  custodyRule: 'PERMANENT (in custody of CS or Board-authorised person)',
  inspectionRight: 'Members: Free during business hrs. Outsiders: ₹50 max inspection fee.',
  feesNote: '₹0 (internal statutory register; linked to MGT-14 & PAS-3 on exercise).',
  attachmentsList: ['SH-6 Register Extract', 'ESOP Scheme SR (MGT-14) & Grant Letters'],
  extraFields: [
    { key: 'schemeName', label: 'ESOP Scheme Name', type: 'text', required: true, placeholder: 'Employee Stock Option Plan 2026' },
    { key: 'optionsGranted', label: 'Total Options Granted', type: 'number', required: true, min: 1, defaultValue: 50000 },
    { key: 'exercisePriceInr', label: 'Exercise Price per Share (INR)', type: 'amount', required: true, min: 1, defaultValue: 100 },
    { key: 'min1YrVestingMet', label: 'Minimum 1-year vesting period between grant & vesting met u/r 12(6)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'sh6-vesting',
      description: 'Minimum 1-year vesting period mandatory u/r 12(6).',
      severity: 'error',
      check: (v) =>
        v.min1YrVestingMet ? null : { ruleId: 'sh6-vesting', severity: 'error', fieldKey: 'min1YrVestingMet', message: 'Rule 12(6) requires a minimum 1-year gap between grant and vesting of ESOPs!' },
    },
  ],
  computeSummary: (v) => `${String(v.optionsGranted || 0)} options @ ${formatInr(Number(v.exercisePriceInr || 0))} | 1-Yr Vest: ${v.min1YrVestingMet ? 'OK' : 'ERROR'}`,
  steps: ['Maintain permanently at Registered Office showing grant, vesting, exercise, lapse & transferability bar.', 'Confirm promoter/director >10% exclusion (except recognised DPIIT Start-ups for 10 yrs!).', 'File PAS-3 within 30 days whenever options are exercised into shares.'],
  errors: [
    { error: 'Granting ESOPs to Independent Directors', cause: 'Not screening Rule 12(1) exclusions.', fix: 'Independent Directors CANNOT receive ESOPs!' },
    { error: 'Destroying SH-6 after 8 years', cause: 'Wrong retention assumption.', fix: 'SH-6 must be maintained PERMANENTLY u/r 12(10).' },
  ],
  examAngle: 'Private Co. needs Ordinary Resolution (GSR 464(E)), Public Co. needs Special Resolution! Min 1-yr vesting; PERMANENT register SH-6.',
});

export const sh12Schema = makePhysicalSchema({
  id: 'sh-12',
  code: 'SH-12',
  title: 'Debenture Trust Deed',
  kind: 'deed',
  category: 'Share Capital',
  section: 'Sec. 71(13)',
  rulesRef: 'Rule 18(5) & 18(8), Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 90,
  windowLabel: 'Execute within 3 MONTHS of closure of the issue or offer (Rule 18(5)).',
  eventLabel: 'Closure Date of Debenture Issue',
  custodyRule: '8 years after full redemption of debentures',
  inspectionRight: 'Debenture holders / members: Free inspection & copy within 7 days on ₹10/page fee (Rule 18(8)).',
  feesNote: 'State Stamp Duty payable on deed execution (varies by state & charge security).',
  fixedFee: 5000,
  attachmentsList: ['Executed & Stamped Form SH-12 Debenture Trust Deed', 'Debenture Trustee Consent & CHG-9 Copy'],
  extraFields: [
    { key: 'trusteeName', label: 'SEBI-Registered Debenture Trustee Name', type: 'text', required: true, placeholder: 'Axis Trustee Services Ltd' },
    { key: 'issueSizeInr', label: 'Total Secured Debenture Issue Size (INR)', type: 'amount', required: true, min: 1, defaultValue: 100000000 },
    { key: 'executionDate', label: 'Actual Deed Execution Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'noIndemnityClause', label: 'Confirmed deed contains NO clause exempting trustee from breach of trust liability?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'sh12-3mo',
      description: 'Execute SH-12 within 3 months of closure of issue.',
      severity: 'warning',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.executionDate || l.referenceDate));
        return gap > 90 ? { ruleId: 'sh12-3mo', severity: 'warning', fieldKey: 'executionDate', message: `Deed executed ${gap} days after issue closure (>3-month Rule 18(5) limit!).` } : null;
      },
    },
  ],
  computeSummary: (v, l) => `Size: ${formatInr(Number(v.issueSizeInr || 0))} | Due: ${addDaysIso(String(v.recordDate || l.referenceDate), 90)}`,
  steps: ['Appoint Debenture Trustee BEFORE prospectus/offer if >500 persons.', 'Execute SH-12 within 3 months of issue closure with NO indemnity exemption u/s 71(7).', 'Register underlying security charge via Form CHG-9 within 30 days & maintain DRR/DRI as applicable.'],
  errors: [
    { error: 'Blanket indemnity clause protecting trustee', cause: 'Using foreign bond templates.', fix: 'Sec. 71(7) declares any clause exempting trustee for negligence/breach of trust VOID.' },
    { error: 'Refusing debenture holder copy of SH-12', cause: 'Treating trust deed as confidential.', fix: 'Provide copy within 7 days on payment of prescribed fee (Rule 18(8)).' },
  ],
  examAngle: 'Cross-link: PAS-4 → CHG-9 (30d) → SH-12 (3m of closure) → DRR/DRI (15% liquid assets by 30 Apr!).',
});

export const sh14Schema = makePhysicalSchema({
  id: 'sh-14',
  code: 'SH-14',
  title: 'Cancellation or Variation of Nomination',
  kind: 'physical',
  category: 'Share Capital',
  section: 'Sec. 72(3)',
  rulesRef: 'Rule 19(9), Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 30,
  windowLabel: 'Record in Register of Members (MGT-1) within 30 days of receiving signed SH-14.',
  eventLabel: 'Date of Receipt of SH-14',
  custodyRule: '8 years from cessation of membership / cancellation',
  inspectionRight: 'Confidential holder record; reflected in MGT-1',
  feesNote: '₹0 (physical shareholder filing submitted to Company / RTA).',
  attachmentsList: ['Signed Form SH-14 (Holder + Witness)', 'Updated SH-13 (if replacing nominee)'],
  extraFields: [
    { key: 'holderName', label: 'Security Holder Full Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Shareholder' },
    { key: 'folioNumber', label: 'Folio / Debenture / Deposit Account No.', type: 'text', required: true, placeholder: 'Folio 005' },
    { key: 'actionType', label: 'Nomination Action', type: 'dropdown', required: true, defaultValue: 'variation', options: [{ value: 'cancellation', label: 'Cancel Existing Nomination' }, { value: 'variation', label: 'Vary / Replace Existing Nominee (pair with SH-13)' }] },
  ],
  computeSummary: (v) => `Action: ${String(v.actionType || 'variation').toUpperCase()} | Folio: ${String(v.folioNumber || '')}`,
  steps: ['Verify holder signature against specimen signature card & witness details.', 'If varying nominee, collect fresh SH-13 concurrently.', 'Update MGT-1/MGT-2 nomination column and send written acknowledgement to holder.'],
  errors: [
    { error: 'Ignoring SH-14 on demat securities', cause: 'Confusing physical vs depository process.', fix: 'For demat shares, nomination variation happens directly with the DP — NOT company SH-14.' },
    { error: 'Allowing power-of-attorney cancellation without verification', cause: 'Lax RTA screening.', fix: 'Obtain original holder or court-authenticated consent.' },
  ],
  examAngle: 'Pair check: SH-13 = fresh nomination; SH-14 = cancellation/variation of nomination u/s 72 (overrides Will on transmission!).',
});

export const sh15Schema = makePhysicalSchema({
  id: 'sh-15',
  code: 'SH-15',
  title: 'Certificate of Buy-Back Compliance (2 Directors including MD)',
  kind: 'certificate',
  category: 'Share Capital',
  section: 'Sec. 68(10)',
  rulesRef: 'Rule 17(14), Companies (Share Capital and Debentures) Rules, 2014',
  linkedAssignment: 'pc-1b.3',
  windowDays: 30,
  windowLabel: 'Filed as attachment to SH-11 within 30 days of completion of buy-back!',
  eventLabel: 'Date of Buy-Back Completion',
  custodyRule: '8 years minimum (permanent recommended with buy-back file)',
  inspectionRight: 'Public document attached to Form SH-11 on MCA portal',
  feesNote: '₹0 standalone fee (attached to SH-11).',
  attachmentsList: ['Signed Form SH-15 (2 Directors incl. MD)', 'PCS Counter-Signature & SH-11 Return'],
  extraFields: [
    { key: 'sh11Srn', label: 'Linked Form SH-11 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'SH-11') },
    { key: 'sh9Srn', label: 'Linked SH-9 Solvency Declaration SRN', type: 'text', pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'SH-9') },
    { key: 'signedByMdAndPcs', label: 'Signed by 2 Directors (incl. MD if any) AND certified by PCS?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'sharesDestroyed7d', label: 'Bought-back securities physically destroyed within 7 days of last completion date?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'sh15-md-pcs',
      description: 'Sec. 68(10) requires 2 directors incl. MD + PCS certification.',
      severity: 'error',
      check: (v) =>
        v.signedByMdAndPcs ? null : { ruleId: 'sh15-md-pcs', severity: 'error', fieldKey: 'signedByMdAndPcs', message: 'SH-15 MUST be signed by at least 2 directors (one being MD, if any) & certified by a PCS!' },
    },
  ],
  computeSummary: (v) => `SH-11: ${String(v.sh11Srn || 'pending')} | 7d Destruction: ${v.sharesDestroyed7d ? 'DONE' : 'PENDING'}`,
  steps: ['Verify entire buy-back completed within 1 year of SR/BR and securities destroyed within 7 days.', 'Obtain signatures of 2 directors (one must be MD) + PCS certification.', 'File SH-15 attached inside SH-11 within 30 days of completion (also maintain SH-10 register!).'],
  errors: [
    { error: 'Omitting MD signature when company has an MD', cause: 'Having two non-executive directors sign.', fix: 'Sec. 68(10) strictly requires ONE signatory to be the Managing Director, if any.' },
    { error: 'Missing 7-day destruction deadline u/s 68(7)', cause: 'Holding bought-back certificates as treasury stock.', fix: 'Extinguish & physically destroy within 7 days of last date of completion.' },
  ],
  examAngle: 'Full buy-back chain: SR/BR (≤10% BR / ≤25% SR) → SH-8 → SH-9 → 1 yr buy-back → 7d destroy → SH-10 → SH-11 + SH-15 (30d)!',
});

// ============================================================================
// C. DEPOSITS (2 forms)
// ============================================================================
export const dpt2Schema = makePhysicalSchema({
  id: 'dpt-2',
  code: 'DPT-2',
  title: 'Deposit Trust Deed',
  kind: 'deed',
  category: 'Deposits',
  section: 'Sec. 76(1) & Rule 7(2)',
  rulesRef: 'Rule 7(2), Companies (Acceptance of Deposits) Rules, 2014',
  linkedAssignment: 'pc-3.4',
  windowDays: 7,
  windowLabel: 'Execute AT LEAST 7 DAYS before issuing Circular / Advertisement in Form DPT-1!',
  eventLabel: 'Date of DPT-2 Deed Execution',
  custodyRule: '8 years after full repayment of all secured deposits',
  inspectionRight: 'Members & depositors: Inspect free / obtain copy on prescribed fee',
  feesNote: 'State Stamp Duty payable on deed execution (varies by state).',
  fixedFee: 2500,
  attachmentsList: ['Executed & Stamped Form DPT-2 Trust Deed', 'Deposit Trustee Written Consent & DPT-1 Draft'],
  extraFields: [
    { key: 'trusteeName', label: 'Independent Deposit Trustee Name', type: 'text', required: true, placeholder: 'IDBI Trusteeship Services Ltd' },
    { key: 'dpt1IssueDate', label: 'Proposed DPT-1 Circular Issue Date (≥7d after execution)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 10) },
    { key: 'securedDepositsInr', label: 'Aggregate Secured Deposits Covered (INR)', type: 'amount', required: true, min: 1, defaultValue: 20000000 },
  ],
  extraValidators: [
    {
      id: 'dpt2-7d-prior',
      description: 'DPT-2 must be executed at least 7 days BEFORE issuing DPT-1 circular.',
      severity: 'error',
      check: (v, _a, l) => {
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.dpt1IssueDate || l.referenceDate));
        return gap < 7 ? { ruleId: 'dpt2-7d-prior', severity: 'error', fieldKey: 'dpt1IssueDate', message: `Only ${gap} day(s) before DPT-1 issue — Rule 7(2) mandates DPT-2 execution AT LEAST 7 days prior!` } : null;
      },
    },
  ],
  computeSummary: (v, l) => {
    const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.dpt1IssueDate || l.referenceDate));
    return `Gap before DPT-1: ${gap}d (${gap >= 7 ? 'OK ≥7d' : 'VIOLATION!'}) | Value: ${formatInr(Number(v.securedDepositsInr || 0))}`;
  },
  steps: ['Screen Deposit Trustee disqualifications under Rule 7(1) (no director/employee/relative/indebtedness).', 'Execute stamped DPT-2 at least 7 clear days BEFORE issuing circular/ad DPT-1.', 'Register charge on secured deposit assets (CHG-1) within 30 days & maintain DRR (20% maturing FY).'],
  errors: [
    { error: 'Executing DPT-2 after issuing DPT-1 circular', cause: 'Reversing statutory sequence.', fix: 'DPT-2 MUST precede DPT-1 by at least 7 full days.' },
    { error: 'Appointing related party / auditor as Deposit Trustee', cause: 'Skipping Rule 7(1) independence checks.', fix: 'Appoint fully independent trustee with written consent.' },
  ],
  examAngle: 'Classic Rule 7(2) clock: DPT-2 ≥7 days BEFORE DPT-1; DPT-1 ≥30 days after RoC filing (GNL-2)! Plus 20% Deposit Repayment Reserve by 30 April.',
});

export const dpt4Schema = makePhysicalSchema({
  id: 'dpt-4',
  code: 'DPT-4',
  title: 'Statement of Existing Deposits at Commencement of 2013 Act',
  kind: 'physical',
  category: 'Deposits',
  section: 'Sec. 74(1)(a)',
  rulesRef: 'Rule 20, Companies (Acceptance of Deposits) Rules, 2014',
  linkedAssignment: 'pc-3.4',
  windowDays: 90,
  windowLabel: 'Historical transitional filing due within 3 MONTHS of 1 April 2014 (30 June 2014 — legacy record).',
  eventLabel: 'Original Reference Date (1 Apr 2014)',
  custodyRule: '8 years after complete repayment of legacy deposits (permanent if dispute)',
  inspectionRight: 'Public filing record on MCA V2/V3 master file',
  feesNote: '₹0 historical reference (applicable only to pre-2014 Act deposits u/s 74).',
  attachmentsList: ['Signed Form DPT-4 Statement', 'Depositor-Wise Repayment Schedule & Auditor Cert.'],
  extraFields: [
    { key: 'legacyDepositsInr', label: 'Legacy Pre-2014 Deposit Balance (INR)', type: 'amount', required: true, min: 0, defaultValue: 0 },
    { key: 'repaidBy3YrDeadline', label: 'Fully repaid within 3 years of 1 Apr 2014 (or NCLT extended order u/s 74(2))?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'ncltExtensionRef', label: 'NCLT Sec. 74(2) Extension Order Ref (if any)', type: 'text', placeholder: 'N/A if repaid on time' },
  ],
  computeSummary: (v) => `Legacy Bal: ${formatInr(Number(v.legacyDepositsInr || 0))} | Repaid: ${v.repaidBy3YrDeadline ? 'YES' : 'DEFAULT u/s 74(3)'}`,
  steps: ['Verify whether any pre-1 April 2014 deposits remain unpaid.', 'Retain DPT-4 & repayment proofs inside permanent audit archive.', 'Note: Ongoing annual deposits/exempted receipts are filed in DPT-3 (30 June every year).'],
  errors: [
    { error: 'Confusing legacy DPT-4 with annual DPT-3', cause: 'Misreading deposit form series.', fix: 'DPT-4 was a ONE-TIME transitional filing for 1956-Act deposits; DPT-3 is annual!' },
    { error: 'Ignoring Sec. 74(3) penalty exposure', cause: 'Defaulting on legacy deposit repayment.', fix: 'Default attracts ₹1 Cr–₹10 Cr company fine + up to 7 yrs jail!' },
  ],
  examAngle: 'Transitional Sec. 74 rule: 3 months to file DPT-4 + originally 1 yr (amended 2017 to 3 yrs!) to repay unless NCLT extends u/s 74(2).',
});

// ============================================================================
// D. CHARGES (4 forms)
// ============================================================================
export const chg2Schema = makePhysicalSchema({
  id: 'chg-2',
  code: 'CHG-2',
  title: 'Certificate of Registration of Charge',
  kind: 'certificate',
  category: 'Charges',
  section: 'Sec. 77(2)',
  rulesRef: 'Rule 6(1), Companies (Registration of Charges) Rules, 2014',
  linkedAssignment: 'pc-3.5',
  windowDays: 0,
  windowLabel: 'Issued electronically by RoC upon approving Form CHG-1 or CHG-9.',
  eventLabel: 'Date of CHG-2 Certificate',
  custodyRule: 'PERMANENT (alongside Charge Instrument & CHG-7)',
  inspectionRight: 'Public document; conclusive evidence of registration u/s 77(2)',
  feesNote: '₹0 (RoC-issued upon CHG-1/CHG-9 filing).',
  attachmentsList: ['Official CHG-2 Certificate of Registration PDF', 'Executed Loan / Hypothecation Instrument & CHG-1'],
  extraFields: [
    { key: 'chargeId', label: 'Allotted 8-Digit Charge ID', type: 'text', required: true, pattern: '^(?:DEMO[A-Z0-9_-]{4,20}|[0-9]{8})$', patternMessage: 'Charge ID is typically 8 numeric digits.', placeholder: 'DEMOCHG123456' },
    { key: 'chargeHolder', label: 'Charge Holder / Bank Name', type: 'text', required: true, placeholder: 'National Industrial Bank' },
    { key: 'securedAmountInr', label: 'Amount Secured (INR)', type: 'amount', required: true, min: 1, defaultValue: 50000000 },
  ],
  computeSummary: (v) => `Charge ID: ${String(v.chargeId || '')} | Secured: ${formatInr(Number(v.securedAmountInr || 0))} (Conclusive u/s 77(2))`,
  steps: ['Verify Charge ID, amount, property description & lender name on CHG-2.', 'Update permanent Register of Charges (CHG-7) at Registered Office immediately.', 'Deliver copy to bank/lender to satisfy disbursement covenant.'],
  errors: [
    { error: 'Ignoring unregistered charge risk in liquidation', cause: 'Thinking loan deed alone protects lender.', fix: 'Sec. 77(3): Unregistered charge is VOID against liquidator & creditors!' },
    { error: 'Not reconciling CHG-2 against Financial Statements', cause: 'CARO / Schedule III mismatch.', fix: 'Cross-check Schedule III borrowings against MCA Index of Charges every audit.' },
  ],
  examAngle: 'Conclusive evidence rule (Sec. 77(2)): CHG-2 proves charge requirements complied with. Chain: CHG-1/9 → CHG-2 → CHG-7.',
});

export const chg3Schema = makePhysicalSchema({
  id: 'chg-3',
  code: 'CHG-3',
  title: 'Certificate of Modification of Charge',
  kind: 'certificate',
  category: 'Charges',
  section: 'Sec. 79',
  rulesRef: 'Rule 6(2), Companies (Registration of Charges) Rules, 2014',
  linkedAssignment: 'pc-3.5',
  windowDays: 0,
  windowLabel: 'Issued electronically by RoC upon approving modification in CHG-1 / CHG-9.',
  eventLabel: 'Date of CHG-3 Certificate',
  custodyRule: 'PERMANENT (with original charge dossier & CHG-7)',
  inspectionRight: 'Public document; conclusive evidence of modification',
  feesNote: '₹0 (RoC-issued upon CHG-1/CHG-9 modification).',
  attachmentsList: ['Official CHG-3 Certificate PDF', 'Supplemental Sanction Letter / Modification Deed'],
  extraFields: [
    { key: 'chargeId', label: 'Existing 8-Digit Charge ID', type: 'text', required: true, pattern: '^(?:DEMO[A-Z0-9_-]{4,20}|[0-9]{8})$', patternMessage: '8-digit Charge ID.', placeholder: 'DEMOCHG123456' },
    { key: 'revisedAmountInr', label: 'Revised Secured Amount (INR)', type: 'amount', required: true, min: 1, defaultValue: 75000000 },
    { key: 'modificationSummary', label: 'Nature of Modification (Limit / Rate / Asset)', type: 'text', required: true, placeholder: 'Working capital enhanced from ₹5 Cr to ₹7.5 Cr' },
  ],
  computeSummary: (v) => `Modified ID ${String(v.chargeId || '')} → ${formatInr(Number(v.revisedAmountInr || 0))}`,
  steps: ['Check revised facility limit, interest rate, or collateral asset matches supplemental sanction.', 'Enter modification details in permanent Register of Charges (CHG-7).', 'Share copy with statutory auditor for Schedule III security note reconciliation.'],
  errors: [
    { error: 'Forgetting to register interest-rate / tenure modification', cause: 'Thinking only amount increases trigger CHG-1.', fix: 'ANY modification of terms/conditions/extent requires CHG-1 → CHG-3 u/s 79!' },
    { error: 'Using wrong Charge ID', cause: 'Creating duplicate charge instead of modifying existing.', fix: 'Always reference existing Charge ID from CHG-2.' },
  ],
  examAngle: 'Sec. 79 applies Sec. 77–78 provisions (30d/60d/120d windows) identically to charge modifications → CHG-3!',
});

export const chg5Schema = makePhysicalSchema({
  id: 'chg-5',
  code: 'CHG-5',
  title: 'Certificate of Satisfaction of Charge',
  kind: 'certificate',
  category: 'Charges',
  section: 'Sec. 82 & Sec. 83',
  rulesRef: 'Rule 8(2), Companies (Registration of Charges) Rules, 2014',
  linkedAssignment: 'pc-3.6',
  windowDays: 0,
  windowLabel: 'Issued electronically by RoC upon approving Form CHG-4 (satisfaction).',
  eventLabel: 'Date of CHG-5 Certificate',
  custodyRule: 'PERMANENT (alongside Bank NOC & CHG-7)',
  inspectionRight: 'Public document on MCA Index of Charges',
  feesNote: '₹0 (RoC-issued upon CHG-4 approval).',
  attachmentsList: ['Official CHG-5 Certificate of Satisfaction PDF', 'Bank No-Due / NOC Letter & CHG-4'],
  extraFields: [
    { key: 'chargeId', label: 'Satisfied 8-Digit Charge ID', type: 'text', required: true, pattern: '^(?:DEMO[A-Z0-9_-]{4,20}|[0-9]{8})$', patternMessage: '8-digit Charge ID.', placeholder: 'DEMOCHG123456' },
    { key: 'chg4Srn', label: 'Parent CHG-4 SRN', type: 'text', required: true, pattern: SRN_PATTERN, patternMessage: SRN_MSG, ledgerPrefill: (l) => getLatestSrn(l, 'CHG-4') },
    { key: 'mcaiocUpdated', label: 'Verified MCA Index of Charges shows status = CLOSED?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Charge ${String(v.chargeId || '')} | Status: ${v.mcaiocUpdated ? 'CLOSED / SATISFIED' : 'VERIFY INDEX'}`,
  steps: ['Download CHG-5 and verify MCA Index of Charges reflects Closed status.', 'Enter satisfaction date inside permanent Register of Charges (CHG-7).', 'Reconcile NIL open charge before applying for STK-2 strike-off or fresh borrowing!'],
  errors: [
    { error: 'Missing 300-day limit for CHG-4 satisfaction', cause: 'Forgetting to file bank NOC promptly.', fix: 'Beyond 300 days, obtain RD condonation via CHG-8 u/s 87 before CHG-4!' },
    { error: 'Open closed loans showing on MCA Index of Charges', cause: 'Never collecting/filing bank NOC.', fix: 'Audit MCA Index of Charges every FY against active balance-sheet borrowings.' },
  ],
  examAngle: 'Big difference: Creation/Mod (CHG-1) = 30+30+60 (120d max, then void!). Satisfaction (CHG-4) = 30d + up to 270d (300d max, then CHG-8 u/s 87)!',
});

export const chg7Schema = makePhysicalSchema({
  id: 'chg-7',
  code: 'CHG-7',
  title: 'Register of Charges (Maintained Permanently at Registered Office)',
  kind: 'register',
  category: 'Charges',
  section: 'Sec. 85',
  rulesRef: 'Rule 10, Companies (Registration of Charges) Rules, 2014',
  linkedAssignment: 'pc-3.5',
  windowDays: 0,
  windowLabel: 'Updated forthwith on every creation, modification, or satisfaction of charge.',
  eventLabel: 'Date of Latest Register Entry',
  custodyRule: 'PERMANENT (Register CHG-7 = PERMANENT; Charge Instruments = 8 years after satisfaction!)',
  inspectionRight: 'Members & Creditors: FREE during business hrs. Any other person: Max ₹10/inspection (Rule 10(5)).',
  feesNote: '₹0 (internal statutory register at Registered Office).',
  attachmentsList: ['Authenticated CHG-7 Register Extract', 'Copies of Charge Instruments (8 yrs post-satisfaction)'],
  extraFields: [
    { key: 'totalOpenCharges', label: 'Active / Open Charges Count', type: 'number', required: true, min: 0, defaultValue: 2 },
    { key: 'totalSatisfiedCharges', label: 'Satisfied Charges Count (Retained Permanently)', type: 'number', required: true, min: 0, defaultValue: 1 },
    { key: 'authByCsOrDir', label: 'Entries authenticated by Company Secretary or authorised Director u/r 10(3)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'chg7-auth',
      description: 'Rule 10(3) requires authentication of CHG-7 entries.',
      severity: 'error',
      check: (v) =>
        v.authByCsOrDir ? null : { ruleId: 'chg7-auth', severity: 'error', fieldKey: 'authByCsOrDir', message: 'Every entry in CHG-7 MUST be authenticated by the CS or a person authorised by the Board u/r 10(3).' },
    },
  ],
  computeSummary: (v) => `Open: ${String(v.totalOpenCharges || 0)} | Satisfied: ${String(v.totalSatisfiedCharges || 0)} | Instruments: 8 yrs post-sat.`,
  steps: ['Keep CHG-7 at Registered Office PERMANENTLY in physical or electronic mode.', 'Preserve underlying charge-creating instruments for 8 YEARS from date of satisfaction (CHG-5).', 'Allow FREE inspection to members & creditors; max ₹10 fee for outsiders during business hours.'],
  errors: [
    { error: 'Confusing CHG-7 retention with instrument retention', cause: 'Applying 8 years to both.', fix: 'CHG-7 Register = PERMANENT | Underlying Charge Instruments = 8 years AFTER satisfaction!' },
    { error: 'Charging ₹50 fee to creditors for CHG-7 inspection', cause: 'Using MGT-1 outsider fee table.', fix: 'Rule 10(5): Members & Creditors = FREE; Outsiders = max ₹10 per inspection!' },
  ],
  examAngle: 'Classic CA Final/Inter trap: CHG-7 = PERMANENT | Charge instruments = 8 yrs post-satisfaction | Members & Creditors inspect FREE | Penalty u/s 86: ₹5L co. / ₹50k officer!',
});

export const PHYSICAL_INC_SH_DPT_CHG_SCHEMAS: Record<string, FormSchema> = {
  'inc-8': inc8Schema,
  'inc-11': inc11Schema,
  'inc-11a': inc11aSchema,
  'inc-11b': inc11bSchema,
  'inc-13': inc13Schema,
  'inc-14': inc14Schema,
  'inc-15': inc15Schema,
  'inc-16-17': inc1617Schema,
  'inc-19': inc19Schema,
  'inc-25': inc25Schema,
  'inc-25a': inc25aSchema,
  'inc-26': inc26Schema,
  'pas-1': pas1Schema,
  'sh-1': sh1Schema,
  'sh-2': sh2Schema,
  'sh-3': sh3Schema,
  'sh-5': sh5Schema,
  'sh-6': sh6Schema,
  'sh-12': sh12Schema,
  'sh-14': sh14Schema,
  'sh-15': sh15Schema,
  'dpt-2': dpt2Schema,
  'dpt-4': dpt4Schema,
  'chg-2': chg2Schema,
  'chg-3': chg3Schema,
  'chg-5': chg5Schema,
  'chg-7': chg7Schema,
};
