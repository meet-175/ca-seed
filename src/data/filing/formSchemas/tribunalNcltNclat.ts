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

function formatInr(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

interface TribunalSpec {
  id: string;
  code: string;
  title: string;
  forum: 'NCLT' | 'NCLAT';
  section: string;
  rulesRef: string;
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

function makeTribunalSchema(spec: TribunalSpec): FormSchema {
  const verifyNote = `VERIFY — ${spec.feesNote} (TRIBUNAL · ${spec.forum} · ${spec.processingNote}).`;
  const appealNote =
    'Sec. 421 NCLAT Appeal: 45 days + max 45 days condonation = 90 days ceiling | Sec. 423 Supreme Court Appeal: 60 days + max 60 days condonation = 120 days (question of law ONLY).';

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
      label: 'Company / Respondent Entity Name',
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
      key: 'benchName',
      label: `${spec.forum} Bench / Registry`,
      type: 'text',
      required: true,
      defaultValue: spec.forum === 'NCLAT' ? 'NCLAT Principal Bench, New Delhi' : 'NCLT Mumbai Bench',
    },
    {
      key: 'caseNotes',
      label: 'Case Summary, Reliefs Sought & Limitation Check',
      type: 'textarea',
      required: true,
      placeholder: `Document C.P./C.A. number, limitation computation, and connected orders. ${appealNote}`,
    },
    {
      key: 'complianceSummary',
      label: `${spec.forum} Procedural & Limitation Summary`,
      type: 'computed',
      readOnly: true,
      compute: (v, l) => `${spec.computeSummary(v, l)} | Forum: ${spec.forum}`,
    },
  ];

  const defaultValidator: FormValidator = {
    id: `${spec.id}-notes-check`,
    description: `Document case summary and limitation check for ${spec.code}.`,
    severity: 'warning',
    check: (v) =>
      String(v.caseNotes || '').trim().length < 10
        ? {
            ruleId: `${spec.id}-notes-check`,
            severity: 'warning',
            fieldKey: 'caseNotes',
            message: `Add concise case summary, reliefs, or registry note (≥10 chars) for ${spec.code}.`,
          }
        : null,
  };

  return {
    formId: spec.id,
    formCode: spec.code,
    title: spec.title,
    category: 'Tribunal (NCLT/NCLAT)',
    section: spec.section,
    rulesRef: spec.rulesRef,
    effectiveFrom: '2016-07-21',
    status: 'VERIFIED',
    verifyNote,
    version: 'V3.2',
    defaultLinkedAssignment: spec.linkedAssignment,
    clearsFlagTypes: ['form_due_notification'],
    companyDetailFields: stdCompanyDetails(),
    dueDateRule: makeWindowDueDateRule({
      summary: `${spec.windowLabel} | ${appealNote}`,
      daysFromEvent: spec.windowDays,
      source: 'RULE',
      eventLabel: spec.eventLabel,
      dateFieldKey: 'recordDate',
      note: `${spec.forum} — ${spec.processingNote}`,
    }),
    sections: [
      {
        id: `${spec.id}-part-a`,
        title: `Part A — ${spec.forum} Filing & Proceeding Particulars`,
        fields: [...baseFields, ...spec.extraFields.slice(0, Math.ceil(spec.extraFields.length / 2))],
      },
      {
        id: `${spec.id}-part-b`,
        title: `Part B — Bench Verification, Statutory Checks & Limitation`,
        fields: [...spec.extraFields.slice(Math.ceil(spec.extraFields.length / 2)), ...governanceFields],
      },
    ],
    attachments: spec.attachmentsList.slice(0, 2).map((label, idx) => ({
      id: `${spec.id}-att-${idx + 1}`,
      label,
      description: `Mandatory ${spec.forum} Registry enclosure for ${spec.code}.`,
      required: true,
      ledgerSource: idx === 0 ? 'resolutions' : 'filings',
      acceptedFormats: ['PDF'],
      maxSizeLabel: 'Up to 25 MB',
      sampleDocumentLabel: `${spec.code.replace(/[^A-Za-z0-9]/g, '_')}_Doc_${idx + 1}.pdf`,
    })),
    validators: [...(spec.extraValidators || []), defaultValidator],
    guide: makeGuide({
      formId: spec.id,
      code: spec.code,
      legalBasis: `${spec.section} read with ${spec.rulesRef}.`,
      whenRequired: `${spec.title}. ${spec.windowLabel}`,
      dueDate: `${spec.windowLabel} | ${appealNote}`,
      feesNote: `${spec.feesNote} Processing: ${spec.processingNote}.`,
      attachments: spec.attachmentsList,
      steps: [
        `Processing Route: ${spec.forum} e-Filing Portal (Non-STP Judicial Scrutiny — NOT MCA V3 STP!).`,
        ...spec.steps,
        `Appeal Clocks: ${appealNote}`,
      ],
      errors: spec.errors,
      examAngle: `${spec.examAngle} (${appealNote})`,
      effectiveFrom: '2016-07-21',
      status: 'VERIFIED',
      verifyNote,
    }),
    computeFee: (): FormFeeComputation => ({
      baseFee: spec.baseFee || 0,
      additionalFee: 0,
      totalFee: spec.baseFee || 0,
      displayLabel: spec.baseFee
        ? `${formatInr(spec.baseFee)} (${spec.forum} Rules Schedule · Illustrative)`
        : `₹0 (${spec.forum} Registry / Procedural Form)`,
      isPlaceholder: true,
      verifyNote,
      isOverdue: false,
      daysDelayed: 0,
    }),
    filingPurpose: () => `${spec.code} — ${spec.title} (${spec.forum})`,
  };
}

// ============================================================================
// A. NCLT RULES, 2016 (19 forms)
// ============================================================================
export const nclt1Schema = makeTribunalSchema({
  id: 'nclt-1',
  code: 'NCLT-1',
  title: 'Main Application / Petition / Reply / Rejoinder / Interlocutory Application',
  forum: 'NCLT',
  section: 'Sec. 241–242, 58/59, 213, 97–98, 424',
  rulesRef: 'Rule 20 & Rule 34, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'Filed via NCLT e-Filing Portal in triplicate (plus advance service on respondents & RoC where required).',
  eventLabel: 'Date of Cause of Action / Petition Filing',
  processingNote: 'Non-STP — NCLT Judicial Registry Scrutiny & Defect Cure (7 days u/r 28)',
  feesNote: 'Schedule of Fees, NCLT Rules, 2016 (e.g., ₹10,000 O&M u/s 241; ₹1,000 IA; ₹2,500 Sec. 252).',
  baseFee: 10000,
  attachmentsList: [
    'Signed Form NCLT-1 Petition + Index & Synopsis',
    'Form NCLT-6 Verifying Affidavit + NCLT-12 Vakalatnama/MoA + Bharat Kosh Fee Receipt',
  ],
  extraFields: [
    {
      key: 'proceedingType',
      label: 'Proceeding / Section Invoked',
      type: 'dropdown',
      required: true,
      defaultValue: 'sec_241_242',
      options: [
        { value: 'sec_241_242', label: 'Sec. 241–242 — Oppression & Mismanagement' },
        { value: 'sec_58_59', label: 'Sec. 58/59 — Rectification of Register of Members' },
        { value: 'sec_213', label: 'Sec. 213 — Tribunal-Ordered Investigation' },
        { value: 'sec_97_98', label: 'Sec. 97/98 — Calling AGM / EGM' },
        { value: 'ia_reply', label: 'Reply / Rejoinder / Interlocutory Application (IA)' },
      ],
    },
    { key: 'sec244EligibleOrWaived', label: 'Sec. 244 eligibility met (100 members / 1/10th / waiver sought)?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'bharatKoshPaid', label: 'Bharat Kosh statutory fee paid & NCLT-6 affidavit attached?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'nclt1-244',
      description: 'Sec. 241 petition requires Sec. 244 eligibility or waiver application.',
      severity: 'error',
      check: (v) =>
        v.proceedingType === 'sec_241_242' && !v.sec244EligibleOrWaived
          ? { ruleId: 'nclt1-244', severity: 'error', fieldKey: 'sec244EligibleOrWaived', message: 'Sec. 241–242 requires 100 members OR 1/10th total members OR 1/10th issued share capital (else apply for NCLT waiver u/s 244(1) proviso!).' }
          : !v.bharatKoshPaid
          ? { ruleId: 'nclt1-fee', severity: 'error', fieldKey: 'bharatKoshPaid', message: 'Attach Bharat Kosh fee receipt and Form NCLT-6 Verifying Affidavit — Registry marks defective u/r 28!' }
          : null,
    },
  ],
  computeSummary: (v, l) => `Type: ${String(v.proceedingType || '').toUpperCase()} | Sec. 421 NCLAT appeal: 45d (+45d) from order | Ref: ${String(v.recordDate || l.referenceDate)}`,
  steps: [
    'Prepare NCLT-1 with numbered paragraphs, chronological synopsis, NCLT-4 heading & NCLT-6 affidavit.',
    'Pay statutory fee via Bharat Kosh portal & attach NCLT-12 Memorandum of Appearance / Vakalatnama.',
    'Cure any Registry defects within 7 days u/r 28; final order appealable to NCLAT u/s 421 (45+45 days) — NOT Civil Court (Sec. 430 bar)!',
  ],
  errors: [
    { error: 'Missing NCLT-6 verifying affidavit or pagination mismatch', cause: 'Submitting raw Word-to-PDF petition.', fix: 'Every NCLT-1 MUST be supported by sworn NCLT-6 affidavit, page-numbered index & bookmarks.' },
    { error: 'Filing O&M petition without checking Sec. 244(1)', cause: 'Ignoring share capital / headcount test.', fix: 'Check ≥100 members OR ≥1/10th members OR ≥1/10th issued share capital (or file waiver IA).' },
  ],
  examAngle: 'Sec. 430 bars Civil Court jurisdiction! Sec. 241–242 O&M uses NCLT-1 (+ Sec. 244 eligibility + waiver); appeal lies to NCLAT u/s 421 (45+45d) & SC u/s 423 (60+60d)!',
});

