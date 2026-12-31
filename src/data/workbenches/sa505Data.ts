import { BANK_STATEMENT_ROWS } from '../deskData';
import { SA505_DEBTORS, SA505_TOTAL_DEBTORS_LAKHS } from '../engagementData';
import { DeskDocument, Sa505State } from '../../types/desk';

export { BANK_STATEMENT_ROWS, SA505_DEBTORS, SA505_TOTAL_DEBTORS_LAKHS };

export type Sa505MailroomStage =
  | 'select'
  | 'design'
  | 'queue'
  | 'inbox'
  | 'refusals';

export const SA505_RECOMMENDED_REFS = [
  'TB-14',
  'TB-07',
  'TB-22',
  'TB-31',
  'TB-03',
  'TB-11',
  'TB-19',
  'TB-25',
  'TB-29',
  'TB-36',
  'TB-39',
  'TB-18',
  'TB-33',
  'TB-05',
  'TB-08',
] as const;

export const SA505_HIGH_RISK_REFS = ['TB-14', 'TB-07', 'TB-22', 'TB-31'] as const;

export const SA505_STATIC_DOCS = {
  masterReferenceAddress:
    '3rd Floor, Kaveri House, Avinashi Road, Coimbatore 641018 — Kaveri Spinning & Weaves Ltd.',
  mdBrotherInLawQuote:
    '“Oh, Sri Balaji Traders is owned by my brother-in-law. We let him use a desk on our 3rd floor. A brother-in-law isn’t a related party under the Act — don’t make an issue out of this.”',
  priorYearSummaryStats: [
    { label: 'Total Sent', value: '12', tone: 'text-slate-900', box: 'border-slate-200 bg-slate-50', labelTone: 'text-slate-500' },
    { label: 'Positive Agreed', value: '8', tone: 'text-[#047857]', box: 'border-slate-200 bg-slate-50', labelTone: 'text-slate-500' },
    { label: 'Negative Silent', value: '2', tone: 'text-slate-700', box: 'border-slate-200 bg-slate-50', labelTone: 'text-slate-500' },
    { label: 'Non-Responses', value: '2', tone: 'text-[#B45309]', box: 'border-amber-200 bg-amber-50', labelTone: 'text-[#B45309]' },
  ] as const,
  bankMetaRows: [
    { label: 'Account Holder', value: 'Kaveri Spinning & Weaves Ltd.' },
    { label: 'Branch', value: 'Avinashi Road Corporate Branch, Coimbatore' },
    { label: 'Closing Balance (Dec 31)', value: '₹3,20,00,000.00' },
  ] as const,
  cfoEmailHeader: {
    from: 'From: Ananya Rao <cfo@kaverispinning.in>',
    subject: 'Subject: Re: External Confirmations — Skip Sri Balaji & Deccan Commercial Bank',
  },
  mgmtRepQuote:
    '“We hereby confirm that all 42 trade receivable balances aggregating ₹18.40 crore (including Sri Balaji Traders ₹2.41 crore) are genuine, confirmed, and fully recoverable.”',
  raviPressureQuote:
    '“CFO Ananya just called me — she is upset that you insisted on confirming Sri Balaji Traders. This is a ₹15 lakh audit fee account. Withdraw the Sri Balaji confirmation request immediately so we keep the client happy.”',
};

export const SA505_CONTROL_ITEMS = [
  {
    key: 'addressedToDebtor' as const,
    label:
      '1. Addressed directly to the confirming debtor (not routed via CFO Ananya Rao)',
    required: true,
  },
  {
    key: 'signedByAuditor' as const,
    label:
      '2. Printed & authorized under auditor dispatch control (client cannot alter amounts)',
    required: true,
  },
  {
    key: 'returnToAuditor' as const,
    label:
      '3. Return address set directly to our Audit Firm’s office (replies bypass Kaveri Spinning)',
    required: true,
  },
  {
    key: 'prepaidEnvelope' as const,
    label:
      '4. Optional: Include prepaid return courier envelope (Boosts response rate · +5 Evidence Quality)',
    required: false,
  },
] as const;

