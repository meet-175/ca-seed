import type { VerificationStatus } from '../../types/corp/companyLedger';

export interface Ch4LawReference {
  id: string;
  scenarioCode: 'SC1' | 'SC2' | 'SC3' | 'SC4' | 'SC5' | 'SC6' | 'SC7';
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

export const CH4_LAW_REFERENCES: Ch4LawReference[] = [
  {
    id: 'sec43-a-rule4-dvr',
    scenarioCode: 'SC1',
    citation: 'Sec. 43(a) & Rule 4 (Rule 4(2)(h) check)',
    actOrRules: 'Companies Act, 2013 & Companies (Share Capital and Debentures) Rules, 2014',
    title: 'Equity Shares with Differential Voting Rights (DVR)',
    summary:
      'Issue of equity shares with differential rights as to dividend, voting, or otherwise requires AOA authorisation, Ordinary Resolution (postal ballot if listed), equity-only restriction, and voting power not exceeding 74% of total voting power (including existing DVR shares). Re-check sub-rule citation (Rule 4(1)(c) post-2019 amendment vs Rule 4(2)(h)) against the latest syllabus bare Act.',
    effectiveFrom: '2019-08-16',
    sourceVerification: 'Re-check DVR conditions, removal of 3-year track-record condition, and exact Rule 4 sub-rule numbering (4(1)(c) vs 4(2)(h)).',
    status: 'VERIFY',
    verifyNote: 'Sec 43(a) + Rule 4 — DVR share conditions and 74% voting ceiling (Rule 4(2)(h)).',
  },
  {
    id: 'sec52-2-premium',
    scenarioCode: 'SC2',
    citation: 'Sec. 52(2) & Sec. 52(3)',
    actOrRules: 'Companies Act, 2013',
    title: 'Utilisation of Securities Premium Account',
    summary:
      'Securities premium may be applied strictly to the specified statutory purposes: (a) fully paid bonus shares, (b) writing off preliminary expenses, (c) writing off expenses/commission/discount on issue of shares or debentures, (d) premium on redemption of redeemable preference shares or debentures, (e) buy-back under Sec. 68, and (for Sec. 133-compliant prescribed class under Sec. 52(3)) listed subset uses. Dividends are strictly prohibited. Confirm exact current Sec. 52(2)/(3) wording on the 6th "class of companies" limb.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verify whether the 6th "class of companies complying with Sec. 133" limb operates inside Sec. 52(2) or Sec. 52(3) and its exact permitted scope.',
    status: 'VERIFY',
    verifyNote: 'Sec 52(2) — 6 permitted purposes (verify whether "class of companies" 6th purpose is still in force).',
  },
  {
    id: 'sec53-1-bar',
    scenarioCode: 'SC3',
    citation: 'Sec. 53(1)',
    actOrRules: 'Companies Act, 2013',
    title: 'Prohibition on Issue of Shares at a Discount',
    summary:
      'Shares cannot be issued at a discount except sweat equity shares under Sec. 54; any share issued at a discount in contravention of Sec. 53 is void under Sec. 53(2).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 53(1).',
    status: 'VERIFIED',
  },
  {
    id: 'sec53-2a-debt-conversion',
    scenarioCode: 'SC3',
    citation: 'Sec. 53(2A)',
    actOrRules: 'Companies Act, 2013 (inserted by Companies (Amendment) Act, 2017)',
    title: 'Debt-to-Equity Conversion Exception to Discount Prohibition',
    summary:
      'Shares may be issued at a discount to creditors when debt is converted into shares under a statutory resolution plan or debt restructuring scheme in accordance with RBI guidelines or Banking Regulation Act, 1949.',
    effectiveFrom: '2018-02-09',
    sourceVerification:
      'Sec 53(2A) inserted by Companies (Amendment) Act, 2017; effective date per MCA notification — verify against current ICAI study material.',
    status: 'VERIFY',
    verifyNote:
      'Sec 53(2A) inserted by Companies (Amendment) Act, 2017; effective date per MCA notification — verify against current ICAI study material.',
  },
  {
    id: 'sec53-3-discount-penalty',
    scenarioCode: 'SC3',
    citation: 'Sec. 53(3)',
    actOrRules: 'Companies Act, 2013',
    title: 'Penalty & Refund for Issuing Shares at a Discount',
    summary:
      'Where a company contravenes Sec. 53, the company and every officer in default face a penalty equal to the amount raised through the issue of shares at a discount or ₹5 lakh, whichever is less, and the company must refund all monies received with interest at 12% p.a. from the date of issue. Confirm current Companies (Amendment) Act, 2019 penalty wording.',
    effectiveFrom: '2019-07-31',
    sourceVerification: 'Confirm current Sec. 53(3) penalty wording (₹5 lakh cap, officer-in-default liability, and 12% p.a. refund interest).',
    status: 'VERIFY',
    verifyNote: 'Sec 53(3) — penalty amount (₹5 lakh / amount raised, whichever is less); confirm current wording.',
  },
  {
    id: 'sec55-1-b-redemption-window',
    scenarioCode: 'SC4',
    citation: 'Sec. 55(1)–(2)',
    actOrRules: 'Companies Act, 2013 & Rule 9–10 Share Capital Rules',
    title: 'Redeemable Preference Shares — 20-Year Window & Infrastructure Exception',
    summary:
      'A company cannot issue irredeemable preference shares. Redeemable preference shares require AOA authorisation, Special/Ordinary resolution per Rule 9 (check exact resolution wording), and redemption within 20 years from date of issue (except infrastructure projects up to 30 years under Rule 10). Confirm whether any extensions or additional exceptions apply.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Confirm Sec. 55(2) 20-year window, Rule 9 resolution requirement, and Rule 10 infrastructure project extension (up to 30 yrs).',
    status: 'VERIFY',
    verifyNote: 'Sec 55(1)(b) — 20-year redemption window; confirm whether any extensions permitted.',
  },
  {
    id: 'sec55-2-c-crr',
    scenarioCode: 'SC4',
    citation: 'Sec. 55(2)(c) & Sec. 55(4)',
    actOrRules: 'Companies Act, 2013',
    title: 'Capital Redemption Reserve (CRR) on Redemption out of Profits',
    summary:
      'Where preference shares are redeemed out of profits available for dividend, a sum equal to the nominal amount of shares redeemed must be transferred to the Capital Redemption Reserve (CRR) account. CRR may be applied only in paying up unissued shares as fully paid bonus shares (Sec. 55(4)). Confirm exact wording and asset-sale source note.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Confirm Sec. 55(2)(c) CRR creation scope and Sec. 55(4) bonus-only restriction.',
    status: 'VERIFY',
    verifyNote: 'Sec 55(2)(c) — CRR creation; confirm the "only for fully paid bonus shares" restriction.',
  },
  {
    id: 'sec56-1-a-sh4',
    scenarioCode: 'SC5',
    citation: 'Sec. 56(1)(a) & Form SH-4',
    actOrRules: 'Companies Act, 2013 & Rule 11 Share Capital Rules',
    title: 'Proper Instrument of Transfer — Form SH-4 & 60-Day Delivery',
    summary:
      'A company shall not register a transfer of securities unless a proper instrument of transfer (Form SH-4), duly stamped, dated, and executed by or on behalf of both transferor and transferee, is delivered to the company within 60 days from the date of execution along with the security certificate. Confirm electronic/demat carve-outs.',
    deadlineNote: '60 days from date of execution (Form SH-4).',
    formCode: 'SH-4',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Confirm Sec. 56(1) Form SH-4 requirements, stamping rules, and 60-day delivery window.',
    status: 'VERIFY',
    verifyNote: 'Sec 56(1)(a) — Form SH-4; confirm the 60-day delivery window.',
  },
  {
    id: 'sec58-2-nclt-appeal',
    scenarioCode: 'SC5',
    citation: 'Sec. 58(1)–(4)',
    actOrRules: 'Companies Act, 2013',
    title: 'Refusal of Registration of Transfer & NCLT Appeal',
    summary:
      'A private company refusing to register a transfer must send notice with reasons within 30 days of delivery of the instrument (Sec. 58(1)). Transferee may appeal to NCLT within 30 days of receipt of notice or 60 days from delivery where no notice is sent (Sec. 58(3)). For a public company, appeal lies within 60 days of refusal or 90 days from delivery (Sec. 58(4)).',
    deadlineNote: 'Notice: 30 days; NCLT appeal: 30d/60d (Pvt u/s 58(3)) vs 60d/90d (Public u/s 58(4)).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified: Sec. 58(1), Sec. 58(3) (Private) and Sec. 58(4) (Public).',
    status: 'VERIFIED',
  },
  {
    id: 'sec59-forged-transfer',
    scenarioCode: 'SC5',
    citation: 'Sec. 59',
    actOrRules: 'Companies Act, 2013 & Case Law',
    title: 'Rectification of Register of Members — Forged Transfer',
    summary:
      'A forged transfer is null and void and confers no title. The company must restore the original holder’s name to the Register of Members under Sec. 59; the bona fide purchaser has no direct claim to share title against the company unless estoppel/negligence applies. Verify company liability limits and demat/depository interaction.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Re-check Sec. 59 rectification remedy, forged transfer case law, and demat holder protections.',
    status: 'VERIFY',
    verifyNote: 'Sec 59 — forged transfer remedy; confirm the company’s liability limits.',
  },
  {
    id: 'sec66-2-reduction',
    scenarioCode: 'SC6',
    citation: 'Sec. 66(1)–(2)',
    actOrRules: 'Companies Act, 2013 & NCLT (Procedure for Reduction) Rules, 2016',
    title: 'Reduction of Share Capital — NCLT Confirmation & Default Bar',
    summary:
      'Requires Special Resolution, application to NCLT, confirmation order, and notice to CG/ROC/SEBI/creditors (Sec. 66(2)). Under the Proviso to Sec. 66(1), no reduction is permitted if the company is in arrears in repayment of any deposits or interest thereon. Buy-back (Sec. 68) and preference redemption (Sec. 55) are outside Sec. 66.',
    effectiveFrom: '2016-12-15',
    sourceVerification: 'Verified: Proviso to Sec. 66(1) (deposit-default bar) and Sec. 66(2) (NCLT notice procedure).',
    status: 'VERIFIED',
  },
  {
    id: 'sec67-2-financial-assistance',
    scenarioCode: 'SC7',
    citation: 'Sec. 67(2)–(3)',
    actOrRules: 'Companies Act, 2013',
    title: 'Financial Assistance for Purchase of Own Shares',
    summary:
      'No public company may provide financial assistance (loan, guarantee, security, or otherwise) directly or indirectly for buying/subscribing to its own shares or its holding company’s shares. Statutory exceptions allow banking-company lending in ordinary course, approved employee benefit schemes (Sec. 67(3)(b)), and employee loans up to 6 months’ salary. Confirm exact proviso wording for NBFC/HFC and pledge carve-outs.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verify Sec. 67(2) prohibition vs Sec. 67(3) statutory exceptions and private-company GSR 464(E) exemption.',
    status: 'VERIFY',
    verifyNote: 'Sec 67(2) — exceptions list; confirm current proviso text.',
  },
];

export const CH4_VERIFY_ITEMS = CH4_LAW_REFERENCES.filter((r) => r.status === 'VERIFY');

export function getCh4LawRefById(id: string): Ch4LawReference | undefined {
  return CH4_LAW_REFERENCES.find((r) => r.id === id);
}