export const nclt2Schema = makeTribunalSchema({
  id: 'nclt-2',
  code: 'NCLT-2',
  title: 'Notice of Admission (NCLT Rules)',
  forum: 'NCLT',
  section: 'Sec. 424',
  rulesRef: 'Rule 34, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 14,
  windowLabel: 'Issued by NCLT Registry / Applicant fixing hearing date upon admission of petition.',
  eventLabel: 'Date of Notice of Admission',
  processingNote: 'Non-STP — Notice Fixing Admission Hearing',
  feesNote: '₹0 notice form (process service / postal cost applies).',
  attachmentsList: ['Signed Form NCLT-2 Notice of Admission', 'Copy of Admitted Petition & Hearing Cause List'],
  extraFields: [
    { key: 'caseNumber', label: 'NCLT C.P. / Appeal Number', type: 'text', required: true, placeholder: 'C.P./102/MB/2026' },
    { key: 'hearingDate', label: 'Scheduled Hearing Date', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 14) },
    { key: 'serviceProofTracked', label: 'Service affidavit planned before hearing date?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Case: ${String(v.caseNumber || '')} | Hearing: ${String(v.hearingDate || '')}`,
  steps: [
    'Verify Registry scrutiny cleared and petition assigned permanent C.P./C.A. number.',
    'Serve NCLT-2 together with complete paper-book on opposite party / RoC.',
    'File proof of service prior to the fixed admission date.',
  ],
  errors: [
    { error: 'Serving notice without annexures', cause: 'Sending cover notice only.', fix: 'Attach full copy of admitted petition & interim prayers.' },
    { error: 'Missing scheduled date', cause: 'Ignoring cause list update.', fix: 'Monitor daily NCLT cause list & serve minimum 7–14 days in advance.' },
  ],
  examAngle: 'Procedural distinction: NCLT-2 = Notice of Admission | NCLT-3 = Notice of Motion | NCLT-5 = Notice to Opposite Party.',
});

export const nclt3Schema = makeTribunalSchema({
  id: 'nclt-3',
  code: 'NCLT-3',
  title: 'Notice of Motion (Interlocutory / Interim Relief Hearing)',
  forum: 'NCLT',
  section: 'Sec. 424',
  rulesRef: 'Rule 34(2), NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 7,
  windowLabel: 'Served in advance (typically ≥3–7 clear days) before hearing date of urgent interim application.',
  eventLabel: 'Date of Notice of Motion',
  processingNote: 'Non-STP — Urgent Motion / Stay / Interim Relief Notice',
  feesNote: '₹0 notice form (IA fee paid via Bharat Kosh separately).',
  attachmentsList: ['Signed Form NCLT-3 Notice of Motion', 'Interlocutory Application & Affidavit of Service'],
  extraFields: [
    { key: 'motionRelief', label: 'Interim Relief Sought', type: 'text', required: true, placeholder: 'Stay on allotment / status quo on shareholding' },
    { key: 'hearingDate', label: 'Mentioned Hearing Date', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 7) },
    { key: 'advanceEmailServed', label: 'Advance copy emailed to Respondent counsel?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Relief: ${String(v.motionRelief || '').slice(0, 40)} | Hearing: ${String(v.hearingDate || '')}`,
  steps: [
    'Serve advance copy of IA & NCLT-3 Notice of Motion via email/speed post to Respondent.',
    'Highlight urgency for interim relief (prima facie case, balance of convenience, irreparable injury).',
    'Bring physical service proof during NCLT mentioning.',
  ],
  errors: [
    { error: 'Seeking ex-parte stay without advance service explanation', cause: 'Skipping NCLT-3 notice.', fix: 'Serve advance notice unless Tribunal grants leave dispensing notice for extreme urgency.' },
    { error: 'Omitting grounds of urgency', cause: 'Generic mentioning note.', fix: 'State exact irreparable harm & immediate deadline.' },
  ],
  examAngle: 'NCLT-3 supports interim orders u/s 242(4) (status quo/injunctions); interim orders are appealable to NCLAT u/s 421 within 45+45 days!',
});

export const nclt3bSchema = makeTribunalSchema({
  id: 'nclt-3b',
  code: 'NCLT-3B',
  title: 'Individual Notice of Petition to Creditors / Members',
  forum: 'NCLT',
  section: 'Sec. 230 / 66 / 241',
  rulesRef: 'Rule 68 & Rule 35, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 14,
  windowLabel: 'Serve individually at least 14 DAYS before date fixed for hearing (unless NCLT orders otherwise).',
  eventLabel: 'Date NCLT-3B Notice Dispatched',
  processingNote: 'Non-STP — Individual Service on Affected Creditors / Members',
  feesNote: '₹0 filing fee (postal / courier dispatch cost applies).',
  attachmentsList: ['Signed Form NCLT-3B Notice', 'Complete List of Addressees & Speed-Post Receipts'],
  extraFields: [
    { key: 'recipientsCount', label: 'Total Creditors / Members Served', type: 'number', required: true, min: 1, defaultValue: 12 },
    { key: 'hearingDate', label: 'Fixed Hearing Date (≥14d away)', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 21) },
    { key: 'includesObjectionInstructions', label: 'States deadline to submit written objection/representation?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v, l) => `Gap to Hearing: ${diffDaysIso(String(v.recordDate || l.referenceDate), String(v.hearingDate || l.referenceDate))}d | Sent: ${String(v.recipientsCount || 0)}`,
  steps: [
    'Prepare NCLT-3B listing petition synopsis, bench address, hearing date & objection instructions.',
    'Dispatch individually via registered/speed post at least 14 days prior to hearing.',
    'File compliance affidavit confirming service with tracking proofs.',
  ],
  errors: [
    { error: 'Serving <14 days before hearing', cause: 'Late dispatch post-order.', fix: 'Seek fresh hearing date from Bench if 14-day gap is violated.' },
    { error: 'Omitting objection filing deadline', cause: 'Incomplete statutory notice text.', fix: 'Clearly mention right & deadline to file reply before NCLT Registry.' },
  ],
  examAngle: 'Individual notice (NCLT-3B) pairs with public advertisement (NCLT-3A / NCLT-13) ensuring natural justice u/s 424(1)!',
});

export const nclt4Schema = makeTribunalSchema({
  id: 'nclt-4',
  code: 'NCLT-4',
  title: 'General Heading for Proceedings Before NCLT',
  forum: 'NCLT',
  section: 'Sec. 424',
  rulesRef: 'Rule 20(1), NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 0,
  windowLabel: 'Mandatory cover heading placed on ALL petitions, applications, replies, and affidavits filed before NCLT.',
  eventLabel: 'Date of Proceeding Filing',
  processingNote: 'Non-STP — Mandatory Cause Title Format',
  feesNote: '₹0 (standard prescribed heading template).',
  attachmentsList: ['Formatted NCLT-4 Cause Title Sheet', 'Party Memo of Addresses'],
  extraFields: [
    { key: 'petitionerName', label: 'Petitioner / Appellant Full Name', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Shareholder Petitioner' },
    { key: 'respondentName', label: 'Respondent Company / RoC', type: 'text', required: true, ledgerPrefill: (l) => l.identity.name || 'Example Company Pvt Ltd' },
    { key: 'statutoryProvisionTitle', label: 'Section & Act Header', type: 'text', required: true, defaultValue: 'In the matter of Sec. 241–242, Companies Act, 2013' },
  ],
  computeSummary: (v) => `${String(v.petitionerName || '')} vs ${String(v.respondentName || '')}`,
  steps: [
    'Place "Before the National Company Law Tribunal, [Bench]" centered on top.',
    'List Act, Section, Case No. & exact legal names matching MCA master data.',
    'Attach identical NCLT-4 heading consistently across IAs, replies, affidavits & execution filings.',
  ],
  errors: [
    { error: 'Using outdated Company Law Board (CLB) heading', cause: 'Reusing pre-2016 template.', fix: 'Replace all CLB references with National Company Law Tribunal (NCLT)!' },
    { error: 'Mismatch in company legal name vs CIN', cause: 'Using brand/trade name.', fix: 'Always copy exact MCA master data legal name.' },
  ],
  examAngle: 'Small procedural detail checked in practical Tribunal drafting: NCLT-4 is the standard cause-title header across all proceedings.',
});

export const nclt5Schema = makeTribunalSchema({
  id: 'nclt-5',
  code: 'NCLT-5',
  title: 'Notice to Opposite Party (Calling for Reply / Appearance)',
  forum: 'NCLT',
  section: 'Sec. 424',
  rulesRef: 'Rule 37(1), NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 14,
  windowLabel: 'Respondent normally files Reply within 15–30 days as directed in NCLT-5 Notice.',
  eventLabel: 'Date NCLT-5 Notice Issued',
  processingNote: 'Non-STP — Formal Tribunal Notice to Opposite Party',
  feesNote: '₹0 notice form (process fee / postal dispatch applies).',
  attachmentsList: ['Signed Form NCLT-5 Notice', 'Proof of Delivery / E-mail Acknowledgement'],
  extraFields: [
    { key: 'oppositePartyName', label: 'Opposite Party / Respondent Name', type: 'text', required: true, placeholder: 'Registrar of Companies / Director' },
    { key: 'replyDueDate', label: 'Reply / Appearance Due Date', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 21) },
    { key: 'exParteWarningIncluded', label: 'Includes Rule 49 ex-parte hearing warning if absent?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v, l) => `Reply Due: ${String(v.replyDueDate || addDaysIso(l.referenceDate, 21))} | Party: ${String(v.oppositePartyName || '')}`,
  steps: [
    'Issue NCLT-5 directing opposite party to enter appearance & file reply in NCLT-1/NCLT-6 format.',
    'Note Rule 49: non-appearance may result in ex-parte decision!',
    'File tracking/delivery proof before next hearing date.',
  ],
  errors: [
    { error: 'Missing statutory delivery address', cause: 'Using outdated office address.', fix: 'Serve at Registered Office shown on MCA master data + official email.' },
    { error: 'Ignoring ex-parte order risk', cause: 'Failing to file timely reply.', fix: 'Seek extension prior to date or apply to set aside ex-parte u/r 49(2).' },
  ],
  examAngle: 'Natural justice (Sec. 424(1)) relies on NCLT-5 notice; appeal from ex-parte/final order lies u/s 421 (45+45d)!',
});

export const nclt6Schema = makeTribunalSchema({
  id: 'nclt-6',
  code: 'NCLT-6',
  title: 'General Affidavit Verifying Petition / Reply / Application',
  forum: 'NCLT',
  section: 'Sec. 424',
  rulesRef: 'Rule 34(4) & Rule 127, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 0,
  windowLabel: 'Mandatory sworn affidavit accompanying every NCLT-1 petition, reply, rejoinder, and application.',
  eventLabel: 'Date Affidavit Sworn / Notarised',
  processingNote: 'Non-STP — Sworn Verification Before Notary / Oath Commissioner',
  feesNote: '₹0 court fee (state stamp paper & notary charges apply).',
  attachmentsList: ['Notarised Form NCLT-6 Verifying Affidavit', 'Deponent ID Proof / Board Authorisation'],
  extraFields: [
    { key: 'deponentName', label: 'Deponent Full Name & Designation', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Authorised Director' },
    { key: 'paraVerificationSplit', label: 'Clearly separates paragraphs verified from personal knowledge vs records/advice?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'notarisedDate', label: 'Notary / Oath Commissioner Attestation Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
  ],
  extraValidators: [
    {
      id: 'nclt6-split',
      description: 'Verification clause must distinguish personal knowledge vs information/belief.',
      severity: 'error',
      check: (v) =>
        v.paraVerificationSplit
          ? null
          : { ruleId: 'nclt6-split', severity: 'error', fieldKey: 'paraVerificationSplit', message: 'NCLT-6 MUST specify which paragraphs are true to personal knowledge and which are based on records/legal advice!' },
    },
  ],
  computeSummary: (v) => `Deponent: ${String(v.deponentName || '')} | Sworn: ${String(v.notarisedDate || '')}`,
  steps: [
    'Prepare on prescribed non-judicial stamp paper (apostilled if executed outside India!).',
    'Specify exact paragraph numbers verified on personal knowledge vs records/legal belief.',
    'Swear before Notary / Oath Commissioner and annex Board Resolution authorising deponent.',
  ],
  errors: [
    { error: 'Stating entire petition is true to "personal knowledge and belief"', cause: 'Generic verification copy-paste.', fix: 'Registry objects unless knowledge vs belief paragraphs are separated!' },
    { error: 'Missing apostille for foreign deponent', cause: 'Using overseas notary alone.', fix: 'Documents executed abroad require Hague Apostille / Indian Embassy consularisation.' },
  ],
  examAngle: 'False statement in NCLT-6 attracts perjury (Sec. 193 IPC / BNS) & Sec. 448 Companies Act punishment!',
});

export const nclt7Schema = makeTribunalSchema({
  id: 'nclt-7',
  code: 'NCLT-7',
  title: 'Affidavit by Way of Evidence (Examination-in-Chief)',
  forum: 'NCLT',
  section: 'Sec. 424(2)',
  rulesRef: 'Rule 39 & Rule 130, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 14,
  windowLabel: 'Filed prior to trial/evidence hearing date as directed by NCLT Bench.',
  eventLabel: 'Date of Evidence Affidavit',
  processingNote: 'Non-STP — Sworn Witness Evidence (Subject to Cross-Examination)',
  feesNote: '₹0 filing fee (notarisation / stamp paper cost applies).',
  attachmentsList: ['Signed & Notarised Form NCLT-7 Affidavit', 'Marked Exhibit Bundle (Ex. P-1, P-2...)'],
  extraFields: [
    { key: 'witnessName', label: 'Witness Name & Role', type: 'text', required: true, ledgerPrefill: (l) => l.directors[0]?.name || 'Key Witness' },
    { key: 'exhibitsCount', label: 'Number of Exhibits Marked', type: 'number', required: true, min: 0, defaultValue: 6 },
    { key: 'firstHandFactsOnly', label: 'Confirms affidavit states admissible facts (not legal arguments)?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Witness: ${String(v.witnessName || '')} | Exhibits: ${String(v.exhibitsCount || 0)}`,
  steps: [
    'Restrict NCLT-7 strictly to factual statements proved by the witness (no legal arguments).',
    'Cross-reference every annexure with exhibit serial numbers.',
    'Keep witness available for cross-examination & deposition recording (Form NCLT-16).',
  ],
  errors: [
    { error: 'Pasting legal submissions inside evidence affidavit', cause: 'Mixing pleadings with evidence.', fix: 'Exclude legal arguments; stick strictly to provable facts.' },
    { error: 'Producing secondary photocopies without explaining originals', cause: 'Ignoring Evidence Act rules.', fix: 'State custody of originals & keep originals ready during cross-examination.' },
  ],
  examAngle: 'Sec. 424(2) vests NCLT with Civil Court powers for receiving evidence on affidavits (NCLT-7) & examining witnesses (NCLT-16)!',
});

export const nclt8Schema = makeTribunalSchema({
  id: 'nclt-8',
  code: 'NCLT-8',
  title: 'Application for Execution of Order / Decree of NCLT (Sec. 424(3))',
  forum: 'NCLT',
  section: 'Sec. 424(3)',
  rulesRef: 'Rule 56 & Rule 57, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 30,
  windowLabel: 'Filed post-non-compliance of NCLT order (treated as a Civil Court decree u/s 424(3)!).',
  eventLabel: 'Date Order Compliance Fell Due',
  processingNote: 'Non-STP — Decree Execution (Transferable to Local Civil Court)',
  feesNote: '₹1,000 illustrative execution application fee (NCLT Schedule of Fees).',
  baseFee: 1000,
  attachmentsList: ['Signed Form NCLT-8 + Certified Order Copy', 'Asset / Property Schedule for Attachment & Decree-Holder Affidavit'],
  extraFields: [
    { key: 'decreeAmountInr', label: 'Amount / Monetary Relief Unpaid (INR)', type: 'amount', required: true, min: 0, defaultValue: 5000000 },
    {
      key: 'executionMode',
      label: 'Mode of Execution Sought',
      type: 'dropdown',
      required: true,
      defaultValue: 'attachment',
      options: [
        { value: 'attachment', label: 'Attachment & Sale of Property' },
        { value: 'civil_court_transfer', label: 'Transfer Decree to Civil Court (Sec. 424(3))' },
        { value: 'contempt', label: 'Contempt Proceedings (Sec. 425)' },
      ],
    },
    { key: 'noStayOrderActive', label: 'Confirmed NO stay order granted by NCLAT u/s 421 or SC u/s 423?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'nclt8-stay',
      description: 'Execution cannot proceed if appellate stay is active.',
      severity: 'warning',
      check: (v) =>
        v.noStayOrderActive
          ? null
          : { ruleId: 'nclt8-stay', severity: 'warning', fieldKey: 'noStayOrderActive', message: 'Check NCLAT (Sec. 421) / Supreme Court (Sec. 423) stay status before pressing execution!' },
    },
  ],
  computeSummary: (v) => `Unpaid: ${formatInr(Number(v.decreeAmountInr || 0))} | Mode: ${String(v.executionMode || '').toUpperCase()}`,
  steps: [
    'Wait for compliance window in order to expire & confirm no stay order from NCLAT/SC.',
    'File NCLT-8 specifying mode of execution (attachment/sale or transfer to local Civil Court u/s 424(3)).',
    'Simultaneously preserve contempt remedy u/s 425 for wilful disobedience!',
  ],
  errors: [
    { error: 'Ignoring Sec. 424(3) Civil Court transfer power', cause: 'Assuming NCLT lacks attachment officers.', fix: 'NCLT may send its order directly to the local Civil Court having jurisdiction over property/person!' },
    { error: 'Executing before certified copy & appeal window check', cause: 'Skipping Sec. 421 check.', fix: 'Verify whether NCLAT granted stay u/s 421 (45+45d).' },
  ],
  examAngle: 'Sec. 424(3) = NCLT/NCLAT orders enforced like a Civil Court decree! Sec. 425 = Contempt powers identical to High Court!',
});

export const nclt9Schema = makeTribunalSchema({
  id: 'nclt-9',
  code: 'NCLT-9',
  title: 'General Form of Appeal / Restoration Petition (e.g., Sec. 252 Strike-Off)',
  forum: 'NCLT',
  section: 'Sec. 252(1) & 252(3)',
  rulesRef: 'Rule 87A, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch29',
  windowDays: 1095,
  windowLabel: 'Sec. 252(1) Any aggrieved person: 3 YEARS from order | Sec. 252(3) Co./Member/Creditor/Workman: 20 YEARS from STK-7 Gazette!',
  eventLabel: 'Date of RoC Order / STK-7 Gazette',
  processingNote: 'Non-STP — NCLT Appeal / Revival (Serve Advance Copy on RoC & IT Dept!)',
  feesNote: '₹2,500 illustrative Sec. 252 appeal fee (Bharat Kosh).',
  baseFee: 2500,
  attachmentsList: [
    'Signed Form NCLT-9 Appeal + Certified STK-7 Gazette Copy',
    'Audited Pending Financial Statements, Bank Statements, GST/ITR Proof & NCLT-6 Affidavit',
  ],
  extraFields: [
    {
      key: 'appellantCapacity',
      label: 'Appellant Capacity u/s 252',
      type: 'dropdown',
      required: true,
      defaultValue: 'company_member',
      options: [
        { value: 'any_person', label: 'Sec. 252(1) — Any Aggrieved Person (3-Yr Clock)' },
        { value: 'company_member', label: 'Sec. 252(3) — Company / Member / Creditor / Workman (20-Yr Clock)' },
        { value: 'other_appeal', label: 'Other Appeal Before NCLT (e.g., Sec. 58 refusal)' },
      ],
    },
    { key: 'appealFilingDate', label: 'Planned NCLT-9 Filing Date', type: 'date', required: true, ledgerPrefill: (l) => l.referenceDate },
    { key: 'rocItServedAdvance', label: 'Advance copy served on RoC & Income Tax Dept.?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'nclt9-limitation',
      description: 'Check Sec. 252(1) 3-year vs Sec. 252(3) 20-year statutory bar.',
      severity: 'error',
      check: (v, _a, l) => {
        const elapsed = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.appealFilingDate || l.referenceDate));
        if (v.appellantCapacity === 'any_person' && elapsed > 1095) {
          return { ruleId: 'nclt9-3yr', severity: 'error', fieldKey: 'appealFilingDate', message: `${elapsed} days elapsed (>3-year limit u/s 252(1))! Only Company/Member/Creditor/Workman may apply u/s 252(3) within 20 yrs!` };
        }
        if (v.appellantCapacity === 'company_member' && elapsed > 7300) {
          return { ruleId: 'nclt9-20yr', severity: 'error', fieldKey: 'appealFilingDate', message: `${elapsed} days elapsed (>20-year absolute limit u/s 252(3) from STK-7 Gazette)!` };
        }
        return null;
      },
    },
  ],
  computeSummary: (v, l) => {
    const yrs = v.appellantCapacity === 'any_person' ? 3 : 20;
    return `Limit (${yrs} yr): ${addDaysIso(String(v.recordDate || l.referenceDate), yrs * 365)} | Appeal→NCLAT 421: 45+45d`;
  },
  steps: [
    'Attach proof company was carrying on business / had assets / just & equitable reason on strike-off date.',
    'Serve advance copy on RoC & IT Dept. (RoC files report before NCLT hearing!).',
    'Upon revival order, file INC-28 within 30 days & complete ALL overdue AOC-4/MGT-7 filings with additional fees!',
  ],
  errors: [
    { error: 'Confusing 3-year vs 20-year Sec. 252 clocks', cause: 'Using wrong subsection.', fix: '252(1) Any person = 3 yrs | 252(3) Co./Member/Creditor/Workman = 20 yrs from Gazette!' },
    { error: 'Forgetting INC-28 post revival order', cause: 'Assuming MCA master data flips automatically.', fix: 'File certified revival order in Form INC-28 within 30 days.' },
  ],
  examAngle: 'Classic CA Final favourite: NCLT-9 (Sec. 252 revival: 3 yrs vs 20 yrs) → Post-revival INC-28 (30d) → Pending AOC-4/MGT-7 | Appeal to NCLAT u/s 421 (45+45d)!',
});

export const nclt10Schema = makeTribunalSchema({
  id: 'nclt-10',
  code: 'NCLT-10',
  title: 'Application for Registration of Intern of Authorised Representative',
  forum: 'NCLT',
  section: 'Sec. 432',
  rulesRef: 'Rule 63, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 30,
  windowLabel: 'Submitted to NCLT Registry before intern assists CA/CS/CMA/Advocate in filing or inspection.',
  eventLabel: 'Date of Intern Application',
  processingNote: 'Non-STP — Registry ID Card Issuance',
  feesNote: '₹0 (minor administrative Registry fee if notified).',
  attachmentsList: ['Signed Form NCLT-10 (Endorsed by Principal)', 'Passport Photo & ID Proof of Intern'],
  extraFields: [
    { key: 'internName', label: 'Intern / Articled Assistant Full Name', type: 'text', required: true, placeholder: 'Rohan Desai' },
    { key: 'principalProfName', label: 'Principal CA / CS / CMA / Advocate Name', type: 'text', required: true, placeholder: 'Engagement Partner Meera Shah (M.No. DEMOMEM123456)' },
    { key: 'isArticledOrLawIntern', label: 'Confirmed enrolled Article / Law Intern under Principal?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Intern: ${String(v.internName || '')} | Principal: ${String(v.principalProfName || '')}`,
  steps: [
    'Obtain endorsement signature of registered Principal CA/CS/CMA/Advocate.',
    'Submit NCLT-10 with photo & articleship/university ID to Registry.',
    'Note: Intern may track filings/defects — CANNOT argue before the Bench (only Sec. 432 AR may argue)!',
  ],
  errors: [
    { error: 'Intern attempting to address the Bench', cause: 'Misreading scope of NCLT-10.', fix: 'Only Sec. 432 Authorised Representatives (CA/CS/CMA/Advocate) hold right of audience!' },
    { error: 'Missing Principal signature', cause: 'Incomplete endorsement.', fix: 'Both Intern and Principal must sign NCLT-10.' },
  ],
  examAngle: 'Sec. 432 right of appearance: CA, CS, CMA, Advocate & other prescribed professionals may represent before NCLT/NCLAT!',
});

export const nclt11Schema = makeTribunalSchema({
  id: 'nclt-11',
  code: 'NCLT-11',
  title: 'Application by Debenture Holder / Trustee / Depositor (Sec. 71(10) / 73(4))',
  forum: 'NCLT',
  section: 'Sec. 71(10) & Sec. 73(4)',
  rulesRef: 'Rule 73, NCLT Rules, 2016',
  linkedAssignment: 'pc-3.4',
  windowDays: 30,
  windowLabel: 'Filed immediately upon default in redeeming debenture or repaying matured deposit / interest.',
  eventLabel: 'Date of Repayment Default',
  processingNote: 'Non-STP — Summary Repayment Order by NCLT',
  feesNote: '₹1,000 illustrative fee (lower/exempt for individual depositors per Schedule).',
  baseFee: 1000,
  attachmentsList: ['Signed Form NCLT-11 + Copy of Deposit Receipt / Debenture Certificate', 'Demand Notice & Default Calculation Sheet'],
  extraFields: [
    {
      key: 'claimCategory',
      label: 'Instrument Default Category',
      type: 'dropdown',
      required: true,
      defaultValue: 'deposit_73_4',
      options: [
        { value: 'deposit_73_4', label: 'Sec. 73(4) — Unpaid Deposit / Interest' },
        { value: 'debenture_71_10', label: 'Sec. 71(10) — Unpaid Debenture Redemption / Coupon' },
      ],
    },
    { key: 'defaultAmountInr', label: 'Principal + Unpaid Interest Claimed (INR)', type: 'amount', required: true, min: 1, defaultValue: 500000 },
    { key: 'originalCertAttached', label: 'Copy of FDR / Debenture Certificate / Trust Deed annexed?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'nclt11-cert',
      description: 'Claim must attach underlying deposit/debenture proof.',
      severity: 'error',
      check: (v) =>
        v.originalCertAttached
          ? null
          : { ruleId: 'nclt11-cert', severity: 'error', fieldKey: 'originalCertAttached', message: 'Attach Deposit Receipt / Debenture Certificate & demand notice proof with Form NCLT-11!' },
    },
  ],
  computeSummary: (v) => `Claim: ${formatInr(Number(v.defaultAmountInr || 0))} | Route: ${String(v.claimCategory || '').toUpperCase()}`,
  steps: [
    'Compile original deposit receipt / debenture certificate, maturity date & overdue interest calculation.',
    'File NCLT-11 u/s 73(4) or 71(10) seeking mandatory repayment order.',
    'Note Sec. 71(11) / Sec. 76A: Default in complying with NCLT order triggers fine + imprisonment (up to 3 yrs / 7 yrs)!',
  ],
  errors: [
    { error: 'Applying for non-matured deposits without breach', cause: 'Premature filing.', fix: 'Verify actual maturity/coupon default date occurred prior to NCLT-11.' },
    { error: 'Ignoring Sec. 71(10) Tribunal power to order immediate redemption', cause: 'Waiting only for debenture trustee.', fix: 'ANY debenture holder OR debenture trustee may apply u/s 71(10)!' },
  ],
  examAngle: 'Direct CA Inter & Final overlap: Sec. 71(10) (debentures) & Sec. 73(4) (deposits) route straight to NCLT via Form NCLT-11! Appeal u/s 421: 45+45d.',
});

export const nclt12Schema = makeTribunalSchema({
  id: 'nclt-12',
  code: 'NCLT-12',
  title: 'Memorandum of Appearance (Authorised Representative — CA/CS/CMA/Advocate)',
  forum: 'NCLT',
  section: 'Sec. 432',
  rulesRef: 'Rule 45(3), NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 0,
  windowLabel: 'Filed with Registry BEFORE representing party at NCLT hearing.',
  eventLabel: 'Date of Signing Memorandum of Appearance',
  processingNote: 'Non-STP — Registry Appearance Authorisation',
  feesNote: '₹0 court fee (applicable stamp/welfare stamp per state if Advocate Vakalatnama).',
  attachmentsList: ['Signed Form NCLT-12 Memorandum of Appearance', 'Board Resolution / Power of Attorney Authorising AR'],
  extraFields: [
    { key: 'representativeName', label: 'CA / CS / CMA / Advocate Name', type: 'text', required: true, placeholder: 'Engagement Partner Amit Kulkarni' },
    {
      key: 'professionalBody',
      label: 'Professional Body u/s 432',
      type: 'dropdown',
      required: true,
      defaultValue: 'icai',
      options: [
        { value: 'icai', label: 'Chartered Accountant (ICAI)' },
        { value: 'icsi', label: 'Company Secretary (ICSI)' },
        { value: 'icmai', label: 'Cost Accountant (ICMAI)' },
        { value: 'bar', label: 'Advocate (Vakalatnama)' },
      ],
    },
    { key: 'boardAuthAttached', label: 'Copy of Board Resolution / Authority Letter enclosed?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'nclt12-auth',
      description: 'Board Resolution or PoA must accompany Memorandum of Appearance.',
      severity: 'error',
      check: (v) =>
        v.boardAuthAttached
          ? null
          : { ruleId: 'nclt12-auth', severity: 'error', fieldKey: 'boardAuthAttached', message: 'Rule 45(3) requires valid Board Resolution / written authorisation signed by party alongside NCLT-12!' },
    },
  ],
  computeSummary: (v) => `AR: ${String(v.representativeName || '')} (${String(v.professionalBody || '').toUpperCase()})`,
  steps: [
    'Prepare NCLT-12 specifying case number, party represented, and membership/COP number.',
    'Obtain party signature + Board Resolution (if representing company).',
    'Note: Advocates file Vakalatnama; CA/CS/CMA file Memorandum of Appearance in Form NCLT-12!',
  ],
  errors: [
    { error: 'CA/CS/CMA using Vakalatnama instead of NCLT-12', cause: 'Copying advocate filing template.', fix: 'Rule 45(3): Chartered Accountants, CS & CMAs MUST file Form NCLT-12!' },
    { error: 'Missing active COP', cause: 'Employee CA appearing as independent AR.', fix: 'Verify active COP (or appear as authorised employee officer with Board Resolution).' },
  ],
  examAngle: 'Practical CA hallmark: Sec. 432 lets CA/CS/CMA appear before NCLT/NCLAT via Form NCLT-12 Memorandum of Appearance!',
});

export const nclt13Schema = makeTribunalSchema({
  id: 'nclt-13',
  code: 'NCLT-13',
  title: 'Public Notice for Class Action Suit (Sec. 245(5)(a))',
  forum: 'NCLT',
  section: 'Sec. 245(5)(a)',
  rulesRef: 'Rule 87, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 14,
  windowLabel: 'Published IMMEDIATELY upon admission of Sec. 245 Class Action application (vernacular + English daily & website).',
  eventLabel: 'Date Class Action Admitted by NCLT',
  processingNote: 'Non-STP — Mandatory Public Notice Inviting Class Consolidation',
  feesNote: '₹0 court fee (publication cost initially borne/reimbursed per Sec. 245(5)(d)!).',
  attachmentsList: ['Signed Form NCLT-13 Public Notice', 'English & Vernacular Newspaper Clippings'],
  extraFields: [
    {
      key: 'classPartyType',
      label: 'Applicant Class u/s 245 (Rule 84)',
      type: 'dropdown',
      required: true,
      defaultValue: 'members',
      options: [
        { value: 'members', label: 'Members (≥5% total members / 100 mem / ≥5% unlisted or ≥2% listed cap.)' },
        { value: 'depositors', label: 'Depositors (≥5% total depositors / 100 dep / ≥5% total deposits)' },
      ],
    },
    { key: 'rule84ThresholdMet', label: 'Confirmed Rule 84 numerical / percentage eligibility met?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'englishAndVernacular', label: 'Published in 1 English + 1 Vernacular daily + website?', type: 'checkbox', required: true, defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'nclt13-rule84',
      description: 'Class action requires Rule 84 member/depositor threshold.',
      severity: 'error',
      check: (v) =>
        v.rule84ThresholdMet
          ? null
          : { ruleId: 'nclt13-rule84', severity: 'error', fieldKey: 'rule84ThresholdMet', message: 'Sec. 245(3) / Rule 84 threshold NOT met (note: Banking companies are EXEMPT u/s 245(9)!).' },
    },
  ],
  computeSummary: (v) => `Class: ${String(v.classPartyType || '').toUpperCase()} | Rule 84: ${v.rule84ThresholdMet ? 'MET' : 'FAILED'}`,
  steps: [
    'Verify company is NOT a Banking Company (Sec. 245(9) exempts banking companies!).',
    'Publish NCLT-13 immediately after admission so similar applications consolidate into ONE lead suit.',
    'Note: Final Sec. 245 order binds ALL members, depositors, company, directors, auditors & experts!',
  ],
  errors: [
    { error: 'Filing Sec. 245 class action against a Banking Company', cause: 'Ignoring Sec. 245(9).', fix: 'Sec. 245 expressly does NOT apply to banking companies!' },
    { error: 'Using old 10% share capital threshold', cause: 'Ignoring Rule 84 (2019 Notification).', fix: 'Rule 84 lowered threshold to 5% (unlisted) / 2% (listed) of issued share capital!' },
  ],
  examAngle: 'HUGE exam favourite: Sec. 245 excludes Banking Cos! Rule 84 = 5% unlisted / 2% listed / 100 members! Damages even against Auditors/Experts/Advisors!',
});

export const nclt14Schema = makeTribunalSchema({
  id: 'nclt-14',
  code: 'NCLT-14',
  title: 'Affidavit by Illiterate or Visually Challenged Person (NCLT)',
  forum: 'NCLT',
  section: 'Sec. 424',
  rulesRef: 'Rule 129, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 0,
  windowLabel: 'Accompanies petition/reply whenever deponent is illiterate or visually challenged.',
  eventLabel: 'Date Affidavit Executed',
  processingNote: 'Non-STP — Certified Read-Over & Thumb Impression Verification',
  feesNote: '₹0 court fee (notary/oath commissioner fee applies).',
  attachmentsList: ['Signed/Thumb-Impressed Form NCLT-14', 'Translator / Reader Certification'],
  extraFields: [
    { key: 'deponentName', label: 'Deponent Full Name', type: 'text', required: true, placeholder: 'Senior Shareholder' },
    { key: 'languageReadOver', label: 'Language in Which Contents Were Read Over & Explained', type: 'text', required: true, defaultValue: 'Hindi / Marathi' },
    { key: 'readOverCertified', label: 'Reader/Notary certified deponent understood & affixed thumb/mark freely?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Deponent: ${String(v.deponentName || '')} | Language: ${String(v.languageReadOver || '')}`,
  steps: [
    'Read over and translate entire affidavit verbatim in language known to deponent.',
    'Record deponent thumb impression or mark in presence of Notary / Oath Commissioner.',
    'Sign reader certification at foot of NCLT-14.',
  ],
  errors: [
    { error: 'Omitting translator/reader certification block', cause: 'Using standard NCLT-6 affidavit.', fix: 'Use specific Form NCLT-14 whenever deponent cannot read English/affidavit language.' },
    { error: 'Missing identification witness', cause: 'Unidentified thumb impression.', fix: 'Ensure deponent is properly identified before Oath Commissioner.' },
  ],
  examAngle: 'Form pairing: NCLT-14 (NCLT Bench) vs NCLAT-5 (NCLAT Bench) for illiterate/visually challenged deponents!',
});

export const nclt15Schema = makeTribunalSchema({
  id: 'nclt-15',
  code: 'NCLT-15',
  title: 'Summons to Public Officer to Produce Documents / Records',
  forum: 'NCLT',
  section: 'Sec. 424(2)(b)',
  rulesRef: 'Rule 43 & Rule 52, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 14,
  windowLabel: 'Issued by NCLT directing public officer (e.g., RoC/IT/Bank) to produce specified records at hearing.',
  eventLabel: 'Date Summons Issued',
  processingNote: 'Non-STP — Judicial Production Order (Civil Court Power)',
  feesNote: '₹0 court issuance fee (witness batta / document copying cost if directed).',
  attachmentsList: ['Signed Form NCLT-15 Summons', 'Schedule of Specific Original Records Sought'],
  extraFields: [
    { key: 'publicOfficerOffice', label: 'Public Officer / Department Summoned', type: 'text', required: true, placeholder: 'Registrar of Companies, Mumbai' },
    { key: 'productionDate', label: 'Date Fixed for Document Production', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 21) },
    { key: 'documentsSpecific', label: 'Exact document title, FY, and SRN/file number specified?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Officer: ${String(v.publicOfficerOffice || '')} | Prod.: ${String(v.productionDate || '')}`,
  steps: [
    'File short IA justifying relevance of public records sought & inability to obtain via RTI/certified copy.',
    'Serve signed NCLT-15 summons well ahead of production date.',
    'Receive records into Bench record with proper exhibit marking.',
  ],
  errors: [
    { error: 'Demanding vague "entire office file" without particulars', cause: 'Fishing expedition drafting.', fix: 'Specify exact document, date, SRN & relevance to issue in dispute.' },
    { error: 'Attempting discovery before applying for MCA public inspection copies', cause: 'Skipping Sec. 399 public inspection.', fix: 'Obtain certified MCA copies first wherever publicly available!' },
  ],
  examAngle: 'Pair check: NCLT-15 (Summons to produce documents) vs NCLAT-6 (Suo motu summoning of documents by NCLAT)!',
});

export const nclt16Schema = makeTribunalSchema({
  id: 'nclt-16',
  code: 'NCLT-16',
  title: 'Deposition of Witness (Recorded Before NCLT)',
  forum: 'NCLT',
  section: 'Sec. 424(2)',
  rulesRef: 'Rule 52, NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 0,
  windowLabel: 'Recorded verbatim during Tribunal examination/cross-examination & signed by witness + Presiding Member.',
  eventLabel: 'Date Witness Examined',
  processingNote: 'Non-STP — Official Judicial Deposition Record',
  feesNote: '₹0 (official Bench transcript record).',
  attachmentsList: ['Signed Form NCLT-16 Deposition Transcript', 'Oath Administration Note'],
  extraFields: [
    { key: 'witnessFullName', label: 'Witness Name & Witness No. (PW-1 / RW-1)', type: 'text', required: true, placeholder: 'PW-1 — Rajesh Mehta' },
    { key: 'crossExamCompleted', label: 'Cross-examination & re-examination completed?', type: 'checkbox', defaultValue: true },
    { key: 'oathAdministered', label: 'Witness duly sworn on oath / solemn affirmation?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Witness: ${String(v.witnessFullName || '')} | Oath: ${v.oathAdministered ? 'SWORN' : 'PENDING'}`,
  steps: [
    'Administer statutory oath / solemn affirmation prior to recording answers.',
    'Record examination-in-chief / cross-examination accurately in question-answer or narrative format.',
    'Read over transcript to witness, obtain signature on each page & counter-signature of Member.',
  ],
  errors: [
    { error: 'Omitting witness signature on deposition sheet', cause: 'Rushing post-hearing close.', fix: 'Ensure witness signs every page confirming read-over accuracy.' },
    { error: 'Unrecorded counsel objections', cause: 'Transcribing answers only.', fix: 'Note exact legal objections raised during cross-examination for appellate review.' },
  ],
  examAngle: 'Pair check: NCLT-16 (NCLT witness deposition) vs NCLAT-7 (NCLAT witness deposition)!',
});

export const nclt17Schema = makeTribunalSchema({
  id: 'nclt-17',
  code: 'NCLT-17',
  title: 'Certificate of Discharge by NCLT',
  forum: 'NCLT',
  section: 'Sec. 424',
  rulesRef: 'Rule 52(2), NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch15',
  windowDays: 0,
  windowLabel: 'Issued to witness/summoned person upon completion of attendance/evidence before NCLT.',
  eventLabel: 'Date of Discharge',
  processingNote: 'Non-STP — Registry Witness Discharge Proof',
  feesNote: '₹0 (official Registry discharge certificate).',
  attachmentsList: ['Signed Form NCLT-17 Discharge Certificate', 'Witness Attendance Log'],
  extraFields: [
    { key: 'dischargedPersonName', label: 'Name of Witness / Summoned Person', type: 'text', required: true, placeholder: 'Bank Branch Manager' },
    { key: 'datesAttended', label: 'Total Hearing Days Attended', type: 'number', required: true, min: 1, defaultValue: 1 },
  ],
  computeSummary: (v) => `Discharged: ${String(v.dischargedPersonName || '')} | Days: ${String(v.datesAttended || 1)}`,
  steps: [
    'Confirm no further cross-examination or document production pending from witness.',
    'Issue NCLT-17 confirming attendance dates so witness may claim employer leave/allowance.',
    'Retain counterfoil inside Tribunal case file.',
  ],
  errors: [
    { error: 'Issuing discharge before adjourned cross-examination finishes', cause: 'Premature clearance.', fix: 'Confirm Bench formally closed witness evidence before releasing.' },
    { error: 'Missing attendance dates', cause: 'Incomplete official leave proof.', fix: 'List every exact date witness appeared before the Bench.' },
  ],
  examAngle: 'Pair check: NCLT-17 (NCLT Discharge Certificate) vs NCLAT-8 (NCLAT Discharge Certificate)!',
});

export const nclt18Schema = makeTribunalSchema({
  id: 'nclt-18',
  code: 'NCLT-18',
  title: 'Register of Appeals and Petitions (NCLT Registry)',
  forum: 'NCLT',
  section: 'Sec. 420 & Sec. 421',
  rulesRef: 'Rule 16(g), NCLT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 0,
  windowLabel: 'Permanent official docket maintained by NCLT Registry recording every petition, disposal & appeal.',
  eventLabel: 'Date of Docket Entry',
  processingNote: 'Non-STP — Permanent Registry Record',
  feesNote: '₹0 (internal Registry register; certified extracts available on application).',
  attachmentsList: ['Registry Docket Extract (NCLT-18)', 'Final Order & Appeal Status Sheet'],
  extraFields: [
    { key: 'serialFilingNo', label: 'Diary / Serial Filing Number', type: 'text', required: true, placeholder: '2709138/2026/0145' },
    { key: 'finalOrderDate', label: 'Date of Final Order (if disposed)', type: 'date', ledgerPrefill: (l) => l.referenceDate },
    { key: 'statusLabel', label: 'Current Docket Status', type: 'dropdown', required: true, defaultValue: 'pending', options: [{ value: 'pending', label: 'Pending Hearing' }, { value: 'disposed', label: 'Disposed (Sec. 421 45+45d clock running)' }, { value: 'appealed', label: 'Appealed to NCLAT' }] },
  ],
  computeSummary: (v, l) => {
    const od = String(v.finalOrderDate || v.recordDate || l.referenceDate);
    return `Sec. 421 NCLAT 45d: ${addDaysIso(od, 45)} | Max 90d: ${addDaysIso(od, 90)}`;
  },
  steps: [
    'Maintain permanent chronological docket: diary no., parties, section, filing date, fees, orders & appeals.',
    'Note Sec. 420(2): Tribunal may rectify apparent mistake within 2 YEARS of order (except if appealed!).',
    'Track Sec. 421 appeal deadline: 45 days + max 45 days condonation = 90 days ceiling!',
  ],
  errors: [
    { error: 'Missing Sec. 420(2) 2-year rectification window', cause: 'Filing review/recall late.', fix: 'Mistake apparent from record MUST be rectified within 2 years of order!' },
    { error: 'Assuming NCLT can extend Sec. 421 beyond 90 days', cause: 'Confusing Limitation Act Sec. 5.', fix: 'Supreme Court holds NCLAT CANNOT condone delay beyond 45+45 = 90 days!' },
  ],
  examAngle: 'Sec. 420(2) rectification = 2 years | Sec. 421 NCLAT appeal = 45 + 45 days MAX | Sec. 423 SC appeal = 60 + 60 days MAX!',
});

// ============================================================================
// B. NCLAT RULES, 2016 (6 forms)
// ============================================================================
export const nclat3Schema = makeTribunalSchema({
  id: 'nclat-3',
  code: 'NCLAT-3',
  title: 'Application for Permission to Inspect Records (NCLAT)',
  forum: 'NCLAT',
  section: 'Sec. 421 & Sec. 424',
  rulesRef: 'Rule 67, NCLAT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 7,
  windowLabel: 'Submitted to NCLAT Registrar specifying exact appeal record & date/time of inspection.',
  eventLabel: 'Date of Inspection Application',
  processingNote: 'Non-STP — NCLAT Registrar Approval Required (Parties / Authorised Counsel)',
  feesNote: '₹250 illustrative inspection fee (NCLAT Schedule of Fees, Bharat Kosh).',
  baseFee: 250,
  attachmentsList: ['Signed Form NCLAT-3 Application', 'Fee Receipt & Authorisation / Vakalatnama / NCLT-12'],
  extraFields: [
    { key: 'appealNumber', label: 'NCLAT Company Appeal (AT) Number', type: 'text', required: true, placeholder: 'Comp. App. (AT) No. 88 of 2026' },
    { key: 'applicantIsParty', label: 'Applicant is Party / Authorised Rep. (or stated sufficient cause)?', type: 'checkbox', required: true, defaultValue: true },
    { key: 'pencilNotesOnly', label: 'Acknowledged NO camera/pen/alteration — pencil notes only during inspection?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Appeal: ${String(v.appealNumber || '')} | Sec. 423 SC clock: 60d (+60d)`,
  steps: [
    'File NCLAT-3 specifying appeal number, exact documents sought, and party/AR authority.',
    'Pay prescribed inspection fee & inspect strictly in presence of Registry official (pencil notes only — no photography!).',
    'Apply separately for certified copies if filing Supreme Court appeal u/s 423 (60+60 days)!',
  ],
  errors: [
    { error: 'Using mobile phone camera inside inspection room', cause: 'Ignoring Registry rules.', fix: 'Strictly prohibited — apply for certified copies through Registry counter.' },
    { error: 'Third party omitting "sufficient cause" grounds', cause: 'Assuming unlimited public access.', fix: 'Non-parties must satisfy Registrar of sufficient interest before inspection is permitted.' },
  ],
  examAngle: 'Appeals from NCLAT orders lie ONLY to the Supreme Court u/s 423 on a QUESTION OF LAW within 60 days (+ max 60 days condonation)!',
});

export const nclat5Schema = makeTribunalSchema({
  id: 'nclat-5',
  code: 'NCLAT-5',
  title: 'Affidavit of Illiterate or Visually Challenged Person (NCLAT)',
  forum: 'NCLAT',
  section: 'Sec. 421 & Sec. 424',
  rulesRef: 'Rule 70, NCLAT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 0,
  windowLabel: 'Accompanies NCLAT appeal/reply whenever deponent is illiterate or visually challenged.',
  eventLabel: 'Date Affidavit Executed',
  processingNote: 'Non-STP — Sworn NCLAT Appellate Affidavit',
  feesNote: '₹0 court fee (notary/oath commissioner fee applies).',
  attachmentsList: ['Signed/Thumb-Impressed Form NCLAT-5', 'Reader / Translator Certification'],
  extraFields: [
    { key: 'deponentName', label: 'Deponent Full Name', type: 'text', required: true, placeholder: 'Appellant Individual' },
    { key: 'languageExplained', label: 'Language Read Over & Explained', type: 'text', required: true, defaultValue: 'Hindi / Gujarati' },
    { key: 'certifiedByNotary', label: 'Contents explained verbatim & thumb impression attested?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Deponent: ${String(v.deponentName || '')} | Language: ${String(v.languageExplained || '')}`,
  steps: [
    'Translate and read contents aloud to deponent in native language.',
    'Record thumb impression / mark before Oath Commissioner or Notary.',
    'Attach signed reader certification matching NCLAT-5 format.',
  ],
  errors: [
    { error: 'Reusing NCLT-14 header before NCLAT', cause: 'Wrong Bench form code.', fix: 'Use specific Form NCLAT-5 carrying NCLAT appellate cause title!' },
    { error: 'Missing identification witness', cause: 'Incomplete notarisation.', fix: 'Include identifier name, address & signature.' },
  ],
  examAngle: 'Form mapping: NCLT-14 (NCLT) ↔ NCLAT-5 (NCLAT)!',
});

export const nclat6Schema = makeTribunalSchema({
  id: 'nclat-6',
  code: 'NCLAT-6',
  title: 'Suo Motu Summoning of Documents by NCLAT',
  forum: 'NCLAT',
  section: 'Sec. 424(2)',
  rulesRef: 'Rule 53, NCLAT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 14,
  windowLabel: 'Issued by NCLAT Bench summoning original records/documents directly from authority or party.',
  eventLabel: 'Date NCLAT-6 Summons Issued',
  processingNote: 'Non-STP — Appellate Bench Suo Motu Production Order',
  feesNote: '₹0 (suo motu Appellate Tribunal directive).',
  attachmentsList: ['Signed Form NCLAT-6 Summons', 'Order Sheet Directing Production'],
  extraFields: [
    { key: 'summonedEntity', label: 'Authority / Party Summoned', type: 'text', required: true, placeholder: 'NCLT Registry / RoC / Financial Creditor' },
    { key: 'productionDeadline', label: 'Document Production Date', type: 'date', required: true, ledgerPrefill: (l) => addDaysIso(l.referenceDate, 14) },
    { key: 'originalRecordFlag', label: 'Original sealed record required (not photocopy)?', type: 'checkbox', defaultValue: true },
  ],
  computeSummary: (v) => `Summoned: ${String(v.summonedEntity || '')} | Due: ${String(v.productionDeadline || '')}`,
  steps: [
    'Receive NCLAT-6 directive detailing exact record/file requested.',
    'Submit sealed original record through authorised officer within deadline.',
    'Request return of original records once appeal & Sec. 423 SC window conclude.',
  ],
  errors: [
    { error: 'Ignoring appellate summons deadline', cause: 'Delayed inter-department dispatch.', fix: 'Failure attracts Sec. 425 contempt proceedings!' },
    { error: 'Sending unindexed loose papers', cause: 'Poor registry handling.', fix: 'Paginate, index & seal every summoned record.' },
  ],
  examAngle: 'NCLAT exercises identical Civil Court powers u/s 424(2) & contempt powers u/s 425! Orders appealable to SC u/s 423 (60+60d)!',
});

export const nclat7Schema = makeTribunalSchema({
  id: 'nclat-7',
  code: 'NCLAT-7',
  title: 'Recording of Deposition of Witness by NCLAT',
  forum: 'NCLAT',
  section: 'Sec. 424(2)',
  rulesRef: 'Rule 52, NCLAT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 0,
  windowLabel: 'Recorded verbatim when NCLAT permits additional/fresh witness evidence in appeal.',
  eventLabel: 'Date Witness Deposed Before NCLAT',
  processingNote: 'Non-STP — Official Appellate Evidence Transcript',
  feesNote: '₹0 (official NCLAT Bench record).',
  attachmentsList: ['Signed Form NCLAT-7 Deposition Sheet', 'Exhibit Index Sheet'],
  extraFields: [
    { key: 'witnessName', label: 'Witness Full Name', type: 'text', required: true, placeholder: 'Valuation Expert / Statutory Auditor' },
    { key: 'oathVerified', label: 'Oath administered & signed on every page?', type: 'checkbox', required: true, defaultValue: true },
  ],
  computeSummary: (v) => `Witness: ${String(v.witnessName || '')} | Sworn: ${v.oathVerified ? 'YES' : 'NO'}`,
  steps: [
    'Administer oath before Appellate Bench/Commissioner.',
    'Record witness answers accurately with exhibit citations.',
    'Obtain witness signature & Member counter-signature immediately post-hearing.',
  ],
  errors: [
    { error: 'Skipping read-over confirmation', cause: 'Post-hearing rush.', fix: 'Ensure witness confirms accuracy and signs every page.' },
    { error: 'Wrong form code (NCLT-16 used at NCLAT)', cause: 'Template reuse.', fix: 'Use specific Form NCLAT-7 for appellate proceedings!' },
  ],
  examAngle: 'Form mapping: NCLT-16 (NCLT Deposition) ↔ NCLAT-7 (NCLAT Deposition)!',
});

export const nclat8Schema = makeTribunalSchema({
  id: 'nclat-8',
  code: 'NCLAT-8',
  title: 'Certificate of Discharge by NCLAT',
  forum: 'NCLAT',
  section: 'Sec. 424',
  rulesRef: 'Rule 52(2), NCLAT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 0,
  windowLabel: 'Issued by NCLAT discharging summoned witness/officer after completion of appearance.',
  eventLabel: 'Date of Discharge',
  processingNote: 'Non-STP — NCLAT Witness Discharge Certificate',
  feesNote: '₹0 (official NCLAT Registry certificate).',
  attachmentsList: ['Signed Form NCLAT-8 Certificate', 'Attendance Record'],
  extraFields: [
    { key: 'witnessName', label: 'Discharged Person Name', type: 'text', required: true, placeholder: 'Discharged Officer / Expert' },
    { key: 'daysAttended', label: 'Hearing Days Attended', type: 'number', required: true, min: 1, defaultValue: 1 },
  ],
  computeSummary: (v) => `Discharged: ${String(v.witnessName || '')} | Days: ${String(v.daysAttended || 1)}`,
  steps: [
    'Confirm no further documents/evidence required by Appellate Bench.',
    'Issue signed NCLAT-8 documenting exact attendance dates.',
    'File counterfoil inside appellate docket.',
  ],
  errors: [
    { error: 'Using NCLT-17 instead of NCLAT-8', cause: 'Wrong forum template.', fix: 'Appellate discharges strictly use Form NCLAT-8.' },
    { error: 'Releasing before exhibits returned/verified', cause: 'Missing registry check.', fix: 'Verify submitted exhibits are duly logged prior to discharge.' },
  ],
  examAngle: 'Form mapping: NCLT-17 (NCLT Discharge) ↔ NCLAT-8 (NCLAT Discharge)!',
});

export const nclat9Schema = makeTribunalSchema({
  id: 'nclat-9',
  code: 'NCLAT-9',
  title: 'Register of Appeals and Special Leave Petitions (NCLAT Registry)',
  forum: 'NCLAT',
  section: 'Sec. 421 & Sec. 423',
  rulesRef: 'Rule 16(g), NCLAT Rules, 2016',
  linkedAssignment: 'ca-final-ch28',
  windowDays: 60,
  windowLabel: 'Permanent NCLAT docket tracking Sec. 421 appeals & Sec. 423 Supreme Court appeals (60 + 60 days MAX!).',
  eventLabel: 'Date of NCLAT Final Order',
  processingNote: 'Non-STP — Permanent Appellate Docket & SC Appeal Tracker',
  feesNote: '₹0 (internal Registry register; certified copies via separate application).',
  attachmentsList: ['NCLAT-9 Docket Extract', 'Certified Copy of NCLAT Order & SC SLP Status'],
  extraFields: [
    { key: 'appealRef', label: 'Company Appeal (AT) Number', type: 'text', required: true, placeholder: 'Comp. App. (AT) No. 88/2026' },
    { key: 'scFilingDate', label: 'Supreme Court Appeal Filing Date (if u/s 423)', type: 'date' },
    { key: 'questionOfLawConfirmed', label: 'Sec. 423 SC Appeal raises a substantial QUESTION OF LAW (not mere fact)?', type: 'checkbox', defaultValue: true },
  ],
  extraValidators: [
    {
      id: 'nclat9-sec423',
      description: 'Sec. 423 permits Supreme Court appeal within 60 days (+ max 60 days condonation = 120d) on Question of Law.',
      severity: 'error',
      check: (v, _a, l) => {
        if (!v.scFilingDate) return null;
        const gap = diffDaysIso(String(v.recordDate || l.referenceDate), String(v.scFilingDate));
        if (gap > 120) {
          return { ruleId: 'nclat9-120d', severity: 'error', fieldKey: 'scFilingDate', message: `SC Appeal filed ${gap} days after NCLAT order (>60+60 = 120 days absolute ceiling u/s 423)!` };
        }
        if (!v.questionOfLawConfirmed) {
          return { ruleId: 'nclat9-law', severity: 'error', fieldKey: 'questionOfLawConfirmed', message: 'Sec. 423 permits appeals to Supreme Court STRICTLY on a Question of Law!' };
        }
        return null;
      },
    },
  ],
  computeSummary: (v, l) => {
    const od = String(v.recordDate || l.referenceDate);
    return `Sec. 423 SC 60d: ${addDaysIso(od, 60)} | Max 120d: ${addDaysIso(od, 120)}`;
  },
  steps: [
    'Log Company Appeal (AT) filing, NCLT impugned order date & Sec. 421 limitation check (45+45d).',
    'Record final NCLAT order date to start Sec. 423 Supreme Court appeal clock (60+60 days!).',
    'Track stays, remands, and SLPs filed under Article 136 / Sec. 423.',
  ],
  errors: [
    { error: 'Filing Sec. 423 appeal on pure questions of fact', cause: 'Ignoring statutory filter.', fix: 'Sec. 423 restricts Supreme Court appeals strictly to QUESTIONS OF LAW!' },
    { error: 'Missing absolute 120-day ceiling (60+60)', cause: 'Expecting open-ended condonation.', fix: 'Beyond 120 days total, delay CANNOT be condoned u/s 423!' },
  ],
  examAngle: 'Must-memorize limitation chart: NCLT → NCLAT (Sec. 421) = 45 + 45d (any aggrieved person, law OR fact) | NCLAT → SC (Sec. 423) = 60 + 60d (question of LAW only)!',
});

export const TRIBUNAL_NCLT_NCLAT_SCHEMAS: Record<string, FormSchema> = {
  // NCLT Rules, 2016 (19 forms)
  'nclt-1': nclt1Schema,
  'nclt-2': nclt2Schema,
  'nclt-3': nclt3Schema,
  'nclt-3b': nclt3bSchema,
  'nclt-4': nclt4Schema,
  'nclt-5': nclt5Schema,
  'nclt-6': nclt6Schema,
  'nclt-7': nclt7Schema,
  'nclt-8': nclt8Schema,
  'nclt-9': nclt9Schema,
  'nclt-10': nclt10Schema,
  'nclt-11': nclt11Schema,
  'nclt-12': nclt12Schema,
  'nclt-13': nclt13Schema,
  'nclt-14': nclt14Schema,
  'nclt-15': nclt15Schema,
  'nclt-16': nclt16Schema,
  'nclt-17': nclt17Schema,
  'nclt-18': nclt18Schema,
  // NCLAT Rules, 2016 (6 forms)
  'nclat-3': nclat3Schema,
  'nclat-5': nclat5Schema,
  'nclat-6': nclat6Schema,
  'nclat-7': nclat7Schema,
  'nclat-8': nclat8Schema,
  'nclat-9': nclat9Schema,
};
