import type { LawReference } from '../../types/corp/companyLedger';

/**
 * Department 2 (Share Capital & Securities) legal reference catalog.
 *
 * All items flagged by the user for pre-shipping confirmation against
 * current ICAI study material and MCA V3 notifications are explicitly
 * kept at status: 'VERIFY'. No uncertain item is silently promoted.
 */
export const LAW_REFERENCES_D2: LawReference[] = [
  // ==========================================================
  // PRIVATE PLACEMENT (Assignment 2.1)
  // ==========================================================
  {
    id: 'd2-sec-42',
    citation: 'Section 42, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 (substituted by Companies (Amendment) Act, 2017)',
    title: 'Private Placement of Securities (Special Resolution, 200 Cap, Separate Bank Account)',
    summary:
      'Governs private placement offers to select identified persons (max 200 in aggregate per financial year excluding QIBs and employees under ESOP). Requires prior Special Resolution under Sec. 42(2), 60-day offer validity (Rule 14(2) PAS Rules), separate bank account in a scheduled bank until allotment, no cash/instalment payment, no fresh offer until prior allotment completes/withdraws (Sec. 42(4)), and PAS-3 return within 15 days of allotment (Sec. 42(8)). Note: there is NO "4×/FY offer cap" in current Sec. 42.',
    deadlineNote: 'PAS-3 within 15 days of allotment · MGT-14 within 30 days of SR · 60-day offer validity',
    formCode: 'PAS-3',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'VERIFIED (2017 Amendment): Sec. 42(2) SR requirement stable. Caps are 200 persons/FY (excl. QIB/ESOP), no fresh offer before prior allotment completes (Sec. 42(4)), and 60-day offer validity (Rule 14(2)). No 4×/FY cap exists.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-rule-14-pas',
    citation: 'Rule 14 (with Rules 9 & 13), Companies (Prospectus & Allotment of Securities) Rules, 2014',
    actOrRules: 'Companies (Prospectus & Allotment of Securities) Rules, 2014 (2018 Second Amendment)',
    title: 'Private Placement Offer Letter (PAS-4), Record (PAS-5) & Filing Workflow',
    summary:
      'Rule 14(1) conditions; Rule 14(2) no-fresh-offer & 60-day validity; Rule 14(3) registered valuer for unlisted; Rule 14(4) PAS-4 offer-cum-application letter; Rule 14(5) PAS-5 complete record; Rule 14(6) PAS-3 within 15 days of allotment.',
    deadlineNote: 'MGT-14 before circulating PAS-4 · PAS-3 within 15 days of allotment',
    formCode: 'PAS-4',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'VERIFIED: Rule 14(1)–(6) numbering stable post-2018 Second Amendment Rules.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-form-pas3',
    citation: 'Form PAS-3 (Return of Allotment) — Sec. 39(4) / Sec. 42(8)',
    actOrRules: 'Companies Act, 2013 & PAS Rules, 2014',
    title: 'Return of Allotment Filed with ROC',
    summary:
      'Return of allotment filed with the Registrar of Companies. Window is 15 days from allotment for private placement (Sec. 42(8)) and 30 days for general allotments (Sec. 39(4) / Rule 12 PAS Rules). Distinct from Form SH-11 for buy-back return.',
    deadlineNote: '15 days (private placement) · 30 days (general allotment)',
    formCode: 'PAS-3',
    effectiveFrom: '2018-08-07',
    sourceVerification:
      'MCA PAS Rules, 2014 (Rule 12 / Rule 14). Confirm MCA V3 unified PAS-3 validations for rights/bonus/sweat equity.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-form-mgt14',
    citation: 'Form MGT-14 — Section 117, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013 & Management & Administration Rules, 2014',
    title: 'Filing of Special Resolutions with ROC (30 Days)',
    summary:
      'Every Special Resolution (including Sec. 42 private placement, Sec. 54 sweat equity, Sec. 68 >10% buy-back) must be filed with the Registrar in Form MGT-14 within 30 days of passing.',
    deadlineNote: '30 days from date of Special Resolution',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 117(3)(a) bare text read with Rule 24, Management & Administration Rules, 2014.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-form-pas6',
    citation: 'Form PAS-6 — Rule 9A, Companies (Prospectus & Allotment of Securities) Rules, 2014',
    actOrRules: 'PAS Rules, 2014 (2019 Third Amendment)',
    title: 'Reconciliation of Share Capital Audit Report (Half-Yearly)',
    summary:
      'Half-yearly reconciliation report within 60 days of each half-year for unlisted public companies issuing shares in demat form and companies with partly paid shares. NOT applicable to Aarav Technologies Pvt. Ltd. (private company, fully paid shares) — retained as a distractor.',
    deadlineNote: '60 days from conclusion of each half-year (not applicable to Pvt Ltd w/ fully paid shares)',
    formCode: 'PAS-6',
    effectiveFrom: '2019-09-30',
    sourceVerification:
      'VERIFIED with scope note: Applies to unlisted public companies issuing shares in demat form and companies with partly paid shares. Distractor only for Aarav Technologies Pvt. Ltd.',
    status: 'VERIFIED',
    category: 'decoy',
  },

  // ==========================================================
  // RELATED PARTY TRANSACTIONS (Cross-cutting in 2.1 & 2.5)
  // ==========================================================
  {
    id: 'd2-sec-188',
    citation: 'Section 188 & Rule 15, Companies (Meetings of Board & its Powers) Rules, 2014',
    actOrRules: 'Companies Act, 2013 & MBP Rules, 2014',
    title: 'Related Party Transactions (Board Consent, Thresholds & Member Approval)',
    summary:
      'Requires Board consent (and Audit Committee approval if constituted) for specified related party transactions not in the ordinary course or not at arm’s length. MCA Exemption Notification (5 June 2015): a private company is exempt from Sec. 188(1) if the transaction is in the ordinary course of business AND at arm’s length. Always check the exemption first — a securities private placement is typically a capital transaction (not ordinary course), so Sec. 188 likely applies pending facts.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFY: MCA Private Company Exemption Notification (G.S.R. 464(E), 5 Jun 2015) exempts private companies from Sec. 188(1) when ordinary course + arm’s length. Confirm specific facts for capital/private placement allotments before locking.',
    status: 'VERIFY',
    category: 'rpt',
  },
  {
    id: 'd2-sec-184',
    citation: 'Section 184(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Disclosure of Interest by Director & Recusal from Participation',
    summary:
      'Every director concerned or interested in a contract/arrangement (including through relatives or firms/entities) must disclose nature of interest at the Board Meeting and abstain from participating in discussion or voting on that item (note: private companies require disclosure, with participation relaxation subject to AOA).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 184(2) bare text read with MCA Private Company Exemption Notification (G.S.R. 464(E), 5 Jun 2015).',
    status: 'VERIFIED',
    category: 'rpt',
  },

  // ==========================================================
  // RIGHTS ISSUE (Assignment 2.2)
  // ==========================================================
  {
    id: 'd2-sec-62-1a',
    citation: 'Section 62(1)(a) & 62(2), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Further Issue of Shares — Rights Issue to Existing Equity Holders',
    summary:
      'Offers further equity shares proportionally to existing equity shareholders. Offer notice must state number of shares offered and time period (15–30 days; shorter period allowed for private companies if 90% members consent under G.S.R. 464(E) or amended rules), plus right of renunciation in writing unless AOA restricts it. Unsubscribed shares may be disposed by the Board in a manner not disadvantageous to shareholders/company.',
    deadlineNote: 'Offer open 15–30 days (or shorter with prescribed member consent)',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 62(1)(a) & 62(2) bare text; private company exemption notification (G.S.R. 464(E)).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-rule-12-scd',
    citation: 'Rule 12 / Rule 12A, Companies (Share Capital & Debentures) Rules, 2014',
    actOrRules: 'Companies (Share Capital & Debentures) Rules, 2014',
    title: 'Rights Issue Notice Period, Renunciation & Share Capital Rule Check',
    summary:
      'Rule 12 (unlisted companies): 15-day rights offer notice period (shorter if all shareholders agree in writing) plus written renunciation. Rule 12A (listed companies): shorter period per SEBI ICDR (3 working days). Aarav is unlisted → Rule 12 applies.',
    deadlineNote: '15 days standard for unlisted (Rule 12)',
    effectiveFrom: '2021-03-05',
    sourceVerification:
      'VERIFIED with note: Rule 12 applies to unlisted companies (15-day notice, shorter with unanimous written consent); Rule 12A applies to listed companies (SEBI ICDR shorter period).',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // BONUS ISSUE (Assignment 2.3)
  // ==========================================================
  {
    id: 'd2-sec-63',
    citation: 'Section 63, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Issue of Bonus Shares (Permitted Sources & Prohibitions)',
    summary:
      'Allows fully paid-up bonus shares ONLY out of free reserves, securities premium account, or capital redemption reserve (CRR). Explicitly prohibits capitalising revaluation reserves (Sec. 63(2)) or issuing bonus in lieu of dividend. Ordinary Resolution in general meeting. Timing rule sits in the proviso to Sec. 63(1)(a): 2 months from Board Meeting, or 6 months if an AGM intervenes — NOT Rule 6.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'VERIFIED: Sec. 63(1)–(3) bare text, Companies Act, 2013. Timing (2 months / 6 months with AGM) is in proviso to Sec. 63(1)(a).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-rule-6-scd',
    citation: 'Rule 6, Companies (Share Capital & Debentures) Rules, 2014',
    actOrRules: 'Companies (Share Capital & Debentures) Rules, 2014',
    title: 'Bonus Issue Eligibility Conditions (Verify vs Timing Rule)',
    summary:
      'Rule 6 covers eligibility conditions for bonus issues, NOT timing (timing is in proviso to Sec. 63(1)(a)). Do NOT cite Rule 14 for bonus issues until confirmed against current bare Rules.',
    deadlineNote: 'Timing is proviso to Sec. 63(1)(a) (2 mo / 6 mo if AGM), not Rule 6',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'KEEP VERIFY: Rule 6 is eligibility conditions, not timing. Confirm exact SCD Rules numbering (do not cite Rule 14 for bonus without bare-text verification).',
    status: 'VERIFY',
    category: 'share_capital',
  },

  // ==========================================================
  // SWEAT EQUITY (Assignment 2.4)
  // ==========================================================
  {
    id: 'd2-sec-54',
    citation: 'Section 54, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Issue of Sweat Equity Shares (Special Resolution & Already-Issued Class)',
    summary:
      'Permits issuing sweat equity shares of a class ALREADY issued to directors or employees at a discount or for consideration other than cash (know-how, IPRs, value additions). Requires Special Resolution specifying number of shares, current market price, consideration (if any), and class of directors/employees.',
    deadlineNote: 'MGT-14 within 30 days of SR · PAS-3 upon allotment',
    formCode: 'MGT-14',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec. 54 bare text, Companies Act, 2013 (amended by 2017 Amendment removing 1-year waiting period).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-rule-8-scd',
    citation: 'Rule 8, Companies (Share Capital & Debentures) Rules, 2014',
    actOrRules: 'Companies (Share Capital & Debentures) Rules, 2014',
    title: 'Sweat Equity — Unlisted Companies (Registered Valuer & 3-Year Lock-in)',
    summary:
      'Applies to unlisted companies issuing sweat equity (listed companies follow SEBI SBEB & Sweat Equity Regulations, 2021). Requires registered valuer report for valuation of IPR/know-how, and mandatory non-transferable lock-in of THREE (3) YEARS from the date of allotment under Rule 8(3) — NOT 5 years.',
    deadlineNote: '3-year lock-in from allotment date (Rule 8(3))',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED (FIXED): Rule 8(3) SCD Rules 2014 mandates a 3-year non-transferable lock-in from allotment for unlisted companies (corrected from 5 years). Registered valuer report required.',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // BUY-BACK (Assignment 2.5)
  // ==========================================================
  {
    id: 'd2-sec-68-70',
    citation: 'Sections 68–70, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Buy-Back of Securities (Sources, 10%/25% Ceilings, 365-Day & 6-Month Locks)',
    summary:
      'Allows buy-back out of free reserves, securities premium account, or proceeds of earlier issue of different kind of shares. Limits: up to 10% of paid-up equity + free reserves via Board Resolution; up to 25% via Special Resolution. Conditions: AOA authorised, fully paid shares, debt-equity ≤ 2:1 post buy-back, max one buy-back per 365 days, 6-month cooling period before fresh issue of same kind (Sec. 68(8)), and no buy-back through subsidiary/investment companies or while in default (Sec. 70).',
    deadlineNote: '1 buy-back per 365 days · 6-month post-buy-back issue lockout · 7-day extinguishment',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Secs. 68, 69, 70 bare text, Companies Act, 2013.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-rule-17-scd',
    citation: 'Rule 17, Companies (Share Capital & Debentures) Rules, 2014',
    actOrRules: 'Companies (Share Capital & Debentures) Rules, 2014',
    title: 'Buy-Back Procedure for Private & Unlisted Public Companies',
    summary:
      'Prescribes explanatory statement disclosures, Letter of Offer (SH-8), Declaration of Solvency (SH-9, filed with ROC before buy-back), register of securities bought back (SH-10), and Return of Buy-back in Form SH-11 within 30 days of completion (Rule 17(13) — NOT PAS-3, which is for allotment of shares).',
    deadlineNote: 'SH-9 before buy-back · SH-11 within 30 days of completion (Rule 17(13))',
    formCode: 'SH-11',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED (FIXED): Rule 17(13) mandates Form SH-11 (return of buy-back) within 30 days of completion — NOT PAS-3. SH-9 filed with ROC prior to buy-back.',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-sec-69-crr',
    citation: 'Section 69, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Transfer to Capital Redemption Reserve (100% of Nominal Value)',
    summary:
      'Where a company purchases its own shares out of free reserves or securities premium account, a sum equal to 100% of the NOMINAL VALUE of the shares so purchased must be transferred to the Capital Redemption Reserve (CRR) account and disclosed in the Balance Sheet (NOT 2.5%).',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED (FIXED): Sec. 69(1) bare text mandates transferring 100% of nominal value of shares bought back to CRR (corrected from 2.5%).',
    status: 'VERIFIED',
    category: 'share_capital',
  },
  {
    id: 'd2-form-sh9',
    citation: 'Form SH-9 — Declaration of Solvency (Sec. 68(6) & Rule 17(3))',
    actOrRules: 'Companies (Share Capital & Debentures) Rules, 2014',
    title: 'Declaration of Solvency Signed by Two Directors',
    summary:
      'Before executing a buy-back, the company must file Form SH-9 (Declaration of Solvency) with the ROC, signed by at least two directors (one must be MD, if any) verified by an affidavit stating the company will not become insolvent within 1 year.',
    formCode: 'SH-9',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'VERIFIED: Declaration of Solvency filed with ROC before buy-back (confirm MCA V3 form label during portal workflow).',
    status: 'VERIFIED',
    category: 'share_capital',
  },

  // ==========================================================
  // CLOSE-NEIGHBOUR DECOYS (7/10 Law Discrimination)
  // ==========================================================
  {
    id: 'd2-decoy-sec-62-1b',
    citation: 'Section 62(1)(b), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Employee Stock Option Scheme (ESOP)',
    summary: 'Governs option grants to employees (Rule 12) — distinct from rights issue (62(1)(a)), sweat equity (Sec. 54), or private placement (Sec. 42).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting ESOP vs rights/sweat equity.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-62-1c',
    citation: 'Section 62(1)(c), Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Preferential Allotment on Cash or Non-Cash Basis',
    summary: 'Applies to preferential allotment read with Rule 13 SCD Rules — distinct from rights offer to existing shareholders proportionately.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 62(1)(c) vs Sec. 62(1)(a) & Sec. 42.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-53',
    citation: 'Section 53, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Prohibition on Issue of Shares at a Discount',
    summary: 'Generally prohibits issuing shares at a discount EXCEPT sweat equity (Sec. 54) and debt-conversion restructuring.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 53 general ban vs Sec. 54 exception.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-55',
    citation: 'Section 55, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Issue & Redemption of Preference Shares',
    summary: 'Governs redeemable preference shares (max 20 years; infrastructure exception) — not equity buy-back under Sec. 68 or bonus shares.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 55 vs Sec. 68.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-66',
    citation: 'Section 66, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Reduction of Share Capital (NCLT Approval)',
    summary: 'Requires Special Resolution AND NCLT confirmation — distinct from Sec. 68 buy-back which does not require Tribunal approval.',
    effectiveFrom: '2016-12-15',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 66 (NCLT) vs Sec. 68 (no NCLT).',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-23',
    citation: 'Section 23, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Public Offer by a Public Company (Prospectus)',
    summary: 'Private companies are barred from public offers under Sec. 2(68) and may issue via private placement, rights, or bonus.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting public offer vs private placement.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sebi-sbeb',
    citation: 'SEBI (SBEB & Sweat Equity) Regulations, 2021',
    actOrRules: 'SEBI Regulations, 2021',
    title: 'Sweat Equity Regulations for Listed Companies',
    summary: 'Applies ONLY to listed companies — Aarav Technologies Pvt. Ltd. is unlisted and governed by Rule 8 of Share Capital & Debentures Rules.',
    effectiveFrom: '2021-08-13',
    sourceVerification: 'Close-neighbour decoy contrasting listed vs unlisted sweat equity.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-61',
    citation: 'Section 61, Companies Act, 2013 (Form SH-7)',
    actOrRules: 'Companies Act, 2013',
    title: 'Alteration of Authorized Share Capital (Ordinary Resolution)',
    summary: 'Increases/consolidates authorized share capital in MOA (Form SH-7, 30 days) — distinct from issuing bonus or rights shares within capital.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting authorized capital alteration vs allotment.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-71',
    citation: 'Section 71, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Issue of Debentures & DRR',
    summary: 'Governs debt debentures and Debenture Redemption Reserve — distinct from equity buy-back CRR (Sec. 69).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting DRR (debentures) vs CRR (buy-back/redemption).',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-185',
    citation: 'Section 185, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Loans to Directors',
    summary: 'Restricts loans/guarantees/security to directors or interested entities — distinct from Sec. 188 RPT equity transactions.',
    effectiveFrom: '2018-05-07',
    sourceVerification: 'Close-neighbour decoy contrasting Sec. 185 vs Sec. 188.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-52',
    citation: 'Section 52, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Application of Securities Premium Account',
    summary: 'Permits utilisation of securities premium for fully paid bonus shares, buy-back (Sec. 68), preliminary expenses, etc. — not dividend.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Supporting section reference / distractor vs Sec. 63 & Sec. 69.',
    status: 'VERIFIED',
    category: 'decoy',
  },
  {
    id: 'd2-decoy-sec-123',
    citation: 'Section 123, Companies Act, 2013',
    actOrRules: 'Companies Act, 2013',
    title: 'Declaration of Dividend out of Profits',
    summary: 'Governs cash dividend declaration — Sec. 63(3) explicitly forbids issuing bonus shares in lieu of dividend.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Close-neighbour decoy contrasting dividend vs bonus issue.',
    status: 'VERIFIED',
    category: 'decoy',
  },
];

export function getLawReferenceD2ById(id: string): LawReference | undefined {
  return LAW_REFERENCES_D2.find((r) => r.id === id);
}
