import type { CaseExhibit } from '../types';

export const ENT_SOLE_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Stages 1 & 2 Carried-Over Workpaper — Sales, Personal Drawings & Loan Red Flag',
    category: 'Carried-Over Evidence',
    date: '2026-04-07',
    kind: 'document',
    issuer: 'Audit Senior — Carry-Forward Workpaper (Stages 1–2 → Stage 3)',
    referenceNo: 'KSF-CF-S12-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Brings Stages 1–2 verified balances into Stage 3: Turnover = ₹208.00 L (16.83% cash → mandatory Sec. 44AB), Pre-Stage-3 Profit = ₹56.60 L, Cumulative Drawings = ₹49.60 L (Booked ₹12.00 + Co-op personal ₹25.00 + Personal OpEx ₹9.00 + Personal Int ₹3.60), Ratnagiri Co-op Bank = ₹3.00 L, and the red flag to audit Unsecured Loans (₹22.00 L) triggered by ₹2.40 L Apex Home Finance interest.',
    summary:
      'Consolidated Stage 1–2 carry-over schedule launching physical stock, debtor confirmations, and mixed-loan verification.',
    sections: [
      {
        heading: 'Verified Figures Entering Stage 3',
        paragraphs: [
          '1. Turnover = ₹208.00 L (Cash % = 16.83% > 5%) | Pre-Stage-3 Profit = ₹56.60 L | Legitimate OpEx = ₹37.00 L | Business Interest = ₹2.40 L.',
          '2. Cash & Bank Assets: Sahyadri Bank ₹14.00 L + Ratnagiri Co-op Bank ₹3.00 L + Cash-in-Hand ₹6.00 L = ₹23.00 L. PPE = ₹36.00 L.',
          '3. Cumulative Drawings So Far: ₹12.00 L (booked) + ₹25.00 L (Co-op cash sales spent personally) + ₹9.00 L (OpEx) + ₹3.60 L (Interest) = ₹49.60 L.',
          '4. Unverified Stage 3 Balances: Closing Stock ₹42.00 L · Trade Debtors ₹26.00 L · Unsecured Loans ₹22.00 L (red flag from Stage 2 EX-04!).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Physical Inventory Count & FSSAI Expiry Inspection Sheet (31 March 2026)',
    category: 'Inventory Verification (SA 501)',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'Audit Team Physical Count — Ratnagiri Warehouse & Retail Backroom',
    referenceNo: 'KSF-INV-S3-02',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves ₹6.00 L overstatement in Closing Stock (SA 501): Book Stock = ₹42.00 L, but physical count reveals ₹6.00 L of damp, mould-affected & past-FSSAI-expiry masala stock with NIL Net Realisable Value (NRV = ₹0.00). Verified Closing Stock = ₹36.00 L → COGS rises from ₹112.00 L to ₹118.00 L → Adjusted FY 2025–26 Net Profit drops from ₹56.60 L to ₹50.60 Lakhs!',
    summary:
      'Joint physical stock count sheet identifying damaged and expired spice batches requiring immediate write-down to NIL NRV.',
    sections: [
      {
        heading: 'Closing Stock Count Reconciliation (₹42.00 L → ₹36.00 L)',
        paragraphs: [
          'Sound, saleable whole spices & sealed retail pouches (lower of cost or NRV verified): ₹36.00 Lakhs.',
          'Batch EX-2024-09 (Monsoon-damp chilli/turmeric & expired garam masala packs past FSSAI shelf-life; mandatory destruction order): Book Cost = ₹6.00 Lakhs | Estimated NRV = ₹0.00 Lakhs.',
          'Adjustment Required: Write down Closing Stock by ₹6.00 L (Dr COGS ₹6.00 L / Cr Closing Stock ₹6.00 L) → Adjusted COGS = ₹118.00 L; Adjusted Net Profit = ₹56.60 L − ₹6.00 L = ₹50.60 Lakhs.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Trade Debtors External Confirmation & Ageing Extract (SA 505 — ₹26.00 L)',
    category: 'Receivables Confirmation',
    date: '2026-04-07',
    kind: 'document',
    issuer: 'SA 505 Direct Customer Confirmations',
    referenceNo: 'KSF-DEB-S3-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves ₹5.00 L disguised personal loan inside Trade Debtors: Out of ₹26.00 L Trade Debtors, ₹21.00 L are genuine, confirmed supermarket/hotel buyers (0–60 days). The remaining ₹5.00 L billed as "Gokhale Spice Mart" (> 360 days) has ZERO sales invoices or e-way bills — Mr. Kulkarni’s brother-in-law Suresh Gokhale confirms in writing it was a PERSONAL interest-free family advance! Reclassify ₹5.00 L to Proprietor’s Drawings → True Debtors = ₹21.00 L; Total Verified Drawings = ₹49.60 + ₹5.00 = ₹54.60 Lakhs!',
    summary:
      'Direct balance confirmations distinguishing ₹21.00 L genuine debtors from a ₹5.00 L personal family loan to the proprietor’s brother-in-law.',
    sections: [
      {
        heading: 'External Confirmation Results (₹26.00 Lakhs)',
        paragraphs: [
          '• 14 Supermarket & Hotel Buyers (Coastal Mart, Ratnagiri Kitchen, Sahyadri Caterers, etc.): ₹21.00 Lakhs — 100% confirmed, genuine sales.',
          '• "Gokhale Spice Mart" (₹5.00 Lakhs, > 360 days): Zero sales invoices, zero GST e-way bills! Written reply from Mr. Suresh Gokhale (brother-in-law): "Vikram lent me ₹5.00 L personally for my daughter’s wedding — I never bought any spices."',
          'Adjustment Required: Dr Proprietor’s Drawings ₹5.00 L / Cr Trade Debtors ₹5.00 L → Verified Trade Debtors = ₹21.00 L; Total Verified Drawings = ₹49.60 L + ₹5.00 L = ₹54.60 Lakhs.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Unsecured Loans File Inspection (₹22.00 L) — Mixed Personal Loans Twist!',
    category: 'Loan Verification & Sec. 269SS',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3 (Core Mixed-Loans Twist): Following Stage 2’s EX-04 interest clue, auditing the ₹22.00 L Unsecured Loans ledger reveals ONLY ₹7.00 L is genuine business debt (Kaveri NBFC working-capital line). The remaining ₹15.00 L are PERSONAL loans routed through the business bank account to fund private needs: ₹10.00 L Apex Home Finance residential flat top-up + ₹5.00 L CASH loan from Uncle Prakash Kulkarni (violating Income-tax Act Sec. 269SS ≥ ₹20,000!). Remove ₹15.00 L personal liabilities from Business Balance Sheet (Dr Unsecured Loans ₹15.00 L / Cr Proprietor’s Capital ₹15.00 L)!',
    summary:
      'Sanction letters and lender confirmations splitting ₹22.00 L Unsecured Loans into genuine business debt vs personal flat & cash loans.',
    unitNote: 'Amounts in ₹ Lakhs as at 31 March 2026.',
    columns: [
      { key: 'lender', label: 'Lender Name & Facility', type: 'text', align: 'left' },
      { key: 'amount', label: 'Book Balance (₹ L)', type: 'currency', align: 'right' },
      { key: 'mode', label: 'Disbursal Mode', type: 'text', align: 'left' },
      { key: 'classification', label: 'Audit Classification', type: 'text', align: 'left' },
    ],
    rows: [
      { lender: 'Kaveri NBFC (Shop WC Facility)', amount: 7.0, mode: 'NEFT to Sahyadri Bank', classification: 'GENUINE BUSINESS LOAN (Retain)' },
      { lender: 'Apex Home Finance (Flat Top-Up)', amount: 10.0, mode: 'Routed via Business A/c', classification: 'PERSONAL LOAN (Remove to Capital)' },
      { lender: 'Uncle Prakash Kulkarni (Cash Loan)', amount: 5.0, mode: 'CASH (₹5,00,000 lump sum!)', classification: 'PERSONAL + SEC. 269SS FLAG' },
    ],
    footnote:
      'Verified Business Unsecured Loans = ₹7.00 L (Total Business Liabilities = Secured ₹24.00 + Unsec ₹7.00 + Creditors ₹16.00 = ₹47.00 L). Reclassified Personal Loans = ₹15.00 L → Capital Offset (+₹15.00 L → Adjusted Capital ₹69.00 L; Assets ₹116.00 L).',
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'SA 501 (Inventory), SA 505 & Sec. 269SS / Form 3CD Clause 31 Guide',
    category: 'Legal & Tax Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Assurance & Tax Audit Technical Desk',
    referenceNo: 'IT-SOLE-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Sets out exact statutory requirements for Stage 3: expired stock must be written down to NRV (SA 501 / AS 2), personal family loans cannot remain inside Trade Debtors or Business Unsecured Loans, and accepting ₹5.00 L cash loan from Uncle Prakash violates Sec. 269SS (limit ₹20,000) — mandatory disclosure in Form 3CD Clause 31.',
    summary:
      'Reference note covering inventory NRV write-downs, personal loan segregation, and Sec. 269SS cash-loan tax audit reporting.',
    sections: [
      {
        heading: '1. Inventory (SA 501 / AS 2) & Balance Sheet Segregation',
        paragraphs: [
          'Damaged or expired food stock past FSSAI shelf-life carries NIL NRV and MUST be written down immediately. Personal advances disguised as debtors belong in Drawings; personal loan liabilities routed through business funds must be removed from business liabilities against Proprietor’s Capital.',
        ],
      },
      {
        heading: '2. Income-tax Act Sec. 269SS Cash-Loan Prohibition',
        paragraphs: [
          'No person shall accept a loan or deposit of ₹20,000 or more otherwise than by account-payee cheque/draft/ECS. The ₹5.00 L cash loan from Uncle Prakash Kulkarni breaches Sec. 269SS — attracting penalty exposure u/s 271D (100% of cash loan!) and mandatory reporting in Form 3CD Clause 31.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Ratnagiri Retail Shop Electricity Utility Bill (₹0.29 Lakhs)',
    category: 'Routine Utility Record',
    date: '2026-03-31',
    kind: 'document',
    issuer: 'MSEDCL Retail Meter — Ratnagiri Shop',
    referenceNo: 'KSF-UTIL-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: confirms ₹0.29 L retail shop electricity charge (commercial meter, paid digitally via Sahyadri Bank, inside ₹37.00 L legitimate OpEx). Zero inventory, debtor, or loan issue.',
    summary: 'March 2026 commercial electricity bill and payment receipt.',
    sections: [
      {
        heading: 'Clean Utility Verification',
        paragraphs: [
          'Commercial shop meter bill of ₹29,000 (₹0.29 Lakhs) paid digitally from Sahyadri Commercial Bank on 28 March 2026. Clean business utility.',
        ],
      },
    ],
  },
];
