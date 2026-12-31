import type { CaseExhibit } from '../types';

export const ENT_LOCAL_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stage 1–2 Audit Bridge — Grant UC & Municipal Assets Scope',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Working Paper Bridge (S1–S2 → S3)',
    referenceNo: 'IMC-WP-S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Chains Stage 1’s premature ₹80.00 L Water-Supply UC flag and Stage 2’s ₹3.00 L cash shortage loss (Cash ₹16 → ₹13 L; Surplus ₹35 → ₹32 L before Stage 3) directly into Stage 3’s Grant UC vouching and Municipal Asset Register verification.',
    summary:
      'Stage 1–2 bridge setting exact scope for Water-Supply Grant UC verification and Fixed Asset Register checks.',
    sections: [
      {
        heading: 'Progressive Carry-Over Into Stage 3',
        paragraphs: [
          'Confirmed prior breaches: ₹14.00 L unbanked property tax gap (₹11 L late + ₹3 L missing shortage → Cash ₹16 → ₹13.00 L) + ₹12.00 L Ward-7 split storm-drain orders.',
          'Running Surplus before Stage 3 = ₹35.00 − ₹3.00 = ₹32.00 L. Stage 3 tests: (1) Premature ₹80.00 L Urban Water-Supply UC vs ₹58.00 L actual eligible spend; (2) ₹340.00 L Municipal Infrastructure Asset Register against prior DLFA warnings!',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Urban Water-Supply Grant UC Audit — ₹22.00 L Falsely Certified Utilised!',
    category: 'Grant UC & Fund Diversion',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A: The Council dispatched a "100% utilised" UC for ₹80.00 L on 20 Feb 2026 — yet actual eligible pipeline expenditure is ONLY ₹58.00 L! The missing ₹22.00 L comprises ₹12.00 L sitting idle in a Treasury FD AND ₹10.00 L improperly diverted to pay General Fund Municipal Staff Salaries! Deferring ₹22.00 L drops Income ₹380 → ₹358 L, creates Unspent Tied Grant Liability ₹22.00 L, and lowers Adjusted Surplus to ₹10.00 L!',
    summary:
      'Reconciliation proving ₹22.00 L of the ₹80.00 L Water-Supply Grant UC is overstated (₹12 L idle FD + ₹10 L salary diversion).',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'head', label: 'Grant Utilization Component', type: 'text', align: 'left' },
      { key: 'status', label: 'Eligibility Check', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { head: 'Water-Supply Pipeline & Valve Works (Actual)', status: 'ELIGIBLE (Verified MBs)', amount: 58.0 },
      { head: 'Idle Grant Parked in Municipal Treasury FD', status: 'UNSPENT — Defer to Liability!', amount: 12.0 },
      { head: 'Diverted to General Municipal Staff Salaries', status: 'UNAUTHORIZED DIVERSION!', amount: 10.0 },
      { head: 'CERTIFIED IN FEB 2026 UC (₹80.00 L!)', status: 'OVERSTATED BY ₹22.00 L!', amount: 80.0 },
    ],
    footnote:
      'Accounting Adjustment: Dr. Tied Water-Supply Grant Income ₹22.00 L (₹80 → ₹58 L; Total Income ₹380 → ₹358 L); Cr. Unspent Tied Grant Liability ₹22.00 L! Adjusted Consolidated Surplus = ₹35.00 − ₹3.00 (cash shortage) − ₹22.00 (deferred grant) = ₹10.00 Lakhs!',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Municipal Fixed Asset Register Audit — Untagged Assets & Wrong Fund Tag',
    category: 'Municipal Assets & Inventory',
    date: '2026-04-07',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B: Confirms prior DLFA warning (Stage 1 EX-05) was ignored — ₹18.00 L of donated/built community hall land & park lights remain MISSING from the Fixed Asset Register, and a ₹14.00 L garbage compactor bought from General Funds was wrongly double-tagged to the Water-Supply Grant!',
    summary:
      'Physical vs register audit flagging ₹18.00 L omitted civic assets and a ₹14.00 L mis-tagged garbage compactor.',
    unitNote: 'Amounts in ₹ Lakhs (WDV / nominal memo value).',
    columns: [
      { key: 'asset', label: 'Municipal Asset', type: 'text', align: 'left' },
      { key: 'register', label: 'Asset Register Status', type: 'text', align: 'left' },
      { key: 'action', label: 'Required Audit Action', type: 'text', align: 'left' },
      { key: 'value', label: 'Value (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      { asset: 'Roads, Civic HQ & Water Network', register: 'Recorded & Verified', action: 'Clean (inside ₹340 L PPE)', value: 326.0 },
      { asset: 'Garbage Compactor Truck (General Fund)', register: 'Mis-tagged to Water Grant!', action: 'Re-tag to General Fund', value: 14.0 },
      { asset: 'Donated Community Hall & Park Lights', register: 'OMITTED from Register!', action: 'Tag at nominal/verified value!', value: 18.0 },
      { asset: 'OBSERVATION SUMMARY', register: '₹340 L Booked + ₹18 L Untagged', action: 'Part-II Asset Control Para!', value: 358.0 },
    ],
    footnote:
      'Note: ₹18.00 L donated/omitted assets require valuation/register tagging before updating PPE (book PPE stays ₹340.00 L pending State Engineer valuation per NMAM), and the ₹14.00 L compactor must be re-tagged out of Water-Supply Grant!',
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Treasury Bank & Tied Grant FD Confirmation (SA 505 — ₹199.00 L)',
    category: 'External Confirmation',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'State Treasury / Municipal Lead Bank',
    referenceNo: 'IMC-BNK-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Externally confirms ₹199.00 L total bank/FD balance — proving the ₹12.00 L idle Water-Supply Grant FD truly exists intact while General Fund must restore the ₹10.00 L improperly spent on staff salaries!',
    summary:
      'Bank confirmation verifying ₹199.00 L Treasury deposits, including the ₹12.00 L unspent Water-Supply Grant FD.',
    sections: [
      {
        heading: 'Confirmed Deposit Composition (₹199.00 L)',
        paragraphs: [
          'General Municipal Treasury Current & Savings A/c: ₹187.00 L (includes ₹60.00 L Contractor Retention/EMD).',
          'Water-Supply Grant Tied FD (unspent!): ₹12.00 L — directly proving the Feb 2026 100% UC was false! General Fund owes ₹10.00 L restoration for diverted staff salaries.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'NMAM Grant Utilisation Certificate & Asset Register Rules',
    category: 'Legal & Accounting Reference',
    date: '2025-04-01',
    kind: 'document',
    issuer: 'CAG Municipal Technical Guidance Desk',
    referenceNo: 'NMAM-UC-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms tied grant UCs must certify ONLY actual eligible expenditure, diversion to salaries constitutes unauthorized fund misapplication, and omitted civic assets violate NMAM Asset Register integrity.',
    summary:
      'Guidance on accurate grant Utilisation Certificates, diversion bans, and municipal fixed asset registers.',
    sections: [
      {
        heading: 'Grant UC & Asset Rules',
        paragraphs: [
          '• Utilisation Certificates: UCs MUST reflect ONLY actual eligible paid/accrued project expenditure — certifying idle FDs or salary diversions as "utilised" is a serious false-certification breach!',
          '• Asset Registers: All municipal land, buildings, vehicles & donated assets MUST carry unique asset tags and accurate funding-source codes (General vs Tied Grant).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Ward-3 Street-Light LED Bulb Replacement Invoice (₹0.62 Lakhs — Paid)',
    category: 'Routine Civic Sample',
    date: '2026-02-27',
    kind: 'document',
    issuer: 'Bajaj Electricals Local Dealer — GST Bill',
    referenceNo: 'IMC-SL-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor / clean sample: ₹0.62 L routine LED bulb purchase paid from General Sanitation/Lighting head with signed store inward register.',
    summary: 'Clean invoice for routine replacement of Ward-3 LED street lights.',
    sections: [
      {
        heading: 'Clean Civic Maintenance Bill',
        paragraphs: ['Paid ₹0.62 Lakhs from General Fund; store receipt & ward electrician log matched.'],
      },
    ],
  },
];