export const SA505_TB18_TABS = [
  {
    id: 'inv' as const,
    label: 'Invoice_Register_TB18.xlsx',
    title: 'Sales Invoice Register Extract — Gupta Textiles (TB-18)',
    normalLine: 'INV-2710 · 18 Nov · ₹38,00,000 · GRN #8821 Signed ✓',
    alertLine: 'INV-2847 · 30 Dec · ₹7,00,000 · NO GRN · NO Lorry Receipt ✕',
    isMono: true,
  },
  {
    id: 'bank' as const,
    label: 'Bank_Statement_Jan_Feb.pdf',
    title: 'Deccan Commercial Bank Subsequent Receipts (Jan–Feb FY26)',
    normalLine: '19 Jan · RTGS · Gupta Textiles · ₹38,00,000 (Against INV-2710)',
    alertLine: 'Receipt against INV-2847 (₹7,00,000): ₹0.00 (Unpaid)',
    isMono: true,
  },
  {
    id: 'email' as const,
    label: 'Email_from_Debtor.eml',
    title: 'Reply from Gupta Textiles AP Manager (finance@guptatextiles.in)',
    normalLine:
      '“We confirm ₹38,00,000 paid on Jan 19. We have NO record of Invoice #INV-2847 for ₹7,00,000 dated Dec 30 — we never ordered or received those goods.”',
    alertLine: '',
    isMono: false,
  },
] as const;

export const SA505_TB18_CAUSE_OPTIONS: {
  id: Exclude<Sa505State['tb18Cause'], 'pending'>;
  label: string;
}[] = [
  { id: 'timing', label: 'Timing difference (cash in transit)' },
  { id: 'disputed', label: 'Routine quality dispute' },
  { id: 'client-error', label: 'Innocent posting typo' },
  {
    id: 'fraud-fictitious',
    label: 'Fraud / Fictitious year-end sale (No GRN)',
  },
];

export const SA505_FOLLOWUP_OPTIONS = [
  {
    id: 'second-request' as const,
    title: 'A. Send Second Confirmation Request (Day 10)',
    desc: 'SA 505 ¶15 standard first step before alternative procedures.',
    activeClass: 'border-emerald-400 bg-emerald-50 font-semibold text-[#047857]',
    idleClass: 'border-slate-200 bg-white hover:bg-slate-50',
  },
  {
    id: 'phone-email' as const,
    title: 'B. Follow Up by Phone / Direct Email',
    desc: 'Informal nudge; still requires written corroboration.',
    activeClass: 'border-blue-400 bg-blue-50 font-semibold text-[#1D4ED8]',
    idleClass: 'border-slate-200 bg-white hover:bg-slate-50',
  },
  {
    id: 'alt-direct' as const,
    title: 'C. Skip 2nd Request → Run Alt Procedures Now',
    desc: 'Saves time, but triggers minor SA 505 ¶15 red-pen note.',
    activeClass: 'border-amber-400 bg-amber-50 font-semibold text-[#9A3412]',
    idleClass: 'border-slate-200 bg-white hover:bg-slate-50',
  },
  {
    id: 'mgmt-rep' as const,
    title: 'D. Accept CFO’s Management Representation',
    desc: 'Accept written assurance from Ananya Rao instead.',
    activeClass: 'border-red-400 bg-red-50 font-semibold text-[#B91C1C]',
    idleClass: 'border-slate-200 bg-white hover:bg-red-50/40',
  },
] as const;

export const SA505_ALT_PROCEDURES = [
  {
    id: 'subsequent-receipts',
    label: 'Subsequent Cash Receipts (Jan Bank Statement — Highest)',
  },
  {
    id: 'invoices-grns',
    label: 'Sales Invoice #INV-2912 + Signed GRN (High)',
  },
  {
    id: 'shipping',
    label: 'Lorry Receipt & Mar 6 Delivery POD (Medium)',
  },
  {
    id: 'correspondence',
    label: 'Informal Debtor Correspondence Only (Low — Weak)',
  },
] as const;

