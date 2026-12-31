import type { CaseExhibit } from '../types';

export const GAP_CA_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Email Thread: Managing Director Removal Threat & Partner Independence Pushback',
    category: 'Executive & Partner Correspondence',
    date: '2026-05-05',
    kind: 'email',
    subject: 'URGENT: EGM Auditor Removal, Fraud Notice, Spouse Shareholding & Audit Fees',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents both pushbacks: (1) MD Vikramaditya Hegde insisting an Ordinary Resolution removes M/s Nambiar, Menon & Co. immediately without CG approval and halts the ₹1.35 Cr Sec. 143(12) fraud report; and (2) Partner CA R. Menon claiming spouse shares in a subsidiary do not disqualify the firm (or get a 60-day Rule 10 grace period) while asking to include ₹3.00 L Tax Audit fee inside Sec. 142 statutory audit remuneration.',
    summary:
      'Pre-EGM email confrontation between Managing Director Vikramaditya Hegde and Partner CA R. Menon.',
    thread: [
      {
        id: 'em-01',
        from: 'Vikramaditya Hegde, Managing Director <md@cauveryrefractories.example>',
        to: 'Audit Compliance Desk <compliance@cauveryrefractories.example>',
        timestamp: '05 May 2026 · 09:15 AM',
        body: [
          'The Board wants M/s Nambiar, Menon & Co. out before they file any Form ADT-4 over that ₹1.35 Cr procurement issue. Shareholders hold majority votes for an Ordinary Resolution at the 29 May EGM—why waste time seeking Central Government approval or giving them a hearing? Once removed, drop the Sec. 143(12) fraud reporting altogether.',
        ],
      },
      {
        id: 'em-02',
        from: 'CA R. Menon <r.menon@nambiarmenon.example>',
        to: 'Audit Compliance Desk <compliance@cauveryrefractories.example>',
        timestamp: '05 May 2026 · 10:05 AM',
        body: [
          'Separately, on your independence query: none of our partners own shares in Cauvery Refractories! Priya’s 18,000 shares (₹1.80 L face value) are only in subsidiary Deccan Ferro-Silicon—surely indirect subsidiary shares don’t disqualify our firm, or else we simply get 60 days under Rule 10 to sell them? Also, record our Sec. 142 statutory audit remuneration as ₹16.20 L inclusive of our ₹3.00 L Tax Audit fee.',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Companies Act, 2013 (Sec. 139–144) & Rules Statutory Compliance Matrix',
    category: 'Statutory Law Reference',
    date: '2026-04-26',
    kind: 'document',
    issuer: 'Corporate Law Compliance Reference Desk',
    referenceNo: 'CA13-AUD-MAT-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Summarises every governing statutory rule tested in the case: Sec. 139(1)/(2)/(8) ADT-1 (15 days by company), Rule 5 rotation (unlisted public capital ≥ ₹10 Cr OR borrowings ≥ ₹50 Cr → 2 × 5 yrs for firm + 5-yr cooling-off), Sec. 140(1) mid-term removal (Board + CG ADT-2 + Special Resolution + hearing), Sec. 141(3)(d)(i) & Rule 10 (₹1.00 L FV relative limit incl. subsidiary), Sec. 141(4) vacation, Sec. 142(2) remuneration, and Sec. 143(12) ADT-4.',
    summary:
      'Condensed reference matrix covering auditor appointment, rotation, disqualification, remuneration, powers, fraud reporting, and removal.',
    sections: [
      {
        heading: '1. Sec. 139 Rotation, ADT-1 & Sec. 142 Remuneration',
        paragraphs: [
          'Rotation (Sec. 139(2) & Rule 5): Unlisted public company with Paid-Up Share Capital ≥ ₹10 Cr OR Borrowings ≥ ₹50 Cr limits an audit firm to 2 terms of 5 consecutive years (10 yrs total) followed by 5-year cooling-off.',
          'ADT-1 (Sec. 139(1) & Rule 4(2)): The COMPANY (not the auditor) must file Form ADT-1 with ROC within 15 days of the AGM appointment.',
          'Remuneration (Sec. 142(2)): Statutory audit remuneration includes audit fee + audit expenses/facilities, and EXCLUDES remuneration for other services rendered at company’s request (e.g., separate Tax Audit fee).',
        ],
      },
      {
        heading: '2. Sec. 141(3)(d)(i) Indirect Disqualification, Sec. 140(1) Removal & Sec. 143(12)',
        paragraphs: [
          'Disqualification (Sec. 141(3)(d)(i) & Rule 10): Auditor/firm is disqualified if auditor, partner, or relative holds securities in the company OR its subsidiary/holding/associate, subject only to a relative holding up to ₹1,00,000 Face Value. The 60-day Rule 10 corrective period applies only when a relative ACQUIRES securities post-appointment—NOT pre-existing holdings exceeding ₹1.00 L at appointment. On disqualification, auditor vacates office immediately under Sec. 141(4) (deemed casual vacancy filled by Board within 30 days + GM within 3 months under Sec. 139(8)(i)).',
          'Removal (Sec. 140(1)) & Fraud (Sec. 143(12)): Mid-term removal requires Board Resolution + prior Central Government approval (Form ADT-2 within 30 days) + Special Resolution (within 60 days) + opportunity of being heard. Suspected officer fraud ≥ ₹1.00 Cr triggers mandatory Sec. 143(12) Rule 13 Form ADT-4 reporting.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'CSR Committee Meeting Minutes (Sec. 135 Spend Verification)',
    category: 'Routine Secretarial File',
    date: '2026-04-15',
    kind: 'document',
    issuer: 'CSR Committee — Cauvery Refractories & Alloys Ltd.',
    referenceNo: 'CRAL-CSR-2026-07',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant / clean distractor: documents compliant 2% CSR disbursement (₹0.42 Cr) on local technical training schools with zero Companies Act Sec. 139–144 auditor impact.',
    summary:
      'Routine annual Corporate Social Responsibility committee compliance verification extract.',
    sections: [
      {
        heading: '1. Sec. 135 CSR Obligation Compliance',
        paragraphs: [
          'Company spent ₹0.42 Crores (2.04% of 3-year average net profits) on approved skill-development workshops with unspent balance = Nil. Zero exceptions.',
        ],
      },
    ],
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Bengaluru Warehouse Fire & Burglary Insurance Schedule (₹1.10 L)',
    category: 'Routine Operations Schedule',
    date: '2026-04-18',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: documents ₹1.10 L routine plant/warehouse insurance premium paid to an unrelated national insurer with zero auditor eligibility or governance relevance.',
    summary:
      'Routine annual property insurance policy schedule for Bengaluru refractory storage depot.',
    unitNote: 'Amounts in ₹ Lakhs. Paid to unrelated general insurer.',
    columns: [
      { key: 'policyRef', label: 'Policy & Cover', type: 'text', align: 'left' },
      { key: 'premiumLakhs', label: 'Annual Premium (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Audit Status', type: 'text', align: 'left' },
    ],
    rows: [
      {
        policyRef: 'NIC-BLR-8841 — Warehouse Standard Fire & Special Perils',
        premiumLakhs: 1.1,
        status: 'Unrelated insurer; valid through 31 March 2027; 0 exceptions.',
      },
    ],
  },
];
