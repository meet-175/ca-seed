import type { CaseExhibit } from '../types';

export const GAP_SA315_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Undisclosed Q4 "Zero-Risk Vishu Shelf-Fill" Sales Scheme Circular (#MSCG-Q4-2026)',
    category: 'Undisclosed Revenue Scheme',
    date: '2026-02-14',
    kind: 'document',
    issuer: 'Regional Sales Desk (Kochi) — Malabar Spice & Consumer Goods Pvt. Ltd.',
    referenceNo: 'MSCG-Q4-SCHEME-2026',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the central hidden twist alongside EX-02: directly refutes management’s EX-01 "outright non-returnable sales" claim by showing ₹200.00 Lakhs of March 2026 billings (#MSC-941..944; COGS ₹140.00 L; Gross Profit ₹60.00 L) carry an unconditional 100% 90-day return & pay-on-sell-through right with zero sell-through by 31 March.',
    summary:
      'Internal distributor circular uncovered in Kochi regional sales files detailing special Q4 shelf-fill commercial terms omitted from management’s planning briefing.',
    sections: [
      {
        heading: '1. Circular Terms — "Zero-Risk Monsoon/Vishu Shelf-Fill Scheme"',
        paragraphs: [
          'Issued on 14 February 2026 by VP Sales Raghavendra Menon to four Tier-1 South India stockists (Malabar Supermart, Kovai Grocers, Cochin Trade Hub, and Thrissur Spice Mart), marked "DO NOT CIRCULATE TO STATUTORY AUDITORS / KEEP IN OFFLINE TRACKER".',
          'Commercial Terms: "Stockists accepting Q4 promotional bulk dispatches between 15 Feb and 31 Mar 2026 are billed on standard 30-day invoice templates (#MSC-941..944), BUT enjoy an unconditional 100% right to return ANY unsold stock within 90 days (up to 28 June 2026) at full credit-note value. Payment is strictly conditional upon secondary retail sell-through."',
        ],
      },
      {
        heading: '2. March 2026 Scheme Volume & Sell-Through Status (31 March 2026)',
        paragraphs: [
          'Total Scheme Dispatches Billed in March 2026 (#MSC-941..944): ₹200.00 Lakhs Revenue (Standard 70% COGS = ₹140.00 Lakhs; Gross Profit / PBT contribution = ₹60.00 Lakhs—2.00× Overall Materiality of ₹30.00 Lakhs).',
          'Secondary Retail Sell-Through Verified as at 31 March 2026: ₹0.00 (all ₹200.00 Lakhs remained sitting unopened in distributor godowns on 31 March because Vishu retail promotion starts 10 April 2026). Without this ₹60.00 L margin, Draft PBT drops from ₹600.00 L to ₹540.00 L—breaching the ₹580.00 L bank covenant!',
        ],
      },
    ],
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'IT Environment & Application Controls Assessment Note',
    category: 'IT Environment & Controls',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'IT Audit Desk — Deshmukh, Kulkarni & Associates',
    referenceNo: 'DK-ITGC-SA315-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Explains why management’s Order-to-Cash controls cannot be relied upon under SA 315 / SA 330: generic shared "SALES_ADMIN" login, unlogged credit-limit overrides, and manual Excel management of Q4 scheme return obligations outside the ERP.',
    summary:
      'SA 315 understanding of Malabar Spice’s ERP application workflow, IT general controls (ITGCs), and spreadsheet-based side agreements.',
    sections: [
      {
        heading: '1. ERP Billing Architecture & Access Control Weaknesses',
        paragraphs: [
          'Malabar Spice runs a customised TallyPrime-to-WMS billing bridge. Whenever a warehouse e-way bill is generated, the ERP auto-posts Dr. Trade Receivables / Cr. Revenue without reading side letters or return agreements.',
          'Shared User ID Vulnerability (Open from PY-01, EX-04): Four regional sales executives share the generic "SALES_ADMIN" password that carries privilege to disable automated credit-limit blocks without audit-trail logging or CFO second-factor approval.',
        ],
      },
      {
        heading: '2. Off-System Excel Scheme Tracker (End-User Computing Risk)',
        paragraphs: [
          'All commercial credit-note entitlements and 90-day return guarantees under #MSCG-Q4-2026 (EX-05) are tracked exclusively in a password-protected local Excel workbook on VP Sales’ laptop, completely invisible to Finance’s automated billing and provision modules.',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Routine Spice-Mill Power & Solar Captive Generation Log (FY 2025–26)',
    category: 'Routine Operations (Clean)',
    date: '2026-03-31',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant clean utility schedule: Coimbatore grinder electricity bills and rooftop solar rebates reconcile to ₹3.40 Lakhs (March closing) cleanly against KSEB/TANGEDCO meter readings with zero assertion risk.',
    summary:
      'Monthly plant electricity consumption and solar net-metering rebate summary for Kochi and Coimbatore spice mills.',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'plant', label: 'Grinding Unit', type: 'text', align: 'left' },
      { key: 'unitsKwh', label: 'Net Units (kWh)', type: 'number', align: 'right' },
      { key: 'costLakhs', label: 'Mar Cost (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Audit Verification', type: 'text', align: 'left' },
    ],
    rows: [
      { plant: 'Kochi Spice & Tea Blending Unit', unitsKwh: 21400, costLakhs: 1.95, status: 'Agreed to KSEB bill' },
      { plant: 'Coimbatore Chilli Mill', unitsKwh: 16200, costLakhs: 1.45, status: 'Agreed to TANGEDCO bill' },
    ],
    footnote: 'Total March utility expense = ₹3.40 Lakhs; fully accrued and verified cleanly.',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Annual FSSAI Licence Renewal & Warehouse Pest-Control AMC Invoice',
    category: 'Routine Admin (Immaterial)',
    date: '2026-03-10',
    kind: 'document',
    issuer: 'Quality Assurance Desk — Malabar Spice & Consumer Goods Pvt. Ltd.',
    referenceNo: 'MSCG-QA-2026-08',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: valid annual FSSAI renewal & fumigation AMC totalling ₹0.75 Lakhs (below Clearly Trivial Threshold ₹1.50 L) with zero non-compliance or assertion risk.',
    summary:
      'Routine food-safety certification renewal receipt and quarterly warehouse fumigation maintenance bill.',
    sections: [
      {
        heading: 'FSSAI & Fumigation Renewal Summary (#MSCG-QA-2026-08)',
        paragraphs: [
          'Annual FSSAI food-business licence renewal (valid through March 2027) and Kochi godown rodent/pest-control AMC: ₹0.75 Lakhs total (below Clearly Trivial Threshold of ₹1.50 Lakhs), verified against valid receipts with zero compliance exceptions.',
        ],
      },
    ],
  },
];
