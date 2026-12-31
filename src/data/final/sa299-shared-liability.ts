import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SA 299 (Revised) — The Joint Standoff
 * Case ID: sa299-shared-liability | ClientId: ca-final-sa299 | Route: /audit-lab/ca-final-sa299
 *
 * Designed for 30-40 minutes of realistic CA Final statutory audit work.
 * All entities, banks, counterparties, and personnel are strictly fictional.
 * Uncertain exact paragraph numbers and statutory procedural timelines are marked "VERIFY".
 */
export const SA299_SHARED_LIABILITY_CASE: FinalCaseDefinition = {
  id: 'sa299-shared-liability',
  clientId: 'ca-final-sa299',
  caseCode: 'FINAL-A2 · SA 299 (Revised) Joint Audit',
  title: 'SA 299 — The Joint Standoff',
  subtitle:
    'Division Allocation, Cross-Boundary Fraud, Common-Area Liability & Separate Audit Reporting',
  auditType: 'Joint Audit of Financial Statements — SA 299 (Revised)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },
  briefing: {
    clientName: 'Bharat Steel Ltd.',
    entityProfile: 'Listed Integrated Steel Manufacturer (Ind AS · Schedule III)',
    roleTitle: 'Engagement Manager — Deshmukh & Associates (Joint Auditor)',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'SA 299 (Revised) — Joint Audit of Financial Statements',
      'SA 705 (Revised) — Modifications to the Opinion',
      'SA 706 (Revised) — Emphasis of Matter & Other Matter Paragraphs',
      'SA 240 — Auditor’s Responsibilities Relating to Fraud',
      'SA 260 (Revised) — Communication with Those Charged with Governance',
      'SA 320 & SA 450 — Materiality & Evaluation of Misstatements',
      'Companies Act, 2013 — Sec. 143(12) & Schedule III',
      'Ind AS 115, Ind AS 109 / Ind AS 37 & Ind AS 24',
    ],
    background: [
      'Bharat Steel Ltd. has appointed two joint statutory auditors for FY 2025–26 at a combined audit fee of ₹2.00 Crore (split ₹1.00 Crore each): your firm, Deshmukh & Associates (Lead Partner: Engagement Partner Siddharth Deshmukh), and co-auditor Agarwal & Co. (Lead Partner: Engagement Partner Rajesh Agarwal).',
      'Operations span four geographical divisions generating ₹1,480.00 Crore of draft revenue and ₹160.00 Crore of draft Profit Before Tax (PBT): North Division (massive steel inventory & smelting), South Division (highly automated ERP coil sales), East Division (complex related-party & export sales), and West Division (standard cash, treasury & retail).',
      'At planning, Agarwal & Co. proposed an aggressive work split leaving disproportionate high-risk load on your firm. Now, during year-end finalization in April 2026, your North Division fieldwork has turned up troubling discrepancies crossing into South Division—and management is pressing both firms to sign off before the 28 April Board meeting.',
    ],
    objectives: [
      'Inspect all exhibits in the Exhibit Room carefully, reconcile figures across divisions and Head Office schedules, flag material audit evidence, and keep private working notes.',
      'Determine planning materiality and evaluate the risk-and-competence division allocation required in a formal Joint Audit Plan.',
      'Select substantive test samples, verify discrepancies, quantify financial impacts within tolerance, and record structured Condition / Criteria / Effect audit findings.',
      'Handle two rounds of management and co-auditor pushback during Confrontation, then draft your audit reporting extract under SA 299 (Revised) and SA 706 (Revised).',
    ],
    financialSnapshot: [
      {
        label: 'Draft Total Revenue',
        value: '₹1,480.00 Cr',
        sublabel: 'North 310 · South 520 · East 490 · West 160',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹160.00 Cr',
        sublabel: 'Benchmark basis for SA 320 materiality',
      },
      {
        label: 'Recorded Borrowings',
        value: '₹650.00 Cr',
        sublabel: 'Term Loan 320 · CC 145 · NCDs 185',
      },
      {
        label: 'Joint Audit Fee',
        value: '₹2.00 Cr',
        sublabel: '₹1.00 Cr each · Deshmukh & Agarwal',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Siddharth Deshmukh): Do not review exhibits in isolation. Cross-check division schedules against Head Office confirmations and the signed Joint Audit Plan before finalizing our legal exposure and reporting format.',
  },
  exhibits: [
    {
      id: 'ex-01-allocation-dossier',
      kind: 'document',
      code: 'EX-01',
      title: 'Division Risk Profile, Firm Competence & Initial Allocation Proposal',
      category: 'Work Allocation',
      date: '12 May 2025',
      issuer: 'Pre-Planning Coordination File — Deshmukh & Associates / Agarwal & Co.',
      referenceNo: 'BSL/JA/2025-26/ALLOC-01',
      summary:
        'Profiles all four divisions (total revenue ₹1,480.00 Cr), compares both audit firms’ specialist teams, and records Agarwal & Co.’s initial lopsided split proposal.',
      isKeyEvidence: true,
      evidenceRationale:
        'Key evidence establishing division risk ratings, firm competence matrices, and why Agarwal & Co.’s initial allocation proposal violated balanced risk-and-competence division under SA 299 (Revised).',
      sections: [
        {
          heading: '1. Bharat Steel Ltd. — Four Operating Divisions (FY 2025–26 Draft Revenue)',
          paragraphs: [
            'North Division (₹310.00 Cr revenue · High Risk): Primary steel smelting plant and massive raw billet / scrap inventory yards valued at ₹248.00 Cr. Requires physical stock observation, weighbridge reconciliation, and Ind AS 2 valuation specialists.',
            'South Division (₹520.00 Cr revenue · Medium-High Risk): Highly automated ERP coil rolling and institutional billing hub processing 14,000+ invoices annually. Requires ITGC, ERP automated controls, and CAATs testing competence.',
            'East Division (₹490.00 Cr revenue · High Risk): Complex related-party domestic transfers, merchant export incentives, and multi-tier distributor rebates. Requires specialist related-party (Ind AS 24) and complex revenue recognition expertise.',
            'West Division (₹160.00 Cr revenue · Low Risk): Standard cash & bank collections, fixed deposit treasury desk, and routine retail branch sales.',
          ],
        },
        {
          heading: '2. Joint Audit Firm Competence Profiles & Fee Split (₹2.00 Cr Total)',
          paragraphs: [
            'Deshmukh & Associates (Fee ₹1.00 Cr): Deep sector competence in heavy-industry physical inventory valuation (North) and corporate treasury/cash confirmations (West), supported by a statutory assurance team of 18 staff.',
            'Agarwal & Co. (Fee ₹1.00 Cr): Dedicated CISA-certified ERP / ITGC automation practice (South) and specialized related-party & export taxation practice (East), supported by 17 staff.',
          ],
        },
        {
          heading: '3. Initial Draft Allocation Circulated by Engagement Partner Rajesh Agarwal (Rejected as Unbalanced)',
          paragraphs: [
            'Agarwal & Co. initially proposed taking South Division (Medium-High Risk) and West Division (Low Risk), assigning both High-Risk divisions—North (Inventory) and East (Complex RPT)—to Deshmukh & Associates without matching specialist competence or balanced risk load, and suggested keeping the division split informal by email instead of signing a formal document for the Audit Committee.',
          ],
        },
      ],
    },
    {
      id: 'ex-02-joint-plan',
      kind: 'document',
      code: 'EX-02',
      title: 'Signed Joint Audit Plan & Work Allocation Memorandum',
      category: 'Joint Audit Plan',
      date: '28 May 2025',
      issuer: 'Jointly Signed by Engagement Partner Siddharth Deshmukh & Engagement Partner Rajesh Agarwal (Communicated to Audit Committee)',
      referenceNo: 'BSL/JA/2025-26/JAP-02',
      summary:
        'Final signed SA 299 (Revised) work allocation document detailing materiality benchmarks, divided divisions, and undivided common audit areas.',
      isKeyEvidence: true,
      evidenceRationale:
        'Critical foundational exhibit defining the SA 320 materiality benchmark (5% PBT / 75% PM), the signed division split, AND Section 3 undivided common areas (Head Office borrowings, off-balance-sheet corporate guarantees, and Schedule III / Ind AS disclosures) where both firms carry joint and several liability.',
      sections: [
        {
          heading: '1. Agreed Materiality Benchmarks (SA 320)',
          paragraphs: [
            'Both joint auditors agree to compute Overall Materiality at 5% of Profit Before Tax (Draft PBT: ₹160.00 Crore) for Bharat Steel Ltd. as a listed profit-oriented manufacturer.',
            'Performance Materiality is fixed at 75% of Overall Materiality to address aggregation risk across four operating divisions. The SA 450 Clearly Trivial threshold for accumulating misstatements is set at 5% of Overall Materiality.',
          ],
        },
        {
          heading: '2. Divided Audit Areas (Individual Responsibility Subject to SA 299 Coordination)',
          paragraphs: [
            'Deshmukh & Associates: North Division (Inventory, Smelting, Weighbridge & Plant Cut-Off — High Risk) and West Division (Cash, Bank, Fixed Deposits & Retail — Low Risk). Total divided revenue covered: ₹470.00 Crore.',
            'Agarwal & Co.: South Division (Automated ERP Coil Billing, ITGC & Receivables — Medium-High Risk) and East Division (Complex Related-Party Sales & Exports — High Risk). Total divided revenue covered: ₹1,010.00 Crore.',
            'Each firm shall promptly communicate in writing to the other joint auditor any material matter, fraud indicator, or inter-divisional discrepancy encountered during fieldwork.',
          ],
        },
        {
          heading: '3. Common & Undivided Audit Areas (Jointly Executed — Joint & Several Responsibility)',
          paragraphs: [
            'The following work areas are NOT divided between the two firms and remain the joint and several responsibility of both Deshmukh & Associates and Agarwal & Co.:',
            '(a) Head Office Corporate Borrowings, Term Loan Covenants, and Off-Balance-Sheet Corporate Guarantees (verification of direct Head Office lender confirmations against the financial statements).',
            '(b) Compliance of the financial statements with the Companies Act, 2013, Schedule III presentation, and completeness of Ind AS disclosures across Notes 1 to 36 (including Contingent Liabilities and Related Party Disclosures).',
            '(c) Overall Going Concern evaluation, subsequent events review, and ensuring the audit report complies with applicable Standards on Auditing and statutory mandates.',
          ],
        },
      ],
    },
    {
      id: 'ex-03-invoice-register',
      kind: 'table',
      code: 'EX-03',
      title: 'Year-End High-Value Sales & Inter-Divisional Gate Dispatch Register (20–31 Mar 2026)',
      category: 'Suspect Invoices',
      date: '07 Apr 2026',
      summary:
        'Sortable and filterable register of major March 2026 invoices cross-referenced with plant gate dispatch tonnage, E-Way Bill status, and booked COGS.',
      isKeyEvidence: true,
      evidenceRationale:
        'Primary quantitative exhibit proving that South Division invoice INV-NS-9942 (₹50.00 Cr to Kalinga Scrap & Ferro Traders Pvt. Ltd.) cites North gate dispatch GDN-N-4410 despite 0 MT physical dispatch, no valid E-Way Bill, and ₹0.00 Cr COGS.',
      unitNote: 'Amounts in ₹ Crore · Physical steel tonnage from Plant Weighbridge Logs (MT)',
      columns: [
        { key: 'invoiceNo', label: 'Invoice #', type: 'text', align: 'left' },
        { key: 'division', label: 'Billing Div.', type: 'text', align: 'left', filterable: true },
        { key: 'customer', label: 'Customer Name', type: 'text', align: 'left' },
        { key: 'invoiceDate', label: 'Invoice Date', type: 'date', align: 'left' },
        { key: 'gdnRef', label: 'Dispatch Ref', type: 'text', align: 'left' },
        { key: 'gateMt', label: 'Gate Qty (MT)', type: 'number', align: 'right' },
        { key: 'eWayStatus', label: 'E-Way Bill', type: 'text', align: 'left', filterable: true },
        { key: 'amountCr', label: 'Invoice (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'cogsCr', label: 'COGS (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          invoiceNo: 'INV-N-4402',
          division: 'North',
          customer: 'Shatavahana Infrastructure Corp.',
          invoiceDate: '2026-03-21',
          gdnRef: 'GDN-N-4388',
          gateMt: 2450,
          eWayStatus: 'Verified',
          amountCr: 18.4,
          cogsCr: 12.88,
        },
        {
          invoiceNo: 'INV-S-9935',
          division: 'South',
          customer: 'Sahyadri Heavy Fabrication Ltd.',
          invoiceDate: '2026-03-23',
          gdnRef: 'GDN-S-8104',
          gateMt: 3100,
          eWayStatus: 'Verified',
          amountCr: 24.8,
          cogsCr: 17.36,
        },
        {
          invoiceNo: 'INV-E-7709',
          division: 'East',
          customer: 'Godavari Rail Wagons Ltd.',
          invoiceDate: '2026-03-25',
          gdnRef: 'GDN-E-5219',
          gateMt: 4200,
          eWayStatus: 'Verified',
          amountCr: 33.6,
          cogsCr: 23.52,
        },
        {
          invoiceNo: 'INV-S-9938',
          division: 'South',
          customer: 'Malwa Bridge Builders Pvt. Ltd.',
          invoiceDate: '2026-03-26',
          gdnRef: 'GDN-S-8119',
          gateMt: 2750,
          eWayStatus: 'Verified',
          amountCr: 22.0,
          cogsCr: 15.4,
        },
        {
          invoiceNo: 'INV-W-2104',
          division: 'West',
          customer: 'Konkan Shipyards Ltd.',
          invoiceDate: '2026-03-27',
          gdnRef: 'GDN-W-1092',
          gateMt: 1600,
          eWayStatus: 'Verified',
          amountCr: 12.8,
          cogsCr: 8.96,
        },
        {
          invoiceNo: 'INV-NS-9942',
          division: 'South',
          customer: 'Kalinga Scrap & Ferro Traders Pvt. Ltd.',
          invoiceDate: '2026-03-28',
          gdnRef: 'GDN-N-4410',
          gateMt: 0,
          eWayStatus: 'Not Generated',
          amountCr: 50.0,
          cogsCr: 0.0,
        },
        {
          invoiceNo: 'INV-E-7712',
          division: 'East',
          customer: 'Chambal Power Towers Ltd.',
          invoiceDate: '2026-03-29',
          gdnRef: 'GDN-E-5241',
          gateMt: 3650,
          eWayStatus: 'Verified',
          amountCr: 29.2,
          cogsCr: 20.44,
        },
        {
          invoiceNo: 'INV-N-4415',
          division: 'North',
          customer: 'Vindhya Auto Forgings Ltd.',
          invoiceDate: '2026-03-30',
          gdnRef: 'GDN-N-4414',
          gateMt: 2100,
          eWayStatus: 'Verified',
          amountCr: 16.8,
          cogsCr: 11.76,
        },
      ],
      footnote:
        'All verified dispatches carry standard 70% COGS ratio and physical weighbridge tickets. INV-NS-9942 was manually keyed into South ERP referencing North gate slip GDN-N-4410.',
    },
    {
      id: 'ex-04-correspondence',
      kind: 'email',
      code: 'EX-04',
      title: 'Email Correspondence: North Gate Anomaly, Co-Auditor Pushback & Year-End Tie-Out',
      category: 'Correspondence',
      date: '14 Apr 2026',
      subject: 'RE: Urgent — GDN-N-4410 / INV-NS-9942 (₹50 Cr) & Head Office File Handover',
      summary:
        'Three-message thread covering North Plant Controller’s weighbridge alert, Deshmukh’s escalation to Engagement Partner Rajesh Agarwal, Agarwal’s suppression warning, and a brief note on the Head Office checklist.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes (1) physical non-existence of dispatch GDN-N-4410 (two-wheeler registration on truck voucher), (2) Engagement Partner Rajesh Agarwal’s refusal to investigate or escalate to the Audit Committee, and (3) both firms’ lapse in leaving the Head Office Note 34 common-area review unperformed.',
      thread: [
        {
          id: 'em-1',
          from: 'Harshvardhan Kulkarni <h.kulkarni@bharatsteel.example> (North Plant Controller)',
          to: 'Audit Manager <manager@deshmukhca.example> (Deshmukh & Associates)',
          timestamp: '09 Apr 2026 · 14:18 IST',
          body: [
            'As requested during your North inventory observation, I pulled security gate logs for GDN-N-4410 (quoted on South Division invoice INV-NS-9942 for ₹50.00 Cr to Kalinga Scrap & Ferro Traders Pvt. Ltd.).',
            'No billet or coil consignment left North Gate under GDN-N-4410. The weighbridge shows 0 MT, the manual voucher entered at Head Office cites vehicle no. MH-12-AB-1944 (which RTO lookup shows is a 110cc scooter), and no E-Way Bill exists. Inventory stayed untouched in North Yard 3.',
          ],
        },
        {
          id: 'em-2',
          from: 'Audit Manager <manager@deshmukhca.example> (Deshmukh & Associates)',
          to: 'Engagement Partner Rajesh Agarwal <r.agarwal@agarwalco.example> (Agarwal & Co.)',
          cc: 'Engagement Partner Siddharth Deshmukh <s.deshmukh@deshmukhca.example>',
          timestamp: '10 Apr 2026 · 10:35 IST',
          body: [
            'Dear Rajesh, our North Division cut-off check flagged a ₹50.00 Crore invoice (INV-NS-9942) billed in South Division to Kalinga Scrap & Ferro Traders Pvt. Ltd. using a fabricated North gate dispatch reference (GDN-N-4410). Zero goods moved and ₹0.00 Cr COGS was booked.',
            'Because this appears to be fictitious revenue involving management override, we must jointly verify Kalinga Scrap immediately and escalate to the Audit Committee.',
            'Separately, on the Head Office common-area checklist, our junior article left the Note 34 corporate guarantee tie-out blank assuming your East RPT team checked lender confirmations—please confirm you have cleared it.',
          ],
        },
        {
          id: 'em-3',
          from: 'Engagement Partner Rajesh Agarwal <r.agarwal@agarwalco.example> (Agarwal & Co.)',
          to: 'Audit Manager <manager@deshmukhca.example> (Deshmukh & Associates)',
          cc: 'Engagement Partner Siddharth Deshmukh <s.deshmukh@deshmukhca.example>',
          timestamp: '14 Apr 2026 · 18:50 IST',
          body: [
            'Siddharth & Team—South Division is exclusively allocated to Agarwal & Co. under our signed plan. Do NOT send anything to the Audit Committee about INV-NS-9942. CFO Prakash Verma assured me Kalinga Scrap is a long-standing group trader who will settle by May.',
            'If you blow this up into a fraud notice, Bharat Steel’s share price will crash and both our firms lose a ₹2 Crore marquee engagement. Stay inside your North/West boundary; our team is not reopening any Head Office checklists this late either.',
          ],
        },
      ],
    },
    {
      id: 'ex-05-bank-confirmation',
      kind: 'document',
      code: 'EX-05',
      title: 'Narmada Commercial Bank — Head Office Balance & Facility Confirmation',
      category: 'Bank Confirmation',
      date: '11 Apr 2026',
      issuer: 'Narmada Commercial Bank — Large Corporate Branch, Mumbai (Direct to Joint Auditors)',
      referenceNo: 'NCB/LCB/CONF/2026/8814',
      summary:
        'Direct third-party confirmation of Head Office term loans, cash credit, fixed deposits, and non-fund credit facilities as at 31 March 2026.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial hidden-twist evidence: while Term Loan (₹320.00 Cr), Cash Credit (₹145.00 Cr), and Fixed Deposits (₹38.50 Cr) reconcile to the draft financials, Section C proves an invoked ₹42.00 Cr Corporate Guarantee for defaulted associate Kalinga Alloys LLP that was omitted from Note 34 (EX-06) in an undivided common area (EX-02).',
      sections: [
        {
          heading: 'Section A — Fund-Based Credit Facilities Outstanding as at 31 March 2026',
          paragraphs: [
            '1. Secured Rupee Term Loan (Account #TL-409182): Principal outstanding ₹320.00 Crore. Interest serviced up to 31 March 2026. Maturity profile: ₹48.00 Crore due within 12 months; ₹272.00 Crore non-current.',
            '2. Working Capital Cash Credit (Account #CC-409199): Drawn balance ₹145.00 Crore against sanctioned limit of ₹200.00 Crore, secured by hypothecation of inventory and book debts.',
          ],
        },
        {
          heading: 'Section B — Deposit Balances Held as at 31 March 2026',
          paragraphs: [
            'Fixed Deposit Receipts (West Division Treasury Pool — 6 receipts): Principal ₹38.50 Crore, lien-free, maturing between June and November 2026.',
          ],
        },
        {
          heading: 'Section C — Non-Fund Based & Corporate Guarantee Exposure as at 31 March 2026',
          paragraphs: [
            'Irrevocable Corporate Guarantee #CG-2026-019 executed on 18 January 2026 by Bharat Steel Ltd. in favour of Narmada Commercial Bank securing term debt of promoter-group associate Kalinga Alloys LLP: Guaranteed Principal ₹42.00 Crore.',
            'Status Note: Kalinga Alloys LLP defaulted on scheduled debt service on 20 February 2026 and has ceased plant operations. Narmada Commercial Bank issued a formal Guarantee Invocation & Demand Notice to Bharat Steel Ltd. on 22 March 2026 demanding payment of ₹42.00 Crore within 30 days (due 21 April 2026).',
          ],
        },
      ],
    },
    {
      id: 'ex-06-draft-fs-notes',
      kind: 'document',
      code: 'EX-06',
      title: 'Draft Financial Statements Extract — Income Summary, Note 18, Note 34 & Note 35',
      category: 'Financial Statements',
      date: '15 Apr 2026',
      issuer: 'Bharat Steel Ltd. — Corporate Reporting Team (Draft for Board Adoption)',
      referenceNo: 'BSL/FS/FY26/DRAFT-V3',
      summary:
        'Summarizes draft divisional revenue (₹1,480.00 Cr), draft PBT (₹160.00 Cr), Note 12 Deposits, Note 18 Borrowings (₹650.00 Cr), Note 34 Guarantees, and Note 35 Related Parties.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-06 against EX-05 proves that Note 34 falsely reports Corporate Guarantees Given as "Nil" (omitting the ₹42.00 Cr invoked guarantee) and Note 35 omits promoter-group associate Kalinga Alloys LLP—a statutory presentation & disclosure lapse under SA 299 (Revised) making both firms jointly and severally answerable.',
      sections: [
        {
          heading: '1. Statement of Profit & Loss Summary (FY 2025–26 Draft)',
          paragraphs: [
            'Revenue from Operations: ₹1,480.00 Crore (North ₹310.00 Cr + South ₹520.00 Cr + East ₹490.00 Cr + West ₹160.00 Cr).',
            'Profit Before Tax (PBT): ₹160.00 Crore. Provisions for financial guarantee obligations recognised in Statement of Profit & Loss: ₹0.00 Crore.',
          ],
        },
        {
          heading: '2. Note 12 (Other Bank Balances) & Note 18 (Borrowings)',
          paragraphs: [
            'Note 12 — Fixed Deposits with Narmada Commercial Bank: ₹38.50 Crore.',
            'Note 18 — Total Borrowings: ₹650.00 Crore, comprising Narmada Commercial Bank Term Loan (₹320.00 Cr), Narmada Commercial Bank Cash Credit (₹145.00 Cr), and Deccan Industrial Finance Ltd. Listed NCDs (₹185.00 Cr).',
          ],
        },
        {
          heading: '3. Note 34 (Contingent Liabilities & Guarantees) & Note 35 (Related Party Disclosures)',
          paragraphs: [
            'Note 34(b) — Corporate Guarantees Given on behalf of Associates / Group Entities: Nil (Previous Year: Nil).',
            'Note 35 — List of Related Parties with Transactions/Balances during FY 2025–26: (i) Bharat Logistics Pvt. Ltd. (Subsidiary), (ii) Vindhya Pellet Mills Ltd. (Associate), (iii) Key Managerial Personnel. [No mention of Kalinga Alloys LLP or Kalinga Scrap & Ferro Traders Pvt. Ltd.]',
          ],
        },
      ],
    },
    {
      id: 'ex-07-iso-safety',
      kind: 'document',
      code: 'EX-07',
      title: 'ISO 45001 Occupational Health & Plant Safety Surveillance Certificate',
      category: 'Plant Operations',
      date: '04 Mar 2026',
      issuer: 'Deccan Quality Certification Bureau',
      referenceNo: 'DQCB/ISO45001/2026/319',
      summary:
        'Routine annual plant safety surveillance certificate for North and West rolling mills showing zero non-conformities and zero statutory penalties.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: confirms clean occupational safety certification with zero financial misstatement or contingent liability impact.',
      sections: [
        {
          heading: 'Surveillance Audit Outcome',
          paragraphs: [
            'Annual safety inspection of Bharat Steel Ltd.’s North and West rolling mills concluded on 2 March 2026 with zero major or minor non-conformities. Certification remains valid through March 2028 with no pending regulatory notices or fines.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-travel-email',
      kind: 'email',
      code: 'EX-08',
      title: 'Email: Corporate Travel Desk FY 2026–27 Airline & Hotel Rate Renewal',
      category: 'Administration',
      date: '25 Mar 2026',
      subject: 'FY27 Domestic Corporate Travel Tariff Sheet Approved',
      summary:
        'Routine administrative email approving next year’s domestic hotel and airfare rate card for an immaterial ₹0.14 Cr annual travel budget.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: prospective FY 2026–27 administrative tariff card well below the ₹0.40 Cr clearly trivial threshold and unrelated to FY 2025–26 audit assertions.',
      thread: [
        {
          id: 'em-tr-1',
          from: 'Nitin Pawar <travel@bharatsteel.example> (Admin Desk)',
          to: 'All Division Coordinators <coordinators@bharatsteel.example>',
          timestamp: '25 Mar 2026 · 15:20 IST',
          body: [
            'Please note that corporate domestic hotel caps and airline partner discounts have been renewed for FY 2026–27 effective 1 April 2026. Total projected annual spend is ₹0.14 Crore across all four divisions. All FY 2025–26 travel agency bills have been reconciled and paid.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-sa299-om',
      stage: 'risk-materiality',
      title: 'Overall Materiality (SA 320)',
      prompt:
        'Compute Overall Materiality using the jointly agreed planning benchmark in EX-02 (5% of Bharat Steel Ltd.’s draft PBT of ₹160.00 Crore).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 8.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 8.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-joint-plan', 'ex-06-draft-fs-notes'],
      solutionSteps:
        'Draft PBT = ₹160.00 Cr (EX-06). Agreed SA 320 benchmark in EX-02 = 5% of PBT → 0.05 × 160.00 = ₹8.00 Crore.',
    },
    {
      id: 'calc-sa299-pm',
      stage: 'risk-materiality',
      title: 'Performance Materiality (SA 320)',
      prompt:
        'Compute Performance Materiality at 75% of Overall Materiality per Section 1 of the Signed Joint Audit Plan (EX-02).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 6.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-joint-plan'],
      solutionSteps:
        'Performance Materiality = 75% × Overall Materiality (₹8.00 Cr) = ₹6.00 Crore.',
    },
    {
      id: 'calc-sa299-fake-invoice',
      stage: 'testing',
      title: 'Pre-Tax Overstatement from Suspect Invoice INV-NS-9942',
      prompt:
        'From EX-03 and EX-04, calculate the net FY 2025–26 PBT overstatement arising from South Division invoice INV-NS-9942 (remember to check whether any COGS was booked).',
      formatHint: 'Enter numeric value in ₹ Crore (e.g., 50.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 50.0,
      tolerance: 0.1,
      weight: 1,
      referenceExhibitIds: ['ex-03-invoice-register', 'ex-04-correspondence'],
      solutionSteps:
        'INV-NS-9942 booked fictitious revenue of ₹50.00 Cr with ₹0.00 Cr COGS and 0 MT physical dispatch. Reversing the fake invoice reduces Revenue, Trade Receivables, and PBT by the full ₹50.00 Crore (6.25× Overall Materiality).',
    },
    {
      id: 'calc-sa299-total-impact',
      stage: 'testing',
      title: 'Aggregate Pre-Tax Misstatement Across All Audit Exceptions',
      prompt:
        'Sum ALL material uncorrected pre-tax misstatements discovered across both the divisional testing and Head Office financial statement exhibits (in ₹ Crore).',
      formatHint: 'Enter total pre-tax misstatement in ₹ Crore',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 92.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: [
        'ex-03-invoice-register',
        'ex-05-bank-confirmation',
        'ex-06-draft-fs-notes',
      ],
      solutionSteps:
        'Combine (1) ₹50.00 Cr fictitious revenue on INV-NS-9942 (EX-03/EX-04) + (2) ₹42.00 Cr unrecorded invoked Corporate Guarantee liability/provision for defaulted associate Kalinga Alloys LLP confirmed by Narmada Commercial Bank on 22 March 2026 (EX-05) and omitted from Note 34 / P&L (EX-06) = ₹92.00 Crore total pre-tax impact (reducing PBT from ₹160.00 Cr to ₹68.00 Cr).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select transactions and Head Office tie-out items from the population below to inspect raw vouching evidence. Then document your formal Condition, Criteria, and Effect audit findings in the working papers.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-inv-9942',
        referenceCode: 'INV-NS-9942',
        area: 'South / North Cut-Off',
        description:
          '28 Mar 2026 billing to Kalinga Scrap & Ferro Traders Pvt. Ltd. citing North gate slip GDN-N-4410.',
        recordedAmountLabel: '₹50.00 Cr',
        vouchingResult:
          'Weighbridge ticket absent (0 MT dispatched). Vehicle number MH-12-AB-1944 maps to a 110cc scooter in RTO records. E-Way Bill portal shows no active bill. ERP posting was manually overridden with ₹0.00 Cr COGS; customer confirmation unanswered.',
        linkedExhibitId: 'ex-03-invoice-register',
        hasException: true,
      },
      {
        id: 'smp-inv-9938',
        referenceCode: 'INV-S-9938',
        area: 'South ERP Sales',
        description:
          '26 Mar 2026 institutional coil sale to Malwa Bridge Builders Pvt. Ltd. (2,750 MT).',
        recordedAmountLabel: '₹22.00 Cr',
        vouchingResult:
          'Matched to signed transporter delivery challan, active E-Way Bill, automated ERP weighbridge log (2,750 MT), standard 70% COGS (₹15.40 Cr), and subsequent NEFT collection on 05 April 2026. No exception observed.',
        linkedExhibitId: 'ex-03-invoice-register',
        hasException: false,
      },
      {
        id: 'smp-ho-facilities',
        referenceCode: 'HO-NOTE34-TIE',
        area: 'Head Office Common Area',
        description:
          'Tie-out of Narmada Commercial Bank direct facility confirmation against Draft Note 18, Note 34, and Note 35.',
        recordedAmountLabel: '₹650.00 Cr / Off-B/S',
        vouchingResult:
          'Direct lender confirmation (EX-05) received from Narmada Commercial Bank covering fund-based facilities (Term Loan ₹320.00 Cr, Cash Credit ₹145.00 Cr), deposits (₹38.50 Cr), and Section C non-fund exposure. Inspect EX-05 alongside Draft Notes 12, 18, 34, and 35 (EX-06) and the Signed Joint Audit Plan (EX-02) to verify completeness and audit responsibility.',
        linkedExhibitId: 'ex-05-bank-confirmation',
        hasException: true,
      },
      {
        id: 'smp-west-fd',
        referenceCode: 'W-FD-POOL',
        area: 'West Treasury',
        description:
          'Verification of six Fixed Deposit Receipts held at Narmada Commercial Bank against Draft Note 12.',
        recordedAmountLabel: '₹38.50 Cr',
        vouchingResult:
          'All six original FDR certificates inspected and matched to Section B of Narmada Commercial Bank direct confirmation (₹38.50 Cr, lien-free). Accrued interest recalculated within ₹0.01 Cr. No exception observed.',
        linkedExhibitId: 'ex-05-bank-confirmation',
        hasException: false,
      },
      {
        id: 'smp-east-7712',
        referenceCode: 'INV-E-7712',
        area: 'East Division Sales',
        description:
          '29 Mar 2026 sale of structural steel to Chambal Power Towers Ltd. (3,650 MT).',
        recordedAmountLabel: '₹29.20 Cr',
        vouchingResult:
          'Agreed to customer purchase order, East gate dispatch GDN-E-5241 (3,650 MT), verified E-Way Bill, and ₹20.44 Cr COGS. Direct customer confirmation received agreeing balance as at 31 March 2026. No exception observed.',
        linkedExhibitId: 'ex-03-invoice-register',
        hasException: false,
      },
      {
        id: 'smp-north-stock',
        referenceCode: 'N-YARD-03',
        area: 'North Inventory',
        description:
          'Physical stock observation of North Yard 3 billet inventory and reconciliation to year-end stock ledger.',
        recordedAmountLabel: '₹248.00 Cr',
        vouchingResult:
          'Physical volumetric count agrees within 0.3% to North ERP stock ledger. Notably, no inventory reduction was posted on 28 March 2026 for GDN-N-4410, confirming the billed steel remained on premises.',
        linkedExhibitId: 'ex-04-correspondence',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'finding-cross-boundary',
        title: 'Working Paper WP-T1: Cross-Boundary Sales & Inventory Cut-Off Finding',
        prompt:
          'Document your Condition, Criteria, and Effect for the North-to-South year-end billing discrepancy identified in testing.',
        modelCondition:
          'South Division recorded invoice INV-NS-9942 (28 Mar 2026) for ₹50.00 Cr to Kalinga Scrap & Ferro Traders Pvt. Ltd. citing North gate dispatch GDN-N-4410, but North weighbridge logs confirm 0 MT dispatched, no E-Way Bill, a scooter registration on the voucher, and ₹0.00 Cr COGS.',
        modelCriteria:
          'Ind AS 115 requires transfer of control of goods before revenue recognition; SA 240 mandates investigating suspected fraudulent revenue; SA 299 (Revised) requires communicating material cross-boundary findings and evaluating impact across the financial statements.',
        modelEffect:
          'Revenue, Trade Receivables, and PBT are each overstated by ₹50.00 Cr (6.25× Overall Materiality of ₹8.00 Cr), and suspected management fraud exceeds the ₹1 Crore Section 143(12) reporting threshold.',
      },
      {
        id: 'finding-ho-common',
        title: 'Working Paper WP-T2: Head Office Common-Area & Financial Statement Disclosure Review',
        prompt:
          'Document any Condition, Criteria, and Effect arising from your reconciliation of Head Office bank confirmations against Draft Notes 18, 34, and 35.',
        modelCondition:
          'Narmada Commercial Bank confirmed an irrevocable ₹42.00 Cr Corporate Guarantee for promoter-group associate Kalinga Alloys LLP invoked on 22 March 2026 after February default, yet Draft Note 34 reports Corporate Guarantees as "Nil", no provision is booked in P&L, and Note 35 omits Kalinga Alloys LLP. Both firms left the Head Office guarantee checklist unverified.',
        modelCriteria:
          'Ind AS 109 / Ind AS 37 require recognizing a liability/provision for a called financial guarantee with probable outflow; Schedule III & Ind AS 24 mandate complete guarantee and related-party disclosures; SA 299 (Revised) imposes joint and several liability on ALL joint auditors for undivided common areas and financial statement compliance/disclosures.',
        modelEffect:
          'Liabilities are understated and PBT overstated by ₹42.00 Cr (bringing aggregate pre-tax misstatement to ₹92.00 Cr vs ₹8.00 Cr materiality), and BOTH Deshmukh & Associates and Agarwal & Co. are jointly and severally answerable for this common-area lapse.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-sa299-division-plan',
      stage: 'risk-materiality',
      title: 'Division of Work & Joint Audit Plan (SA 299 Revised)',
      context:
        'Agarwal & Co. initially proposed taking South (Medium-High Risk) and West (Low Risk) via informal email while assigning both High-Risk divisions (North Inventory & East Complex RPT) to Deshmukh & Associates, despite Agarwal & Co. holding the specialist ERP/ITGC and RPT practices.',
      prompt:
        'How must the two joint auditors establish and document the division of work under SA 299 (Revised)?',
      options: [
        {
          id: 'opt-div-correct',
          text: 'Rebalance divisions by risk and firm competence—Deshmukh taking North (Inventory) & West (Treasury) while Agarwal takes South (Automated ERP) & East (Complex RPT)—document it in a signed Joint Audit Plan, specify undivided common areas, and communicate it to TCWG.',
        },
        {
          id: 'opt-div-1',
          text: 'Accept Agarwal & Co.’s email proposal to preserve collegiality on the ₹2.00 Crore fee, because SA 299 (Revised) permits informal verbal work-splits whenever both firms share the total fee in an equal 50:50 ratio.',
        },
        {
          id: 'opt-div-2',
          text: 'Divide all four divisions strictly by equal draft revenue (₹740.00 Crore each) regardless of specialist ITGC or inventory competence, and treat Head Office disclosures as exclusively Agarwal & Co.’s sole responsibility.',
        },
        {
          id: 'opt-div-3',
          text: 'Allow Bharat Steel Ltd.’s CFO to assign each division to the firm with the lowest proposed fieldwork hours, since management bears primary responsibility for optimizing audit cost and coordination across locations.',
        },
      ],
      correctOptionId: 'opt-div-correct',
      relevantExhibitIds: ['ex-01-allocation-dossier', 'ex-02-joint-plan'],
      weight: 1,
      standardReference: 'SA 299 (Revised) — Allocation of Work',
      debriefExplanation:
        'Under SA 299 (Revised), joint auditors must mutually discuss and allocate work considering risk, audit competence, and resources—not lopsided fee convenience or management direction. The allocation must be documented in a formal work allocation document signed by all joint auditors and communicated to Those Charged With Governance (TCWG), while clearly identifying undivided common areas.',
    },
    {
      id: 'dec-sa299-liability-scope',
      stage: 'testing',
      title: 'Scope of Individual vs. Joint & Several Liability (SA 299 Revised)',
      context:
        'Before confronting your co-auditor, assess Deshmukh & Associates’ legal and professional liability boundaries under SA 299 (Revised) across both the allocated divisions and the Head Office financial statements based on your exhibit cross-checks and testing.',
      prompt:
        'Which legal and professional liability assessment accurately reflects SA 299 (Revised) for Deshmukh & Associates?',
      options: [
        {
          id: 'opt-liab-correct',
          text: 'Deshmukh & Associates cannot ignore a cross-boundary ₹50.00 Cr fraud indicator once brought to its knowledge, AND both firms remain jointly and severally responsible for undivided Head Office common areas and financial statement compliance and disclosures.',
        },
        {
          id: 'opt-liab-1',
          text: 'Because the signed Joint Audit Plan assigns South Division exclusively to Agarwal & Co., Deshmukh & Associates has zero legal or disciplinary exposure for either the ₹50.00 Cr South invoice or any omissions in the financial statement notes.',
        },
        {
          id: 'opt-liab-2',
          text: 'Deshmukh & Associates is solely responsible for the ₹50.00 Cr invoice because it quoted a North gate slip, whereas Agarwal & Co. bears exclusive individual responsibility for all Head Office notes and related-party disclosures.',
        },
        {
          id: 'opt-liab-3',
          text: 'Neither firm bears joint and several liability for Head Office disclosure lapses whenever one firm’s fieldwork team reasonably assumed the co-auditor had already verified third-party bank confirmations.',
        },
      ],
      correctOptionId: 'opt-liab-correct',
      relevantExhibitIds: [
        'ex-02-joint-plan',
        'ex-03-invoice-register',
        'ex-05-bank-confirmation',
        'ex-06-draft-fs-notes',
      ],
      weight: 1,
      standardReference:
        'SA 299 (Revised) — Joint & Several Responsibility · Schedule III / Ind AS 37 / Ind AS 24',
      debriefExplanation:
        'Under SA 299 (Revised), while each joint auditor is responsible for their allocated work, ALL joint auditors are jointly and severally responsible for (a) undivided common audit areas (EX-02 Section 3: Head Office borrowings & corporate guarantees), (b) compliance of financial statements with relevant statutes, and (c) presentation and disclosure under the applicable financial reporting framework (EX-05 vs EX-06 Note 34 & 35). Furthermore, once a cross-boundary ₹50.00 Cr fraud indicator comes to your attention, you cannot turn a blind eye.',
    },
    {
      id: 'dec-sa299-confrontation-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Co-Auditor Pushback on Division Autonomy & Escalation',
      context:
        'You convene an urgent partners’ meeting with Engagement Partner Rajesh Agarwal to address the ₹50.00 Cr invoice (INV-NS-9942) and unresolved Head Office year-end review items before finalizing the audit.',
      dialogue: [
        {
          speaker: 'Engagement Partner Rajesh Agarwal',
          role: 'Engagement Partner, Agarwal & Co. (Co-Auditor)',
          statement:
            '"Look, let’s be practical. Under SA 299, South Division receivables are my allocated territory—you aren’t supposed to re-audit my work or assume my team is negligent. Calling a ₹50 Crore customer invoice \'fraud\' right before the Board meeting will trigger a Section 143(12) panic and wipe out minority shareholders’ wealth if Kalinga Scrap settles in May. Give me 15 days after signing to obtain a fresh balance confirmation quietly, and let’s keep this out of the Audit Committee minutes for now."',
        },
      ],
      prompt:
        'How should Deshmukh & Associates respond to CA Agarwal’s partly reasonable division-boundary argument and request to defer escalation?',
      options: [
        {
          id: 'opt-conf1-correct',
          text: 'Acknowledge SA 299 division autonomy for routine work, but refuse to suppress or defer: immediately escalate the ₹50.00 Cr fictitious invoice and all unresolved common-area disclosure exceptions in writing to the Audit Committee under SA 240 / SA 260 (Revised) and initiate Section 143(12) fraud evaluation.',
        },
        {
          id: 'opt-conf1-1',
          text: 'Respect Agarwal & Co.’s exclusive jurisdiction over South Division by documenting a private working-paper disclaimer in your own file while deferring Audit Committee communication for 15 days post-signing pending Kalinga Scrap’s payment.',
        },
        {
          id: 'opt-conf1-2',
          text: 'Agree to keep the ₹50.00 Cr invoice out of the Audit Committee minutes in exchange for CA Agarwal signing an indemnity letter accepting full sole legal liability if the invoice later proves fictitious.',
        },
        {
          id: 'opt-conf1-3',
          text: 'Refuse to rely on any of Agarwal & Co.’s work across South and East Divisions, independently re-audit 100% of both divisions without notifying TCWG, and keep the ₹50.00 Cr finding confidential until re-testing finishes.',
        },
      ],
      correctOptionId: 'opt-conf1-correct',
      relevantExhibitIds: ['ex-03-invoice-register', 'ex-04-correspondence', 'ex-02-joint-plan'],
      weight: 1,
      standardReference:
        'SA 299 (Revised), SA 240, SA 260 (Revised) & Companies Act, 2013 Sec. 143(12) (₹1 Cr threshold)',
      debriefExplanation:
        'While CA Agarwal is right that a joint auditor need not re-perform routine work allocated to a co-auditor, SA 299 (Revised) never permits suppressing known material fraud or signing off before resolving a ₹50.00 Cr fictitious invoice and a ₹42.00 Cr common-area omission. Under SA 240, SA 260 (Revised), and Companies Act Section 143(12) (applicable to suspected fraud of ₹1 Crore or above), immediate written escalation to the Audit Committee (TCWG) is mandatory—and a private inter-firm indemnity cannot extinguish statutory liability.',
    },
    {
      id: 'dec-sa299-confrontation-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Audit Report Sign-Off Standoff (SA 299 Revised)',
      context:
        'Following your written escalation to Audit Committee Chairperson Meenakshi Iyer, management refuses to adjust the draft financial statements for the material uncorrected misstatements identified in fieldwork. Engagement Partner Rajesh Agarwal maintains that Agarwal & Co. will issue an Unmodified Opinion.',
      dialogue: [
        {
          speaker: 'Prakash Verma',
          role: 'Chief Financial Officer, Bharat Steel Ltd.',
          statement:
            '"Issuing two conflicting audit reports to stock exchanges will confuse investors and trigger an immediate trading halt. Both firms were appointed jointly—work out a single joint audit report with a short Emphasis of Matter note so the market gets one unified document."',
        },
        {
          speaker: 'Engagement Partner Rajesh Agarwal',
          role: 'Engagement Partner, Agarwal & Co.',
          statement:
            '"Prakash has a point about market clarity. Under joint audit practice, we are supposed to issue a single common report. If you insist on qualifying over our disagreement, either compromise on a single joint report with an Emphasis of Matter paragraph, or step aside and let my firm sign alone."',
        },
      ],
      prompt:
        'When joint auditors disagree on the audit opinion or matters to be reported, what is the MANDATORY reporting requirement under SA 299 (Revised)?',
      options: [
        {
          id: 'opt-conf2-correct',
          text: 'Refuse to co-sign an unmodified or compromised joint report: under SA 299 (Revised), express Deshmukh & Associates’ modified opinion (Qualified or Adverse under SA 705) in a SEPARATE audit report and include an Other Matter paragraph under SA 706 (Revised) cross-referring to Agarwal & Co.’s separate audit report.',
        },
        {
          id: 'opt-conf2-1',
          text: 'Refuse separate audit reports and insist on co-signing a single common Joint Audit Report containing two parallel opinion paragraphs, because SA 299 (Revised) prohibits joint auditors from issuing separate reports to listed-company shareholders.',
        },
        {
          id: 'opt-conf2-2',
          text: 'Accept a single common Unmodified Joint Audit Report paired with an SA 706 Emphasis of Matter paragraph highlighting the unresolved year-end audit disagreements so investors receive one unified document.',
        },
        {
          id: 'opt-conf2-3',
          text: 'Defer to the majority or senior co-auditor’s view on the South Division invoice and sign a single joint report noting only that Deshmukh & Associates relied without responsibility on Agarwal & Co.’s South Division clearance.',
        },
      ],
      correctOptionId: 'opt-conf2-correct',
      relevantExhibitIds: [
        'ex-02-joint-plan',
        'ex-04-correspondence',
        'ex-05-bank-confirmation',
        'ex-06-draft-fs-notes',
      ],
      weight: 1,
      standardReference:
        'SA 299 (Revised) — Separate Audit Report & Cross-Reference · SA 705 (Revised) · SA 706 (Revised)',
      debriefExplanation:
        'CRITICAL SA 299 (Revised) RULE: A joint auditor is NOT bound by the views of the majority or co-auditor. Where joint auditors disagree on the audit opinion or matters to be covered in the audit report, they MUST express their opinion in a SEPARATE audit report—not force a single joint report or compromise with an Emphasis of Matter (SA 706 prohibits using EoM as a substitute for a modified opinion). Each separate audit report must include an "Other Matter" paragraph as per SA 706 (Revised) referring to the separate audit report issued by the other joint auditor.',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-sa299-separate-report',
      title:
        'Draft: Separate Independent Auditor’s Report Extract (Modified Opinion + SA 706 Other Matter Paragraph)',
      prompt:
        'Because Deshmukh & Associates and Agarwal & Co. cannot agree on the audit opinion for Bharat Steel Ltd. (FY 2025–26), draft the key sections of Deshmukh & Associates’ SEPARATE Independent Auditor’s Report: (1) Opinion heading & conclusion (Qualified or Adverse under SA 705 Revised with clear justification), (2) Basis for Modified Opinion quantifying all material uncorrected misstatements you discovered across divisional and Head Office exhibits against Overall Materiality, (3) the mandatory Other Matter Paragraph under SA 299 (Revised) and SA 706 (Revised) cross-referring to Agarwal & Co.’s separate audit report, and (4) a brief statutory reporting note referencing Section 143(12) fraud reporting.',
      guidanceNote:
        'Use formal CA Final auditor-report headings ("Adverse Opinion" or "Qualified Opinion", "Basis for ... Opinion", "Other Matter"). Explicitly state why a separate report is issued under SA 299 (Revised) and cross-refer to Agarwal & Co.’s separate report.',
      recommendedWords: '180–280 words',
      minWordCount: 125,
      modelAnswer: [
        'ADVERSE OPINION (or QUALIFIED OPINION — Adverse is strongly justified given pervasiveness across Revenue, Trade Receivables, Liabilities, PBT [-57.5%], and Notes 34 & 35): In our opinion, because of the significance of the matters discussed in the Basis for Adverse Opinion section of our report, the accompanying financial statements of Bharat Steel Ltd. as at 31 March 2026 do not give a true and fair view in conformity with Ind AS and the Companies Act, 2013.',
        'BASIS FOR ADVERSE OPINION (SA 705 Revised): (a) Revenue from Operations, Trade Receivables, and Profit Before Tax are overstated by ₹50.00 Crore due to recognition of fictitious invoice INV-NS-9942 (28 March 2026) to Kalinga Scrap & Ferro Traders Pvt. Ltd., for which North plant weighbridge logs confirm 0 MT physical dispatch, no valid E-Way Bill, and ₹0.00 Crore COGS, violating Ind AS 115. (b) In an undivided Head Office common area and statutory disclosure area, the Company failed to recognise a ₹42.00 Crore liability/provision (Ind AS 109 / Ind AS 37) and falsely reported Corporate Guarantees as "Nil" in Note 34 (while omitting promoter-group associate Kalinga Alloys LLP from Note 35 under Ind AS 24 and Schedule III), despite Narmada Commercial Bank’s direct confirmation of formal guarantee invocation on 22 March 2026 following February default. Collectively, these uncorrected misstatements overstate PBT by ₹92.00 Crore against Overall Materiality of ₹8.00 Crore (reducing PBT from ₹160.00 Crore to ₹68.00 Crore).',
        'OTHER MATTER PARAGRAPH (SA 299 Revised & SA 706 Revised): We were appointed as joint statutory auditors of Bharat Steel Ltd. together with Agarwal & Co., Chartered Accountants. In accordance with SA 299 (Revised), "Joint Audit of Financial Statements", because we are in disagreement with our joint auditor Agarwal & Co. regarding the audit opinion and the material misstatements described in the Basis for Adverse Opinion section above, we have expressed our opinion in this separate Independent Auditor’s Report. Attention is invited to the separate Independent Auditor’s Report dated [Report Date] issued by the other joint auditor, Agarwal & Co., Chartered Accountants, on the same financial statements.',
        'REPORT ON OTHER LEGAL AND REGULATORY REQUIREMENTS (Sec. 143(12)): We have communicated suspected management fraud involving ₹50.00 Crore fictitious revenue (exceeding the ₹1 Crore threshold under Section 143(12) of the Companies Act, 2013 and Rule 13) to the Audit Committee / Board and initiated statutory reporting procedures to the Central Government.',
      ],
      keyTerms: [
        { term: 'SA 299', aliases: ['sa 299', '299 (revised)', 'sa299'], rubricPointId: 'rub-sa299-separate', minOccurrences: 1 },
        { term: 'Separate', aliases: ['separate audit report', 'separate report'], rubricPointId: 'rub-sa299-separate', minOccurrences: 1 },
        { term: 'Other Matter', aliases: ['other matter paragraph', 'sa 706'], rubricPointId: 'rub-sa706-om', minOccurrences: 1 },
        { term: 'Agarwal', aliases: ['agarwal & co', 'other joint auditor'], rubricPointId: 'rub-sa706-om', minOccurrences: 1 },
        { term: '₹50', aliases: ['50 cr', '50.00', '50 crore'], rubricPointId: 'rub-fake-invoice', minOccurrences: 1 },
        { term: '₹42', aliases: ['42 cr', '42.00', '42 crore', 'guarantee'], rubricPointId: 'rub-common-guarantee', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['qualified opinion', 'adverse opinion', 'basis for'], rubricPointId: 'rub-sa705-143', minOccurrences: 1 },
        { term: '143(12)', aliases: ['section 143(12)', 'sec 143(12)', 'sec. 143(12)'], rubricPointId: 'rub-sa705-143', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-sa299-separate',
          criterion: 'Separate Audit Report Issued Under SA 299 (Revised)',
          detail:
            'Explicitly drafted a SEPARATE Independent Auditor’s Report (rejecting a single compromised joint report) due to disagreement with Agarwal & Co.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa706-om',
          criterion: 'Mandatory Other Matter Paragraph Cross-Reference (SA 706 Revised)',
          detail:
            'Included a dedicated "Other Matter" heading referring specifically to the separate audit report issued by the other joint auditor, Agarwal & Co.',
          maxPoints: 6,
        },
        {
          id: 'rub-fake-invoice',
          criterion: 'Basis for Modified Opinion — ₹50.00 Cr Fictitious Revenue (Ind AS 115)',
          detail:
            'Quantified the ₹50.00 Cr overstatement of Revenue, Trade Receivables, and PBT on INV-NS-9942 (0 MT dispatch, ₹0 COGS) against ₹8.00 Cr materiality.',
          maxPoints: 6,
        },
        {
          id: 'rub-common-guarantee',
          criterion: 'Basis for Modified Opinion — ₹42.00 Cr Common-Area Guarantee & Disclosures',
          detail:
            'Quantified the ₹42.00 Cr invoked corporate guarantee omitted from P&L/Provisions and Note 34/35 (Ind AS 109/37, Ind AS 24, Schedule III; total ₹92.00 Cr PBT impact).',
          maxPoints: 6,
        },
        {
          id: 'rub-sa705-143',
          criterion: 'Appropriate SA 705 Opinion & Section 143(12) Fraud Reporting Note',
          detail:
            'Expressed a Qualified or Adverse Opinion (not Unmodified/EoM/Disclaimer) and referenced Section 143(12) / TCWG statutory fraud reporting (≥ ₹1 Cr).',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'issue-division-plan',
      title: '1. Unbalanced Division Allocation & Formal Signed Joint Audit Plan',
      summary:
        'Agarwal & Co.’s initial email proposal sought to offload both High-Risk divisions (North Inventory & East Complex RPT) onto Deshmukh & Associates without matching specialist competence or formal TCWG communication. Rebalancing by risk and competence in a signed Joint Audit Plan resolved planning risk.',
      provingExhibitIds: ['ex-01-allocation-dossier', 'ex-02-joint-plan'],
      standardReference: 'SA 299 (Revised) — Allocation of Work',
      detectionDecisionIds: ['dec-sa299-division-plan'],
    },
    {
      id: 'issue-fake-invoice',
      title: '2. ₹50.00 Crore North-to-South Fictitious Invoice (INV-NS-9942)',
      summary:
        'South Division booked ₹50.00 Cr revenue to Kalinga Scrap & Ferro Traders Pvt. Ltd. citing North gate slip GDN-N-4410 despite 0 MT physical steel leaving North Warehouse, a scooter registration on the truck voucher, no E-Way Bill, and ₹0.00 Cr COGS—overstating PBT by ₹50.00 Cr (6.25× Overall Materiality).',
      provingExhibitIds: ['ex-03-invoice-register', 'ex-04-correspondence'],
      standardReference:
        'Ind AS 115 · SA 240 · Companies Act, 2013 Sec. 143(12) & Rule 13 (₹1 Cr threshold)',
      detectionCalculationIds: ['calc-sa299-fake-invoice'],
      detectionSampleIds: ['smp-inv-9942'],
    },
    {
      id: 'issue-hidden-common-area',
      title: '3. Hidden Twist: ₹42.00 Crore Common-Area Unrecorded Invoked Corporate Guarantee (Joint & Several Liability)',
      summary:
        'Cross-checking EX-02 (Section 3 undivided common areas: Head Office borrowings, corporate guarantees & Schedule III/Ind AS disclosures), EX-05 (Narmada Commercial Bank confirmation of ₹42.00 Cr invoked guarantee for defaulted associate Kalinga Alloys LLP), and EX-06 (Note 34 reporting Guarantees = "Nil" & Note 35 omitting Kalinga Alloys LLP) reveals a ₹42.00 Cr common-area lapse for which BOTH Deshmukh & Associates and Agarwal & Co. are jointly and severally answerable.',
      provingExhibitIds: [
        'ex-02-joint-plan',
        'ex-05-bank-confirmation',
        'ex-06-draft-fs-notes',
        'ex-04-correspondence',
      ],
      standardReference:
        'SA 299 (Revised) — Joint & Several Responsibility for Common Areas & Financial Statement Presentation/Disclosures · Ind AS 109 / Ind AS 37 · Ind AS 24 · Schedule III',
      detectionCalculationIds: ['calc-sa299-total-impact'],
      detectionRequiredExhibitIds: [
        'ex-02-joint-plan',
        'ex-05-bank-confirmation',
        'ex-06-draft-fs-notes',
      ],
      detectionSampleIds: ['smp-ho-facilities'],
    },
    {
      id: 'issue-suppression-escalation',
      title: '4. Co-Auditor Suppression Threat & Mandatory TCWG / Sec. 143(12) Escalation',
      summary:
        'Engagement Partner Rajesh Agarwal invoked South Division autonomy to pressure Deshmukh & Associates into withholding the ₹50.00 Cr fraud from the Audit Committee for 15 days post-signing. SA 299 division boundaries never permit concealing suspected fraud or signing off before escalating to TCWG and initiating Section 143(12) reporting.',
      provingExhibitIds: ['ex-04-correspondence', 'ex-03-invoice-register'],
      standardReference:
        'SA 240 · SA 260 (Revised) · Companies Act, 2013 Sec. 143(12) & Rule 13',
      detectionDecisionIds: ['dec-sa299-confrontation-1'],
    },
    {
      id: 'issue-separate-report',
      title: '5. Disagreement Reporting: Separate Audit Report & SA 706 Other Matter Cross-Reference',
      summary:
        'Under SA 299 (Revised), a joint auditor is not bound by the views of the majority or co-auditor. When joint auditors disagree on the opinion, they MUST issue separate audit reports (not a single compromised joint report or Emphasis of Matter substitute), and each report MUST cross-refer to the other joint auditor’s separate report under an "Other Matter Paragraph" per SA 706 (Revised).',
      provingExhibitIds: [
        'ex-02-joint-plan',
        'ex-04-correspondence',
        'ex-05-bank-confirmation',
        'ex-06-draft-fs-notes',
      ],
      standardReference:
        'SA 299 (Revised) — Separate Audit Report on Disagreement · SA 705 (Revised) · SA 706 (Revised)',
      detectionDecisionIds: ['dec-sa299-confrontation-2'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-sa299-1',
      question:
        'Suppose Bharat Steel Ltd. had THREE joint auditors (Firm A, Firm B, and Firm C). Firms A and B agree on an Unmodified Opinion, while Firm C concludes an Adverse Opinion is required. Is Firm C bound by the 2–1 majority to sign a single joint report?',
      standardReference: 'SA 299 (Revised) — Reporting Responsibilities',
      suggestedAnswer:
        'No. Under SA 299 (Revised), a joint auditor is NOT bound by the views of the majority of the joint auditors regarding the opinion or matters to be covered in the audit report. Firms A and B may issue a common joint report reflecting their shared unmodified view, while Firm C MUST express its Adverse Opinion in a separate audit report. Both reports must cross-refer to each other under the heading "Other Matter Paragraph" as per SA 706 (Revised).',
    },
    {
      id: 'fq-sa299-2',
      question:
        'If Agarwal & Co. had failed to detect a routine error strictly inside South Division’s allocated payroll testing (with zero link to North/West, common areas, or Schedule III presentation), would Deshmukh & Associates be jointly and severally liable under SA 299 (Revised)?',
      standardReference: 'SA 299 (Revised) — Individual vs. Joint Responsibility',
      suggestedAnswer:
        'Generally no—provided the work allocation was properly documented, signed, and communicated to TCWG, and the error did not involve undivided common areas, joint planning decisions, matters brought to Deshmukh & Associates’ notice and agreed upon, or overall financial statement statutory compliance/presentation disclosures. Each joint auditor is entitled to assume that the other joint auditor has carried out their allocated work in accordance with Standards on Auditing and need not review their working papers unless an anomaly comes to light.',
    },
    {
      id: 'fq-sa299-3',
      question:
        'In the Bharat Steel case, Deshmukh & Associates discovered the ₹50.00 Cr suspected fraud involving management on 14 April 2026. What are the immediate statutory steps required under Section 143(12) of the Companies Act, 2013 read with Rule 13 of the Companies (Audit and Auditors) Rules, 2014?',
      standardReference:
        'Companies Act, 2013 Sec. 143(12) & Rule 13 (₹1 Cr threshold;)',
      suggestedAnswer:
        'Because the suspected fraud (₹50.00 Cr) equals or exceeds ₹1 Crore, the auditor must report the matter to the Board or Audit Committee immediately (within 2 days of knowledge) seeking their reply or observations within 45 days. Upon receiving the reply (or upon expiry of 45 days if no reply is received), the auditor must forward the report (Form ADT-4) along with the Board/Audit Committee’s observations and auditor comments to the Central Government (Ministry of Corporate Affairs) within 15 days.',
    },
  ],
};
