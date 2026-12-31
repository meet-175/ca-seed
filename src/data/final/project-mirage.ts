import type { FinalCaseDefinition } from './types';

export const PROJECT_MIRAGE_CASE: FinalCaseDefinition = {
  id: 'project-mirage',
  clientId: 'forensic',
  caseCode: 'FIN-SA240-MIRAGE',
  title: 'Project Mirage — Shell Layering & Forensic Money Trail',
  subtitle:
    '6-Entity Bank Statement Forensics, Benami Asset Tracing, SA 240 & FAIS Fraud Triangle Documentation & Section 143(12) Form ADT-4 Escalation',
  auditType:
    'Forensic Money Trail Investigation & Statutory Fraud Reporting — SA 240, ICAI FAIS & Companies Act Sec. 143(12) (Form ADT-4)',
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
    clientName: 'Apex Horizon Textiles Ltd. (AHTL)',
    entityProfile:
      'Listed Textile & Yarn Manufacturer · ₹12.00 Cr Consortium Loan Drawdown · ₹8.00 Cr Suspect Shell Disbursements · Mumbai & Bhiwandi',
    roleTitle: 'Lead Forensic & Statutory Engagement Partner — Deshmukh & Associates LLP',
    reportingPeriod: 'Q4 FY 2025–26 Forensic Review (January 2026 Banking Cycle)',
    applicableStandards: [
      'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements (Fraud Triangle & Management Override)',
      'ICAI Forensic Accounting and Investigation Standards (FAIS) — Evidence Preservation & Fund-Tracing Protocol',
      'Companies Act, 2013 — Section 143(12) & Rule 13 of Companies (Audit and Auditors) Rules, 2014 (Form ADT-4 ≥ ₹1.00 Crore)',
      'Prohibition of Benami Property Transactions Act, 1988 & CARO 2020 Clause 3(xi)',
    ],
    background: [
      'Apex Horizon Textiles Ltd. (AHTL) drew ₹12.00 Crore on 04 January 2026 under an expanded working-capital facility from State Consortium Bank, governed by a strict Debt-to-EBITDA covenant requiring FY 2025–26 EBITDA to stay at or above ₹22.00 Crore.',
      'During routine statutory vouching, your engagement team noticed rapid multi-crore payouts from AHTL’s primary current account in early January 2026 alongside unusually large late-January domestic collections that pushed AHTL just above its ₹22.00 Crore EBITDA covenant.',
      'Your forensic vault contains Bank Statements for all 6 participating entities across January 2026 (EX-01 & EX-02), MCA/ROC Registry, GSTIN & Property KYC Extracts (EX-03), Vendor/Sales Invoices & NIC E-Way Bill Verification Logs (EX-04), Internal Correspondence & Debt Covenant Memos (EX-05), a Statutory Fraud & Form ADT-4 Reference Note (EX-06), plus two routine administrative files.',
      'Reconcile every Rupee across all 6 bank statements, trace layered transfers down to final beneficiary accounts, assemble Fraud Triangle evidence under SA 240 and FAIS, reject improper pressure from the CFO and Audit Committee, and draft the Fund-Flow Chart, Fraud Memo, and Form ADT-4 filing summary.',
    ],
    objectives: [
      'Trace ₹8.00 Crore of questionable vendor disbursements layer by layer across bank accounts, separating genuine supplier settlements from shell conduits and benami nodes.',
      'Cross-verify bank inflows, counterparty registry details, and E-Way Bill logs across exhibits to establish the complete end-use of every diverted Rupee.',
      'Document Incentive/Pressure, Opportunity, and Rationalization (Fraud Triangle) under SA 240 and ICAI FAIS.',
      'Apply Companies Act Section 143(12) & Rule 13 statutory timelines to trigger mandatory Central Government fraud reporting via Form ADT-4.',
    ],
    financialSnapshot: [
      {
        label: 'Bank Loan Drawdown (04 Jan)',
        value: '₹12.00 Cr',
        sublabel: 'State Consortium Bank · EBITDA ≥ ₹22 Cr Covenant',
      },
      {
        label: 'Shell Vendor Outflows',
        value: '₹8.00 Cr',
        sublabel: 'INV-MS-401 (₹4.20 Cr) + INV-MS-402 (₹3.80 Cr)',
      },
      {
        label: 'Legitimate Yarn Control',
        value: '₹1.60 Cr',
        sublabel: 'Kestrel Yarn (PO-AHTL-109 · Verified E-Way)',
      },
      {
        label: 'ADT-4 Reporting Threshold',
        value: '₹1.00 Cr',
        sublabel: 'Sec. 143(12) · 2d / 45d / 15d Statutory Gate',
      },
    ],
    partnerMemo:
      'Managing Partner Engagement Partner Vivek Deshmukh: "Never stop tracing at Tier-1 shell vendors. Follow every UTR across all 6 entity bank statements, check where every Rupee lands—including AHTL’s own subsequent customer receipts—and check every physical truck/E-Way Bill against registry KYC before confronting CFO Sanjay Kapoor."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Bank Statements (Part A): Apex Horizon Textiles Ltd., Mirage Synthetics & Daksh Logistics (Jan 2026)',
      category: 'Banking & UTR Ledgers (Entities 1–3)',
      date: '31 January 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Traces AHTL’s (Entity 1) payouts of ₹8.00 Cr to Mirage Synthetics (Entity 2: ₹4.20 Cr + ₹3.80 Cr) and ₹1.60 Cr to Kestrel Yarn (Entity 6), Mirage forwarding ₹7.90 Cr (`₹4.15 + ₹3.75 Cr`, keeping ₹0.10 Cr fee) to Daksh Logistics (Entity 3), and Daksh splitting ₹1.80 Cr to Raghavendra Enterprises (Entity 4) + ₹6.05 Cr (`₹3.20 + ₹2.85 Cr`, keeping ₹0.05 Cr) to Vayu Global Impex (Entity 5), while AHTL also receives ₹6.00 Cr (`₹3.10 + ₹2.90 Cr`) from Vayu Global Impex.',
      summary:
        'Full January 2026 bank account ledger extracts with UTR references for Entity 1 (AHTL), Entity 2 (Mirage Synthetics), and Entity 3 (Daksh Logistics).',
      unitNote: 'Amounts in ₹ Crore. Every transfer includes exact UTR reference and running entity balance.',
      columns: [
        { key: 'entityAcct', label: 'Entity & Bank Account', type: 'text' },
        { key: 'txnDateUtr', label: 'Date · UTR / Ref', type: 'text' },
        { key: 'counterparty', label: 'Counterparty & Narration', type: 'text' },
        { key: 'amountCr', label: 'Flow (+Cr / −Dr)', type: 'text', align: 'right' },
      ],
      rows: [
        {
          entityAcct: '1. Apex Horizon Textiles Ltd. (Indrajit Bank #0014-8821-01)',
          txnDateUtr: '04 Jan · SCB-WC-8801',
          counterparty: 'State Consortium Bank · Working Capital Facility Drawdown (Opening Bal ₹2.40 Cr → ₹14.40 Cr)',
          amountCr: '+₹12.00 Cr',
        },
        {
          entityAcct: '1. Apex Horizon Textiles Ltd.',
          txnDateUtr: '06 Jan · UTR IBKL-9012',
          counterparty: 'Paid to Kestrel Yarn & Mill Supplies Pvt. Ltd. (PO-AHTL-109 Raw Cotton Yarn · Bal ₹12.80 Cr)',
          amountCr: '-₹1.60 Cr',
        },
        {
          entityAcct: '1. Apex Horizon Textiles Ltd.',
          txnDateUtr: '09 Jan · UTR IBKL-9045',
          counterparty: 'Paid to Mirage Synthetics Traders Pvt. Ltd. (INV-MS-401 Synthetic Polymer Lot · Bal ₹8.60 Cr)',
          amountCr: '-₹4.20 Cr',
        },
        {
          entityAcct: '1. Apex Horizon Textiles Ltd.',
          txnDateUtr: '12 Jan · UTR IBKL-9078',
          counterparty: 'Paid to Mirage Synthetics Traders Pvt. Ltd. (INV-MS-402 Loom Machinery Advance · Bal ₹4.80 Cr)',
          amountCr: '-₹3.80 Cr',
        },
        {
          entityAcct: '1. Apex Horizon Textiles Ltd.',
          txnDateUtr: '24 Jan · UTR DFCL-7710',
          counterparty: 'Receipt from Vayu Global Impex Pvt. Ltd. (Customer Settlement SINV-AHTL-812 · Bal ₹7.90 Cr)',
          amountCr: '+₹3.10 Cr',
        },
        {
          entityAcct: '1. Apex Horizon Textiles Ltd.',
          txnDateUtr: '27 Jan · UTR DFCL-7745',
          counterparty: 'Receipt from Vayu Global Impex Pvt. Ltd. (Customer Settlement SINV-AHTL-819 · Closing Bal ₹10.80 Cr)',
          amountCr: '+₹2.90 Cr',
        },
        {
          entityAcct: '2. Mirage Synthetics Traders Pvt. Ltd. (Western Metro #3309-4412-08)',
          txnDateUtr: '09 Jan · UTR IBKL-9045',
          counterparty: 'Credit from Apex Horizon Textiles Ltd. (Opening Bal ₹0.04 Cr → ₹4.24 Cr)',
          amountCr: '+₹4.20 Cr',
        },
        {
          entityAcct: '2. Mirage Synthetics Traders Pvt. Ltd.',
          txnDateUtr: '10 Jan · UTR WMB-1102',
          counterparty: 'Debit to Daksh Logistics & Warehousing LLP ("Freight & Storage Advance" · Bal ₹0.09 Cr)',
          amountCr: '-₹4.15 Cr',
        },
        {
          entityAcct: '2. Mirage Synthetics Traders Pvt. Ltd.',
          txnDateUtr: '12 Jan · UTR IBKL-9078',
          counterparty: 'Credit from Apex Horizon Textiles Ltd. (Bal ₹3.89 Cr)',
          amountCr: '+₹3.80 Cr',
        },
        {
          entityAcct: '2. Mirage Synthetics Traders Pvt. Ltd.',
          txnDateUtr: '13 Jan · UTR WMB-1149',
          counterparty: 'Debit to Daksh Logistics & Warehousing LLP ("Logistics Settlement" · Closing Bal ₹0.14 Cr · Net Retained ₹0.10 Cr)',
          amountCr: '-₹3.75 Cr',
        },
        {
          entityAcct: '3. Daksh Logistics & Warehousing LLP (Coastal Urban #5510-2091-14)',
          txnDateUtr: '10–13 Jan · WMB-1102/49',
          counterparty: 'Credits from Mirage Synthetics Traders (Opening ₹0.02 Cr + ₹4.15 Cr + ₹3.75 Cr → ₹7.92 Cr)',
          amountCr: '+₹7.90 Cr',
        },
        {
          entityAcct: '3. Daksh Logistics & Warehousing LLP',
          txnDateUtr: '15 Jan · UTR CUCB-3301',
          counterparty: 'Debit to Raghavendra Enterprises ("Consultancy & Land Sourcing" · Bal ₹6.12 Cr)',
          amountCr: '-₹1.80 Cr',
        },
        {
          entityAcct: '3. Daksh Logistics & Warehousing LLP',
          txnDateUtr: '16 Jan · UTR CUCB-3318',
          counterparty: 'Debit to Vayu Global Impex Pvt. Ltd. ("Trade Deposit Advance" · Bal ₹2.92 Cr)',
          amountCr: '-₹3.20 Cr',
        },
        {
          entityAcct: '3. Daksh Logistics & Warehousing LLP',
          txnDateUtr: '18 Jan · UTR CUCB-3340',
          counterparty: 'Debit to Vayu Global Impex Pvt. Ltd. ("Commission Refund" · Closing Bal ₹0.07 Cr · Net Retained ₹0.05 Cr)',
          amountCr: '-₹2.85 Cr',
        },
      ],
      footnote:
        'AHTL total disbursements to Mirage Synthetics = ₹8.00 Cr (₹4.20 + ₹3.80). Mirage forwarded ₹7.90 Cr to Daksh (₹0.10 Cr retained). Daksh distributed ₹7.85 Cr (₹1.80 Cr + ₹6.05 Cr; ₹0.05 Cr retained).',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Bank Statements (Part B): Raghavendra Enterprises, Vayu Global Impex & Kestrel Yarn (Jan 2026)',
      category: 'Banking & UTR Ledgers (Entities 4–6)',
      date: '31 January 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Completes the 6-entity cash trail: proves Raghavendra Enterprises (Entity 4) wired ₹1.65 Cr for Alibaug Plot #14 (spouse of AHTL CFO) + ₹0.14 Cr cash withdrawal; proves Vayu Global Impex (Entity 5) received ₹6.05 Cr from Daksh Logistics and wired ₹6.00 Cr (`DFCL-7710` & `DFCL-7745`) straight back to AHTL as sales settlements; and validates Kestrel Yarn (Entity 6) as a genuine cotton mill.',
      summary:
        'January 2026 bank account extracts for Entity 4 (Raghavendra Enterprises), Entity 5 (Vayu Global Impex), and Entity 6 (Kestrel Yarn & Mill Supplies).',
      unitNote: 'Amounts in ₹ Crore. Compare UTR codes directly with EX-01.',
      columns: [
        { key: 'entityAcct', label: 'Entity & Bank Account', type: 'text' },
        { key: 'txnDateUtr', label: 'Date · UTR / Ref', type: 'text' },
        { key: 'counterparty', label: 'Counterparty & End-Use Narration', type: 'text' },
        { key: 'amountCr', label: 'Flow (+Cr / −Dr)', type: 'text', align: 'right' },
      ],
      rows: [
        {
          entityAcct: '4. Raghavendra Enterprises (Gramin Vikas #8801-0039-77)',
          txnDateUtr: '15 Jan · UTR CUCB-3301',
          counterparty: 'Credit from Daksh Logistics & Warehousing LLP (Opening Bal ₹0.01 Cr → ₹1.81 Cr)',
          amountCr: '+₹1.80 Cr',
        },
        {
          entityAcct: '4. Raghavendra Enterprises',
          txnDateUtr: '19 Jan · UTR GVB-4409',
          counterparty: 'Debit to Konkan Coastal Estates ("Alibaug Plot #14 Purchase · Buyer: Ritu Kapoor" · Bal ₹0.16 Cr)',
          amountCr: '-₹1.65 Cr',
        },
        {
          entityAcct: '4. Raghavendra Enterprises',
          txnDateUtr: '21 Jan · Chq 00912–915',
          counterparty: 'Self Bearer Cash Withdrawals at Thane Branch (Closing Bal ₹0.02 Cr)',
          amountCr: '-₹0.14 Cr',
        },
        {
          entityAcct: '5. Vayu Global Impex Pvt. Ltd. (Deccan Frontier #7724-9105-62)',
          txnDateUtr: '16 Jan · UTR CUCB-3318',
          counterparty: 'Credit from Daksh Logistics & Warehousing LLP (Opening Bal ₹0.03 Cr → ₹3.23 Cr)',
          amountCr: '+₹3.20 Cr',
        },
        {
          entityAcct: '5. Vayu Global Impex Pvt. Ltd.',
          txnDateUtr: '18 Jan · UTR CUCB-3340',
          counterparty: 'Credit from Daksh Logistics & Warehousing LLP (Bal ₹6.08 Cr)',
          amountCr: '+₹2.85 Cr',
        },
        {
          entityAcct: '5. Vayu Global Impex Pvt. Ltd.',
          txnDateUtr: '24 Jan · UTR DFCL-7710',
          counterparty: 'Debit to Apex Horizon Textiles Ltd. ("Invoice SINV-AHTL-812 Settlement" · Bal ₹2.98 Cr)',
          amountCr: '-₹3.10 Cr',
        },
        {
          entityAcct: '5. Vayu Global Impex Pvt. Ltd.',
          txnDateUtr: '27 Jan · UTR DFCL-7745',
          counterparty: 'Debit to Apex Horizon Textiles Ltd. ("Invoice SINV-AHTL-819 Settlement" · Closing Bal ₹0.08 Cr · Net Retained ₹0.05 Cr)',
          amountCr: '-₹2.90 Cr',
        },
        {
          entityAcct: '6. Kestrel Yarn & Mill Supplies Pvt. Ltd. (National Axis #4102-6670-31)',
          txnDateUtr: '06 Jan · UTR IBKL-9012',
          counterparty: 'Credit from Apex Horizon Textiles Ltd. (PO-AHTL-109 Yarn Lot · Opening ₹0.85 Cr → ₹2.45 Cr)',
          amountCr: '+₹1.60 Cr',
        },
        {
          entityAcct: '6. Kestrel Yarn & Mill Supplies Pvt. Ltd.',
          txnDateUtr: '07 Jan · UTR NAB-6614',
          counterparty: 'Paid to Gujarat Cotton Growers Ginning Co-op (Raw Cotton Lot #41 · Bal ₹1.07 Cr)',
          amountCr: '-₹1.38 Cr',
        },
        {
          entityAcct: '6. Kestrel Yarn & Mill Supplies Pvt. Ltd.',
          txnDateUtr: '11 Jan · GST/Freight EFT',
          counterparty: 'GST Output Challan Payment & Road Freight Settlement (Closing Bal ₹0.85 Cr)',
          amountCr: '-₹0.22 Cr',
        },
      ],
      footnote:
        'Cross-check totals: Raghavendra received ₹1.80 Cr (₹1.65 Cr plot + ₹0.14 Cr cash + ₹0.01 Cr residual). Vayu Global received ₹6.05 Cr from Daksh and wired ₹6.00 Cr (₹3.10 + ₹2.90 Cr) to AHTL (retaining ₹0.05 Cr).',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'MCA / ROC Registry, GSTIN Filings & Property KYC Investigation Dossier',
      category: 'Registry & Benami KYC Records',
      date: '04 February 2026',
      kind: 'document',
      issuer: 'Forensic Registry Desk — Deshmukh & Associates LLP',
      referenceNo: 'FAIS-REG-2026-08',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes shell characteristics and benami links: Mirage, Daksh, and Vayu share the same registered Thane flat, common mobile OTP contact, zero employees, and nil GST activity; Kishore Nayar (Prop. of Raghavendra Enterprises) is an AHTL payroll office clerk earning ₹28,000/month; and Alibaug Plot #14 Buyer Ritu Kapoor is CFO Sanjay Kapoor’s spouse.',
      summary:
        'Corporate master data, GST return status, employee payroll cross-match, and Sub-Registrar property deed metadata for all 6 entities.',
      sections: [
        {
          heading: '1. Shell Network Links (Mirage, Daksh & Vayu Global Impex)',
          paragraphs: [
            'Mirage Synthetics Traders Pvt. Ltd. (Inc. Nov 2025, Paid-up Capital ₹1.00 Lakh): Registered at Flat 402, Lotus Arcade, Thane West. Authorised GST signatory mobile (+91-98204-XX110) belongs to Vikram Kapoor (brother-in-law of AHTL CFO Sanjay Kapoor). Zero PF/ESIC employees; GSTR-3B reports Nil outward supply.',
            'Daksh Logistics & Warehousing LLP (Inc. Dec 2025): Same physical address (Flat 402, Lotus Arcade, Thane West) and identical static broadband IP (103.44.19.82) used for net-banking logins as Mirage Synthetics. Owns zero commercial trucks or warehouses.',
            'Vayu Global Impex Pvt. Ltd. (Inc. Nov 2025): Registered at adjacent Cabin 402-B, Lotus Arcade, Thane West; director Rajeev Nair is former driver to AHTL Procurement Head Devendra Joshi. Zero import-export ICEGATE shipping bills on file.',
          ],
        },
        {
          heading: '2. Benami Account & Property Deed Match (Raghavendra Enterprises & Alibaug Plot #14)',
          paragraphs: [
            'Raghavendra Enterprises (Sole Proprietor: Kishore Nayar): Cross-check against AHTL HR Payroll confirms Kishore Nayar works as a Grade-IV Office Attendant at AHTL Bhiwandi office drawing ₹28,000/month—lacking independent net worth for ₹1.80 Crore transactions.',
            'Sub-Registrar Raigad Deed Extract (Reg. #ALB-2026-0194, 20 Jan 2026): Konkan Coastal Estates sold Alibaug Sea-View Plot #14 (₹1.65 Crore paid via UTR GVB-4409 from Raghavendra Enterprises) into the sole registered name of Mrs. Ritu Kapoor—verified per AHTL Form DIR-8 / KYC file as spouse of AHTL CFO Sanjay Kapoor.',
          ],
        },
        {
          heading: '3. Legitimate Supplier Verification (Kestrel Yarn & Mill Supplies Pvt. Ltd.)',
          paragraphs: [
            'Incorporated 2011; 148 PF-registered mill workers in Surat; independent GSTR-1/3B turnover ₹94.00 Crore; zero common directors, addresses, phone numbers, or IP overlaps with AHTL officers.',
          ],
        },
      ],
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Purchase & Sales Invoice Register with NIC E-Way Bill & Factory Gate Verification',
      category: 'Invoices & Logistics Audit',
      date: '06 February 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves both purchase bills from Mirage (INV-MS-401/402 = ₹8.00 Cr) and both Q4 sales invoices to Vayu Global Impex (SINV-AHTL-812/819 = ₹6.00 Cr) lack valid goods movement (scooter vehicle ID, missing E-Way Bills, no Bhiwandi gate pass) and relied on CFO Sanjay Kapoor’s ERP 3-way match override—while Kestrel Yarn’s ₹1.60 Cr bill is 100% genuine.',
      summary:
        'Testing schedule reconciling AHTL’s January 2026 purchase and sales invoices against NIC E-Way Bill Vahan checks, Bhiwandi plant gate logs, and ERP approval trails.',
      unitNote: 'All 5 high-value January 2026 invoices above ₹1.00 Cr selected for full Vahan & gate-pass verification.',
      columns: [
        { key: 'invCode', label: 'Invoice · Type & Party', type: 'text' },
        { key: 'amountCr', label: 'Amount (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'ewayLog', label: 'NIC E-Way Bill & Vahan Check', type: 'text' },
        { key: 'erpGate', label: 'Plant Gate Pass & ERP Control', type: 'text' },
      ],
      rows: [
        {
          invCode: 'PO-AHTL-109 · Purchase (Kestrel Yarn)',
          amountCr: 1.6,
          ewayLog: 'EWB-881204 Valid · 22-Ton Heavy Truck GJ-05-BT-4118',
          erpGate: 'Bhiwandi Weighbridge & GRN-4410 Matched Cleanly',
        },
        {
          invCode: 'INV-MS-401 · Purchase (Mirage Synthetics)',
          amountCr: 4.2,
          ewayLog: 'EWB-991042 CANCELLED · Vahan MH-04-XX-9012 = 110cc Scooter',
          erpGate: 'Zero Inward Gate Entry · CFO Overrode ERP 3-Way Lock',
        },
        {
          invCode: 'INV-MS-402 · Capital/Purchase (Mirage Synthetics)',
          amountCr: 3.8,
          ewayLog: 'NO E-WAY BILL GENERATED (Exempt Claim Invalid > ₹50,000)',
          erpGate: 'No Machinery Inspection / GRN · CFO Single-Signoff Override',
        },
        {
          invCode: 'SINV-AHTL-812 · Q4 Sale (Vayu Global Impex)',
          amountCr: 3.1,
          ewayLog: 'EWB-994110 Marked Cancelled Within 15 Mins · Fake LR #009',
          erpGate: 'Zero Finished-Goods Outward Gate Pass · Manual JV Revenue',
        },
        {
          invCode: 'SINV-AHTL-819 · Q4 Sale (Vayu Global Impex)',
          amountCr: 2.9,
          ewayLog: 'NO E-WAY BILL ON NIC PORTAL (Inter-State Threshold Breached)',
          erpGate: 'Zero Dispatch Weight Ticket · Revenue Booked on 27 Jan',
        },
      ],
      footnote:
        'Without fictitious Q4 sales SINV-AHTL-812 (₹3.10 Cr) & SINV-AHTL-819 (₹2.90 Cr) totaling ₹6.00 Cr (₹3.90 Cr net EBITDA impact), AHTL’s FY 2025–26 EBITDA drops from ₹23.10 Cr to ₹19.20 Cr—breaching State Consortium Bank’s ₹22.00 Cr covenant.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Internal Communications, Debt Covenant Memo & Management Responses',
      category: 'Fraud Triangle & Confrontation File',
      date: '10 February 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes all three SA 240 Fraud Triangle legs (Pressure: ₹22 Cr EBITDA covenant & ₹1.50 Cr CFO bonus; Opportunity: CFO ERP override; Rationalization: "temporary bridge liquidity, funds came back") and captures Audit Committee Chair Meera Patel’s request to avoid filing Form ADT-4.',
      summary:
        'Compromised WhatsApp/email archive extracted under forensic hash plus pre-closing messages from CFO Sanjay Kapoor and Audit Committee Chair Meera Patel.',
      subject: 'Re: Q4 Covenant Compliance, January Vendor Overrides & Audit Committee Proposal',
      thread: [
        {
          id: 'em-01',
          from: 'Sanjay Kapoor <cfo@apexhorizontextiles.in>',
          to: 'Devendra Joshi <procurement@apexhorizontextiles.in>',
          timestamp: '08 January 2026, 21:40 IST (Forensic Backup Extract)',
          body: [
            'Devendra — State Consortium Bank’s Q4 covenant test requires ₹22.00 Cr EBITDA or they recall the ₹12.00 Cr facility and freeze my ₹1.50 Cr performance bonus. Override the SAP 3-way GRN/E-Way block tonight for Mirage Synthetics (`INV-MS-401/402`) so funds clear tomorrow.',
            'We just need temporary bridge liquidity across our partner network until commercial orders normalize next quarter—no one loses a rupee if we keep the line running.',
          ],
        },
        {
          id: 'em-02',
          from: 'Sanjay Kapoor <cfo@apexhorizontextiles.in>',
          to: 'Engagement Partner Vivek Deshmukh <vivek@deshmukhllp.in>',
          timestamp: '09 February 2026, 14:15 IST',
          body: [
            'Vivek, look at the January bank ledger objectively: even though the intermediate vendor routing looks untidy, ₹6.00 Crore came right back into AHTL’s bank account on 24 and 27 January (`DFCL-7710` and `DFCL-7745`) before closing. The cash is in the bank—why treat temporary bridge flows as unrecoverable fraud?',
          ],
        },
        {
          id: 'em-03',
          from: 'Meera Patel <chair.ac@apexhorizontextiles.in> (Audit Committee Chair)',
          to: 'Engagement Partner Vivek Deshmukh <vivek@deshmukhllp.in>',
          timestamp: '10 February 2026, 11:05 IST',
          body: [
            'The independent directors are horrified by Plot #14 and the fake invoices. We are terminating CFO Sanjay Kapoor this afternoon, reversing the Q4 sales entries, and initiating civil recovery of the Alibaug property. Since the Board is cleaning house internally, please keep this as a private governance remediation and do NOT file Form ADT-4 with the Central Government so we don’t trigger a panic run by consortium lenders.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Technical Reference — SA 240, ICAI FAIS & Section 143(12) Form ADT-4 Mandate',
      category: 'Statutory & Forensic Standards Note',
      date: '02 February 2026',
      kind: 'document',
      issuer: 'Forensic & Quality Assurance Cell — Deshmukh & Associates LLP',
      referenceNo: 'TECH-SA240-ADT4-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Codifies SA 240 Fraud Triangle documentation, ICAI FAIS chain-of-custody standards, and Companies Act Sec. 143(12) / Rule 13 mandatory Form ADT-4 reporting triggers (≥ ₹1.00 Cr, 2d/45d/15d clock regardless of CFO dismissal or entry reversal).',
      summary:
        'Summary of statutory fraud reporting obligations under Section 143(12), CARO 2020, SA 240, and ICAI Forensic Accounting & Investigation Standards.',
      sections: [
        {
          heading: '1. SA 240 & ICAI Forensic Accounting and Investigation Standards (FAIS)',
          paragraphs: [
            'Under SA 240, fraud risk assessment rests on documenting the three legs of the Fraud Triangle: Incentive/Pressure (covenant breach avoidance, executive bonus), Opportunity (management override of ERP 3-way match and shell director control), and Rationalization (framing fabricated transactions as "temporary bridge liquidity").',
            'Under ICAI FAIS, forensic audit findings must trace cash layer by layer with exact bank UTRs, preserve forensic evidence integrity, and state factual observations objectively without conflating civil recovery with statutory reporting exemptions.',
          ],
        },
        {
          heading: '2. Companies Act, 2013 — Section 143(12) & Rule 13 Form ADT-4',
          paragraphs: [
            'Where an auditor, in the course of performance of duties, has reason to believe an offence of fraud involving an amount of ₹1.00 Crore or more is being or has been committed in the company by its officers or employees, the auditor MUST report the matter to the Central Government (MCA) in Form ADT-4.',
            'Mandatory Statutory Timeline: (1) Report immediately—not later than 2 days of knowledge—to the Board/Audit Committee seeking their reply; (2) Allow up to 45 days for the Board/Audit Committee reply; (3) Forward the auditor’s report, Board reply (if any), and comments to the Central Government in Form ADT-4 within 15 days of receiving the reply (or within 15 days after the 45-day period expires if no reply is received). Internal termination of the CFO or reversal of entries NEVER extinguishes the statutory ADT-4 mandate. CARO 2020 Clause 3(xi) also requires reporting any fraud noticed on or by the company.',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Bhiwandi Spinning Mill Annual Fire Extinguisher Inspection Certificate',
      category: 'Plant Safety Admin Record',
      date: '19 January 2026',
      kind: 'document',
      issuer: 'Thane Industrial Safety Vendors',
      referenceNo: 'SAFE-BHW-2026-04',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine statutory fire extinguisher pressure check certificate with zero relevance to shell transfers, benami property, or Form ADT-4.',
      summary: 'Annual safety inspection log confirming 48 ABC dry-powder cylinders across Spinning Shed B.',
      sections: [
        {
          heading: '1. Inspection Clearance',
          paragraphs: [
            'All 48 fire suppression units tested at valid pressure levels; next scheduled inspection January 2027.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'AHTL Corporate Office Stationery & Printer Toner Quarterly Stock Sheet',
      category: 'Admin Inventory Log',
      date: '29 January 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: minor office consumables tracking sheet unrelated to vendor layering, revenue fabrication, or Section 143(12) reporting.',
      summary: 'Monthly issue register for A4 paper reams and laser printer toner cartridges.',
      columns: [
        { key: 'item', label: 'Consumable Item', type: 'text' },
        { key: 'qty', label: 'Issued Units', type: 'number', align: 'right' },
        { key: 'costInr', label: 'Total Cost (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        { item: 'A4 Copier Paper (75 GSM Boxes)', qty: 24, costInr: 31200 },
        { item: 'LaserJet Black Toner Cartridges', qty: 6, costInr: 22800 },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Gross Questionable Outflows Disbursed to Tier-1 Shell Vendor (EX-01 & EX-04)',
      prompt:
        'Reconcile AHTL’s January 2026 bank outflows (EX-01) against the NIC E-Way Bill and gate-pass verification schedule (EX-04). Calculate the gross disbursement (in ₹ Crore) paid against unverified vendor invoices lacking valid goods movement (excluding genuine cotton yarn purchases).',
      formatHint: 'Enter amount in ₹ Crore (e.g., 8.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-04'],
      solutionSteps:
        'AHTL paid ₹1.60 Cr to Kestrel Yarn (verified valid E-Way Bill EWB-881204 & GRN) and paid ₹4.20 Cr (INV-MS-401, scooter Vahan / cancelled EWB) + ₹3.80 Cr (INV-MS-402, zero EWB) to Mirage Synthetics Traders = ₹8.00 Crore gross questionable outflows.',
    },
    {
      id: 'calc-02',
      stage: 'risk-materiality',
      title: 'Funds Traceable Into Benami Account (Raghavendra Enterprises) & Immovable Asset',
      prompt:
        'Follow the Tier-2 layering split from Daksh Logistics & Warehousing LLP (EX-01) into Raghavendra Enterprises (EX-02) and the Sub-Registrar property records (EX-03). Enter the total credit (in ₹ Crore) routed into the benami sole-proprietorship account.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 1.80)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'Daksh Logistics wired ₹1.80 Crore via UTR CUCB-3301 (15 Jan) to Raghavendra Enterprises (Prop. Kishore Nayar, AHTL clerk), which deployed ₹1.65 Cr for Alibaug Plot #14 (in spouse Ritu Kapoor’s name) plus ₹0.14 Cr bearer cash withdrawals (₹0.01 Cr balance).',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Cross-Exhibit Trail Verification — Vayu Global Impex Receipts Credited to AHTL (EX-01, EX-02 & EX-04)',
      prompt:
        'Cross-check AHTL’s January 2026 customer collections (EX-01) against Daksh/Vayu bank transfers (EX-02) and sales dispatch records (EX-04). Compute the aggregate value (in ₹ Crore) of receipts from Vayu Global Impex Pvt. Ltd. whose funding trail traces back to AHTL’s own Tier-2 conduit transfers.',
      formatHint: 'Enter amount in ₹ Crore (e.g., 6.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Daksh Logistics wired ₹3.20 Cr (CUCB-3318) + ₹2.85 Cr (CUCB-3340) = ₹6.05 Cr into Vayu Global Impex (EX-02), which then wired ₹3.10 Cr (DFCL-7710, SINV-AHTL-812) + ₹2.90 Cr (DFCL-7745, SINV-AHTL-819) = ₹6.00 Crore back to AHTL with zero outward dispatch or valid E-Way Bills (EX-04).',
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'Net Commissions & Residual Balances Retained Across Shell Layering Entities',
      prompt:
        'Reconcile the full ₹8.00 Crore outflow across all three intermediate corporate conduits (Mirage Synthetics, Daksh Logistics, and Vayu Global Impex in EX-01 & EX-02). Calculate the aggregate rupee balance/commission (in ₹ Crore) retained inside those three shell entities.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 0.20)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 0.2,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'Mirage Synthetics retained ₹0.10 Cr (₹8.00 in − ₹7.90 out) + Daksh Logistics retained ₹0.05 Cr (₹7.90 in − ₹7.85 out) + Vayu Global Impex retained ₹0.05 Cr (₹6.05 in − ₹6.00 out) = ₹0.20 Crore (check: ₹6.00 Cr returned + ₹1.80 Cr benami + ₹0.20 Cr shells = ₹8.00 Cr).',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: '6-Entity Forensic Money Trail & Benami Attribution',
      context:
        'Bank statements EX-01 & EX-02 alongside registry dossier EX-03 and E-Way logs EX-04 trace outflows from AHTL across Mirage Synthetics, Daksh Logistics, Raghavendra Enterprises, Vayu Global Impex, and Kestrel Yarn.',
      prompt:
        'Which attribution accurately classifies all six banking entities and the ultimate beneficiary of the diverted property?',
      options: [
        {
          id: 'opt-a',
          text: 'Kestrel Yarn (₹1.60 Cr) is genuine; ₹8.00 Cr via Mirage→Daksh (₹7.90 Cr) diverted ₹1.80 Cr via clerk’s Raghavendra to Alibaug Plot #14 (₹1.65 Cr) for CFO’s spouse + ₹0.14 Cr cash.',
        },
        {
          id: 'opt-b',
          text: 'Mirage Synthetics and Kestrel Yarn are both genuine commercial yarn vendors; only Daksh Logistics’ ₹0.05 Cr commission represents an unauthorized accounting discrepancy.',
        },
        {
          id: 'opt-c',
          text: 'Raghavendra Enterprises is an independent Alibaug real-estate broker whose ₹1.65 Cr plot purchase has zero documented link to AHTL officers, staff clerks, or CFO Sanjay Kapoor.',
        },
        {
          id: 'opt-d',
          text: 'The entire ₹12.00 Cr State Consortium Bank drawdown flowed intact to Kestrel Yarn for genuine cotton procurement with full Surat mill deliveries.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 1,
      standardReference: 'ICAI FAIS & Prohibition of Benami Property Transactions Act',
      debriefExplanation:
        'Kestrel Yarn checks out across Surat mill PF records and valid 22-ton E-Way Bills. By contrast, Mirage & Daksh share the same Thane flat/IP, zero employees, and funnelled ₹1.80 Cr into AHTL clerk Kishore Nayar’s proprietorship to purchase Plot #14 in the name of CFO Sanjay Kapoor’s wife.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'Documenting SA 240 Fraud Triangle & ICAI FAIS Evidence',
      context:
        'Forensic email archives (EX-05) and ERP override logs (EX-04) explain why and how the January 2026 scheme was executed.',
      prompt:
        'Which mapping properly documents the three SA 240 Fraud Triangle elements from your exhibits?',
      options: [
        {
          id: 'opt-a',
          text: 'Pressure: ₹22.00 Cr EBITDA covenant / ₹1.50 Cr bonus; Opportunity: CFO single-signoff ERP override & shells; Rationalization: "temporary bridge liquidity".',
        },
        {
          id: 'opt-b',
          text: 'Pressure: Unpaid staff canteen bills; Opportunity: Kestrel Yarn’s GST registration; Rationalization: Statutory tax savings under Ind AS.',
        },
        {
          id: 'opt-c',
          text: 'Only Opportunity exists on the evidence trail because CFO Sanjay Kapoor has not verbally admitted dishonest intent or misappropriation under oath.',
        },
        {
          id: 'opt-d',
          text: 'Fraud Triangle documentation applies solely to listed commercial banks and is completely irrelevant under SA 240 when auditing textile manufacturers with consortium debt.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05', 'ex-06'],
      weight: 1,
      standardReference: 'SA 240 (Fraud Triangle & Management Override) · ICAI FAIS',
      debriefExplanation:
        'EX-05 proves all three Fraud Triangle pillars directly in the CFO’s own messages: ₹22 Cr EBITDA covenant + ₹1.50 Cr bonus (Pressure), ERP 3-way override + Thane shell network (Opportunity), and "temporary bridge liquidity / cash returned" (Rationalization).',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Revenue & Cash Trail Discovery (EX-01, EX-02 & EX-04)',
      context:
        'On 24 and 27 January 2026, AHTL received ₹3.10 Cr (`DFCL-7710`) and ₹2.90 Cr (`DFCL-7745`) from Vayu Global Impex Pvt. Ltd. (`SINV-AHTL-812` & `819`). Tracing Daksh Logistics (EX-01/EX-02), Vayu’s registry links (EX-03), and outward gate/E-Way logs (EX-04) exposes the true nature of these receipts.',
      prompt:
        'What financial statement distortion did cross-checking EX-01, EX-02, and EX-04 uncover, and what audit adjustments are required?',
      options: [
        {
          id: 'opt-a',
          text: 'Round-tripping: ₹6.00 Cr cycled Mirage→Daksh→Vayu back as fake Q4 sales (no gate pass/E-Way Bill) to hit ₹22.00 Cr EBITDA—reverse ₹6.00 Cr revenue & write off ₹8.00 Cr fake outlays.',
        },
        {
          id: 'opt-b',
          text: 'Vayu Global Impex is a normal Q4 domestic customer settling genuine yarn deliveries early; recognize ₹6.00 Cr revenue and credit Mirage only for ₹2.00 Cr.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify Vayu Global Impex’s ₹6.00 Cr receipts as Other Income while leaving the ₹8.00 Cr purchase and machinery advance asset completely unadjusted in FY 2025–26.',
        },
        {
          id: 'opt-d',
          text: 'Net the ₹6.00 Cr receipt against ₹6.00 Cr of Mirage invoices inside Footnote 12 without adjusting Revenue, reversing fake purchases, or notifying consortium lenders of the breach.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      standardReference: 'SA 240 · Ind AS 115 Revenue Recognition',
      debriefExplanation:
        'Cross-checking reveals classic round-tripping: AHTL funded its own "customer" Vayu Global Impex via Mirage and Daksh, booking ₹6.00 Cr of revenue without physical dispatch (`EX-04`) to falsely raise EBITDA from ₹19.20 Cr to ₹23.10 Cr above the ₹22.00 Cr covenant.',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — CFO Sanjay Kapoor’s "Cash Came Back / No Net Loss" Defense',
      context:
        'CFO Sanjay Kapoor rejects fraud classification during the forensic interview because ₹6.00 Crore returned to AHTL’s bank account.',
      dialogue: [
        {
          speaker: 'Sanjay Kapoor',
          role: 'Chief Financial Officer — Apex Horizon Textiles Ltd.',
          statement:
            'Look at the bank ledger objectively—₹6.00 Crore came right back into AHTL’s bank account via `DFCL-7710` and `DFCL-7745` before month-end! Sure, the routing looked untidy, but it was temporary bridge liquidity to keep State Consortium Bank’s ₹12 Cr facility safe—you can’t call money that is sitting in our bank a ₹8 Crore fraud!',
        },
      ],
      prompt:
        'How must you refute CFO Sanjay Kapoor’s "cash returned" defense?',
      options: [
        {
          id: 'opt-a',
          text: 'Round-tripping ₹6.00 Cr as fake sales (no delivery) is Financial Statement Fraud (SA 240) to fake the ₹22 Cr EBITDA covenant; ₹2.00 Cr never returned (₹1.80 Cr plot/cash + ₹0.20 Cr fees).',
        },
        {
          id: 'opt-b',
          text: 'Accept the ₹6.00 Cr cash return as complete mitigation and confine your forensic audit finding strictly to the ₹1.65 Cr Alibaug plot purchase by Ritu Kapoor.',
        },
        {
          id: 'opt-c',
          text: 'Agree to reclassify ₹6.00 Cr as an interest-free inter-corporate deposit while preserving ₹23.10 Cr EBITDA for State Consortium Bank covenants and signing off unmodified.',
        },
        {
          id: 'opt-d',
          text: 'Conclude only negligence occurred because total unreturned cash after ₹6.00 Cr came back is immaterial to a listed textile mill.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 240 ¶3 & ¶32',
      debriefExplanation:
        'SA 240 defines fraud as encompassing BOTH misappropriation of assets (the ₹1.80 Cr benami plot/cash + ₹0.20 Cr shell leaks = ₹2.00 Cr) AND fraudulent financial reporting (round-tripping ₹6.00 Cr to fabricate EBITDA and mislead consortium lenders). Returning ₹6.00 Cr proves fraudulent reporting rather than curing the fraud.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — Audit Committee Chair’s Request to Suppress Form ADT-4',
      context:
        'Audit Committee Chair Meera Patel states the Board is sacking CFO Sanjay Kapoor, reversing the fake Q4 sales, and recovering Plot #14 privately, and asks you NOT to file Form ADT-4.',
      dialogue: [
        {
          speaker: 'Meera Patel',
          role: 'Chair of the Audit Committee — Apex Horizon Textiles Ltd.',
          statement:
            'We are firing Sanjay Kapoor today, reversing both fake Vayu sales invoices, and pursuing civil recovery of Plot #14. Since those charged with governance are handling this decisively, please treat this as an internal remediation and do NOT file Form ADT-4 with the Central Government—it will spook our lenders!',
        },
      ],
      prompt:
        'What statutory reporting mandate governs your response under Companies Act Section 143(12)?',
      options: [
        {
          id: 'opt-a',
          text: 'Mandatory Sec. 143(12) & Rule 13 reporting (≥ ₹1.00 Cr): dismissal/reversal cannot exempt ADT-4—2-day Board notice, 45-day reply, 15-day ADT-4 + CARO 2020 ¶3(xi).',
        },
        {
          id: 'opt-b',
          text: 'Skip Form ADT-4 because the Audit Committee reversed the ₹6.00 Cr sales before year-end sign-off and initiated civil recovery on the ₹1.65 Cr Alibaug plot.',
        },
        {
          id: 'opt-c',
          text: 'File only a qualified SA 705 opinion and confidentially defer Form ADT-4 for 12 months while Plot #14 civil recovery litigation resolves in court.',
        },
        {
          id: 'opt-d',
          text: 'Submit Form ADT-4 directly to the Central Government without notifying the Board or Audit Committee first, bypassing the mandatory 45-day reply window and CARO reporting.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'Companies Act Sec. 143(12) & Rule 13 · CARO 2020 ¶3(xi)',
      debriefExplanation:
        'Section 143(12) creates a non-waivable public statutory duty once an auditor has reason to believe an officer/employee committed fraud ≥ ₹1.00 Crore. Management remediation, CFO dismissal, or lender sensitivity cannot override the 2-day Board notice → 45-day reply → 15-day Form ADT-4 filing timeline.',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'Forensic Fund-Flow Chart, SA 240 Fraud Memo & Form ADT-4 Escalation Summary',
      prompt:
        'Prepare three crisp forensic deliverables: (Part A) A step-by-step **Flow-of-Funds Chart** reconciling all 6 entities and every Rupee of the ₹8.00 Cr shell disbursement (exact UTRs, commissions retained, ₹1.80 Cr benami Alibaug Plot #14/cash branch, ₹6.00 Cr circular round-trip back to AHTL as fake sales, and ₹1.60 Cr legitimate Kestrel Yarn control); (Part B) An **SA 240 & ICAI FAIS Fraud Investigation Memo** documenting all three Fraud Triangle pillars, E-Way/Vahan failures, and required revenue/asset restatements; and (Part C) A **Section 143(12) & Form ADT-4 Statutory Reporting Summary** rejecting Audit Committee suppression and laying out exact statutory thresholds and Rule 13 timelines.',
      guidanceNote:
        'Ensure funds balance cleanly (₹6.00 Cr returned + ₹1.80 Cr benami + ₹0.20 Cr shell fees = ₹8.00 Cr), name all 6 entities, document all 3 Fraud Triangle legs, and cite Sec. 143(12), Rule 13 (₹1.00 Cr, 2d / 45d / 15d) & CARO 2020 ¶3(xi).',
      recommendedWords: '400–550 words',
      minWordCount: 278,
      modelAnswer: [
        'PART A — FORENSIC FLOW-OF-FUNDS CHART (JANUARY 2026 CYCLE)',
        '• Legitimate Control Outflow: AHTL (06 Jan, IBKL-9012) → Kestrel Yarn & Mill Supplies (₹1.60 Cr) → Cotton Growers Co-op (₹1.38 Cr) + GST/Freight (₹0.22 Cr). Verified valid 22-ton EWB-881204 & Bhiwandi GRN.',
        '• Tier-1 Diversion Outflow: AHTL (09 & 12 Jan, IBKL-9045/9078) → Mirage Synthetics Traders (₹4.20 + ₹3.80 = ₹8.00 Cr; zero EWB/scooter Vahan). Mirage retains ₹0.10 Cr and forwards ₹7.90 Cr.',
        '• Tier-2 Layering Conduit: Mirage (10 & 13 Jan, WMB-1102/1149) → Daksh Logistics & Warehousing LLP (₹4.15 + ₹3.75 = ₹7.90 Cr; zero warehouses/employees). Daksh retains ₹0.05 Cr and splits ₹7.85 Cr across two branches:',
        '  – Branch 1 (Benami Asset Siphoning — ₹1.80 Cr): Daksh (15 Jan, CUCB-3301) → Raghavendra Enterprises (Prop. Kishore Nayar, AHTL clerk) → Konkan Coastal Estates (19 Jan, GVB-4409, ₹1.65 Cr for Alibaug Plot #14 registered to CFO spouse Ritu Kapoor) + ₹0.14 Cr bearer cash + ₹0.01 Cr balance.',
        '  – Branch 2 (Circular Round-Tripping — ₹6.05 Cr in / ₹6.00 Cr out): Daksh (16 & 18 Jan, CUCB-3318/3340) → Vayu Global Impex (₹3.20 + ₹2.85 = ₹6.05 Cr; retains ₹0.05 Cr) → AHTL (24 & 27 Jan, DFCL-7710/7745) = ₹3.10 + ₹2.90 = ₹6.00 Cr disguised as sales settlements (`SINV-AHTL-812/819`, zero dispatch/EWB). Reconciliation: ₹6.00 + ₹1.80 + ₹0.20 = ₹8.00 Cr.',
        'PART B — SA 240 & ICAI FAIS FRAUD INVESTIGATION MEMO',
        '1. Fraud Triangle Evidence: (a) Incentive/Pressure — Preventing breach of State Consortium Bank’s ₹22.00 Cr EBITDA covenant (avoiding ₹12.00 Cr facility recall) and protecting CFO Sanjay Kapoor’s ₹1.50 Cr bonus; (b) Opportunity — CFO single-signoff override of SAP 3-way GRN/E-Way lock and shared Thane shell network (Vikram Kapoor, Rajeev Nair, Kishore Nayar); (c) Rationalization — Describing the scheme as "temporary bridge liquidity" with returned cash.',
        '2. Financial Impact & Adjustments: Reverse ₹6.00 Cr fabricated Q4 sales (dropping FY 2025–26 EBITDA from ₹23.10 Cr to ₹19.20 Cr, triggering covenant breach disclosure) and write off/reverse ₹8.00 Cr fictitious Mirage purchases/advances less recoverable civil claims.',
        'PART C — SECTION 143(12) & FORM ADT-4 REPORTING SUMMARY',
        'Under Section 143(12) of the Companies Act, 2013 & Rule 13, fraud orchestrated by an officer (CFO) involving ₹8.00 Cr (₹2.00 Cr unreturned; exceeding the ₹1.00 Cr threshold) triggers mandatory Central Government reporting in Form ADT-4. Firing the CFO or reversing entries does not waive statutory compliance. Timeline: (1) Report to Board/Audit Committee within 2 days of knowledge; (2) Await reply up to 45 days; (3) File Form ADT-4 with MCA within 15 days of reply/expiry, plus disclose in CARO 2020 Clause 3(xi).',
      ],
      keyTerms: [
        { term: 'Mirage', aliases: ['8.00', 'Daksh', '7.90'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: 'Raghavendra', aliases: ['Benami', '1.80', '1.65', 'Ritu Kapoor'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'Vayu', aliases: ['6.00', 'round-trip', 'circular'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'Kestrel', aliases: ['1.60', 'legitimate'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'Fraud Triangle', aliases: ['Pressure', 'Opportunity', 'Rationalization', 'SA 240'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: 'ADT-4', aliases: ['143(12)', 'Central Government'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: '45 days', aliases: ['2 days', '15 days', '1.00 Cr'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'CARO', aliases: ['EBITDA', 'covenant'], rubricPointId: 'rub-04', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'Complete 6-Entity Fund-Flow Chart & Exact Reconciliation',
          detail:
            'Maps AHTL → Mirage (₹8 Cr) → Daksh (₹7.90 Cr) → Raghavendra/Plot #14 (₹1.80 Cr) & Vayu round-trip (₹6.00 Cr) + ₹0.20 Cr shell fees, distinguishing Kestrel Yarn (₹1.60 Cr).',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'Detection of Hidden Round-Trip Sales Scheme',
          detail:
            'Connects Daksh → Vayu transfers (`₹6.05 Cr`) to AHTL’s `DFCL-7710/7745` collections (`₹6.00 Cr`) and fake E-Way/gate logs, adjusting EBITDA (₹23.10 Cr → ₹19.20 Cr).',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'SA 240 & ICAI FAIS Fraud Triangle Documentation',
          detail:
            'Explicitly documents Pressure (₹22 Cr covenant/bonus), Opportunity (ERP 3-way override/shells), and Rationalization ("temporary bridge liquidity").',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Section 143(12) & Form ADT-4 Statutory Escalation',
          detail:
            'Rejects Audit Committee suppression and specifies ₹1.00 Cr threshold, 2-day Board notice, 45-day reply window, 15-day ADT-4 filing, and CARO 2020 ¶3(xi).',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Forensic Objectivity, UTR Precision & Audit Conclusion',
          detail:
            'Cites specific UTRs, registry deeds, E-Way defects, and factual restatements clearly without taking improper management assurances.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Audit all 6 entity bank trails, registry KYC extracts, E-Way logs, and CFO override records across EX-01..EX-05.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Control Supplier (Entity 6)',
        description: 'Kestrel Yarn & Mill Supplies Settlement (`IBKL-9012`, EX-01..EX-04)',
        recordedAmountLabel: '₹1.60 Cr',
        vouchingResult:
          'VERIFIED LEGITIMATE: Valid 22-ton EWB-881204, Bhiwandi weighbridge GRN-4410, 148-employee Surat mill, and ₹1.38 Cr raw cotton co-op payment.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Tier-1 Shell Outflows (Entity 2)',
        description: 'Mirage Synthetics Traders (`INV-MS-401/402`, EX-01, EX-03 & EX-04)',
        recordedAmountLabel: '₹8.00 Cr',
        vouchingResult:
          'EXCEPTION: Scooter Vahan on EWB-991042, zero EWB on INV-MS-402, zero gate pass, CFO ERP override, and shared Thane address/OTP mobile with CFO’s brother-in-law.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Tier-2 Layering Node (Entity 3)',
        description: 'Daksh Logistics & Warehousing LLP Pass-Through (`WMB-1102/49`, EX-01 & EX-03)',
        recordedAmountLabel: '₹7.90 Cr Inbound / ₹7.85 Cr Out',
        vouchingResult:
          'EXCEPTION: Incorporated Dec 2025 with zero trucks/warehouses and identical Thane flat/IP as Mirage; forwarded 99.4% within days while retaining ₹0.05 Cr.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Benami Asset Diversion (Entity 4)',
        description: 'Raghavendra Enterprises & Alibaug Plot #14 (`CUCB-3301` & `GVB-4409`, EX-02 & EX-03)',
        recordedAmountLabel: '₹1.80 Cr In / ₹1.65 Cr Plot + ₹0.14 Cr Cash',
        vouchingResult:
          'EXCEPTION: Proprietor Kishore Nayar is AHTL ₹28k/month clerk; wired ₹1.65 Cr for Alibaug Plot #14 registered to CFO Sanjay Kapoor’s spouse Ritu Kapoor plus ₹0.14 Cr cash withdrawals.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'Circular Sales Verification (Entity 5)',
        description: 'Vayu Global Impex Receipts (`DFCL-7710` & `7745` vs. `CUCB-3318/40`, EX-01, EX-02 & EX-04)',
        recordedAmountLabel: '₹6.00 Cr Credited as Q4 Sales',
        vouchingResult:
          'EXCEPTION (Round-Tripping): Funded by ₹6.05 Cr from Daksh Logistics; Vayu director is AHTL staff’s ex-driver, and sales `SINV-AHTL-812/819` show zero outward gate pass or valid E-Way Bill.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Fraud Triangle & Statutory Trigger',
        description: 'CFO Override Memos & Audit Committee ADT-4 Pushback (EX-05 & EX-06)',
        recordedAmountLabel: '₹22.00 Cr Covenant · ₹8.00 Cr Fraud',
        vouchingResult:
          'EXCEPTION: Proves SA 240 Pressure, Opportunity & Rationalization; fraud ≥ ₹1.00 Cr triggers mandatory Section 143(12) / Form ADT-4 reporting regardless of AC remediation.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Multi-Layer Diversion & Benami Property Acquisition (Entities 1–4)',
        prompt:
          'Document the shell trail from AHTL through Mirage and Daksh to Raghavendra Enterprises and Alibaug Plot #14.',
        conditionPlaceholder: 'Cite IBKL-9045/9078 (₹8 Cr) → WMB-1102/49 (₹7.90 Cr) → CUCB-3301 (₹1.80 Cr)...',
        criteriaPlaceholder: 'Cite SA 240, ICAI FAIS & Benami Property Act...',
        effectPlaceholder: 'Quantify ₹1.65 Cr benami plot, ₹0.14 Cr cash, ₹0.20 Cr shell fees & control failure...',
        modelCondition:
          'AHTL disbursed ₹8.00 Cr (`IBKL-9045/9078`) against scooter/no-EWB invoices to shell Mirage Synthetics, which wired ₹7.90 Cr to Daksh Logistics; Daksh wired ₹1.80 Cr (`CUCB-3301`) to AHTL clerk Kishore Nayar’s Raghavendra Enterprises to buy Alibaug Plot #14 (₹1.65 Cr) for CFO spouse Ritu Kapoor plus ₹0.14 Cr cash.',
        modelCriteria:
          'SA 240, ICAI FAIS, and Prohibition of Benami Property Transactions Act bar asset misappropriation, benami holding, and fictitious procurement.',
        modelEffect:
          '₹2.00 Cr permanently leaked/siphoned (₹1.80 Cr benami + ₹0.20 Cr shell retainers), requiring asset recovery claims and ₹8.00 Cr purchase/advance restatement.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Circular Round-Tripping of ₹6.00 Crore as Fictitious Q4 Sales (EX-01, EX-02 & EX-04)',
        prompt:
          'Document the cross-exhibit discovery linking Daksh Logistics, Vayu Global Impex, and AHTL Q4 revenue.',
        conditionPlaceholder: 'Link Daksh → Vayu (`₹6.05 Cr`) → AHTL `DFCL-7710/7745` (`₹6.00 Cr`) & zero dispatch...',
        criteriaPlaceholder: 'Cite SA 240 Revenue Fraud Presumption & Ind AS 115...',
        effectPlaceholder: 'Quantify ₹6.00 Cr revenue reversal & EBITDA drop from ₹23.10 Cr to ₹19.20 Cr...',
        modelCondition:
          'Daksh Logistics wired ₹6.05 Cr (`CUCB-3318/3340`) into Vayu Global Impex, which wired ₹6.00 Cr (`DFCL-7710/7745`) back to AHTL as Q4 sales settlements (`SINV-AHTL-812/819`) with zero outward gate pass or E-Way Bill.',
        modelCriteria:
          'Ind AS 115 and SA 240 require genuine transfer of control and commercial substance; round-tripped self-funded sales are void.',
        modelEffect:
          'Reversing ₹6.00 Cr fabricated sales cuts FY 2025–26 EBITDA from ₹23.10 Cr to ₹19.20 Cr, exposing a breach of State Consortium Bank’s ₹22.00 Cr covenant.',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — SA 240 Fraud Triangle & Mandatory Section 143(12) Form ADT-4 Trigger',
        prompt:
          'Document Fraud Triangle evidence and explain why Audit Committee remediation does not waive Form ADT-4.',
        conditionPlaceholder: 'Summarize covenant/bonus pressure, ERP override, rationalization & AC suppression ask...',
        criteriaPlaceholder: 'Cite SA 240, Sec. 143(12) Rule 13 (₹1.00 Cr, 2d/45d/15d) & CARO 2020 ¶3(xi)...',
        effectPlaceholder: 'State mandatory Board notice & Central Government ADT-4 filing timeline...',
        modelCondition:
          'CFO overrode SAP 3-way controls to protect AHTL’s ₹22 Cr covenant and his ₹1.50 Cr bonus, rationalizing round-tripping as "bridge liquidity"; AC Chair requested skipping Form ADT-4 post-dismissal.',
        modelCriteria:
          'Companies Act Sec. 143(12) & Rule 13 mandate Form ADT-4 reporting for officer fraud ≥ ₹1.00 Cr (2-day Board notice, 45-day reply, 15-day MCA filing) regardless of dismissal/reversal.',
        modelEffect:
          'Auditor must initiate the 2-day/45-day/15-day Form ADT-4 statutory cycle immediately and report under CARO 2020 Clause 3(xi).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: '6-Entity Shell Layering & Benami Real-Estate Diversion (₹1.80 Cr + ₹0.20 Cr Fees)',
      summary:
        'Isolated genuine supplier Kestrel Yarn (₹1.60 Cr) and traced ₹8.00 Cr from AHTL through shell conduits Mirage Synthetics and Daksh Logistics into AHTL clerk Kishore Nayar’s benami account (buying Alibaug Plot #14 for CFO spouse Ritu Kapoor).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'ICAI FAIS & Benami Property Act',
      detectionCalculationIds: ['calc-01', 'calc-02', 'calc-04'],
      detectionDecisionIds: ['dec-01'],
      detectionSampleIds: ['smp-01', 'smp-02', 'smp-03', 'smp-04'],
    },
    {
      id: 'iss-02',
      title: 'Hidden Cross-Exhibit Twist — ₹6.00 Crore Round-Tripped Back as Fictitious Q4 Sales',
      summary:
        'Cross-checked EX-01, EX-02, and EX-04 to discover that ₹6.05 Cr flowed from Daksh Logistics into Vayu Global Impex, which wired ₹6.00 Cr (`DFCL-7710/7745`) back to AHTL against zero-dispatch invoices (`SINV-AHTL-812/819`) to artificially lift EBITDA from ₹19.20 Cr to ₹23.10 Cr above the ₹22.00 Cr covenant.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      standardReference: 'SA 240 · Ind AS 115',
      detectionCalculationIds: ['calc-03'],
      detectionDecisionIds: ['dec-03', 'dec-04'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      detectionSampleIds: ['smp-05'],
    },
    {
      id: 'iss-03',
      title: 'SA 240 Fraud Triangle & ICAI FAIS Forensic Documentation',
      summary:
        'Evidenced Pressure (₹22.00 Cr EBITDA covenant recall & ₹1.50 Cr CFO bonus), Opportunity (CFO override of SAP 3-way lock & shared Thane shell entities), and Rationalization ("temporary bridge liquidity / cash returned").',
      provingExhibitIds: ['ex-03', 'ex-04', 'ex-05', 'ex-06'],
      standardReference: 'SA 240 · ICAI FAIS',
      detectionDecisionIds: ['dec-02'],
      detectionSampleIds: ['smp-06'],
    },
    {
      id: 'iss-04',
      title: 'Mandatory Central Government Fraud Escalation via Form ADT-4',
      summary:
        'Refused the Audit Committee Chair’s suppression plea and enforced Section 143(12) & Rule 13 (≥ ₹1.00 Cr officer fraud: 2-day Board/AC report → 45-day reply → 15-day Form ADT-4 filing) plus CARO 2020 Clause 3(xi).',
      provingExhibitIds: ['ex-05', 'ex-06'],
      standardReference: 'Companies Act Sec. 143(12) & Rule 13 · CARO 2020 ¶3(xi)',
      detectionDecisionIds: ['dec-05'],
      detectionSampleIds: ['smp-06'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Why does the return of ₹6.00 Crore into AHTL’s bank account (`DFCL-7710/7745`) fail to reduce the auditor’s fraud-reporting duty under SA 240 and Section 143(12)?',
      standardReference: 'SA 240 · Companies Act Sec. 143(12)',
      suggestedAnswer:
        'SA 240 covers both asset misappropriation and fraudulent financial reporting. Circular round-tripping does not make transactions genuine—AHTL funded its own shell customer (Vayu Global Impex) to fabricate ₹6.00 Cr of Q4 sales with zero delivery, deceiving consortium lenders on the ₹22.00 Cr EBITDA covenant, while ₹2.00 Cr remained siphoned into a benami plot and shell fees.',
    },
    {
      id: 'fu-02',
      question:
        'Once the Audit Committee terminates CFO Sanjay Kapoor, reverses the fictitious invoices, and initiates civil recovery of Alibaug Plot #14, can the statutory auditor lawfully withhold Form ADT-4?',
      standardReference: 'Companies Act Sec. 143(12) & Rule 13',
      suggestedAnswer:
        'No. Section 143(12) mandates reporting to the Central Government whenever the auditor has reason to believe an officer/employee has committed fraud involving ₹1.00 Crore or more. Subsequent dismissal, accounting restatement, or civil asset recovery never extinguishes the statutory 2-day / 45-day / 15-day Form ADT-4 filing duty.',
    },
    {
      id: 'fu-03',
      question:
        'In tracing a multi-hop layering scheme across 6 bank statements, which forensic red flags separated legitimate supplier Kestrel Yarn from shell entities Mirage, Daksh, and Vayu Global Impex?',
      standardReference: 'ICAI FAIS · SA 500 / SA 240',
      suggestedAnswer:
        'Legitimate vendor Kestrel Yarn matched an active Surat mill (148 PF staff, ₹94 Cr GST filings), a valid 22-ton heavy-truck E-Way Bill, Bhiwandi weighbridge GRN, and direct raw-cotton payouts. By contrast, Mirage, Daksh, and Vayu were incorporated within weeks of each other at the same Thane address/IP, had zero employees or GST activity, relied on a 110cc scooter Vahan / missing E-Way Bills, and transferred cash rapidly along common director/employee relatives.',
    },
  ],
};
