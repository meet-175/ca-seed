import type { CaseExhibit } from '../types';

export const ENT_SOCIETY_S3_EXHIBITS: CaseExhibit[] = [
  {
    id: 's3-ex-01',
    code: 'EX-01',
    title: 'Carried-Over Stages 1–2 Bridge — True Restricted Fund (₹44.00 L) Mandate',
    category: 'Prior Stage Carry-Over',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Team — Progressive Working Paper (S1–S2 → S3)',
    referenceNo: 'NCL-WP-S1S2-S3',
    isKeyEvidence: true,
    evidenceRationale:
      'Direct progressive link from Stage 2: reclassifying the ₹8.00 L unspent Phase-2 Archive Grant pushed True Restricted Fund from ₹36.00 L → ₹44.00 L, directly enlarging Stage 3’s FD earmarking check under Bye-Law 16!',
    summary:
      'Summary of Stages 1–2 findings carrying into Restricted Fund FD earmarking and PPE verification.',
    sections: [
      {
        heading: 'Progressive Evidence Impact',
        paragraphs: [
          'From Stage 2: ₹14.50 L expenses lacked valid Committee approval (retained in I&E Exp pending AGM ratification). ₹8.00 L unspent Phase-2 Archive Grant moved to Restricted Fund (₹36.00 L → ₹44.00 L); Revised Income = ₹142.00 L; Post-S2 Surplus = ₹22.00 L.',
          'Stage 3 scope: (1) Compare True Restricted Fund (₹44.00 L) vs earmarked FDs (₹26.00 L); (2) Perform annual physical verification of PPE (₹92.00 L) under Bye-Law 21.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-02',
    code: 'EX-02',
    title: 'Restricted Archive Digitisation Fund vs Earmarked Bank FDs Bridge',
    category: 'Restricted Funds (Bye-Law 16)',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3A (₹18.00 L Restricted Fund Diversion / Shortfall!): True Restricted Archive Digitisation Fund = ₹44.00 L (₹36.00 L opening/books + ₹8.00 L Phase-2 grant deferred in Stage 2). Actual ring-fenced Bank FDs = ONLY ₹26.00 L! Shortfall = ₹18.00 Lakhs diverted into general cash/festival spending — breaching Bye-Law 16 AND the State Grant condition!',
    summary:
      'Reconciliation comparing the ₹44.00 L True Restricted Archive Fund against ring-fenced bank FDs (₹26.00 L).',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'line', label: 'Restricted Fund Item', type: 'text', align: 'left' },
      { key: 'amount', label: 'Amount (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Audit Verification', type: 'text', align: 'left' },
    ],
    rows: [
      { line: 'Restricted Archive Fund (Per Draft TB)', amount: 36.0, status: 'Phase-1 unspent balance' },
      { line: 'Add: Phase-2 State Grant Deferred (Stage 2)', amount: 8.0, status: 'Reclassified from Revenue!' },
      { line: 'TRUE RESTRICTED ARCHIVE FUND (31 Mar 2026)', amount: 44.0, status: 'Must be ring-fenced in FDs' },
      { line: 'Less: Earmarked Restricted Bank FDs Verified', amount: -26.0, status: 'Bank confirmations attached' },
      { line: 'UN-EARMARKED / DIVERTED SHORTFALL', amount: 18.0, status: 'BREACH: Bye-Law 16 & Grant!' },
    ],
    footnote:
      'Note: General Bank & Cash holds ₹28.00 L — so the Society HAS liquidity to immediately move ₹18.00 L back into a dedicated Restricted Fund FD to cure the Bye-Law 16 breach!',
  },
  {
    id: 's3-ex-03',
    code: 'EX-03',
    title: 'Annual Physical PPE Verification Memo — Missing Sound Board (₹3.00 L)',
    category: 'Fixed Assets (Bye-Law 21)',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Audit Physical Verification Team & Caretaker',
    referenceNo: 'NCL-PPE-S3-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Hidden Issue 3B (₹3.00 L Unrecorded Missing/Damaged Asset!): During annual Bye-Law 21 verification of PPE (₹92.00 L net), one portable Yamaha Digital Sound Board (#EQ-04, book WDV ₹3.00 L) is MISSING after the Heritage Festival — caretaker reports it burnt out & was thrown away without Committee disposal approval or insurance claim! Write off ₹3.00 L (PPE ₹92 → ₹89 L; Exp ₹120 → ₹123 L; Adjusted Surplus ₹22 → ₹19.00 L)!',
    summary:
      'Physical verification report exposing a missing ₹3.00 L sound board disposed without Bye-Law 21 Committee approval.',
    sections: [
      {
        heading: 'Physical Asset Exception (#EQ-04 — Stage Equipment)',
        paragraphs: [
          'Item: Digital Acoustic Sound Board #EQ-04 (net book WDV ₹3.00 Lakhs inside ₹92.00 L Hall/Library/Stage PPE).',
          'Observation: Unit NOT found in auditorium or store. Caretaker stated it suffered water/power damage during the Heritage Festival and was scrapped informally — ZERO Committee disposal resolution (Bye-Law 21 breach!), ZERO police/insurance claim filed, ZERO P&L write-off entry!',
          'Required Adjustment: Dr Loss on Asset Disposal/Write-Off ₹3.00 L (Exp ₹120 → ₹123.00 L; Adjusted Surplus ₹22 → ₹19.00 L) / Cr PPE ₹3.00 L (₹92 → ₹89.00 L).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-04',
    code: 'EX-04',
    title: 'Library Catalogue & Book Stock Verification Summary (Clean)',
    category: 'Library Verification',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'Chief Librarian — Annual Accession Check',
    referenceNo: 'NCL-LIB-S3-04',
    isKeyEvidence: false,
    evidenceRationale:
      'Clean comparator: confirms physical library book count (28,450 volumes) reconciles with Accession Register with < 0.2% normal shelf wear — no discrepancy.',
    summary: 'Clean annual physical reconciliation of 28,450 library books.',
    sections: [
      {
        heading: 'Clean Book Verification',
        paragraphs: [
          'Physical shelf count of 28,450 catalogued books matches the Accession Register within negligible normal library wear (0.18%).',
        ],
      },
    ],
  },
  {
    id: 's3-ex-05',
    code: 'EX-05',
    title: 'Bye-Law 16/21, SA 501 & AS 10 Fixed Asset Reference',
    category: 'Standards & Law Reference',
    date: '2026-04-01',
    kind: 'document',
    issuer: 'ICAI Non-Profit Audit Technical Desk',
    referenceNo: 'SOC-LAW-S3-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Supports both Stage 3 adjustments: (1) Under Bye-Law 16 & grant conditions, un-earmarked restricted funds (₹18 L shortfall) must be replenished promptly into dedicated FDs; (2) Under Bye-Law 21 & AS 10, missing/scrapped PPE (₹3.00 L) cannot stay capitalised — write off immediately and investigate control lapse!',
    summary:
      'Technical memo covering ring-fenced restricted funds, PPE derecognition, and disposal governance.',
    sections: [
      {
        heading: 'Fund Ring-Fencing & PPE Derecognition',
        paragraphs: [
          '• Restricted Funds (Bye-Law 16 / NPO Guide): Dedicated funds must be matched by earmarked cash/FDs. Any shortfall indicates unauthorised temporary diversion into general operations.',
          '• Missing/Scrapped PPE (AS 10 & Bye-Law 21): Derecognise non-existent assets immediately at WDV (₹3.00 L) and report lack of Committee disposal approval & insurance claim review.',
        ],
      },
    ],
  },
  {
    id: 's3-ex-06',
    code: 'EX-06',
    title: 'Brass Trophy Polishing Invoice (₹0.09 Lakhs)',
    category: 'Routine Event Care',
    date: '2026-03-08',
    kind: 'document',
    issuer: 'Kala Metal Works — Invoice',
    referenceNo: 'NCL-HK-06',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: clean ₹0.09 L invoice signed by Secretary (within ₹0.50 L cap) — unrelated to restricted funds or missing PPE.',
    summary: 'Clean invoice for polishing stage trophies before the festival.',
    sections: [
      {
        heading: 'Clean Minor Expense',
        paragraphs: [
          'Tax invoice for ₹0.09 Lakhs paid digitally via NEFT.',
        ],
      },
    ],
  },
];
