import type { CaseExhibit } from '../types';

export const ENT_SCHOOL_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Stages 1 & 2 Carried-Over Income, Payroll & Surplus Schedule',
    category: 'Carried-Over Evidence',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Senior — Carry-Forward Workpaper (Stages 1–2 → Stage 3)',
    referenceNo: 'NHP-CF-S12-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Carries verified Stage 1–2 balances into Stage 3’s fund-wise verification: Adjusted Fee Income = ₹154.00 L (₹24.00 L advance FY 2026–27 fees deferred), Verified Payroll = ₹102.00 L (₹6.00 L trustee-spouse payout moved to Recoverable from Trustee), ₹4.00 L capitation breach flagged, and Post-Stage-2 Surplus = ₹34.00 L (prior to testing ₹40 L Grants/Donations, ₹35 L Building Fund & ₹52 L Endowment Investments).',
    summary:
      'Carry-over schedule launching fund-wise verification of specific grants, Science Wing Building Fund, and Endowment investments.',
    sections: [
      {
        heading: 'Verified Figures Entering Stage 3',
        paragraphs: [
          '1. Revenue Accounts: Adjusted Fee Income = ₹154.00 L | Draft Grants & Donations = ₹40.00 L (UNVERIFIED) | Verified Payroll = ₹102.00 L | OpEx = ₹46.00 L | Merit Scholarships = ₹12.00 L | Post-S2 Surplus = ₹34.00 L.',
          '2. Balance Sheet Items Added in Stage 2: Advance Fees Liability = ₹24.00 L | Recoverable from Trustee = ₹6.00 L | Capitation Cash Risk Flag = ₹4.00 L.',
          '3. Funds & Investments to Audit Now: Grants/Donations ₹40.00 L · Building Fund ₹35.00 L (vs CWIP ₹20.00 L) · Endowment Corpus ₹52.00 L (vs Investments ₹52.00 L).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'State Education Dept. Digital Lab Grant Sanction Letter & Utilisation (₹12.00 L)',
    category: 'Restricted Grant Verification',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Directorate of School Education — Grant Sanction Order',
    referenceNo: 'NHP-GRT-S3-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3 (Part A — Unspent Specific Grant in Income): Out of ₹40.00 L Draft Grants & Donations Income, ₹28.00 L are unrestricted general donations/interest/grants, plus ₹12.00 L is a SPECIFIC State Digital Physics/Chemistry Lab Grant with a mandatory refund clause if unspent! Verified utilisation invoices inside ₹46.00 L OpEx total ONLY ₹5.00 L → remaining ₹7.00 L unspent restricted grant MUST be removed from Income to Unspent Grant Liability! (Adjusted Unrestricted Grants = ₹33.00 L; Adjusted Total Income = ₹154 + ₹33 = ₹187.00 L; Adjusted Surplus = ₹27.00 L!).',
    summary:
      'Government grant sanction letter restricting ₹12.00 L exclusively to digital science labs with utilisation proofs of ₹5.00 L.',
    sections: [
      {
        heading: '1. Breakdown of Draft Grants & Donations (₹40.00 Lakhs)',
        paragraphs: [
          '• Unrestricted General Donations, Bank Interest & Misc. Receipts: ₹28.00 Lakhs (VALID revenue income).',
          '• Specific State Digital Lab Grant (Ref. EDU/MH/2025/884): ₹12.00 Lakhs — Clause 6 requires spending strictly on Physics/Chemistry digital lab software & consumables; ANY unspent balance is refundable to the State Education Department!',
        ],
      },
      {
        heading: '2. Utilisation Certificate Check',
        paragraphs: [
          'Verified GST invoices for digital lab software/consumables (included inside ₹46.00 L OpEx): ₹5.00 Lakhs ONLY. Unspent Restricted Grant = ₹12.00 − ₹5.00 = ₹7.00 Lakhs → Reclassify out of Income!',
          'Entry: Dr Grants & Donations Income ₹7.00 L / Cr Unspent State Lab Grant Liability ₹7.00 L → Adjusted Grants/Donations Income = ₹33.00 L; Adjusted Total Income = ₹187.00 L; Adjusted Surplus = ₹27.00 L.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Science Wing Building Fund Ledger, Architect Certificates & Escrow Bank (₹35.00 L)',
    category: 'Building Fund Audit',
    date: '2026-04-07',
    kind: 'document',
    issuer: 'School Building Committee & Chartered Architect Certificate',
    referenceNo: 'NHP-BLD-S3-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms Building Fund reconciliation: ₹35.00 L restricted donations collected exclusively for the Science Wing extension. Chartered Architect R.A. bills verify ₹20.00 L genuinely applied to construction (matching Science Wing CWIP = ₹20.00 L!). Remaining unspent restricted balance = ₹35.00 − ₹20.00 = ₹15.00 Lakhs, confirmed 100% intact inside the dedicated Building Fund Escrow Account (part of ₹34.00 L Bank & Cash). Note: Capital spend funded from a dedicated restricted Building Fund is NOT double-counted inside General Income 85% application!',
    summary:
      'Fund-wise audit of Science Wing Building Fund donations, architect progress certificates, and escrow bank confirmation.',
    sections: [
      {
        heading: 'Science Wing Building Fund Reconciliation (31 March 2026)',
        paragraphs: [
          'Total Restricted Building Fund Receipts (verified donor letters specifying "Science Wing Construction"): ₹35.00 Lakhs.',
          'Less: Architect-certified Phase-1 civil & steel construction bills (CWIP asset verified on Balance Sheet): ₹20.00 Lakhs.',
          'Unspent Restricted Building Fund Balance: ₹15.00 Lakhs — confirmed intact in Dedicated Escrow Account (Sahyadri Bank #7742, included within ₹34.00 L total Bank & Cash; General Bank = ₹19.00 L).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Endowment Corpus Fund Investment Register (₹52.00 L) — Sec. 11(5) Breach!',
    category: 'Endowment & Sec. 11(5) Audit',
    date: '2026-04-07',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3 (Part B — Sec. 11(5) & Sec. 13(1)(d) Breach!): Donor letters verify ₹52.00 L permanent Endowment Corpus (₹40 L opening + ₹12 L FY corpus — exempt u/s 11(1)(d) ONLY if invested in Sec. 11(5) approved modes!). Investment Register reveals ₹42.00 L in Scheduled Bank FDs (compliant!), PLUS ₹10.00 L invested in Unlisted Non-Convertible Debentures (NCDs) of *Deshpande Realty Pvt. Ltd.* — a company controlled by Managing Trustee Rajeshwar Deshpande’s brother — violating BOTH Sec. 11(5) AND Sec. 13(1)(d)/(3)!',
    summary:
      'Verification of all ₹52.00 L Endowment Fund investments against Sec. 11(5) permitted modes and Sec. 13(1)(d) related-party restrictions.',
    unitNote: 'Amounts in ₹ Lakhs as at 31 March 2026. Check issuer status & trustee relationship!',
    columns: [
      { key: 'instrument', label: 'Investment Instrument', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'maturity', label: 'Rate / Maturity', type: 'text', align: 'left' },
      { key: 'status', label: 'Sec. 11(5) / 13(1)(d) Status', type: 'text', align: 'left' },
    ],
    rows: [
      { instrument: 'Sahyadri Commercial Bank — Long-Term FD', amount: 30.0, maturity: '7.25% · 2028', status: 'COMPLIANT (Sec. 11(5) Scheduled Bank)' },
      { instrument: 'State Bank of Bharat — Term FD', amount: 12.0, maturity: '7.10% · 2027', status: 'COMPLIANT (Sec. 11(5) Scheduled Bank)' },
      { instrument: 'Deshpande Realty Pvt. Ltd. — Unlisted NCD', amount: 10.0, maturity: '9.50% · 2029', status: 'BREACH: Non-Sec. 11(5) + Trustee’s Brother!' },
    ],
    footnote:
      'Compliant Sec. 11(5) Investments = ₹42.00 L | Non-Compliant Prohibited Investment = ₹10.00 L (Sec. 11(5) + Sec. 13(1)(d)/(3) breach — triggers immediate divestment & exemption risk!).',
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'Trust Fund Accounting, Sec. 11(1)(d), Sec. 11(5) & Sec. 13(1)(d) Guide',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Charitable Trusts Technical Desk',
    referenceNo: 'IT-SCH-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Sets out exact statutory criteria for Stage 3: (1) Unspent refundable specific government grants belong in Liabilities (not Income); (2) Voluntary Endowment Corpus (₹52 L) enjoys Sec. 11(1)(d) exemption ONLY when invested strictly in Sec. 11(5) specified modes (Scheduled Bank FDs, Govt. securities, etc.); (3) Parking ₹10.00 L in a trustee-brother’s private company NCD breaches BOTH Sec. 11(5) and Sec. 13(1)(d).',
    summary:
      'Technical summary of restricted grant deferral, Building Fund tracking, Sec. 11(5) modes, and Sec. 13(1)(d) consequences.',
    sections: [
      {
        heading: '1. Specific Grants & Building Fund Tracking',
        paragraphs: [
          'Where a government grant carries a refund obligation if unspent, only the utilised portion (₹5.00 L) is recognised; unspent ₹7.00 L sits as a Current Liability. Restricted Building Fund capital spend (₹20.00 L CWIP) stays inside the dedicated fund balance (₹15.00 L escrow remaining).',
        ],
      },
      {
        heading: '2. Sec. 11(5) Investments & Sec. 13(1)(d) Specified-Person Breach',
        paragraphs: [
          'Unlisted NCDs of a private realty company owned by a trustee’s brother are strictly prohibited under BOTH Sec. 11(5) and Sec. 13(1)(d)/(3) — exposing the Trust to 30% special-rate tax u/s 115BBI / MMR or denial of exemption on violative income/investment. Immediate redemption & Form 10B/10BB disclosure required!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'School Campus Electricity Utility Bill — March 2026 (₹1.12 Lakhs)',
    category: 'Routine Utility Expense',
    date: '2026-03-30',
    kind: 'document',
    issuer: 'MSEDCL Institutional Tariff Meter',
    referenceNo: 'NHP-UTIL-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹1.12 L commercial electricity bill paid cleanly via general bank account (already inside ₹46.00 L OpEx) with zero restricted-fund or investment breach.',
    summary: 'March 2026 institutional electricity bill receipt.',
    sections: [
      {
        heading: 'Clean Utility Verification',
        paragraphs: [
          'Monthly campus power bill of ₹1.12 Lakhs paid digitally via NEFT on 30 March 2026 (dual-approved; inside ₹46.00 L OpEx). Zero grant or fund issue.',
        ],
      },
    ],
  },
];
