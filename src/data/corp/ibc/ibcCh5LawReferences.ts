import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH5_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc5-ref-sec29a-core',
    moduleId: 'ibc5-m1-sec29a-core',
    citation: 'IBC Sec. 29A(a)–(j) & ArcelorMittal India v. Satish Kumar Gupta (2018)',
    actOrRules: 'IBC, 2016, Co. Act Sec. 164(2), SEBI Act Sec. 11B & RBI Wilful Defaulter MD',
    title: 'Resolution Applicant Disqualification Clauses & Corporate Veil Piercing',
    summary:
      'Sec. 29A bars a person — or anyone acting jointly or in concert — from submitting a resolution plan if afflicted by (a) undischarged insolvent, (b) wilful defaulter (RBI guidelines), (c) NPA account ≥1 year from RBI classification up to plan submission (CURABLE by paying ALL overdue amounts + interest/charges BEFORE submitting plan!), (d) conviction ≥2 years (12th Schedule offences) or ≥7 years (any law; 2-yr cool-off post release), (e) disqualified director (Co. Act Sec. 164(2)), (f) SEBI-barred from trading/accessing securities market, (g) promoter/management of CD with NCLT PUFE order (Sec. 43/45/50/66), (h) executed invoked guarantee for CD in CIRP, (i) foreign-law equivalent, or (j) connected person. Under ArcelorMittal (SC 2018), courts pierce corporate veils to expose indirect control and "acting in concert" — cure payments must be unconditional and made prior to submission.',
    effectiveFrom: '23 Nov 2017',
    sourceVerification:
      'Verified against IBC Sec. 29A (as amended 2018) & ArcelorMittal India (SC 2018).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc5-ref-sec29a-exempt',
    moduleId: 'ibc5-m2-sec29a-exempt',
    citation: 'IBC Sec. 29A Provisos & Sec. 240A (MSME Exemption)',
    actOrRules: 'IBC, 2016, MSMED Act 2006 & Sec. 54A PPIRP',
    title: 'Pure-Play Financial Entity Carve-Out, 3-Year Acquired-NPA Window & Sec. 240A MSME',
    summary:
      'Pure-play Financial Entities (banks, ARCs, AIFs, PE funds, NBFCs regulated by a financial sector regulator and NOT related to CD) are EXEMPT from Sec. 29A(c) NPA, (h) guarantee, and (i) connected-person bars — and enjoy a 3-YEAR grace period when holding an NPA account acquired under a prior CIRP/resolution plan (proviso to Sec. 29A(c)). Under Sec. 240A, for a CD that is a registered MSME (MSMED Act Udyam registration — must exist prior to plan submission, Hari Babu Thota SC 2023), clauses (c) NPA and (h) invoked guarantee do NOT apply! Crucial trap: Sec. 240A does NOT exempt wilful defaulters (b), criminal convictions (d), SEBI bans (f), or PUFE fraud orders (g)! Also cross-links to Sec. 54A PPIRP eligibility for MSMEs.',
    effectiveFrom: '06 Jun 2018',
    sourceVerification:
      'Verified against IBC Sec. 29A provisos, Sec. 240A & Hari Babu Thota (SC 2023).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc5-ref-im-rfrp',
    moduleId: 'ibc5-m3-im-rfrp',
    citation: 'IBC Sec. 29, CIRP Reg. 35, 36, 36A, 36B & SEBI PIT Reg. 3',
    actOrRules: 'IBC, 2016, CIRP Regulations 2016, SEBI PIT 2015 & Co. Act Sec. 247',
    title: 'Information Memorandum, Form G EoI, Confidential Valuation & Swiss Challenge',
    summary:
      'Under Sec. 29 read with Reg. 36, RP prepares the Information Memorandum (IM) containing assets/liabilities, audited financials, related parties, claims & litigation, sharing it ONLY after obtaining a Confidentiality Undertaking (CU — also satisfies SEBI PIT Reg. 3 legitimate-purpose UPSI sharing for listed CDs!). Under Reg. 35, two IBBI-registered valuers (Co. Act Sec. 247) independently determine Fair Value & Liquidation Value (if estimates differ significantly, a 3rd valuer is appointed; mean of 2 closest values!). FV/LV remain strictly CONFIDENTIAL until receipt of resolution plans (only shared with CoC under NDA). Form G invites EoIs (Reg. 36A); RFRP, Evaluation Matrix & Performance Security govern competing bids and Swiss Challenge (Reg. 36B / 39).',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 29, CIRP Reg. 35–36B & SEBI PIT Reg. 3.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc5-ref-sec30-2-check',
    moduleId: 'ibc5-m4-sec30-2-check',
    citation: 'IBC Sec. 30(2), Sec. 31(4) Proviso (CCI), Form H & SAST/Delisting Carve-Outs',
    actOrRules: 'IBC, 2016, Competition Act Sec. 5–6, SEBI SAST Reg. 10(1)(da) & Delisting Reg. 3(2)',
    title: 'Mandatory Plan Payout Floors, Form H Compliance & Prior CCI Approval',
    summary:
      'Under Sec. 30(2) & Reg. 38–39(4) (`Form H`), every Resolution Plan MUST provide: (a) full CIRP cost in priority, (b) Operational Creditors ≥ HIGHER of (i) Liquidation Value OR (ii) notional Sec. 53 distribution if plan proceeds were distributed u/s 53 (in priority over FCs!), (c) Dissenting FCs ≥ Liquidation Value in priority over assenting FCs, (d) management/control post-approval & implementation supervision, (e) zero contravention of applicable law. Under the **IBC (Amendment) Act, 2026 (eff. 26 May 2026)**, **CCI approval for a Combination may now be obtained post-CoC approval before NCLT filing** (relaxing the strict pre-CoC rule in AGI Greenpac, SC 2025). For listed CDs, SEBI SAST Reg. 10(1)(da) exempts open offer & Delisting Reg. 3(2) streamlines delisting under approved NCLT plan.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026, S.O. 2625(E), eff. 26 May 2026).',
    status: 'VERIFIED',
  },
  {
    id: 'ibc5-ref-coc-wisdom',
    moduleId: 'ibc5-m5-coc-wisdom',
    citation: 'IBC Sec. 30(4), 31, K. Sashidhar (2019), Essar Steel (2019) & Rainbow Papers (2022)',
    actOrRules: 'IBC, 2016, Sec. 53 Waterfall & Income-tax Act Sec. 79 / 115JB MAT',
    title: '66% CoC Commercial Wisdom, Non-Justiciability, Statutory Dues & Tax Relief',
    summary:
      'Under Sec. 30(4), CoC approves a feasible & viable Resolution Plan with ≥66% voting share. Under K. Sashidhar v. IOB (SC 2019) & CoC of Essar Steel (SC 2019), CoC’s "commercial wisdom" is NON-JUSTICIABLE so long as Sec. 30(2) floors are met! **2026 Amendment (Rainbow Papers Overturned):** The IBC (Amendment) Act, 2026 (eff. 26 May 2026) added an **Explanation to Sec. 3(31)** clarifying that a security interest arises ONLY from an agreement/arrangement, NOT by operation of law — legislatively overturning *State Tax Officer v. Rainbow Papers (2022)*! Govt dues u/s 53(1)(e) are capped at 2 years prior to LCD. Cross-link: Income-tax Act, 1961 / 2025 loss carry-forward & MAT provisions on NCLT-approved resolution plans.',
    effectiveFrom: '26 May 2026',
    sourceVerification:
      'Verified: IBC (Amendment) Act, 2026 (Act No. 6 of 2026, S.O. 2625(E), eff. 26 May 2026) — Sec. 3(31) Explanation.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc5-ref-sec32a-cleanslate',
    moduleId: 'ibc5-m6-sec32a-cleanslate',
    citation: 'IBC Sec. 31(1), Sec. 32A & Ghanashyam Mishra (SC 2021)',
    actOrRules: 'IBC, 2016, PMLA 2002, Co. Act Sec. 240 & Income-tax / GST Laws',
    title: 'Clean Slate Extinguishment, Sec. 32A Immunity & PMLA Asset Protection',
    summary:
      'Under Sec. 31(1), once NCLT approves a Resolution Plan, it binds the CD, employees, members, creditors, Central/State Governments & local authorities. Under Ghanashyam Mishra & Sons v. Edelweiss ARC (SC 2021), ALL pre-CIRP claims (including tax/GST/statutory dues) NOT part of the approved Resolution Plan stand EXTINGUISHED forever ("clean slate")! Under Sec. 32A (inserted w.e.f. 28 Dec 2019), CD liability for prior offences ceases AND NO PMLA/criminal attachment may touch CD assets AFTER approval — provided management/control changes to an UNRELATED Resolution Applicant (not promoter/abetting party!). Crucial distinction: ex-promoters/designated partners who committed/abetted offences REMAIN personally liable & prosecutable! Contrast Co. Act Sec. 240 (winding-up preserves officer liability).',
    effectiveFrom: '28 Dec 2019',
    sourceVerification:
      'Verified against IBC Sec. 31(1), Sec. 32A & Ghanashyam Mishra (SC 2021).',
    status: 'VERIFIED',
  },
];
