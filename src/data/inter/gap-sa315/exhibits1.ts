import type { CaseExhibit } from '../types';

export const GAP_SA315_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Client Business Description & Management Risk Briefing (FY 2025–26)',
    category: 'Business Understanding',
    date: '2026-04-02',
    kind: 'document',
    issuer: 'Corporate Strategy & Finance Desk — Malabar Spice & Consumer Goods Pvt. Ltd.',
    referenceNo: 'MSCG-BIZ-2026-01',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes baseline SA 315 entity understanding (FMCG packaged spices & tea across Kerala/TN, PE-backed growth pressure) AND records management’s emphatic assertion that all distributor sales are standard non-returnable 30-day credit sales (< 0.5% returns), directly setting up the contradiction uncovered in EX-05.',
    summary:
      'Overview of Malabar Spice’s business model, supplier/customer profile, working-capital bank covenants, and management’s commercial sales narrative.',
    sections: [
      {
        heading: '1. Industry, Ownership & Operations Profile',
        paragraphs: [
          'Malabar Spice & Consumer Goods Pvt. Ltd. processes and packages blended masalas, whole spices, and orthodox tea in Kochi (Kerala) and Coimbatore (Tamil Nadu), selling through 180 regional FMCG stockists across South India.',
          'The Company is 40% owned by a growth-equity fund whose bank term loan requires maintaining Revenue above ₹15,500.00 Lakhs and Profit Before Tax above ₹580.00 Lakhs for FY 2025–26.',
        ],
      },
      {
        heading: '2. Management’s Stated Revenue & Return Policy',
        paragraphs: [
          'During the SA 315 planning interview, VP Sales Raghavendra Menon and CFO Priya Subramanian stated: "All dealer sales are outright 30-day credit sales recognised upon factory gate dispatch. Stockists bear full inventory risk upon signing delivery challans; historical returns are negligible (< 0.5%), and NO special Q4 incentive or buy-back schemes were operated during FY 2025–26."',
        ],
      },
    ],
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Order-to-Cash (OTC) Process Walkthrough Notes & Late-March Billing Exception',
    category: 'Process Walkthrough',
    date: '2026-04-04',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves the hidden risk alongside EX-05: walks the 5-step Order-to-Cash cycle and reveals that Step 2 (automated ERP credit-limit check) and Step 4 (sales-head dispatch override) were bypassed for 4 late-March stockist invoices totalling ₹200.00 Lakhs—flagged as "Zero-Risk Vishu Shelf-Fill" prior to cross-checking EX-05.',
    summary:
      'Step-by-step audit walkthrough of Malabar Spice’s Order-to-Cash process, documenting control design, manual overrides, and March 2026 billing exceptions.',
    unitNote:
      'Walkthrough trace of standard vs bypassed OTC controls across FY 2025–26. Filter by Control Design Status or Stage.',
    columns: [
      { key: 'step', label: 'OTC Step', type: 'text', align: 'left' },
      { key: 'processOwner', label: 'Process Owner', type: 'text', align: 'left' },
      { key: 'controlStatus', label: 'Control Result', type: 'text', align: 'left', filterable: true },
      { key: 'walkthroughNote', label: 'Walkthrough Observation & Exception Detail', type: 'text', align: 'left' },
    ],
    rows: [
      {
        step: '1. Customer Onboarding & Master',
        processOwner: 'Finance Master Desk',
        controlStatus: 'Effective',
        walkthroughNote: 'New stockist GSTIN, FSSAI, and trade references verified cleanly before ERP code creation.',
      },
      {
        step: '2. Credit-Limit & Return Terms Check',
        processOwner: 'ERP Workflow / VP Sales',
        controlStatus: 'Bypassed / Override',
        walkthroughNote:
          'EXCEPTION: Automated ERP credit lock overridden manually by VP Sales admin ID for 4 distributors between 18–29 Mar 2026 (invoices #MSC-941..944 totalling ₹200.00 Lakhs billed, COGS ₹140.00 Lakhs, narration "Vishu Shelf-Fill").',
      },
      {
        step: '3. Warehouse Dispatch & E-Way Bill',
        processOwner: 'Kochi Dispatch Hub',
        controlStatus: 'Observed (Side-Agreement Risk)',
        walkthroughNote:
          'Goods physically left Kochi hub on signed delivery challans, but stockists have made ZERO payments by audit date despite 30-day term claims.',
      },
      {
        step: '4. Automated Billing & GL Posting',
        processOwner: 'Billing Clerk / Tally-ERP',
        controlStatus: 'Control Gap',
        walkthroughNote:
          'Invoices auto-post to Sales (Dr. Debtors / Cr. Revenue) solely on physical challan exit without checking offline Sales-Head side letters or return clauses.',
      },
      {
        step: '5. Collections & Debtors Ageing Review',
        processOwner: 'CFO & Credit Control',
        controlStatus: 'Ineffective',
        walkthroughNote:
          'Trade Receivables jumped from ₹1,620.00 L (44.8 days) to ₹2,480.00 L (56.6 days), yet zero bad-debt/return allowance was reviewed for March stockists.',
      },
    ],
    footnote:
      'Overridden March invoices (#MSC-941..944) total ₹200.00 Lakhs Revenue (COGS ₹140.00 Lakhs; Gross Margin = 30% = ₹60.00 Lakhs). Check EX-05 for scheme terms.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Draft FY 2025–26 Financial Statements & Analytical Ratio Snapshot',
    category: 'Financial Statements',
    date: '2026-04-03',
    kind: 'document',
    issuer: 'Finance Department — Malabar Spice & Consumer Goods Pvt. Ltd.',
    referenceNo: 'MSCG-FS-DRAFT-FY26',
    isKeyEvidence: true,
    evidenceRationale:
      'Supplies baseline figures (Revenue ₹16,000.00 L; Gross Margin 30%; Draft PBT ₹600.00 L; Trade Receivables ₹2,480.00 L up 53.1% YoY vs 21.2% sales growth; Inventory ₹1,840.00 L) and sets 5% Draft PBT Overall Materiality = ₹30.00 Lakhs.',
    summary:
      'Summary Statement of Profit & Loss, Balance Sheet working-capital lines, and analytical ratios comparing FY 2025–26 against prior year audited accounts.',
    sections: [
      {
        heading: '1. Draft Statement of Profit & Loss (FY 2025–26 vs FY 2024–25, in ₹ Lakhs)',
        paragraphs: [
          'Revenue from Operations: ₹16,000.00 Lakhs in FY 2025–26 (+21.21% vs ₹13,200.00 Lakhs in FY 2024–25; includes ₹200.00 Lakhs of March Shelf-Fill billings #MSC-941..944).',
          'Cost of Goods Sold (70%): ₹11,200.00 Lakhs (Gross Profit: ₹4,800.00 Lakhs = 30.00% Gross Margin). Operating Expenses & Finance Costs: ₹4,200.00 Lakhs.',
          'Draft Profit Before Tax (PBT): ₹600.00 Lakhs (just ₹20.00 Lakhs above the ₹580.00 Lakhs bank loan covenant minimum).',
        ],
      },
      {
        heading: '2. Working Capital & Analytical Flags (As at 31 March 2026)',
        paragraphs: [
          'Trade Receivables: ₹2,480.00 Lakhs (up 53.09% from ₹1,620.00 Lakhs PY; Debtor Days rose from 44.8 days to 56.6 days—driven sharply by Q4 distributor balances).',
          'Inventory: ₹1,840.00 Lakhs (up from ₹1,510.00 Lakhs PY; raw spice price volatility and seasonal festive packs require net realisable value testing).',
        ],
      },
      {
        heading: '3. Audit Materiality Reference',
        paragraphs: [
          'Overall Materiality (5% of Draft PBT) = 5% × ₹600.00 Lakhs = ₹30.00 Lakhs; Performance Materiality (75%) = ₹22.50 Lakhs; Clearly Trivial Threshold (5%) = ₹1.50 Lakhs.',
        ],
      },
    ],
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Prior-Year (FY 2024–25) Audit Findings & Management Letter Tracker',
    category: 'Prior-Year Findings',
    date: '2025-07-18',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Documents recurring control weaknesses carried over from FY 2024–25: unresolved shared ERP sales-admin password & manual credit-limit override risk (high ITGC/fraud risk) plus recurring festive packaging obsolescence pressure.',
    summary:
      'Summary of prior-year Management Letter points (SA 265 / SA 315) and current FY 2025–26 remediation verification status.',
    unitNote: 'Tracks whether prior-year internal control and valuation findings remain open.',
    columns: [
      { key: 'pyRef', label: 'PY Ref', type: 'text', align: 'left' },
      { key: 'finding', label: 'Prior-Year Observation', type: 'text', align: 'left' },
      { key: 'status', label: 'FY 2025–26 Status', type: 'text', align: 'left', filterable: true },
      { key: 'impact', label: 'Current-Year Risk Implication', type: 'text', align: 'left' },
    ],
    rows: [
      {
        pyRef: 'PY-01',
        finding: 'Shared "SALES_ADMIN" ERP ID allowing unlogged credit-limit overrides in March.',
        status: 'Unresolved (Still Open)',
        impact: 'Directly enabled #MSC-941..944 manual credit overrides noted in EX-02.',
      },
      {
        pyRef: 'PY-02',
        finding: 'Slow-moving Onam/Diwali spice gift-box inventory (₹18.00 L written down in PY).',
        status: 'Partially Remediated',
        impact: 'Seasonal inventory Valuation (NRV) risk persists across ₹1,840.00 L closing stock.',
      },
      {
        pyRef: 'PY-03',
        finding: 'Missing second signature on supplier bank-account master updates.',
        status: 'Remediated',
        impact: 'Dual-maker-checker workflow enforced in ERP since August 2025; zero exceptions in test.',
      },
    ],
  },
];
