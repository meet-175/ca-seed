import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH2_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc2-ref-sec7-fc',
    moduleId: 'ibc2-m1-sec7-fc',
    citation: 'IBC Sec. 7, Form 1, Innoventive (2017) & Vidarbha (2022)',
    actOrRules: 'IBC, 2016, IBBI (AA) Rules 2016 & Co. Act Sec. 77',
    title: 'Financial Creditor Admission, 14d/7d Rule, Mandatory IRP & Discretionary Tension',
    summary:
      'Under Sec. 7 (as amended by IBC (Amendment) Act, 2026, Act No. 6 of 2026, eff. 26 May 2026), a Financial Creditor files Form 1 proving (a) debt, (b) default ≥ ₹1 Cr (IU record sufficient), and (c) MANDATORILY proposes an IRP. NCLT SHALL admit or reject within 14 days upon default (recording reasons in writing for any delay; 7 days to cure defects). This legislatively **overturns Vidarbha Industries v. Axis Bank (2022)** discretion — restoring mandatory admission upon established default.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026, S.O. 2625(E), eff. 26 May 2026).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc2-ref-sec8-9-oc',
    moduleId: 'ibc2-m2-sec8-9-oc',
    citation: 'IBC Sec. 8–9, Forms 3/4/5 & Mobilox Innovations (2017)',
    actOrRules: 'IBC, 2016, MSMED Act 2006 & Arbitration Act Sec. 21',
    title: 'Operational Creditor Demand Notice, 10-Day Reply & Pre-Existing Dispute Bar',
    summary:
      'Before filing Sec. 9 (Form 5), an Operational Creditor MUST deliver Form 3 (demand notice) or Form 4 (invoice copy). CD gets strictly 10 DAYS to either pay OR deliver notice of a pre-existing dispute (pending suit/arbitration notice u/s Sec. 21 before receipt of demand notice). Under Mobilox Innovations v. Kirusa Software (2017) SC, NCLT must reject Sec. 9 if there is a "plausible contention" needing further investigation (NOT patently feeble legal argument) — e.g., pre-notice quality emails, debit notes, or arbitration notices. Proposing an IRP in Sec. 9 is OPTIONAL (contrast mandatory in Sec. 7 & Sec. 10!). IBC cannot be abused merely as a debt-recovery substitute for MSMED/civil suits.',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 8–9, Form 3/4/5 & Mobilox Innovations v. Kirusa Software (2017) SC.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc2-ref-sec10-11',
    moduleId: 'ibc2-m3-sec10-voluntary',
    citation: 'IBC Sec. 10, Sec. 11 & Co. Act Sec. 114 (Special Resolution)',
    actOrRules: 'IBC, 2016 & Companies Act, 2013 (MGT-14)',
    title: 'Voluntary Corporate Applicant CIRP, SR / 3/4th Consent & Sec. 11 Ineligibility',
    summary:
      'Under Sec. 10 (Form 6), a Corporate Applicant files for voluntary CIRP with mandatory IRP naming, books/audits, AND a Special Resolution (75% u/s Sec. 114 + MGT-14) or resolution of ≥3/4th of total number of partners (LLP). Sec. 11 disqualifies applicants: (a) undergoing CIRP/PPIRP, (aa) FD/CD completing PPIRP within 12m, (b) completed CIRP within 12m, (ba) violating approved resolution plan within 12m, and (d) under liquidation order (note Explanation II: CD MAY still file Sec. 7/9 against another defaulting debtor!).',
    effectiveFrom: '06 Jun 2018',
    sourceVerification:
      'Verified against IBC Sec. 10–11, Form 6 & Companies (Amendment) / IBC Amendment Act, 2019.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc2-ref-sec12',
    moduleId: 'ibc2-m4-sec12-timelines',
    citation: 'IBC Sec. 12, CIRP Reg. 40A & Essar Steel (2019)',
    actOrRules: 'IBC, 2016 & IBBI (CIRP) Regulations, 2016',
    title: '180 / 270 / 330-Day CIRP Clock, 66% CoC Extension & Litigation Exclusions',
    summary:
      'Sec. 12 mandates initial CIRP completion within 180 days from ICD. With a 66% CoC vote, RP may seek ONE 90-day extension (to 270 days — cannot grant multiple 90-day extensions!). Post-2019 amendment, overall outer cap is 330 days INCLUDING extensions and legal-proceeding time; in Committee of Creditors of Essar Steel v. Satish Kumar Gupta (2019), SC struck down the rigid word "mandatorily" so NCLT/NCLAT may exclude genuine judicial/litigation time in exceptional cases where delay is not attributable to parties. Failure to approve a plan before expiry triggers Sec. 33 liquidation.',
    effectiveFrom: '16 Aug 2019',
    sourceVerification:
      'Verified against IBC Sec. 12(1)–(3), CIRP Reg. 40A & Essar Steel (2019) SC.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc2-ref-sec12a',
    moduleId: 'ibc2-m5-sec12a-withdrawal',
    citation: 'IBC Sec. 12A, CIRP Reg. 30A, Swiss Ribbons (2019) & GLAS Trust (2024)',
    actOrRules: 'IBC, 2016, IBBI CIRP Reg. 30A & NCLT Rule 11',
    title: 'Sec. 12A Withdrawal (Act No. 6 of 2026): Pre-CoC & Post-Invitation Bar, 90% Vote, 30d NCLT',
    summary:
      'Under amended Sec. 12A (IBC (Amendment) Act, 2026, eff. 26 May 2026), withdrawal requires ≥90% CoC voting share AND is **strictly barred BOTH before CoC constitution AND after the first invitation for resolution plans** (overturning pre-CoC Form FA / Swiss Ribbons route!). NCLT must decide the withdrawal application within **30 days**. As held in GLAS Trust Co. LLC v. BYJU Raveendran (2024) SC, CIRP is in rem — NCLT/NCLAT cannot bypass Sec. 12A via Rule 11 inherent powers.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026, S.O. 2625(E), eff. 26 May 2026) & GLAS Trust (2024) SC.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc2-ref-sec65',
    moduleId: 'ibc2-m6-sec65-malicious',
    citation: 'IBC Sec. 65 (Fraudulent / Malicious Initiation) & Co. Act Sec. 447',
    actOrRules: 'IBC, 2016 & SARFAESI Act, 2002',
    title: 'Collusive Sec. 7/9/10 Petitions, ₹1L–₹1 Cr Penalty & Moratorium Abuse',
    summary:
      'Sec. 65(1) punishes initiating CIRP or liquidation fraudulently or with malicious intent for ANY purpose other than insolvency resolution (e.g., collusive petition to trigger Sec. 14 moratorium and stall SARFAESI auctions or tax/decree execution) with penalty of ₹1,00,000 up to ₹1,00,00,000 (₹1 Cr). Sec. 65(2) covers voluntary liquidation initiated with intent to defraud; Sec. 65(3) (inserted 2021) penalises fraudulent/malicious PPIRP initiation (₹1L–₹1 Cr). Cross-links: Companies Act Sec. 447 corporate fraud & SARFAESI Sec. 13(4).',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 65(1)–(3) & Companies Act Sec. 447.',
    status: 'VERIFIED',
  },
];