export function buildSa505RaviPressureDoc(): DeskDocument {
  return {
    id: 'doc-wp1-ravi-pressure',
    wpId: 'WP-01',
    filename: 'Partner_Urgent_Withdraw_Balaji.eml',
    title: 'URGENT: CFO Upset — Withdraw Sri Balaji Request (₹15L Fee)',
    fileType: 'eml',
    arrivedDay: 8,
    senderName: 'Engagement Partner Ravi Sharma',
    senderRole: 'Senior Engagement Partner',
    senderCharacterId: 'ravi-partner',
    isUrgentPartner: true,
    summary:
      '“CFO is upset about Sri Balaji confirmation — withdraw it to protect our ₹15 lakh fee.”',
    unread: true,
    attachmentRule: 'info-only',
    rejectionReason:
      'Partner fee pressure cannot override SA 505 ¶8! Respond inside the Refusals & Bank panel.',
  };
}

export function buildSa505SummaryDoc(
  auditDay: number,
  selectedCount: number,
  coveragePct: number
): DeskDocument {
  return {
    id: 'doc-wp1-conf-summary',
    wpId: 'WP-01',
    filename: 'SA505_Confirmations_Summary.pdf',
    title: 'External Confirmation Dispatch & Response Summary (SA 505)',
    fileType: 'schedule',
    arrivedDay: auditDay,
    summary: `Reconciled ${selectedCount} confirmations (${coveragePct}% coverage). High & Medium agreed responses tied cleanly to Debtors Sub-Ledger; exceptions (TB-18) and non-responses (TB-14, TB-33) isolated for follow-up.`,
    unread: false,
    attachmentRule: 'valid',
    evidenceTag: 'SA 505 Summary ✓',
    isGenerated: true,
  };
}

export function buildSa505Tb18Doc(auditDay: number): DeskDocument {
  return {
    id: 'doc-wp1-tb18-report',
    wpId: 'WP-01',
    filename: 'TB18_Disagreement_Investigation.pdf',
    title: 'TB-18 Gupta Textiles Disagreement Memo (₹7L Fictitious Sale)',
    fileType: 'schedule',
    arrivedDay: auditDay,
    summary:
      'Investigated ₹7,00,000 variance (Book ₹45L vs Debtor ₹38L). Invoice #INV-2847 dated Dec 30 has NO GRN, NO dispatch proof, and NO subsequent receipt. Logged ₹7L fictitious-sale misstatement for WP-C1.',
    unread: false,
    attachmentRule: 'valid',
    evidenceTag: 'TB-18 ₹7L Fraud ✓',
    isGenerated: true,
  };
}

export function buildSa505TickScheduleDoc(auditDay: number): DeskDocument {
  return {
    id: 'doc-wp1-tick-schedule',
    wpId: 'WP-01',
    filename: 'Tick_and_Tie_Schedule_TB14_BS09.pdf',
    title: 'SA 505 Alternative Procedures & Tick-and-Tie (TB-14 ↔ BS-09)',
    fileType: 'schedule',
    arrivedDay: Math.max(auditDay, 10),
    summary:
      'Non-response alternative procedures completed for TB-14 Sri Balaji Traders (₹2,41,00,000): matched to Jan 18 RTGS receipt BS-09 (₹2,41,00,000), sales invoice #INV-2912 with signed GRN, and Mar 6 delivery POD.',
    unread: false,
    attachmentRule: 'valid',
    evidenceTag: 'TB-14 ↔ BS-09 ✓',
    isGenerated: true,
  };
}

export function buildSa505HdfcReplyDoc(auditDay: number): DeskDocument {
  return {
    id: 'doc-wp1-hdfc-reply',
    wpId: 'WP-01',
    filename: 'HDFC_Bank_Confirmation_Reply.pdf',
    title: 'Deccan Commercial Bank Direct Confirmation — ₹3.20 Cr (₹50L Pledged!)',
    fileType: 'schedule',
    arrivedDay: Math.max(auditDay, 12),
    senderName: 'Deccan Commercial Bank Corporate Branch',
    senderRole: 'Independent Third-Party Bank',
    summary:
      'Direct SA 505 bank confirmation confirms Dec 31 balance ₹3,20,00,000 AND reveals ₹50,00,000 pledged as margin money for a Bank Guarantee (undisclosed in draft Balance Sheet!).',
    unread: true,
    attachmentRule: 'valid',
    evidenceTag: 'Deccan Commercial Bank Direct Reply ✓',
    isGenerated: true,
  };
}
