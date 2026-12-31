import type { VerificationStatus } from '../../types/corp/companyLedger';

export interface Ch5to8LawReference {
  id: string;
  scenarioCode: 'CV1' | 'CV2' | 'CV3' | 'CV4' | 'CV5' | 'CV6';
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

export const CH5TO8_LAW_REFERENCES: Ch5to8LawReference[] = [
  {
    id: 'sec76-1-eligible',
    scenarioCode: 'CV1',
    citation: 'Sec. 76(1) & Acceptance of Deposits Rules',
    actOrRules: 'Companies Act, 2013 & Companies (Acceptance of Deposits) Rules, 2014',
    title: 'Eligible Public Company Thresholds for Public Deposits',
    summary:
      'A public company with net worth ≥ ₹100 Cr OR turnover ≥ ₹500 Cr, prior Special Resolution filed with ROC, investment-grade credit rating (confirm exact minimum rating agency threshold), no subsisting default in repayment of deposits/interest, and charge creation on assets for secured deposits may accept deposits from the public.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 76(1) — Eligible Public Company thresholds (net worth ₹100 Cr / turnover ₹500 Cr / credit rating / 3-year track record). Verify minimum credit rating & track-record wording.',
    status: 'VERIFY',
    verifyNote:
      'Sec 76(1) — Eligible Public Company thresholds (net worth ₹100 Cr / turnover ₹500 Cr / credit rating / 3-year track record).',
  },
  {
    id: 'sec85-register-charges',
    scenarioCode: 'CV2',
    citation: 'Sec. 85',
    actOrRules: 'Companies Act, 2013 & Companies (Registration of Charges) Rules, 2014',
    title: 'Company’s Register of Charges & Inspection Rights',
    summary:
      'Every company must keep at its registered office a Register of Charges (Form CHG-7) containing all particulars of charges affecting property/assets. Open for inspection during business hours by any member or creditor without fee, and by any other person on payment of prescribed fee.',
    formCode: 'CHG-7',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 85 — Register of Charges inspection rights and prescribed fee rules.',
    status: 'VERIFY',
    verifyNote: 'Sec 85 — Register of Charges inspection rights.',
  },
  {
    id: 'sec87-rule12-chg8',
    scenarioCode: 'CV2',
    citation: 'Sec. 87 & Rule 12 (Form CHG-8)',
    actOrRules: 'Companies Act, 2013 & Companies (Registration of Charges) Rules, 2014',
    title: 'Rectification / Condonation of Delay in Filing Charge Forms',
    summary:
      'Where creation/modification/satisfaction of charge is not filed within the statutory window under Sec. 77/82, the company or interested person applies to the Central Government (delegated to Regional Director) in Form CHG-8 for condonation/rectification on showing sufficient cause, subject to conditions and fee.',
    formCode: 'CHG-8',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 87 + Rule 12 (CHG-8) — CG/RD condonation of charge filing delay; confirm current fee, post-2019 30+30+60 window interaction, and conditions.',
    status: 'VERIFY',
    verifyNote: 'Sec 87 + Rule 12 (CHG-8) — CG condonation of charge filing delay; fee and conditions.',
  },
  {
    id: 'sec88-1-registers',
    scenarioCode: 'CV3',
    citation: 'Sec. 88(1) & Rule 15 (MGT-1 / MGT-2)',
    actOrRules: 'Companies Act, 2013 & Companies (Management and Administration) Rules, 2014',
    title: 'Register of Members, Debenture Holders & Other Security Holders',
    summary:
      'Companies must keep Register of Members (Form MGT-1), Register of Debenture Holders (Form MGT-2), and Register of other security holders at the registered office (or notified place u/s 94). Register of Members is preserved permanently; verify retention rules for MGT-2 and other security holders.',
    formCode: 'MGT-1 / MGT-2',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Sec 88(1) — Register of Members retention (permanent, with lock-in/Rule 15 custody) and MGT-2 8-year rule.',
    status: 'VERIFY',
    verifyNote: 'Sec 88(1) — Register of Members retention — permanent, with lock-in.',
  },
  {
    id: 'sec89-mgt5-beneficial',
    scenarioCode: 'CV3',
    citation: 'Sec. 89 (Forms MGT-4, MGT-5, MGT-6)',
    actOrRules: 'Companies Act, 2013 & Management and Administration Rules, 2014',
    title: 'Declaration of Beneficial Interest in Shares',
    summary:
      'A person holding beneficial interest in shares without being the registered owner must file Form MGT-5 with the company within 30 days of acquiring the interest (registered owner files MGT-4); the company must file Form MGT-6 with the ROC within 30 days of receiving the declaration.',
    deadlineNote: 'MGT-5 to company: 30 days; ROC filing (MGT-6): 30 days of receipt.',
    formCode: 'MGT-5',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 89 — Beneficial interest disclosure via MGT-5 and ROC filing via MGT-6 within 30 days.',
    status: 'VERIFY',
    verifyNote: 'Sec 89 — Beneficial interest disclosure via MGT-5; ROC filing.',
  },
  {
    id: 'sec90-1-rule2-sbo',
    scenarioCode: 'CV4',
    citation: 'Sec. 90(1) & Rule 2 (SBO Rules, 2019)',
    actOrRules: 'Companies Act, 2013 & Companies (Significant Beneficial Owners) Rules, 2019',
    title: 'Significant Beneficial Owner (SBO) Threshold & Control Prong',
    summary:
      'An SBO is an individual who alone or together with others holds indirect/combined rights or beneficial interest meeting the statutory threshold (verify 25% Act text vs 10% Rule 2(1)(h) amended SBO threshold!), or exercises significant influence or control over the reporting company.',
    effectiveFrom: '2019-02-08',
    sourceVerification:
      'Sec 90(1) + Rule 2 — Verify 25% voting rights (Act wording) vs 10% (SBO Rules 2019 indirect+direct), and confirm the "significant influence or control" prong.',
    status: 'VERIFY',
    verifyNote:
      'Sec 90(1) + Rule 2 — SBO threshold 25% voting rights; 10% in special cases — verify the "significant influence or control" prong.',
  },
  {
    id: 'sec90-2-ben3-register',
    scenarioCode: 'CV4',
    citation: 'Sec. 90(2), Form BEN-1 / BEN-2 / BEN-3',
    actOrRules: 'Companies Act, 2013 & Companies (Significant Beneficial Owners) Rules, 2019',
    title: 'SBO Declarations (BEN-1 / BEN-2) & Register (BEN-3)',
    summary:
      'Under Rule 3(2), Companies (SBO) Rules, 2018, every SBO declares beneficial interest to the company in Form BEN-1 strictly within 30 days of acquiring SBO status or any change (90 days was only the one-time 2019 transitional window). The company files Form BEN-2 with ROC within 30 days of receipt and maintains the Register of SBOs in Form BEN-3 at the registered office open to member inspection.',
    deadlineNote: 'BEN-1 to company: 30 days; BEN-2 to ROC: 30 days of receipt.',
    formCode: 'BEN-3',
    effectiveFrom: '2019-02-08',
    sourceVerification: 'Verified: Sec. 90(2), Rule 3(2) Companies (SBO) Rules, 2018.',
    status: 'VERIFIED',
  },
  {
    id: 'sec92-1-rule11-mgt7',
    scenarioCode: 'CV5',
    citation: 'Sec. 92(1) & Rule 11 (MGT-7 / MGT-7A)',
    actOrRules: 'Companies Act, 2013 & Management and Administration Rules, 2014',
    title: 'Annual Return — MGT-7, MGT-7A Applicability & Signatories',
    summary:
      'Every company files an Annual Return in Form MGT-7 (or abridged Form MGT-7A for OPCs and Small Companies) within 60 days from the date of AGM (or date AGM should have been held). Signed by a director and the CS (or PCS where no CS).',
    deadlineNote: '60 days from AGM (or due date of AGM).',
    formCode: 'MGT-7 / MGT-7A',
    effectiveFrom: '2021-03-05',
    sourceVerification:
      'Sec 92(1) + Rule 11 — MGT-7 60-day window (verify alternate phrasing vs 30 days from AGM for AOC-4); confirm MGT-7A applicability and OPC/Small Co signature exemption.',
    status: 'VERIFY',
    verifyNote: 'Sec 92(1) + Rule 11 — MGT-7 60-day window; 30 days from AGM as alternate; MGT-7A applicability.',
  },
  {
    id: 'sec121-mgt15',
    scenarioCode: 'CV5',
    citation: 'Sec. 121 (Form MGT-15)',
    actOrRules: 'Companies Act, 2013 & Management and Administration Rules, 2014',
    title: 'Report on Annual General Meeting (Listed Companies)',
    summary:
      'Every listed public company must prepare a report on each AGM in Form MGT-15 confirming proceedings were convened, held, and conducted per the Act and Rules, and file it with the ROC within 30 days of the conclusion of the AGM.',
    deadlineNote: '30 days from conclusion of AGM (listed companies).',
    formCode: 'MGT-15',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Sec 121 — MGT-15 for listed companies within 30 days from AGM; verify penalty wording.',
    status: 'VERIFY',
    verifyNote: 'Sec 121 — MGT-15 for listed companies, 30 days from AGM.',
  },
  {
    id: 'rule3-dividend-free-reserves',
    scenarioCode: 'CV6',
    citation: 'Rule 3, Dividend Rules, 2014',
    actOrRules: 'Companies (Declaration and Payment of Dividend) Rules, 2014',
    title: 'Declaration of Dividend out of Accumulated Profits / Free Reserves',
    summary:
      'In a year of inadequacy or absence of profits, dividend out of free reserves requires: (a) rate ≤ average rate of 3 immediately preceding years (N/A if none declared), (b) total amount drawn ≤ 1/10th of paid-up capital + free reserves, (c) amount drawn first set off against current-year losses, and (d) balance of reserves after drawal ≥ 15% of paid-up capital.',
    effectiveFrom: '2014-04-01',
    sourceVerification:
      'Rule 3 (Dividend Rules, 2014) — 3-condition free-reserves formula (plus 4th 15% reserve-balance condition); confirm average rate wording.',
    status: 'VERIFY',
    verifyNote:
      'Rule 3 (Dividend Rules, 2014) — 3-condition free-reserves formula; confirm whether average rate = 3-year average or 3-year average of the immediately preceding years.',
  },
  {
    id: 'sec124-1-unpaid-dividend',
    scenarioCode: 'CV6',
    citation: 'Sec. 124(1)–(3) & Sec. 127',
    actOrRules: 'Companies Act, 2013',
    title: 'Unpaid Dividend Account & Delayed-Transfer Interest',
    summary:
      'If dividend remains unpaid/unclaimed 30 days after declaration, the company must transfer it to a special Unpaid Dividend Account within 7 days thereafter. Default in transferring triggers 12% p.a. simple interest from date of default under Sec. 124(3). (Failure to pay/post dividend within 30 days separately attracts 18% p.a. interest under Sec. 127.)',
    deadlineNote: 'Transfer within 7 days of expiry of 30 days from declaration.',
    effectiveFrom: '2016-09-05',
    sourceVerification:
      'Verified: Sec. 124(1) & 124(3) (12% p.a. simple interest on delayed transfer to UDA) vs Sec. 127 (18% p.a. on non-payment).',
    status: 'VERIFIED',
  },
];

export const CH5TO8_VERIFY_ITEMS = CH5TO8_LAW_REFERENCES.filter((r) => r.status === 'VERIFY');

export function getCh5to8LawRefById(id: string): Ch5to8LawReference | undefined {
  return CH5TO8_LAW_REFERENCES.find((r) => r.id === id);
}
