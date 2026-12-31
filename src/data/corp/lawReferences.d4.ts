import type { LawReference } from '../../types/corp/companyLedger';

/**
 * Legal reference catalog for Prompt 5.3 (Dividend, Accounts & Audit, Directors)
 * and Prompt 5.4 (Loans & RPTs, Schemes, Oppression, Winding Up).
 */
export const LAW_REFERENCES_D4: LawReference[] = [
  // ==========================================================
  // DIVIDEND (Sec. 123–127)
  // ==========================================================
  {
    id: 'd4-sec-123-1',
    citation: 'Section 123(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Sources of Dividend & Exclusion of Revaluation Reserves',
    summary:
      'Dividend may be declared only out of current-year profits (after depreciation), accumulated profits from previous years, or Government-provided moneys. Revaluation reserves and unrealised gains are strictly excluded.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 123(1) & Rule 3 Declaration Rules, 2014',
    status: 'VERIFIED',
    category: 'dividend',
  },
  {
    id: 'd4-sec-123-4',
    citation: 'Section 123(4) & Sec. 127, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: '5-Day Deposit & 30-Day Payout Window',
    summary:
      'Declared dividend must be deposited in a separate scheduled bank account within 5 days of declaration and paid (or warrant posted) within 30 days of declaration; default triggers 18% p.a. simple interest u/s 127.',
    deadlineNote: 'Deposit: 5 days · Payment: 30 days',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 123(4) & Sec. 127',
    status: 'VERIFIED',
    category: 'dividend',
  },
  {
    id: 'd4-sec-124',
    citation: 'Section 124(1) & (5), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Unpaid Dividend Account (7 Days) & IEPF Transfer (7 Years)',
    summary:
      'Unpaid or unclaimed dividend after 30 days must be transferred to a special Unpaid Dividend Account within 7 days. Amounts unpaid for 7 consecutive years transfer to IEPF along with the underlying shares u/s 124(6).',
    deadlineNote: 'UBA: 30 + 7 days · IEPF: 7 years',
    formCode: 'IEPF-5',
    effectiveFrom: '2016-09-07',
    sourceVerification: 'Companies Act, 2013 Sec. 124(1), (5) & (6)',
    status: 'VERIFIED',
    category: 'dividend',
  },
  // ==========================================================
  // ACCOUNTS & AUDIT (Sec. 128–148)
  // ==========================================================
  {
    id: 'd4-sec-137',
    citation: 'Section 137(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Filing Financial Statements (AOC-4 Within 30 Days of AGM)',
    summary:
      'Adopted financial statements, Board’s Report, and Auditor’s Report must be filed with the Registrar in Form AOC-4 within 30 days of the Annual General Meeting.',
    deadlineNote: '30 days from AGM',
    formCode: 'AOC-4',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 137(1)',
    status: 'VERIFIED',
    category: 'accounts_audit',
  },
  {
    id: 'd4-sec-139-1',
    citation: 'Section 139(1), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Auditor Appointment & ADT-1 (15 Days)',
    summary:
      'Members appoint the statutory auditor for a 5-year term at the AGM and the company files Form ADT-1 with the Registrar within 15 days of appointment. Annual AGM ratification was omitted by the 2017 Amendment.',
    deadlineNote: '15 days from AGM',
    formCode: 'ADT-1',
    effectiveFrom: '2018-05-07',
    sourceVerification: 'Companies Act, 2013 Sec. 139(1) as amended by Act of 2017',
    status: 'VERIFIED',
    category: 'accounts_audit',
  },
  {
    id: 'd4-sec-140-2',
    citation: 'Section 140(2) & Rule 8, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Auditor Resignation Filing (Form ADT-3 Within 30 Days)',
    summary:
      'A resigning auditor must file Form ADT-3 with the company and Registrar within 30 days from the date of resignation, stating reasons and relevant facts.',
    deadlineNote: '30 days from resignation',
    formCode: 'ADT-3',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 140(2)',
    status: 'VERIFIED',
    category: 'accounts_audit',
  },
  // ==========================================================
  // DIRECTORS (Sec. 149–172)
  // ==========================================================
  {
    id: 'd4-sec-164-2',
    citation: 'Section 164(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Disqualification for Default in Filings / Deposits (5-Year Bar)',
    summary:
      'Directors of a company failing to file financial statements or annual returns for 3 continuous FYs, or failing to repay deposits/interest/redemption for 1 year, are disqualified for 5 years and must submit Form DIR-8 before appointment/re-appointment.',
    formCode: 'DIR-8',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 164(2) & Rule 14',
    status: 'VERIFIED',
    category: 'directors',
  },
  {
    id: 'd4-sec-166',
    citation: 'Section 166, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Fiduciary Duties of Directors',
    summary:
      'Directors must act in good faith to promote the objects of the company, exercise independent judgment, avoid conflicts of interest, and never make undue gain or assign office.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 166(1)–(7)',
    status: 'VERIFIED',
    category: 'directors',
  },
  {
    id: 'd4-sec-168',
    citation: 'Section 168(1) & Rule 15–16, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Director Resignation — DIR-12 (30 Days) & DIR-11',
    summary:
      'On director resignation, the company must intimate the Registrar in Form DIR-12 within 30 days and place the fact on its website; the resigning director may optionally file Form DIR-11 within 30 days.',
    deadlineNote: '30 days from receipt of resignation notice',
    formCode: 'DIR-12',
    effectiveFrom: '2018-05-07',
    sourceVerification: 'Companies Act, 2013 Sec. 168(1) & Proviso',
    status: 'VERIFIED',
    category: 'directors',
  },
  // ==========================================================
  // LOANS & RELATED PARTIES (Sec. 185–188)
  // ==========================================================
  {
    id: 'd4-sec-185',
    citation: 'Section 185(1)–(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Loans to Directors & Interested Entities (SR Gate u/s 185(2))',
    summary:
      'Sec. 185(1) bars loans/guarantees to directors and relatives. Sec. 185(2) permits loans to entities in which directors are interested ONLY with a Special Resolution (MGT-14) and principal-business-activity end-use.',
    deadlineNote: 'MGT-14: 30 days from SR',
    formCode: 'MGT-14',
    effectiveFrom: '2018-05-07',
    sourceVerification: 'Companies Act, 2013 Sec. 185 (amended 2017)',
    status: 'VERIFIED',
    category: 'loans_rpt',
  },
  {
    id: 'd4-sec-186',
    citation: 'Section 186(2)–(3), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Inter-Corporate Loan & Investment Cap (60% / 100%)',
    summary:
      'Loans, guarantees, and investments cannot exceed the higher of 60% of paid-up share capital + free reserves + securities premium OR 100% of free reserves + securities premium without prior Special Resolution (MGT-14).',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 186(2)–(3)',
    status: 'VERIFIED',
    category: 'loans_rpt',
  },
  {
    id: 'd4-sec-188',
    citation: 'Section 188(1) & AOC-2, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Related Party Transactions (Arm’s-Length Exception & Disclosure)',
    summary:
      'Non-arm’s-length or non-ordinary-course RPTs require Board consent (and member Ordinary Resolution above Rule 15 thresholds), with related-party voting restrictions. Material RPTs and non-arm’s-length contracts are disclosed in Form AOC-2 annexed to the Board’s Report.',
    formCode: 'AOC-2',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Companies Act, 2013 Sec. 188(1)–(2) & Rule 15',
    status: 'VERIFIED',
    category: 'loans_rpt',
  },
  // ==========================================================
  // SCHEMES & MERGERS (Sec. 230–233)
  // ==========================================================
  {
    id: 'd4-sec-230-232',
    citation: 'Sections 230 & 232, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Compromise, Arrangement & Merger (NCLT Order & INC-28)',
    summary:
      'Requires NCLT-ordered meetings (1-month notice, Sec. 230(5) regulatory notice), approval by majority in number and ≥3/4th in value, Tribunal sanction, and filing the certified order in Form INC-28 within 30 days of receipt.',
    deadlineNote: 'INC-28: 30 days from receipt of NCLT order',
    formCode: 'INC-28',
    effectiveFrom: '2016-12-15',
    sourceVerification: 'Companies Act, 2013 Sec. 230(6), 230(8), 232(5)',
    status: 'VERIFIED',
    category: 'schemes',
  },
  {
    id: 'd4-sec-233',
    citation: 'Section 233, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Fast-Track Merger (Small / Holding–WOS Companies)',
    summary:
      'Permitted between small companies or holding and wholly-owned subsidiary using Form CAA-9 notice to ROC/OL (30 days for objections), 90% member/creditor approval, solvency declaration (CAA-10), and Regional Director confirmation.',
    formCode: 'CAA-1',
    effectiveFrom: '2016-12-15',
    sourceVerification: 'Companies Act, 2013 Sec. 233 & Rule 25 CAA Rules, 2016',
    status: 'VERIFIED',
    category: 'schemes',
  },
  // ==========================================================
  // OPPRESSION & MISMANAGEMENT (Sec. 241–246)
  // ==========================================================
  {
    id: 'd4-sec-241-244',
    citation: 'Sections 241, 242 & 244, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Oppression / Mismanagement Petition & Sec. 244 Standing',
    summary:
      'Members meeting Sec. 244 standing (lower of 100 members or 1/10th of total members, OR holders of ≥1/10th of issued share capital) may petition NCLT u/s 241 for oppression/mismanagement. NCLT may pass equitable orders u/s 242 and the company files the order in Form INC-28 within 30 days.',
    deadlineNote: 'INC-28: 30 days from certified NCLT order',
    formCode: 'INC-28',
    effectiveFrom: '2016-06-01',
    sourceVerification: 'Companies Act, 2013 Sec. 241, 242(3) & 244',
    status: 'VERIFIED',
    category: 'oppression',
  },
  {
    id: 'd4-sec-245',
    citation: 'Section 245, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Class Action Application Before NCLT',
    summary:
      'Requisite percentage of members/depositors may file a class action before NCLT to restrain ultra vires acts, claim damages for fraudulent conduct from directors/auditors, and enforce statutory compliance.',
    effectiveFrom: '2016-06-01',
    sourceVerification: 'Companies Act, 2013 Sec. 245 & NCLT Rules, 2016',
    status: 'VERIFIED',
    category: 'oppression',
  },
  // ==========================================================
  // WINDING UP (Sec. 271–303)
  // ==========================================================
  {
    id: 'd4-sec-271',
    citation: 'Section 271 & 272, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Grounds for Tribunal Winding Up (Special Resolution / Just & Equitable)',
    summary:
      'NCLT may wind up a company on Special Resolution u/s 271(a), sovereignty/integrity breach, fraudulent affairs, default in filing FS/AR for 5 consecutive FYs, or just-and-equitable grounds. Voluntary winding up shifted to IBC 2016 Sec. 59.',
    formCode: 'INC-28',
    effectiveFrom: '2016-12-15',
    sourceVerification: 'Companies Act, 2013 Sec. 271 (amended by IBC 2016)',
    status: 'VERIFIED',
    category: 'winding_up',
  },
  {
    id: 'd4-sec-326',
    citation: 'Section 326 & 327, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Overriding Preferential Payments (Workmen’s Dues & Secured Debt)',
    summary:
      'In winding up under the Companies Act, workmen’s dues and secured creditors’ debts (to the extent of security relinquished) rank pari passu as overriding preferential payments ahead of other preferential and unsecured creditors.',
    effectiveFrom: '2016-12-15',
    sourceVerification: 'Companies Act, 2013 Sec. 326–327',
    status: 'VERIFIED',
    category: 'winding_up',
  },
  // ==========================================================
  // DECOY REFERENCES
  // ==========================================================
  {
    id: 'd4-decoy-sec-128-3yr',
    citation: 'Books Retention — 3 Years Myth (Decoy)',
    actOrRules: 'Companies Act, 2013 (Misstatement)',
    title: 'Wrong 3-Year Books Preservation Period',
    summary:
      'FALSE DECOY: Sec. 128(5) requires preserving books of account for at least 8 financial years immediately preceding a financial year (not 3 years).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Decoy — actual rule is 8 FYs u/s 128(5).',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd4-decoy-sec-244-single',
    citation: 'Single-Shareholder Petition Myth (Decoy)',
    actOrRules: 'Companies Act, 2013 (Misstatement)',
    title: 'Any 1 Share Automatically Qualifies u/s 244',
    summary:
      'FALSE DECOY: A single minority member with 1 share does NOT meet Sec. 244 standing without meeting the 1/10th / 100-member threshold or obtaining a Tribunal waiver.',
    effectiveFrom: '2016-06-01',
    sourceVerification: 'Decoy — Sec. 244(1) statutory standing applies.',
    status: 'VERIFIED',
    category: 'decoy',
  },
];

export function getLawReferenceD4ById(id: string): LawReference | undefined {
  return LAW_REFERENCES_D4.find((r) => r.id === id);
}
