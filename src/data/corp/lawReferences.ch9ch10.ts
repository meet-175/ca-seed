import type { VerificationStatus } from '../../types/corp/companyLedger';

export interface Ch9Ch10LawReference {
  id: string;
  chapter: 'Ch IX' | 'Ch X';
  scenarioCode: 'AA1' | 'AA2' | 'AA3' | 'AA4' | 'AA5' | 'AA6' | 'AA7' | 'AA8';
  citation: string;
  actOrRules: string;
  title: string;
  summary: string;
  deadlineNote?: string;
  formCode?: string;
  effectiveFrom: string;
  sourceVerification: string;
  status: VerificationStatus;
  verifyNote?: string;
}

export const CH9_CH10_LAW_REFERENCES: Ch9Ch10LawReference[] = [
  {
    id: 'sec128-1-books',
    chapter: 'Ch IX',
    scenarioCode: 'AA1',
    citation: 'Sec. 128(1) & Rule 3 (Accounts Rules)',
    actOrRules: 'Companies Act, 2013 & Companies (Accounts) Rules, 2014',
    title: 'Books of Account, 8-Year Retention & Electronic Audit Trail',
    summary:
      'Companies must maintain books of account showing all sums received/expended, sales/purchases, assets and liabilities at the registered office for at least 8 financial years immediately preceding the current FY. Electronic books must stay accessible in India with tamper-proof audit trail / edit log under Rule 3 proviso.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 128(1) — 8-year book retention; electronic mode + audit trail (Rule 3 of Companies (Accounts) Rules, 2014, effective 2023-04-01 for audit trail).',
    status: 'VERIFY',
    verifyNote: 'Sec 128(1) — 8-year retention; electronic mode + Rule 3 audit trail.',
  },
  {
    id: 'sec128-3-inspection',
    chapter: 'Ch IX',
    scenarioCode: 'AA1',
    citation: 'Sec. 128(3)',
    actOrRules: 'Companies Act, 2013',
    title: 'Inspection of Books of Account & Other Books and Papers',
    summary:
      'Books of account and other books and papers maintained in India are open to inspection by any director during business hours; verify exact inspection scope for members/debenture holders versus directors under Sec. 128(3) and Articles/Sec. 94.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 128(3) — inspection rights for directors (verify member/debenture-holder inspection wording).',
    status: 'VERIFY',
    verifyNote: 'Sec 128(3) — inspection rights for directors, members, debenture holders.',
  },
  {
    id: 'sec129-1-fs',
    chapter: 'Ch IX',
    scenarioCode: 'AA2',
    citation: 'Sec. 129(1)–(3)',
    actOrRules: 'Companies Act, 2013',
    title: 'Financial Statements — True & Fair View & Ind AS / AS Compliance',
    summary:
      'Financial statements (Balance Sheet, P&L, Cash Flow where applicable, notes, and consolidated FS if subsidiaries/associates exist) must give a true and fair view, comply with AS/Ind AS notified under Sec. 133, and be laid before the AGM.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 129(1) — true and fair view; Ind AS / AS applicability.',
    status: 'VERIFY',
    verifyNote: 'Sec 129(1) — true and fair view; Ind AS / AS applicability.',
  },
  {
    id: 'sec130-reopening',
    chapter: 'Ch IX',
    scenarioCode: 'AA2',
    citation: 'Sec. 130',
    actOrRules: 'Companies Act, 2013',
    title: 'Re-opening of Accounts on Court / NCLT Order',
    summary:
      'Accounts cannot be re-opened voluntarily. Re-opening/re-casting occurs only on a Court or NCLT order upon application by CG, Income-tax authorities, SEBI, other statutory regulator, or any other person concerned (8-year look-back).',
    effectiveFrom: '2016-06-01',
    sourceVerification: 'Sec 130 — re-opening only via Court/NCLT; confirm 8-year look-back proviso.',
    status: 'VERIFY',
    verifyNote: 'Sec 130 — re-opening only via Court/NCLT.',
  },
  {
    id: 'sec131-voluntary-revision',
    chapter: 'Ch IX',
    scenarioCode: 'AA2',
    citation: 'Sec. 131',
    actOrRules: 'Companies Act, 2013',
    title: 'Voluntary Revision of Financial Statements or Board’s Report',
    summary:
      'Where directors believe earlier FS or Board’s Report failed to comply with Sec. 129 or 134, they may prepare revised statements for any of the 3 preceding financial years only with prior NCLT approval.',
    effectiveFrom: '2016-06-01',
    sourceVerification: 'Sec 131 — voluntary revision window (3 preceding FYs) and NCLT approval.',
    status: 'VERIFY',
    verifyNote: 'Sec 131 — voluntary revision.',
  },
  {
    id: 'sec132-nfra',
    chapter: 'Ch IX',
    scenarioCode: 'AA2',
    citation: 'Sec. 132 & NFRA Rules, 2018',
    actOrRules: 'Companies Act, 2013 & NFRA Rules, 2018',
    title: 'National Financial Reporting Authority (NFRA) Jurisdiction',
    summary:
      'NFRA oversees compliance with accounting/auditing standards and investigates professional misconduct of auditors of prescribed classes of companies (listed, large unlisted public, banks, insurance, electricity, etc.) — not LLPs or co-operative societies.',
    effectiveFrom: '2018-10-01',
    sourceVerification: 'Sec 132 — NFRA jurisdiction and prescribed Rule 3 classes.',
    status: 'VERIFY',
    verifyNote: 'Sec 132 — NFRA jurisdiction.',
  },
  {
    id: 'sec134-board-report',
    chapter: 'Ch IX',
    scenarioCode: 'AA3',
    citation: 'Sec. 134(3) & Sec. 134(6)',
    actOrRules: 'Companies Act, 2013',
    title: 'Board’s Report Mandatory Disclosures & Attestation',
    summary:
      'Prescribes Board’s Report contents (annual return link, BM count, DRS, reserves, dividend, material changes, energy/tech/forex, CSR, risk, IFC, auditor replies) and signing (Chairperson if authorised, else 2 directors incl. MD). Effective 14 Jul 2025: Rule 8(5)(x) mandates POSH complaint stats (received, disposed, pending >90 days) and Rule 8(5)(xiii) mandates Maternity Benefit Act compliance statement; AOC-1/AOC-2 and Board’s/Auditor’s Report extracts file as structured MCA V3 e-forms.',
    effectiveFrom: '2025-07-14',
    sourceVerification: 'Sec 134(3), Rule 8(5) (POSH & Maternity eff. 14 Jul 2025), and MCA V3 linked e-forms AOC-1/AOC-2 & report extracts.',
    status: 'VERIFY',
    verifyNote: 'Sec 134(3) & Rule 8(5) (eff. 14 Jul 2025) — Board’s Report contents incl. POSH stats & Maternity Benefit statement.',
  },
  {
    id: 'sec136-right-to-copies',
    chapter: 'Ch IX',
    scenarioCode: 'AA3',
    citation: 'Sec. 136(1)',
    actOrRules: 'Companies Act, 2013',
    title: 'Right of Member to Copies of Audited Financial Statements',
    summary:
      'Signed financial statements, auditor’s report, and Board’s Report must be sent to every member, debenture trustee, and entitled person not less than 21 clear days before the AGM (shorter-notice exception for prescribed companies) and kept open for inspection at the registered office.',
    deadlineNote: 'Not less than 21 clear days before AGM.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 136 — 21 clear days notice; member inspection & shorter-period consent rules.',
    status: 'VERIFY',
    verifyNote: 'Sec 136 — 21 clear days notice; member inspection.',
  },
  {
    id: 'sec138-1-internal-audit',
    chapter: 'Ch IX',
    scenarioCode: 'AA4',
    citation: 'Sec. 138(1) & Rule 13, Companies (Accounts) Rules, 2014',
    actOrRules: 'Companies Act, 2013 & Companies (Accounts) Rules, 2014',
    title: 'Internal Audit Applicability & Eligible Professionals',
    summary:
      'Applies to every listed company; unlisted public (paid-up ≥ ₹50 Cr OR turnover ≥ ₹200 Cr OR loans/borrowings ≥ ₹100 Cr OR deposits ≥ ₹25 Cr); private (turnover ≥ ₹200 Cr OR loans/borrowings ≥ ₹100 Cr) under Rule 13, Companies (Accounts) Rules, 2014. Statutory auditor cannot act as internal auditor.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Verified: Sec. 138(1) + Rule 13, Companies (Accounts) Rules, 2014 (Rule 8 governs Board’s Report).',
    status: 'VERIFIED',
  },
  {
    id: 'csr-zczp-2026',
    chapter: 'Ch IX',
    scenarioCode: 'AA3',
    citation: 'Sec. 135, Schedule VII item (xiii) & Rule 4A, CSR Policy Rules (G.S.R. 415(E) & 416(E))',
    actOrRules: 'Companies Act, 2013 & Companies (CSR Policy) Rules, 2014 (2026 Amendment)',
    title: 'CSR Spend via Zero Coupon Zero Principal (ZCZP) on Social Stock Exchange (2026)',
    summary:
      'Effective 27 May 2026, G.S.R. 415(E) inserts Schedule VII item (xiii) and G.S.R. 416(E) inserts Rule 4A permitting eligible companies to invest up to 10% of their mandatory annual CSR expenditure in Zero Coupon Zero Principal (ZCZP) instruments issued by eligible Not-for-Profit Organisations listed on a Social Stock Exchange (SSE). Such ZCZP-routed CSR spend is exempt from mandatory impact assessment.',
    effectiveFrom: '2026-05-27',
    sourceVerification:
      'Verified: MCA Notifications G.S.R. 415(E) & G.S.R. 416(E) dated 27 May 2026.',
    status: 'VERIFIED',
  },
  {
    id: 'sec140-1-removal',
    chapter: 'Ch X',
    scenarioCode: 'AA5',
    citation: 'Sec. 140(1) & Form ADT-2',
    actOrRules: 'Companies Act, 2013 & Audit and Auditors Rules, 2014',
    title: 'Removal of Auditor Before Expiry of Term',
    summary:
      'An auditor may be removed before expiry of term only by Special Resolution after obtaining prior Central Government (Regional Director) approval in Form ADT-2 (note: ADT-3 is resignation u/s 140(2) — verify ADT-2 vs ADT-3 wording!). Auditor must get a reasonable opportunity of being heard.',
    deadlineNote: 'Apply to CG/RD in ADT-2 within 30 days of BM resolution; hold GM within 60 days of approval.',
    formCode: 'ADT-2',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 140(1) — removal via SR + CG approval (ADT-2); confirm 30d/60d sequence and ADT-3 distinction.',
    status: 'VERIFY',
    verifyNote: 'Sec 140(1) — removal via SR + CG approval (ADT-2 / ADT-3).',
  },
  {
    id: 'sec141-3-disqualifications',
    chapter: 'Ch X',
    scenarioCode: 'AA6',
    citation: 'Sec. 141(3) (a), (b), (d), (e), (g)',
    actOrRules: 'Companies Act, 2013 & Audit and Auditors Rules, 2014',
    title: 'Auditor Eligibility, Disqualifications & 20-Company Ceiling',
    summary:
      'Body corporate (other than LLP) disqualified. Officer/employee disqualified u/s 141(3)(b); business relationship disqualified u/s 141(3)(e) r/w Rule 10(4). Indebtedness > ₹5 lakh or relative security holding > ₹1 lakh face value disqualifies (Rule 10). 20-company ceiling per CA excludes OPC, dormant, small, and private companies with paid-up < ₹100 Cr.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Verified: Sec. 141(3)(b) officer/employee; (d)(i) ₹1L relative holding; (d)(ii) ₹5L indebtedness; (e) business relationship + Rule 10(4); (g) 20-company ceiling.',
    status: 'VERIFIED',
  },
  {
    id: 'sec142-remuneration',
    chapter: 'Ch X',
    scenarioCode: 'AA5',
    citation: 'Sec. 142',
    actOrRules: 'Companies Act, 2013',
    title: 'Remuneration of Auditors',
    summary:
      'Remuneration of statutory auditor is fixed in the general meeting or in such manner as may be determined therein (Board fixes first auditor’s remuneration). Includes expenses incurred in connection with audit plus any facility extended.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 142 — confirm exact disclosure of audit fee vs non-audit services in notes.',
    status: 'VERIFY',
    verifyNote: 'Sec 142 — auditor remuneration fixing & disclosures.',
  },
  {
    id: 'sec143-1-12-fraud',
    chapter: 'Ch X',
    scenarioCode: 'AA7',
    citation: 'Sec. 143(1) & Sec. 143(12) (Form ADT-4)',
    actOrRules: 'Companies Act, 2013 & Rule 13 Audit and Auditors Rules, 2014',
    title: 'Auditor Powers/Duties & Fraud Reporting to CG (≥ ₹1 Cr)',
    summary:
      'Sec. 143(1) lists mandatory inquiry items (proper books, branch reports, agreement with books, disclosures). Under Sec. 143(12) and Rule 13 (eff. 14 Jul 2025), fraud ≥ ₹1 Cr must be reported to the Board/Audit Committee within 2 days, giving 45 days for reply, and filed electronically to Central Government in Form ADT-4 on MCA V3 within 15 days (replaces sealed-cover/postal filing). Fraud < ₹1 Cr goes to Audit Committee/Board.',
    deadlineNote: '2 days to Board/AC · 45 days for reply · 15 days to Central Government (electronic Form ADT-4).',
    formCode: 'ADT-4',
    effectiveFrom: '2025-07-14',
    sourceVerification: 'Sec. 143(1), 143(12) & Rule 13 (electronic Form ADT-4 eff. 14 Jul 2025) — 2d Board/AC, 45d reply, 15d CG.',
    status: 'VERIFY',
    verifyNote: 'Sec. 143(1), 143(12) & Rule 13 (eff. 14 Jul 2025) — electronic Form ADT-4 replaces sealed cover/post.',
  },
  {
    id: 'sec144-prohibited-services',
    chapter: 'Ch X',
    scenarioCode: 'AA8',
    citation: 'Sec. 144',
    actOrRules: 'Companies Act, 2013',
    title: 'Prohibited Non-Audit Services by Statutory Auditor',
    summary:
      'Auditor cannot render accounting/bookkeeping, internal audit, financial information system design/implementation, actuarial, investment advisory/banking, outsourced financial services, management services, or prescribed services to the company, its holding, or subsidiary.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 144 — prohibited services list & group-entity scope.',
    status: 'VERIFY',
    verifyNote: 'Sec 144 — prohibited services list.',
  },
  {
    id: 'sec145-signing-report',
    chapter: 'Ch X',
    scenarioCode: 'AA7',
    citation: 'Sec. 145',
    actOrRules: 'Companies Act, 2013',
    title: 'Auditor to Sign Audit Reports & Read Qualifications at GM',
    summary:
      'Only the appointed auditor (or partner in CA firm) may sign the audit report. Qualifications, observations, or comments on financial transactions/matters with adverse effect must be read before the general meeting and kept open to member inspection.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 145 — signing authority and reading adverse remarks at GM.',
    status: 'VERIFY',
    verifyNote: 'Sec 145 — signing & reading qualifications at GM.',
  },
  {
    id: 'sec147-punishment',
    chapter: 'Ch X',
    scenarioCode: 'AA8',
    citation: 'Sec. 147(1)–(2)',
    actOrRules: 'Companies Act, 2013',
    title: 'Punishment for Contravention by Company & Auditor',
    summary:
      'Contravention of Sec. 139–146 attracts fine on company/officers (Sec. 147(1): company ₹25,000 to ₹5 lakh; officer ₹10,000 to ₹1 lakh) and auditor (Sec. 147(2): ₹25,000 to ₹5 lakh or 4× remuneration, whichever is less). For knowing/wilful contravention (proviso to Sec. 147(2)): ₹50,000 to ₹25 lakh or 8× remuneration, whichever is less, plus imprisonment up to 1 year.',
    effectiveFrom: '2020-12-21',
    sourceVerification: 'Verified: Sec. 147(1)–(2) & proviso (as amended by Companies (Amendment) Act, 2020).',
    status: 'VERIFIED',
  },
  {
    id: 'sec148-cost-audit',
    chapter: 'Ch X',
    scenarioCode: 'AA8',
    citation: 'Sec. 148 & Cost Records and Audit Rules, 2014',
    actOrRules: 'Companies Act, 2013 & Companies (Cost Records and Audit) Rules, 2014',
    title: 'Cost Records & Mandatory Cost Audit Thresholds',
    summary:
      'Central Government may direct maintenance of cost records and cost audit for specified regulated/non-regulated sectors (e.g., cement, steel, pharma). Verify Rule 4 thresholds: regulated sector ₹50 Cr overall / ₹25 Cr individual vs non-regulated ₹100 Cr overall / ₹35 Cr individual.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 148 — cost audit thresholds (₹35 Cr individual / ₹100 Cr aggregate turnover).',
    status: 'VERIFY',
    verifyNote: 'Sec 148 — cost audit thresholds (₹35 Cr turnover, ₹100 Cr aggregate).',
  },
];

export const CH9_CH10_VERIFY_ITEMS = CH9_CH10_LAW_REFERENCES.filter((r) => r.status === 'VERIFY');

export function getCh9Ch10LawRefById(id: string): Ch9Ch10LawReference | undefined {
  return CH9_CH10_LAW_REFERENCES.find((r) => r.id === id);
}
