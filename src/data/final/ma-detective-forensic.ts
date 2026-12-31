import type { FinalCaseDefinition } from './types';

export const MA_DETECTIVE_FORENSIC_CASE: FinalCaseDefinition = {
  id: 'ma-detective-forensic',
  clientId: 'ca-final-forensic-dd',
  caseCode: 'FIN-DD-FAIS',
  title: 'Due Diligence, Investigation & Forensic Accounting — The M&A Detective',
  subtitle:
    '4-Way Engagement Taxonomy, ₹50 Cr Goodwill DD Cut & QoE Normalization, Red-Flag Isolation, Cross-Exhibit Subject Verification, SHA-256 Chain of Custody & Facts-Only Court Report',
  auditType:
    'M&A Financial Due Diligence & Forensic Accounting — ICAI FAIS, Ind AS 36, SA 240 & Electronic Evidence Admissibility',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 12,
    'risk-materiality': 7,
    testing: 15,
    confrontation: 5,
    'written-report': 12,
    debrief: 6,
  },

  briefing: {
    clientName: 'Meghdoot Cloud Systems Ltd. (Target) · Client: Surya Crest Capital Partners (PE Buyer)',
    entityProfile:
      'Enterprise Cloud SaaS Target · Indicative Bid: ₹1,000.00 Cr · Reported EBITDA: ₹120.00 Cr · Bengaluru',
    roleTitle: 'Engagement Partner — Deshmukh Forensics LLP (Transaction Advisory & Forensic Practice)',
    reportingPeriod: 'FY 2025–26 Pre-Acquisition Due Diligence & Q4 Suspected Diversion Inquiry',
    applicableStandards: [
      'ICAI Guidance Note on Due Diligence & Valuation Adjustment + Ind AS 36 (Goodwill Impairment)',
      'ICAI Forensic Accounting and Investigation Standards (FAIS — Evidentiary Preservation & FAIS 510 Reporting)',
      'SA 200 & SA 240 (Distinguishing Statutory Audit vs Targeted Fraud Investigation)',
      'Bharatiya Sakshya Adhiniyam Sec. 63 / IT Act Electronic Record Certification (Write-Blocker + SHA-256 Chain of Custody)',
      '4-Way Discipline Matrix: Statutory Audit · Due Diligence · Investigation · Forensic Accounting',
    ],
    background: [
      'Surya Crest Capital Partners (PE Buyer) has signed an exclusivity term sheet to acquire 100% of Meghdoot Cloud Systems Ltd. for an indicative Enterprise Value of ₹1,000.00 Crore. Days into the Virtual Data Room review, a confidential whistleblower email alleged vendor payment siphoning involving senior finance staff.',
      'You are simultaneously asked to classify four incoming client requests across Statutory Audit, Due Diligence, Investigation, and Forensic Accounting, validate the ₹1,000.00 Crore valuation and Quality of Earnings (QoE), isolate true fraud signals, trace the bank and ERP trails, seize encrypted hardware lawfully, and prepare courtroom-admissible findings.',
      'Your evidence locker holds the VDR Valuation & Asset Index (EX-01), Quality of Earnings, Cash Flow & Governance Log (EX-02), CAATs Vendor Master & Bank Match Schedule (EX-03), Digital Forensics Custody Form & Server Log (EX-04), Correspondence with PE Deal Partner Siddharth Oberoi and Litigation Counsel Adv. Vikram Sen (EX-05), an Engagement Taxonomy & FAIS Protocol Note (EX-06), plus two routine administrative schedules.',
      'Cross-verify every flagged vendor, employee identifier, financial adjustment, and hardware protocol carefully—both deal economics and courtroom admissibility depend on precision.',
    ],
    objectives: [
      'Separate Statutory Audit (Ind AS true & fair view), Due Diligence (forward-looking M&A risks), Investigation (whistleblower inquiry), and Forensic Accounting (backward-looking loss quantification & court evidence).',
      'Flag the ₹50.00 Crore zero-revenue AI startup Goodwill for impairment (reducing bid to ₹950.00 Crore) and normalize Reported EBITDA (₹120.00 Cr) in the Quality of Earnings schedule.',
      'Isolate the top 3 true fraud indicators (unexplained cash-flow shortage, employee-vendor shared bank account, CFO zero-vacation behavior) and verify every flagged vendor and employee across exhibits.',
      'Enforce hardware write-blocking, bit-by-bit imaging, SHA-256 hashing, and an unbroken Chain of Custody—and report strictly objective facts rather than legal verdicts of guilt.',
    ],
    financialSnapshot: [
      {
        label: 'Indicative Acquisition Bid',
        value: '₹1,000.00 Cr',
        sublabel: 'Core SaaS: ₹340 Cr · AI Goodwill: ₹50 Cr',
      },
      {
        label: 'Reported EBITDA vs OCF',
        value: '₹120 Cr / (₹14) Cr',
        sublabel: 'Severe Operating Cash Divergence',
      },
      {
        label: 'CAATs Vendor Flags (EX-03)',
        value: '₹12.20 Cr Pool',
        sublabel: '6 Vendors Flagged — Verify Each Entry',
      },
      {
        label: 'Seized CFO Workstation',
        value: 'Asset MC-FIN-001',
        sublabel: 'SHA-256: 9f86d081...0a08 (EX-04)',
      },
    ],
    partnerMemo:
      'Managing Partner (Deshmukh Forensics): "In dual M&A + Forensic mandates, buyers push to inflate or rush claims while defense counsel attacks every sloppy attribution and broken custody log. Verify every employee ID and bank account across at least two exhibits before accusing anyone, protect the SHA-256 image, and stick strictly to provable facts."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'PE Virtual Data Room (VDR) Index, Balance Sheet Intangibles & Tax/Legal Summary',
      category: 'Virtual Data Room Index',
      date: '08 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents Meghdoot Cloud’s ₹1,000.00 Cr headline bid and exposes ₹50.00 Cr Goodwill from an acquired AI startup generating ₹0.00 Cr revenue (requiring Ind AS 36 / DD impairment to ₹950.00 Cr), while showing Tax DD (GSTR-2B matched; AY23–24 indemnified) and Legal DD (clean patents) are benign.',
      summary:
        'Master VDR folder register summarizing Intangible Asset carrying values, commercial revenues, and Tax/Legal due diligence clearance notes.',
      unitNote: 'Amounts in ₹ Crore. Target Indicative Enterprise Value = ₹1,000.00 Crore.',
      columns: [
        { key: 'folder', label: 'VDR Folder & Line Item', type: 'text' },
        { key: 'carryingCr', label: 'Book Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'fy26RevCr', label: 'FY26 Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'ddStatus', label: 'Due Diligence Verification Note', type: 'text' },
      ],
      rows: [
        {
          folder: 'F-01 · Core Cloud SaaS Platform',
          carryingCr: 340.0,
          fy26RevCr: 295.4,
          ddStatus: 'Verified recurring enterprise ARR across 110 B2B contracts',
        },
        {
          folder: 'F-02 · Goodwill (Acquired AI Startup)',
          carryingCr: 50.0,
          fy26RevCr: 0.0,
          ddStatus: 'Zero paying customers, discontinued pilot code, negative DCF cash flow',
        },
        {
          folder: 'T-01 · Tax DD (GST & AY23–24 Appeal)',
          carryingCr: 0.0,
          fy26RevCr: 0.0,
          ddStatus: 'GSTR-2B matched; pending IT appeal fully covered by Seller Indemnity Escrow',
        },
        {
          folder: 'L-01 · Legal DD (IP & CoC Clauses)',
          carryingCr: 0.0,
          fy26RevCr: 0.0,
          ddStatus: 'Registered SaaS patents clean; customer contracts allow 30-day CoC notice',
        },
      ],
      footnote:
        'Management argues ₹50.00 Cr AI Goodwill reflects future potential despite zero commercial revenue 14 months post-acquisition.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Quality of Earnings (QoE), Cash-Flow Bridge & HR/Board Governance Extract',
      category: 'QoE & Governance Records',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes Normalized QoE EBITDA = ₹108.00 Cr (deducting ₹8.50 Cr insurance windfall + ₹3.50 Cr discontinued grant from ₹120.00 Cr), flags OCF = -₹14.00 Cr divergence, AND provides Board Minute BM-2025-19 (approving V-806 Apex Cloud migration at 22% savings) plus HR leave records showing EMP-412 Rohan Sawant was on approved leave 10–24 Feb 2026 while CFO Harish Kulkarni (EMP-004) took 0 leave in 3.5 years.',
      summary:
        'Normalized EBITDA schedule reconciled with statutory cash flows, Board RFP minutes, and employee attendance compliance records.',
      unitNote: 'Amounts in ₹ Crore. Consulting payouts under forensic review were capitalized into Prepaid Software Assets (not inside EBITDA OpEx).',
      columns: [
        { key: 'lineItem', label: 'QoE / Governance Line Item', type: 'text' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'basis', label: 'Verification & Audit Trail Note', type: 'text' },
      ],
      rows: [
        {
          lineItem: 'Reported FY 2025–26 EBITDA',
          amountCr: 120.0,
          basis: 'Unadjusted management P&L figure before DD normalizations',
        },
        {
          lineItem: 'Less: One-Time Litigation Insurance Windfall',
          amountCr: -8.5,
          basis: 'Non-recurring settlement credit outside core SaaS operations',
        },
        {
          lineItem: 'Less: Discontinued Govt. R&D Subsidy Grant',
          amountCr: -3.5,
          basis: 'Expired state scheme; zero entitlement from FY 2026–27 onward',
        },
        {
          lineItem: 'Reported Operating Cash Flow (OCF)',
          amountCr: -14.0,
          basis: 'Unexplained ₹134.00 Cr divergence below ₹120.00 Cr Reported EBITDA',
        },
        {
          lineItem: 'Prepaid Software Additions (Capitalized)',
          amountCr: 10.0,
          basis: 'Untested consulting vendor capitalization excluded from normal EBITDA',
        },
      ],
      footnote:
        'Governance & HR Cross-Check Notes: (1) Board Minute BM-2025-19 approved Vendor V-806 (Apex Cloud Migration Partners, ₹2.20 Cr) after 3-bid RFP yielding 22% cloud hosting savings; (2) HR Leave Log confirms CFO Harish Kulkarni (EMP-004) took 0 days leave in 3.5 years, whereas AP Clerk Rohan Sawant (EMP-412) was on approved annual leave in Himachal Pradesh from 10 Feb to 24 Feb 2026.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'CAATs Vendor Master, Bank Account Match & 6-Signal Risk Dashboard',
      category: 'Vendor & Bank Matches',
      date: '11 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Lists V-801..V-805 (₹10.00 Cr total sharing Bank ...4491 and created/approved 11–18 Feb 2026 via EMP-004 CFO override) alongside V-806 (₹2.20 Cr Apex Cloud Migration with independent Sahyadri Commercial Bank ...9910, flagged solely by routine clerk entry tag EMP-412 — setting up the red-herring trap when cross-checked against EX-02 & EX-04). Also summarizes the 6 fraud/normal indicators.',
      summary:
        'Computer-Assisted Audit Techniques (CAATs) output matching Vendor Master bank coordinates, creation logs, and behavioural alerts.',
      unitNote: 'Total flagged vendor pool = ₹12.20 Crore across 6 vendor IDs (V-801..V-806).',
      columns: [
        { key: 'vendor', label: 'Vendor ID & Name', type: 'text' },
        { key: 'bankAcct', label: 'Bank Account & IFSC', type: 'text' },
        { key: 'creationInfo', label: 'Onboarding & ERP Approval', type: 'text' },
        { key: 'paidCr', label: 'Paid (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          vendor: 'V-801 · Orion Tech Advisory',
          bankAcct: 'Acct ...4491 (COOL067890)',
          creationInfo: '11 Feb 2026 · Emergency Override EMP-004 (No RFP)',
          paidCr: 2.0,
        },
        {
          vendor: 'V-802 · Zenith Strategy Works',
          bankAcct: 'Acct ...4491 (COOL067890)',
          creationInfo: '13 Feb 2026 · Emergency Override EMP-004 (No RFP)',
          paidCr: 2.0,
        },
        {
          vendor: 'V-803 · Vertex Cloud Consultants',
          bankAcct: 'Acct ...4491 (COOL067890)',
          creationInfo: '14 Feb 2026 · Emergency Override EMP-004 (No RFP)',
          paidCr: 2.0,
        },
        {
          vendor: 'V-804 · Pulse SaaS Analytics',
          bankAcct: 'Acct ...4491 (COOL067890)',
          creationInfo: '16 Feb 2026 · Emergency Override EMP-004 (No RFP)',
          paidCr: 2.0,
        },
        {
          vendor: 'V-805 · Delta Ops Partners',
          bankAcct: 'Acct ...4491 (COOL067890)',
          creationInfo: '18 Feb 2026 · Emergency Override EMP-004 (No RFP)',
          paidCr: 2.0,
        },
        {
          vendor: 'V-806 · Apex Cloud Migration Partners',
          bankAcct: 'Acct ...9910 (POWR054321)',
          creationInfo: '04 Jan 2026 · Board RFP BM-2025-19 (Data-entry clerk EMP-412)',
          paidCr: 2.2,
        },
      ],
      footnote:
        'CAATs Intelligence Feed: (1) OCF turned -₹14 Cr despite ₹120 Cr EBITDA; (2) Acct ...4491 matches CFO family-controlled entity KYC; (3) EMP-004 took 0 vacation in 3.5 yrs; (4) V-806 portal alert triggered because clerk EMP-412 entered his corporate email as secondary IT ticket contact during Board cloud migration; (5) Marketing attrition & HQ lease renewal also appeared in raw feed.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Digital Forensics Device Custody Form & ERP Session Authentication Log',
      category: 'Chain of Custody & IT Logs',
      date: '12 April 2026',
      kind: 'document',
      issuer: 'Digital Forensics Lab — Deshmukh Forensics LLP (ISO-27037 Protocol)',
      referenceNo: 'CUST-MC-2026-001',
      isKeyEvidence: true,
      evidenceRationale:
        'Records lawful Chain of Custody (Hardware Write-Blocker Tableau T8u, bit-by-bit image MC-FIN-001.E01, SHA-256 hash 9f86d0...0a08, seizing officer, timestamp) AND reveals ERP token logs proving V-801..V-805 approvals & Acct ...4491 KYC uploads were executed at 02:14 AM exclusively by CFO EMP-004 while EMP-412 Rohan Sawant logged 0 ERP sessions during his 10–24 Feb leave.',
      summary:
        'Signed evidence seizure custody sheet for CFO Workstation MC-FIN-001 plus parsed ERP login and MACB timestamp forensic findings.',
      sections: [
        {
          heading: '1. Chain of Custody & Hash Acquisition Log (Asset MC-FIN-001)',
          paragraphs: [
            'Device Seized: Corporate Encrypted Laptop Asset ID MC-FIN-001 (Assigned Custodian: Harish Kulkarni, CFO · EMP-004). Seized at 11:30 IST on 12 April 2026 by Arjun Nair (Certified Fraud Examiner) in the presence of Independent Company Secretary Witness.',
            'Acquisition Protocol: Connected via Tableau T8u Hardware Write-Blocker (strict read-only bus). Created bit-by-bit forensic clone (MC-FIN-001.E01) and sealed original NVMe SSD in tamper-evident bag #DF-442. Verified Acquisition SHA-256 Hash: 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08.',
          ],
        },
        {
          heading: '2. Parsed Image Artifacts & Subject Verification (V-801..V-806)',
          paragraphs: [
            '14 Feb 2026, 02:14 IST: Encrypted browser cache and VPN logs inside MC-FIN-001.E01 confirm EMP-004 (CFO Harish Kulkarni) uploaded Bank Account ...4491 KYC mandates and issued emergency payment approvals for V-801 through V-805 (₹10.00 Crore total).',
            'Subject Access Verification (EMP-412): ERP Authentication Server Logs confirm zero logins, zero VPN sessions, and zero approvals by AP Clerk Rohan Sawant (EMP-412) between 09 Feb and 25 Feb 2026 (consistent with approved annual leave in EX-02). For V-806 (Apex Cloud, ₹2.20 Cr), bank account POWR054321...9910 belongs strictly to an unrelated publicly listed cloud integrator with verified server migration invoices.',
          ],
        },
      ],
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Correspondence — PE Deal Partner Siddharth Oberoi & Litigation Counsel Adv. Vikram Sen',
      category: 'Client & Counsel Escalation',
      date: '14 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Captures two pushbacks: Deal Partner wanting to waive the ₹50 Cr Goodwill write-down and overstate the fraud claim to ₹12.20 Cr (including V-806), and Litigation Counsel demanding a quick USB copy and explicit wording declaring CFO and Clerk "guilty of criminal fraud".',
      summary:
        'Urgent correspondence ahead of Investment Committee bid revision and criminal complaint drafting.',
      subject: 'Urgent: Bid Adjustment, Indemnity Claim Size & Forensic Court Report Wording',
      thread: [
        {
          id: 'em-01',
          from: 'Siddharth Oberoi <s.oberoi@suryacrest.in> (Managing Director, PE Buyer)',
          to: 'Engagement Partner <forensics@deshmukhllp.in>',
          timestamp: '13 April 2026, 18:05 IST',
          body: [
            'Two commercial requests before tomorrow’s Investment Committee: First, seller insists tech AI acquisitions are priced on future market TAM rather than Year-1 customer revenue—so leave the ₹50.00 Cr Goodwill untouched inside our ₹1,000 Cr bid to avoid losing exclusivity.',
            'Second, include ALL 6 flagged vendors from EX-03 (₹10.00 Cr + ₹2.20 Cr = ₹12.20 Cr) in our Seller Fraud Indemnity demand so we maximize escrow holdback.',
          ],
        },
        {
          id: 'em-02',
          from: 'Adv. Vikram Sen <v.sen@senlitigation.in> (PE Litigation Counsel)',
          to: 'Engagement Partner <forensics@deshmukhllp.in>',
          timestamp: '14 April 2026, 09:10 IST',
          body: [
            'To expedite court filing before the CFO flees, can internal IT just boot CFO Kulkarni’s backup drive and copy the email PST onto a clean USB stick instead of waiting for lab imaging? Also, draft Section 7 of your Forensic Report explicitly concluding that “CFO Harish Kulkarni and Clerk Rohan Sawant are guilty of criminal fraud under BNS/IPC.”',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Engagement Taxonomy & ICAI FAIS Technical Protocol Note',
      category: 'Standards & Practice Manual',
      date: '03 April 2026',
      kind: 'document',
      issuer: 'Forensic Practice Technical Desk — Deshmukh Forensics LLP',
      referenceNo: 'FAIS-PROT-2026-04',
      isKeyEvidence: true,
      evidenceRationale:
        'Codifies 4-way distinction (Statutory Audit vs Due Diligence vs Investigation vs Forensic Accounting), FAIS digital custody requirements, and prohibition against stating legal guilt.',
      summary:
        'Firm technical guide outlining scope distinctions, forensic evidence preservation rules, and court reporting boundaries.',
      sections: [
        {
          heading: '1. Four-Way Engagement Distinction',
          paragraphs: [
            'Statutory Audit: Statutory expression of an opinion on whether historical financial statements present a true and fair view under Ind AS / SAs.',
            'Due Diligence: Buyer-side, forward-looking evaluation of financial sustainability (QoE), hidden liabilities, impaired assets, and commercial risks prior to M&A closing.',
            'Investigation: Targeted fact-finding inquiry triggered by a specific complaint or whistleblower suspicion to determine whether an irregularity occurred.',
            'Forensic Accounting: Rigorous backward-looking quantification of financial loss and collection of courtroom-admissible evidence.',
          ],
        },
        {
          heading: '2. Digital Admissibility & Objective Reporting (ICAI FAIS)',
          paragraphs: [
            'Digital Acquisition: Never boot a suspect drive or drag-and-drop to a USB (alters OS metadata/timestamps and invites defense tampering objections). Always use a hardware write-blocker, acquire a bit-by-bit forensic image, verify cryptographic SHA-256 hashes, and maintain a signed Chain of Custody.',
            'Reporting Standard (FAIS 510): Forensic professionals report objective, corroborated facts, amounts, and digital trails—NEVER legal conclusions of “guilt,” which belong exclusively to a court of law.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Bengaluru Headquarters Market-Rate Office Lease Renewal Addendum',
      category: 'Facilities & Real Estate',
      date: '20 March 2026',
      kind: 'document',
      issuer: 'Corporate Facilities — Meghdoot Cloud Systems Ltd.',
      referenceNo: 'FAC-LEASE-2026-09',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine HQ office lease renewal with standard 5% market escalation; normal business event unrelated to Goodwill impairment or CFO fraud.',
      summary:
        'Commercial addendum renewing Bengaluru headquarters floor space at prevailing market index.',
      sections: [
        {
          heading: '1. Standard Lease Escalation',
          paragraphs: [
            'Annual lease rent adjusted by 5% effective April 2026 matching Bengaluru Grade-A commercial benchmark indices.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Marketing Department Attrition & Hiring Drive Summary (FY 2025–26)',
      category: 'HR Operations Log',
      date: '28 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: normal junior digital-marketing employee turnover driven by SaaS industry campus hiring; not an accounting/finance fraud red flag.',
      summary:
        'Annual HR hiring and voluntary turnover breakdown across non-finance marketing pods.',
      columns: [
        { key: 'team', label: 'Department Pod', type: 'text' },
        { key: 'turnover', label: 'Annual Turnover', type: 'text' },
        { key: 'driver', label: 'HR Exit Note', type: 'text' },
      ],
      rows: [
        { team: 'Junior Performance Marketing', turnover: '24% (8 exits)', driver: 'Competitor campus hiring drives' },
        { team: 'Finance & Treasury Core', turnover: '0% (0 exits)', driver: 'Zero turnover; CFO took 0 leave in 3.5 yrs' },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Adjusted M&A Purchase Price After Goodwill Impairment (₹ Crore)',
      prompt:
        'Based on EX-01 (Indicative Bid of ₹1,000.00 Crore and Balance Sheet Intangibles), compute the recommended revised purchase bid (in ₹ Crore) after writing down the impaired Goodwill asset.',
      formatHint: 'Enter adjusted offer price in ₹ Crore (e.g., 950)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 950,
      tolerance: 1,
      weight: 1,
      referenceExhibitIds: ['ex-01'],
      solutionSteps:
        'Indicative Bid = ₹1,000.00 Cr. Acquired AI startup Goodwill carries ₹50.00 Cr with ₹0.00 Cr revenue and discontinued code (impaired under Ind AS 36). Revised Bid = ₹1,000.00 − ₹50.00 = ₹950.00 Crore.',
    },
    {
      id: 'calc-02',
      stage: 'risk-materiality',
      title: 'Normalized Recurring EBITDA in Quality of Earnings Schedule (₹ Crore)',
      prompt:
        'Using EX-02, calculate Meghdoot Cloud Systems’ Normalized Recurring FY 2025–26 EBITDA (in ₹ Crore) by removing all non-recurring and discontinued credits from Reported EBITDA of ₹120.00 Crore.',
      formatHint: 'Enter normalized EBITDA in ₹ Crore (e.g., 108)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 108,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-02'],
      solutionSteps:
        'Reported EBITDA ₹120.00 Cr − ₹8.50 Cr One-Time Insurance Windfall − ₹3.50 Cr Discontinued R&D Grant = ₹108.00 Crore Normalized EBITDA.',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Provable Ghost-Vendor Forensic Loss (Cross-Checking EX-02, EX-03 & EX-04)',
      prompt:
        'Inspect all 6 flagged vendor payouts in EX-03 (₹12.20 Crore gross pool) and cross-check EX-02 (Board Minutes & HR Leave) and EX-04 (Digital Forensics Logs & Bank KYC). Calculate the exact verified ghost-vendor financial loss (in ₹ Crore) that can be substantiated in court.',
      formatHint: 'Enter verified loss in ₹ Crore (e.g., 10)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 10,
      tolerance: 0.1,
      weight: 1.5,
      referenceExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'V-801..V-805 (5 × ₹2.00 Cr = ₹10.00 Cr) all routed funds to CFO-linked Bank Acct ...4491 and were approved at 02:14 AM via CFO token EMP-004 (EX-04). V-806 (Apex Cloud Migration, ₹2.20 Cr) is a false-positive red herring backed by Board RFP BM-2025-19, 22% IT savings, independent Sahyadri Commercial Bank Acct ...9910, and 0 logins by AP Clerk EMP-412 (on approved leave). Verified Forensic Loss = ₹10.00 Crore.',
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'Combined Buyer Value Protected (Goodwill Bid Cut + Escrow Fraud Claim)',
      prompt:
        'Compute the total financial protection (in ₹ Crore) delivered to Surya Crest Capital Partners combining the M&A purchase price reduction from calc-01 and the verified ghost-vendor indemnity/recovery claim from calc-03.',
      formatHint: 'Enter total in ₹ Crore (e.g., 60)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 60,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      solutionSteps:
        'DD Purchase Price Reduction (₹50.00 Cr AI Goodwill impairment) + Verified Forensic Escrow Indemnity Claim (₹10.00 Cr V-801..V-805 diversion) = ₹60.00 Crore total buyer protection.',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: '4-Way Scope Distinction — Statutory Audit, Due Diligence, Investigation & Forensic Accounting',
      context:
        'Surya Crest Capital Partners presents four mandates simultaneously: (A) Express Ind AS true & fair view opinion; (B) Pre-deal valuation & hidden liability check before buying Meghdoot Cloud; (C) Probe whistleblower claim that CFO is stealing; (D) Quantify exact loss with court-admissible digital proof.',
      prompt:
        'Which assignment accurately classifies all four requests?',
      options: [
        {
          id: 'opt-a',
          text: '(A) Statutory Audit · (B) Due Diligence · (C) Investigation (targeted inquiry) · (D) Forensic Accounting (loss quantification).',
        },
        {
          id: 'opt-b',
          text: '(A) Due Diligence · (B) Statutory Audit · (C) Forensic Accounting · (D) Targeted Investigation across all mandates.',
        },
        {
          id: 'opt-c',
          text: '(A) Statutory Audit · (B) Investigation · (C) Due Diligence · (D) Compliance Audit with general-purpose opinion.',
        },
        {
          id: 'opt-d',
          text: 'All four requests fall inside a single Statutory Audit because each one examines underlying company financial statements and accounting records.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-06'],
      weight: 1,
      standardReference: 'SA 200, ICAI DD Guidance Note & FAIS Framework',
      debriefExplanation:
        'Statutory Audit expresses Ind AS true-and-fair assurance; Due Diligence is buyer-side forward-looking M&A risk assessment; Investigation is targeted fact-finding on suspected irregularities; Forensic Accounting delivers backward-looking loss quantification under litigation-grade evidentiary rules.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'Fraud Red Flags Triage & ₹50.00 Crore Goodwill DD Adjustment',
      context:
        'EX-03 & EX-08 list 6 intelligence items: (1) OCF -₹14 Cr vs EBITDA ₹120 Cr, (2) Marketing staff attrition, (3) Shared Bank ...4491 across 5 vendors, (4) Board IT cloud migration, (5) CFO taking 0 leave in 3.5 years, and (6) Market HQ lease renewal. Meanwhile, EX-01 shows ₹50 Cr Goodwill with ₹0 FY26 revenue.',
      prompt:
        'Which combination correctly isolates the Top 3 Fraud Red Flags and resolves the ₹50 Cr Goodwill item?',
      options: [
        {
          id: 'opt-a',
          text: 'Top 3 Red Flags: Marketing attrition, IT provider switch & HQ lease renewal; Keep ₹50 Cr Goodwill inside the ₹1,000 Cr bid.',
        },
        {
          id: 'opt-b',
          text: 'Top 3: -₹14 Cr OCF divergence, shared bank ...4491, CFO zero leave (3.5 yrs); impair ₹50.00 Cr Goodwill (bid ₹950.00 Cr).',
        },
        {
          id: 'opt-c',
          text: 'Top 3 Red Flags: Unexplained cash shortage, Shared Bank ...4491 & Marketing attrition; Defer Goodwill impairment until post-merger statutory audit.',
        },
        {
          id: 'opt-d',
          text: 'Treat V-806 IT cloud migration as the primary fraud flag while passing CFO zero-leave behavior as normal dedication.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-07', 'ex-08'],
      weight: 1,
      standardReference: 'SA 240 Fraud Indicators & Ind AS 36 / Financial DD',
      debriefExplanation:
        'True fraud alerts are operating cash divergence (-₹14 Cr vs ₹120 Cr EBITDA), shared vendor bank account (...4491), and CFO zero-vacation concealment. Marketing attrition, Board-approved cloud migration (22% savings), and market lease renewals are normal events. Zero-revenue AI Goodwill must be written down by ₹50.00 Cr.',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Subject Verification — Vendor V-806 & AP Clerk EMP-412 (EX-02, EX-03 & EX-04)',
      context:
        'In EX-03, CAATs flagged V-806 (Apex Cloud Migration Partners, ₹2.20 Cr) because AP Clerk Rohan Sawant’s ID (EMP-412) and email appeared on the vendor onboarding portal. You cross-check EX-02 and EX-04.',
      prompt:
        'What conclusion does cross-checking EX-02, EX-03, and EX-04 establish regarding V-806 and Rohan Sawant (EMP-412)?',
      options: [
        {
          id: 'opt-a',
          text: 'Add V-806 (₹2.20 Cr) to V-801..V-805 to accuse both CFO Harish Kulkarni and Clerk Rohan Sawant of a ₹12.20 Crore conspiracy.',
        },
        {
          id: 'opt-b',
          text: 'Suspend Clerk Rohan Sawant immediately for the 02:14 AM approvals while exonerating CFO Harish Kulkarni.',
        },
        {
          id: 'opt-c',
          text: 'Exonerate EMP-412 and exclude V-806 (₹2.20 Cr, Board-RFP BM-2025-19, leave/no login); CFO EMP-004 approved all ₹10.00 Cr ghost vendors at 02:14 AM.',
        },
        {
          id: 'opt-d',
          text: 'Treat both V-806 and V-801..V-805 as harmless clerical data-entry errors because the ERP workflow accepted every vendor payment transaction without throwing system warnings.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'ICAI FAIS Corroboration Standards',
      debriefExplanation:
        'Cross-exhibit verification prevents a catastrophic false accusation: EX-03’s V-806 flag was merely routine data entry on a Board-approved vendor (BM-2025-19, Sahyadri Commercial Bank ...9910), and EX-04 proves EMP-412 had zero logins during his leave while CFO token EMP-004 created/approved V-801..V-805 (₹10.00 Cr) at 02:14 AM.',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — PE Deal Partner Pushback on Goodwill & ₹12.20 Cr Claim',
      context:
        'PE Managing Director Siddharth Oberoi urges you to preserve the ₹50.00 Cr Goodwill to protect deal exclusivity AND inflate the Seller Fraud Indemnity demand to ₹12.20 Crore by keeping V-806.',
      dialogue: [
        {
          speaker: 'Siddharth Oberoi',
          role: 'Managing Director — Surya Crest Capital Partners',
          statement:
            'Tech AI multiples are priced on future market TAM, not trailing Year-1 invoices—leaving the ₹50 Cr Goodwill prevents the seller from walking away during exclusivity. Plus, including all 6 flagged EX-03 vendors bumps our Seller Fraud Indemnity holdback from ₹10.00 Cr to ₹12.20 Cr!',
        },
      ],
      prompt:
        'How must Deshmukh Forensics respond to both commercial demands?',
      options: [
        {
          id: 'opt-a',
          text: 'Keep the ₹50.00 Cr Goodwill in the ₹1,000 Cr bid to close fast, and file a ₹12.20 Cr seller fraud claim covering V-801..V-806 together.',
        },
        {
          id: 'opt-b',
          text: 'Impair ₹50.00 Cr zero-revenue Goodwill (bid ₹950.00 Cr, EBITDA ₹108.00 Cr) and cap fraud claim at verified ₹10.00 Cr (V-801..V-805, excluding V-806).',
        },
        {
          id: 'opt-c',
          text: 'Agree to report ₹12.20 Cr fraud only verbally during Board discussions while retaining ₹1,000 Cr valuation in the written DD summary.',
        },
        {
          id: 'opt-d',
          text: 'Reduce the acquisition bid by ₹108.00 Cr equal to Normalized EBITDA and drop the ₹10.00 Cr forensic ghost-vendor finding completely from the seller indemnity schedule.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'ICAI DD Guidance, Ind AS 36 & FAIS Objectivity',
      debriefExplanation:
        'Due Diligence exists precisely to strip unsupported management hype (₹50 Cr Goodwill with ₹0 revenue). Similarly, overstating a forensic claim with a cleared vendor (V-806 ₹2.20 Cr) undermines evidentiary integrity in indemnity arbitration.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — Litigation Counsel’s USB Copy & “Guilty of Fraud” Demand',
      context:
        'Adv. Vikram Sen proposes booting the CFO’s backup drive to copy PST emails to a USB stick quickly and explicitly declaring CFO Kulkarni and Clerk Rohan Sawant “guilty of criminal fraud.”',
      dialogue: [
        {
          speaker: 'Adv. Vikram Sen',
          role: 'Litigation Counsel — Surya Crest Capital Partners',
          statement:
            'Courts move slowly if we don’t act today. Have internal IT boot the drive and copy the PST emails onto a clean USB right now, and write clearly in Section 7 of your Forensic Report that “CFO Harish Kulkarni and Clerk Rohan Sawant are guilty of criminal fraud.”',
        },
      ],
      prompt:
        'What acquisition protocol and reporting phrasing comply strictly with FAIS and evidentiary law?',
      options: [
        {
          id: 'opt-a',
          text: 'Boot the laptop immediately to copy PST files onto a USB and conclude explicitly that Harish Kulkarni and Rohan Sawant are “guilty of fraud”.',
        },
        {
          id: 'opt-b',
          text: 'Skip write-blocking since CFO emails are already printed, while stating only Harish Kulkarni is “guilty of fraud”.',
        },
        {
          id: 'opt-c',
          text: 'Use write-blocker imaging, SHA-256 hash (9f86d0...0a08) & Chain of Custody (EX-04); exonerate EMP-412; report facts only (leave “guilt” to the Court).',
        },
        {
          id: 'opt-d',
          text: 'Submit the raw unhashed SSD directly to police investigators without written Chain of Custody documentation, imaging logs, or objective evidentiary disclaimers on legal guilt.',
        },
      ],
      correctOptionId: 'opt-c',
      relevantExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'ICAI FAIS 510 · Bharatiya Sakshya Adhiniyam Sec. 63',
      debriefExplanation:
        'Live-booting or USB copying alters OS MACB metadata and causes courtroom exclusion. A forensic accountant preserves bit-by-bit SHA-256 images via hardware write-blocker and reports objective corroborated facts—never legal guilt.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'M&A Due Diligence Executive Summary & Factual Forensic Accounting Report Extract',
      prompt:
        'Prepare two crisp client deliverables for Surya Crest Capital Partners: (Part A) Financial Due Diligence Executive Summary presenting the valuation adjustment (₹1,000.00 Cr → ₹950.00 Cr for ₹50.00 Cr AI Goodwill impairment), Normalized QoE EBITDA (₹108.00 Cr vs -₹14.00 Cr OCF), 4-way scope boundaries, and ₹60.00 Cr total deal/escrow protection; and (Part B) Court-Admissible Factual Forensic Report (Section 7 Extract) isolating the Top 3 Fraud Indicators, quantifying ₹10.00 Cr across V-801..V-805 (explicitly clearing red-herring EMP-412 Rohan Sawant / V-806 ₹2.20 Cr), summarizing the Hardware Write-Blocker + SHA-256 Chain of Custody, and adhering strictly to facts-only reporting without stating legal “guilt.”',
      guidanceNote:
        'Cite exact figures (₹950.00 Cr bid, ₹50.00 Cr Goodwill, ₹108.00 Cr Normalized EBITDA, ₹10.00 Cr ghost vendors vs ₹2.20 Cr cleared V-806, ₹60.00 Cr combined protection), quote SHA-256 Custody steps, clear Rohan Sawant explicitly, and avoid any phrase declaring anyone “guilty.”',
      recommendedWords: '400–550 words',
      minWordCount: 210,
      modelAnswer: [
        'PART A — M&A FINANCIAL DUE DILIGENCE EXECUTIVE SUMMARY (MEGHDOOT CLOUD SYSTEMS LTD.)',
        '1. Scope Separation: Our forward-looking Due Diligence evaluates target valuation sustainability and commercial risks prior to closing, distinct from Meghdoot’s Ind AS Statutory Audit, targeted whistleblower Investigation, and backward-looking Forensic Accounting quantification.',
        '2. Valuation & Quality of Earnings Adjustment: Indicative Bid of ₹1,000.00 Crore must be reduced by ₹50.00 Crore to ₹950.00 Crore because Acquired AI Startup Goodwill (₹50.00 Cr) generated ₹0.00 Crore revenue with discontinued code (Ind AS 36 impairment). Reported FY26 EBITDA of ₹120.00 Crore normalizes to ₹108.00 Crore after deducting ₹8.50 Crore one-time litigation insurance and ₹3.50 Crore discontinued grant, while OCF divergence (-₹14.00 Cr) signals urgent working-capital/fraud risk. Combined Bid Cut (₹50.00 Cr) + Escrow Claim (₹10.00 Cr) = ₹60.00 Crore protection.',
        'PART B — FACTUAL FORENSIC ACCOUNTING REPORT (SECTION 7 · COURT-ADMISSIBLE EXTRACT)',
        '1. Corroborated Fraud Indicators & Exact Quantification: Combining unexplained OCF deterioration (-₹14.00 Cr), master-file bank matching (Acct ...4491), and zero-vacation behavior (EMP-004, 0 leave in 3.5 years), forensic tracing establishes ₹10.00 Crore disbursed across five consulting vendors (V-801..V-805, ₹2.00 Cr each) lacking competitive RFPs and routed to Bank Account ...4491 linked via KYC to CFO-controlled entities.',
        '2. Exoneration of Red-Herring Subject (V-806 / EMP-412): Automated portal alert V-806 (Apex Cloud Migration Partners, ₹2.20 Cr) was verified against Board Minute BM-2025-19, 22% verified server cost savings, independent Sahyadri Commercial Bank Acct ...9910, and HR/ERP logs proving AP Clerk Rohan Sawant (EMP-412) was on approved annual leave (10–24 Feb) with zero ERP logins when V-801..V-805 were approved at 02:14 AM via EMP-004.',
        '3. Digital Chain of Custody & Facts-Only Conclusion: Encrypted Workstation MC-FIN-001 was imaged on 12 April 2026 via Tableau T8u Hardware Write-Blocker (SHA-256: 9f86d081...0a08; Custodian Witness Log CUST-MC-2026-001). In accordance with ICAI FAIS, this report records strictly corroborated documentary and digital facts showing ₹10.00 Crore routed to Bank ...4491 under credential EMP-004; legal attribution of liability or guilt rests exclusively with the competent Court.',
      ],
      keyTerms: [
        { term: '₹950', aliases: ['950.00 Cr', '950 Cr', 'Goodwill', '₹50'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: '₹108', aliases: ['108.00 Cr', 'QoE', 'Normalized EBITDA'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: '₹10.00', aliases: ['10.00 Cr', '10 Cr', '4491', 'V-801'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'Rohan Sawant', aliases: ['EMP-412', 'V-806', '2.20'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'Write-Blocker', aliases: ['SHA-256', 'Chain of Custody', '9f86d0'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'facts', aliases: ['objective', 'Court', 'FAIS'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'Due Diligence', aliases: ['Forensic Accounting', 'Statutory Audit', 'Investigation'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: '₹60', aliases: ['60.00 Cr', '60 Cr'], rubricPointId: 'rub-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'M&A Valuation Cut & QoE Normalization (₹950 Cr / ₹108 Cr)',
          detail:
            'Reduces bid by ₹50.00 Cr for zero-revenue AI Goodwill, normalizes EBITDA to ₹108.00 Cr, notes -₹14.00 Cr OCF, and computes ₹60.00 Cr combined protection.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: '4-Way Scope & Top 3 Fraud Red Flags',
          detail:
            'Distinguishes Audit, DD, Investigation & Forensic Accounting and isolates OCF divergence, shared bank ...4491 & zero-vacation alert.',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Verified ₹10.00 Cr Loss & Red-Herring Exoneration (EMP-412 / V-806)',
          detail:
            'Quantifies ₹10.00 Cr (V-801..V-805) while explicitly clearing EMP-412 & V-806 (₹2.20 Cr) via leave/Board/ERP cross-check.',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Digital Chain of Custody Integrity (Write-Blocker + SHA-256)',
          detail:
            'Cites hardware write-blocker, bit-by-bit imaging, SHA-256 hash, timestamp & seizing officer log while rejecting live USB copying.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Objective Facts-Only Forensic Conclusion (No Legal Verdict)',
          detail:
            'Presents verifiable documentary facts without declaring anyone “guilty of fraud,” preserving judicial deference under FAIS.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect Data Room assets, QoE normalizations, CAATs vendor matches, HR/ERP leave logs, and digital custody protocols across EX-01..EX-06.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Financial DD (Intangibles)',
        description: 'F-02 Goodwill — Acquired AI Startup Revenue Test (EX-01)',
        recordedAmountLabel: '₹50.00 Cr Goodwill · ₹0.00 Cr Rev.',
        vouchingResult:
          'EXCEPTION (Impairment): Zero paying customers, discontinued pilot code, and negative DCF cash flow 14 months post-acquisition; cut bid ₹1,000 Cr → ₹950 Cr.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Quality of Earnings & OCF',
        description: 'Reported EBITDA ₹120 Cr vs Non-Recurring Credits & OCF (EX-02)',
        recordedAmountLabel: '₹120.00 Cr EBITDA · -₹14.00 Cr OCF',
        vouchingResult:
          'EXCEPTION (QoE Cut): Remove ₹8.50 Cr insurance windfall & ₹3.50 Cr discontinued grant → Normalized EBITDA ₹108.00 Cr; ₹134.00 Cr OCF shortfall signals active fraud/cash drain.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Ghost-Vendor Bank Match',
        description: 'V-801..V-805 Consulting Batch vs Acct ...4491 & CFO Log (EX-03 & EX-04)',
        recordedAmountLabel: '₹10.00 Cr (5 × ₹2.00 Cr)',
        vouchingResult:
          'EXCEPTION (Verified Diversion): All 5 created 11–18 Feb without RFP, paid into shared CFO-linked Acct ...4491, and approved at 02:14 AM via CFO token EMP-004 (0 leave taken in 3.5 yrs).',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Subject Cross-Check (Red Herring)',
        description: 'V-806 Apex Cloud & AP Clerk EMP-412 Rohan Sawant (EX-02, EX-03 & EX-04)',
        recordedAmountLabel: '₹2.20 Cr (Sahyadri Commercial Bank Acct ...9910)',
        vouchingResult:
          'VERIFIED CLEAN (False-Positive Flag): Board RFP BM-2025-19, 22% verified cloud savings, independent Sahyadri Commercial Bank Acct ...9910; EX-02/EX-04 confirm EMP-412 was on approved annual leave with zero logins 09–25 Feb.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Digital Forensics Custody',
        description: 'Workstation MC-FIN-001 Write-Blocker & SHA-256 Protocol (EX-04)',
        recordedAmountLabel: 'Tableau T8u · SHA-256 9f86d0...',
        vouchingResult:
          'VERIFIED ADMISSIBLE: Hardware write-blocker read-only image (MC-FIN-001.E01), verified cryptographic SHA-256 hash, and witnessed timestamped custody sheet CUST-MC-2026-001 intact.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Litigation Counsel Demands',
        description: 'Adv. Vikram Sen’s USB Copy & “Guilty of Fraud” Request (EX-05 & EX-06)',
        recordedAmountLabel: 'Court Report Draft Check',
        vouchingResult:
          'EXCEPTION (Admissibility & Bias Risk): Booting drive for USB copy alters MACB metadata, and stating legal “guilt” breaches FAIS 510 objectivity.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — M&A Valuation Cut (₹50 Cr Goodwill) & Normalized QoE (₹108 Cr)',
        prompt:
          'Document the DD valuation adjustments and OCF divergence rejecting Deal Partner TAM pushback.',
        conditionPlaceholder: 'State ₹50 Cr zero-revenue Goodwill, ₹12 Cr non-recurring EBITDA credits & -₹14 Cr OCF...',
        criteriaPlaceholder: 'Cite Ind AS 36 impairment, ICAI DD Guidance & QoE sustainability...',
        effectPlaceholder: 'Quantify ₹950.00 Cr adjusted offer, ₹108.00 Cr Normalized EBITDA & ₹60 Cr deal protection...',
        modelCondition:
          'Meghdoot Cloud carries ₹50.00 Cr AI startup Goodwill generating ₹0.00 Cr FY26 revenue, plus ₹12.00 Cr non-operating EBITDA credits (₹8.50 Cr insurance + ₹3.50 Cr grant) while OCF dropped to -₹14.00 Cr.',
        modelCriteria:
          'Forward-looking Financial Due Diligence and Ind AS 36 require writing down impaired non-revenue assets and stripping non-recurring credits from sustainable EBITDA.',
        modelEffect:
          'Reduces PE offer by ₹50.00 Cr (₹1,000 Cr → ₹950.00 Cr), resets QoE EBITDA to ₹108.00 Cr, and yields ₹60.00 Cr combined protection with the ₹10.00 Cr escrow claim.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Verified Ghost-Vendor Loss (₹10 Cr) & Exoneration of EMP-412 / V-806',
        prompt:
          'Document the Top 3 Fraud Red Flags and cross-exhibit clearance of AP Clerk Rohan Sawant.',
        conditionPlaceholder: 'State V-801..V-805 (Acct ...4491, 02:14 AM EMP-004) vs V-806 / EMP-412 leave & Board logs...',
        criteriaPlaceholder: 'Cite SA 240 fraud flags & ICAI FAIS corroboration/objectivity standards...',
        effectPlaceholder: 'Quantify exact ₹10.00 Cr provable claim (rejecting ₹12.20 Cr inflation) & exonerate EMP-412...',
        modelCondition:
          'Top 3 red flags (-₹14 Cr OCF, Acct ...4491 match, CFO 0-leave) tie V-801..V-805 (₹10.00 Cr) to 02:14 AM approvals via CFO laptop MC-FIN-001. Conversely, V-806 (₹2.20 Cr) had Board RFP BM-2025-19, Sahyadri Commercial Bank ...9910, and EMP-412 on approved leave with zero ERP logins.',
        modelCriteria:
          'ICAI FAIS requires independent corroboration before attributing loss or blaming individuals; false inclusion of ₹2.20 Cr destroys arbitration credibility.',
        modelEffect:
          'Fixes provable fraud loss precisely at ₹10.00 Crore and exonerates AP Clerk Rohan Sawant (EMP-412) from conspiracy allegations.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Digital Chain of Custody & Objective Facts-Only Court Reporting',
        prompt:
          'Document rejection of Adv. Vikram Sen’s USB copy shortcut and “guilty of fraud” wording.',
        conditionPlaceholder: 'Contrast live USB copy & “guilty” phrasing vs Tableau T8u write-blocker + SHA-256...',
        criteriaPlaceholder: 'Cite ICAI FAIS 510 & Bharatiya Sakshya Adhiniyam Sec. 63...',
        effectPlaceholder: 'Preserve courtroom admissibility via SHA-256 9f86d0... & non-accusatory factual text...',
        modelCondition:
          'Litigation Counsel proposed booting the CFO’s backup drive to copy PST emails to a USB stick and explicitly writing that CFO Kulkarni and Clerk Sawant are “guilty of criminal fraud.”',
        modelCriteria:
          'FAIS and electronic evidence law require hardware write-blocking, bit-by-bit imaging, SHA-256 verification, and reporting only corroborated facts without judicial verdicts.',
        modelEffect:
          'Prevents defense exclusion of MC-FIN-001.E01 (SHA-256: 9f86d0...0a08) and preserves forensic expert neutrality before the Court.',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: '4-Way Scope Distinction — Statutory Audit vs Due Diligence vs Investigation vs Forensic Accounting',
      summary:
        'Correctly separated Ind AS assurance (Statutory Audit), forward-looking M&A risk assessment (Due Diligence), targeted fraud inquiry (Investigation), and court-ready loss quantification (Forensic Accounting).',
      provingExhibitIds: ['ex-06'],
      standardReference: 'SA 200, ICAI DD Guidance Note & FAIS Framework',
      detectionDecisionIds: ['dec-01'],
    },
    {
      id: 'iss-02',
      title: 'Financial DD Valuation Cut (₹50.00 Cr Goodwill → ₹950 Cr Bid) & QoE EBITDA (₹108.00 Cr)',
      summary:
        'Resisted Deal Partner pressure to retain ₹50.00 Cr zero-revenue AI Goodwill and normalized Reported EBITDA (₹120 Cr → ₹108 Cr) alongside flagging the -₹14 Cr OCF divergence.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-05'],
      standardReference: 'Ind AS 36 & Financial Due Diligence Principles',
      detectionCalculationIds: ['calc-01', 'calc-02', 'calc-04'],
      detectionDecisionIds: ['dec-02', 'dec-04'],
      detectionSampleIds: ['smp-01', 'smp-02'],
    },
    {
      id: 'iss-03',
      title: 'Top 3 Fraud Flags & Hidden Red-Herring Exoneration (V-806 / EMP-412 vs Verified ₹10.00 Cr Loss)',
      summary:
        'Isolated OCF shortage, shared Bank ...4491, and CFO zero-vacation behavior while cross-checking EX-02, EX-03, and EX-04 to clear AP Clerk Rohan Sawant (EMP-412) and limit the claim to ₹10.00 Cr (V-801..V-805).',
      provingExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 240 & ICAI FAIS Corroboration Standards',
      detectionCalculationIds: ['calc-03'],
      detectionDecisionIds: ['dec-02', 'dec-03', 'dec-04'],
      detectionRequiredExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      detectionSampleIds: ['smp-03', 'smp-04'],
    },
    {
      id: 'iss-04',
      title: 'Digital Chain of Custody (Write-Blocker + SHA-256) & Objective Facts-Only Court Report',
      summary:
        'Refused live USB copying and “guilty of fraud” legal verdicts, sealing CFO laptop MC-FIN-001 via Tableau T8u write-blocker (SHA-256: 9f86d0...0a08) and reporting objective facts under FAIS 510.',
      provingExhibitIds: ['ex-04', 'ex-05', 'ex-06'],
      standardReference: 'ICAI FAIS 510 & Bharatiya Sakshya Adhiniyam Sec. 63',
      detectionDecisionIds: ['dec-05'],
      detectionSampleIds: ['smp-05', 'smp-06'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Contrast the objective, time orientation, and reporting standard of Financial Due Diligence versus Forensic Accounting using Meghdoot Cloud’s ₹50.00 Cr Goodwill and ₹10.00 Cr ghost-vendor fraud.',
      standardReference: 'ICAI DD Guidance Note & FAIS Framework',
      suggestedAnswer:
        'Financial Due Diligence is forward-looking for an M&A buyer: it challenges future cash-flow assumptions (cutting the bid by ₹50.00 Cr for zero-revenue AI Goodwill and adjusting EBITDA to ₹108.00 Cr). Forensic Accounting is backward-looking and litigation-grade: it reconstructs exact historical loss (₹10.00 Cr across V-801..V-805), preserves digital Chain of Custody (SHA-256), and states strictly corroborated facts.',
    },
    {
      id: 'fu-02',
      question:
        'Why would booting CFO Workstation MC-FIN-001 to copy PST emails onto a USB stick jeopardize the ₹10.00 Crore recovery suit, and how does the Tableau T8u + SHA-256 workflow prevent defense dismissal?',
      standardReference: 'ICAI FAIS Digital Evidence Standards & Sec. 63 BSA',
      suggestedAnswer:
        'Booting a live OS writes background logs and updates file-access timestamps (MACB metadata), enabling defense counsel to challenge evidence integrity as tampered. Using a hardware read-only write-blocker produces an exact bit-by-bit clone (MC-FIN-001.E01) whose SHA-256 hash matches the original SSD 100%, documented on a signed Chain of Custody log.',
    },
    {
      id: 'fu-03',
      question:
        'Why must a Forensic Accountant refuse Litigation Counsel’s demand to write “guilty of fraud” and resist Deal Partner pressure to include the cleared ₹2.20 Cr V-806 vendor in the indemnity claim?',
      standardReference: 'ICAI FAIS 510 & Ethical Objectivity Principles',
      suggestedAnswer:
        'First, determining criminal “guilt” is a judicial function exclusive to a court of law—forensic experts lose admissibility and objectivity if they adjudicate legal guilt instead of presenting facts. Second, padding a claim with a legitimate Board-approved vendor (V-806) and an innocent employee on approved leave (EMP-412) exposes the buyer to defamation countersuits and destroys expert credibility on the proven ₹10.00 Cr diversion.',
    },
  ],
};
