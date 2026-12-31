import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH8_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc8-ref-ppirp-init',
    moduleId: 'ibc8-m1-ppirp-init',
    citation: 'IBC Sec. 54A–54F (PPIRP Initiation & DIP Model)',
    actOrRules: 'IBC, 2016 (Ch III-A), MSMED Act 2006 & Co. Act Sec. 114',
    title: 'MSME Pre-Packaged Insolvency: Eligibility, ₹10L Threshold & Form P4',
    summary:
      'Chapter III-A (Sec. 54A–54P, inserted eff. 4 Apr 2021) offers a fast Debtor-in-Possession (DIP) rescue strictly to MSME Corporate Debtors (Udyam-registered u/s MSMED Act 2006 Sec. 7(1)) with default ≥ ₹10 LAKH (S.O. 1543(E), lower than ₹1 Cr regular CIRP!). Prerequisites u/s Sec. 54A: no prior PPIRP/CIRP in last 3 years, not in liquidation, eligible u/s Sec. 29A (with Sec. 240A exemption for (c) & (h)), majority directors’ declaration (`Form P6`), ≥66% unrelated Financial Creditors’ approval (`Form P4`) naming RP, AND SR (≥75%) / 3/4th partners! Unlike CIRP (creditor-in-control), under PPIRP management stays vested in the existing Board (`Sec. 54H` DIP) while RP monitors.',
    effectiveFrom: '04 Apr 2021',
    sourceVerification:
      'Verified against IBC Sec. 54A–54F, S.O. 1543(E) (₹10L threshold) & MSMED Act 2006.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc8-ref-ppirp-swiss',
    moduleId: 'ibc8-m2-ppirp-swiss',
    citation: 'IBC Sec. 54G–54P (Base Plan, Swiss Challenge & 120-Day Cap)',
    actOrRules: 'IBC, 2016 (Ch III-A), Sec. 28 & Sec. 30(2)',
    title: 'PPIRP Base Resolution Plan, OC Impairment Swiss Challenge & Conversion to CIRP',
    summary:
      'Under Sec. 54K, CD submits a Base Resolution Plan (BRP) within 2 days of PPIRP commencement. If BRP does NOT impair any Operational Creditor claims, CoC may approve BRP directly with ≥66% vote (no third-party bids needed!). If BRP impairs ANY OC claim (or CoC rejects BRP), RP MUST invite competing Resolution Plans via Swiss Challenge bidding (`Sec. 54K(5)`). Total PPIRP period u/s Sec. 54D: 120 DAYS from commencement (90 days to submit approved plan + 30 days for NCLT approval; else terminated!). Under Sec. 54O, CoC with ≥66% voting share may resolve anytime to terminate PPIRP and initiate FULL CIRP. Sec. 28-like CoC prior-consent rules govern DIP board (`Sec. 54H`). Check latest IBBI PPIRP Regulation updates on Swiss Challenge margin ticks.',
    effectiveFrom: '04 Apr 2021',
    sourceVerification:
      'Confirm latest IBBI (PPIRP) Regulations circulars refining Swiss Challenge scoring and Sec. 54O conversion.',
    status: 'VERIFY',
  },
  {
    id: 'ibc8-ref-fasttrack',
    moduleId: 'ibc8-m3-fasttrack',
    citation: 'IBC Sec. 55–58 — OMITTED by IBC (Amendment) Act, 2026 (eff. 26 May 2026)',
    actOrRules: 'IBC, 2016 (Act No. 6 of 2026, S.O. 2625(E))',
    title: 'Fast-Track CIRP (Sec. 55–58) OMITTED w.e.f. 26 May 2026 (Historical Exam Trap)',
    summary:
      'OMITTED EFFECTIVE 26 MAY 2026: The IBC (Amendment) Act, 2026 (Act No. 6 of 2026, S.O. 2625(E)) omitted Chapter IV Fast-Track CIRP (Sec. 55–58). Historically, it applied to Small Companies (₹10 Cr/₹100 Cr eff. 1 Dec 2025), DPIIT Startups, and unlisted cos with assets ≤₹1 Cr on a 90+45 = 135-day timeline (75% CoC extension). Note: New regimes enacted in Act No. 6 of 2026 — Creditor-Initiated Insolvency (CIIRP Ch IV-A, Sec. 58A–58K), Group Insolvency (Sec. 59A), and Cross-Border Insolvency — are NOT YET COMMENCED as of 26 Dec 2026.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026) & S.O. 2625(E) (eff. 26 May 2026).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc8-ref-vol-liq',
    moduleId: 'ibc8-m4-vol-liq',
    citation: 'IBC Sec. 59 & IBBI Voluntary Liquidation Reg. 2017',
    actOrRules: 'IBC, 2016, Co. Act Sec. 248 (STK-2) & Income-tax Act Sec. 178',
    title: 'Voluntary Liquidation of Solvent Corporate Person vs Strike-Off (STK-2)',
    summary:
      'Under Sec. 59, a solvent corporate person with NO default may liquidate voluntarily: (1) Declaration of Solvency verified by affidavit of **majority of directors** (no debt / will pay in full from sale proceeds, NOT defrauding anyone) + audited financials (last 2 years or since incorporation) + Registered Valuer report (if assets exist); (2) Special Resolution (≥75%) within **4 WEEKS** of declaration; (3) If debts exist, approval of creditors representing **≥2/3rd in value** within **7 DAYS** of SR! Copy sent to ROC & IBBI within 7 days. Final Report + NCLT Sec. 59(8) Dissolution Order → ROC in 14 days! Contrast Co. Act Sec. 248 STK-2 (only defunct companies with zero liabilities, NO Liquidator needed). Note: Income-tax Act Sec. 178 NOC applies / verify IBBI waiver circular for smooth closure.',
    effectiveFrom: '01 Apr 2017',
    sourceVerification:
      'Verified against IBC Sec. 59, Voluntary Liquidation Reg. 2017 & Co. Act Sec. 248.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc8-ref-appeals',
    moduleId: 'ibc8-m5-appeals',
    citation: 'IBC Sec. 61–62 vs Co. Act Sec. 421/423 & SEBI Sec. 15T/15Z',
    actOrRules: 'IBC, 2016, Co. Act 2013 & SEBI Act 1992',
    title: 'Strict Appellate Limitation: 30+15 (NCLAT) & 45+15 (Supreme Court)',
    summary:
      'Under Sec. 61(2), appeal from NCLT to **NCLAT** must be filed within **30 DAYS**, extendable for sufficient cause by **max 15 DAYS (`30 + 15 = 45 days ABSOLUTE CAP`!)** — ZERO condonation beyond Day 45 (*National Spot Exchange v. Anil Kohli*, SC 2021)! Under **Sec. 61(6)** (IBC Amendment Act, 2026, eff. 26 May 2026), NCLAT appeal disposal target is **3 months**. Under Sec. 62, appeal from NCLAT to **Supreme Court** (ONLY on a **question of law**) must be filed within **45 DAYS**, extendable by **max 15 DAYS (`45 + 15 = 60 days MAX`!)**. Under Sec. 61(3), approved Resolution Plans can ONLY be challenged on 5 narrow grounds (contravention of law, material irregularity by RP, non-payment of OC debts, CIRP costs, non-compliance with IBBI criteria). Direct exam contrast: **Co. Act Sec. 421/423 = 45+45 (NCLAT) & 60+60 (SC)**; **SEBI Act Sec. 15T/15Z = 45d (SAT, no fixed cap) & 60+60 (SC)**!',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified against IBC Sec. 61–62 (incl. Sec. 61(6) 3-month disposal target, Act No. 6 of 2026), National Spot Exchange (SC 2021), Co. Act Sec. 421/423 & SEBI Sec. 15T/15Z.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc8-ref-personal-guarantors',
    moduleId: 'ibc8-m6-personal-guarantors',
    citation: 'IBC Part III (Sec. 94–121), Dilip Jiwrajka (SC 2023) & Lalit Kumar Jain (SC 2021)',
    actOrRules: 'IBC, 2016, Indian Contract Act Sec. 128 & Sec. 60(2)',
    title: 'Personal Guarantors to CD: Interim Moratorium, Sec. 99 Report & Repayment Plan',
    summary:
      'Under Sec. 60(2), insolvency/bankruptcy of a **Personal Guarantor (PG) to a Corporate Debtor** lies BEFORE the **same NCLT** handling the CD’s CIRP/liquidation! Immediately on filing u/s Sec. 94 (debtor) or Sec. 95 (creditor), an **Interim Moratorium (`Sec. 96`)** kicks in automatically (freezing legal actions on ALL debts of the PG — NO hearing needed beforehand!). In **Dilip B. Jiwrajka v. Union of India (SC 2023)**, SC upheld constitutionality of Sec. 95–100 (NO judicial adjudication before appointing RP; RP’s role is recommendatory u/s Sec. 99 within **10 DAYS**!). NCLT admits/rejects u/s Sec. 100 → 180-day moratorium (`Sec. 101`). **Repayment Plan** needs **≥75% in value** of creditors present & voting (`Sec. 111`)! Failure triggers **Bankruptcy (`Sec. 121`)**. Under **Lalit Kumar Jain (SC 2021)** & **Contract Act Sec. 128**, approving CD’s Resolution Plan does NOT discharge the PG! Check latest NCLT/SC rulings on PG moratorium & Sec. 99 timelines.',
    effectiveFrom: '01 Dec 2019',
    sourceVerification:
      'Confirm latest Supreme Court guidance implementing Dilip B. Jiwrajka (2023) on PG Sec. 99 reports and Part III Bankruptcy filings.',
    status: 'VERIFY',
  },
];
