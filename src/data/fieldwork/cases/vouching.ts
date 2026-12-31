import { bad, doc, f, ok } from '../helpers';
import type { FwCase } from '../types';

export const VOUCHING_CASE: FwCase = {
  clientId: 'fw-vouching',
  title: 'The Vouching Desk',
  subtitle: 'Purchase, Expense & Capex Substantive Testing (25-Voucher Sample)',
  clientName: 'Sahyadri Auto Components Pvt. Ltd.',
  auditType: 'Fieldwork Lab · Vouching & Verification',
  financialYear: 'FY 2025–26',
  materialityLabel: '₹12.00 Lakhs (Performance Materiality ₹9.00 Lakhs)',
  level: 'CA_INTER',
  standards: ['SA 500', 'SA 330', 'SA 530', 'SA 240', 'SA 550'],
  hoursBudget: 11.5,
  roleTitle: 'Audit Article (Substantive Vouching)',
  managerName: 'Engagement Partner Meera Kulkarni',
  briefing:
    'You are vouching a 25-item stratified sample from Sahyadri Auto Components Pvt. Ltd.’s FY 2025–26 purchase, freight, repairs, consultancy, admin, and capital addition ledgers (Chakan Plant, Pune). Each voucher opens with its primary ledger extract free; pull supporting purchase orders, tax invoices, GRNs, gate logs, MCA extracts, or bank advices selectively within your 11.5-hour budget (0.5h per supporting document). Cross-reference related vouchers and exhibits carefully, flag genuine misstatements with the exact audit taxonomy, leave clean items unflagged, and conclude on all 25 items.',
  items: [
    {
      id: 'v1',
      code: 'VCH-01',
      title: 'CNC Lathe Preventive Overhaul — Repairs & Maintenance',
      amountLabel: '₹18.40 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Expensed in full to Plant Repairs & Maintenance on 14 Feb 2026. Vendor: Precision Machine Tools Pvt. Ltd., Chakan.',
      correctConclusion: 'exception',
      managerNote:
        'Replacing the CNC spindle assembly and digital controller extended the machine’s useful life by 6 years and boosted output by 25%. Under Ind AS 16 / AS 10, this is capital expenditure, not routine repairs.',
      saRef: 'SA 500 · Ind AS 16 / AS 10',
      docs: [
        doc(
          'v1-led',
          'Ledger Extract',
          'ledger',
          'Tally ERP — Repairs & Maintenance A/c',
          [
            ok('v1-date', 'Posting Date', '14-Feb-2026'),
            ok('v1-vendor', 'Vendor', 'Precision Machine Tools Pvt. Ltd.'),
            f(
              'v1-head',
              'Account Head',
              'Repairs & Maintenance — Plant (Revenue Expense)',
              bad(
                'capital_revenue',
                'Major overhaul replacing core CNC spindle & control unit extends useful life by 6 years and increases capacity; must be capitalised to Plant & Machinery under AS 10 / Ind AS 16.',
                'AS 10 / Ind AS 16'
              )
            ),
            ok('v1-amt', 'Basic Amount (excl. GST)', '₹18,40,000'),
          ],
          { refNo: 'JV-2026-0814', opensFree: true }
        ),
        doc(
          'v1-inv',
          'Vendor Tax Invoice & Engineer Report',
          'invoice',
          'Precision Machine Tools Pvt. Ltd.',
          [
            ok('v1-invno', 'Tax Invoice No.', 'PMT/25-26/4492 · GSTIN 27COOLP456B1Z2'),
            ok(
              'v1-scope',
              'Work Description',
              'Complete replacement of CNC spindle assembly + upgrade to Siemens 828D controller; extends machine life by 6 years & raises throughput +25%.'
            ),
            ok('v1-sign', 'Plant Head Certification', 'Signed by S. Deshpande (Plant Head) on 12-Feb-2026'),
          ],
          { date: '12-Feb-2026' }
        ),
        doc(
          'v1-bank',
          'Bank Payment Advice',
          'bank',
          'Deccan Commercial Bank — Current A/c 5020004419',
          [
            ok('v1-utr', 'NEFT UTR', 'HDFCR520260218994120'),
            ok('v1-paid', 'Net Paid (after 2% TDS u/s 194C)', '₹21,34,400 (incl. 18% GST)'),
          ],
          { date: '18-Feb-2026' }
        ),
      ],
    },
    {
      id: 'v2',
      code: 'VCH-02',
      title: 'Cold-Rolled Steel Coils — Raw Material Purchase',
      amountLabel: '₹24.60 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Booked to Raw Material Purchases on 29 Mar 2026. Supplier: Bhushan Steels Distributors, Mumbai.',
      correctConclusion: 'exception',
      managerNote:
        'Invoice was raised on 29 Mar 2026, but goods were dispatched on FOB Destination terms and received at the Pune gate only on 03 Apr 2026 (GRN dated 03 Apr 2026). Recording it in FY 2025–26 is a cut-off error.',
      saRef: 'SA 500 · SA 330 Cut-off Testing',
      docs: [
        doc(
          'v2-led',
          'Purchase Register Entry',
          'ledger',
          'Purchase Day Book — March 2026',
          [
            ok('v2-date', 'Booking Date', '29-Mar-2026'),
            ok('v2-supp', 'Supplier', 'Bhushan Steels Distributors'),
            ok('v2-amt', 'Invoice Value (excl. GST)', '₹24,60,000 (40 MT CR Coils)'),
            ok('v2-terms', 'PO Delivery Terms', 'FOB Destination (Title passes on delivery at Pune factory gate)'),
          ],
          { refNo: 'PUR-26-3902', opensFree: true }
        ),
        doc(
          'v2-grn',
          'Goods Receipt Note (GRN) & Gate Register',
          'grn',
          'Pune Plant Security & Stores',
          [
            ok('v2-grnno', 'GRN Number', 'GRN/26-27/0012'),
            f(
              'v2-grndate',
              'Date Goods Received at Gate',
              '03-Apr-2026 at 10:45 AM (Truck MH-04-DK-7741)',
              bad(
                'cutoff',
                'Under FOB Destination terms, control and title transferred on 03-Apr-2026. Booking the purchase on 29-Mar-2026 violates period cut-off and overstates FY 2025–26 purchases and payables (goods not in closing inventory).',
                'SA 330 · Ind AS 115 / AS 9 Cut-off'
              )
            ),
            ok('v2-qty', 'Quantity Inspected', '40.00 MT — Accepted in good order'),
          ],
          { date: '03-Apr-2026' }
        ),
      ],
    },
    {
      id: 'v3',
      code: 'VCH-03',
      title: 'Annual Factory Power Tariff — MSEDCL Electricity Bill',
      amountLabel: '₹11.25 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'March 2026 industrial electricity bill from MSEDCL booked on accrual basis on 31 Mar 2026 (exact ledger ₹11,25,400).',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher. Meter reading period covers 01–31 Mar 2026, tariff matches MSEDCL bill, and subsequent auto-debit cleared on 08 Apr 2026.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v3-led',
          'Ledger Extract',
          'ledger',
          'Power & Fuel A/c',
          [
            ok('v3-date', 'Posting Date', '31-Mar-2026'),
            ok('v3-party', 'Utility Provider', 'Maharashtra State Electricity Distribution Co. Ltd. (MSEDCL)'),
            ok('v3-amt', 'Amount Accrued', '₹11,25,400'),
          ],
          { refNo: 'JV-26-1190', opensFree: true }
        ),
        doc(
          'v3-bill',
          'MSEDCL Monthly Bill & April Debit Advice',
          'invoice',
          'MSEDCL HT Consumer Portal',
          [
            ok('v3-period', 'Billing Cycle', '01-Mar-2026 to 31-Mar-2026 (Consumer #170048821)'),
            ok('v3-billamt', 'Bill Amount', '₹11,25,400'),
            ok('v3-paid', 'Subsequent Settlement', 'Cleared via ECS on 08-Apr-2026 (Matches bank statement)'),
          ],
          { date: '02-Apr-2026' }
        ),
      ],
    },
    {
      id: 'v4',
      code: 'VCH-04',
      title: 'Strategic Supply Chain Consultancy — Apex Logistics Advisors',
      amountLabel: '₹15.00 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Paid to Apex Logistics Advisors LLP on 21 Mar 2026 for "warehouse layout advisory". No competitive quotes on file.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'MCA LLP search shows the Managing Director’s brother-in-law is 90% designated partner of Apex Logistics Advisors LLP, there is no deliverable report, and no Audit Committee / Board approval under Sec 188. Undisclosed related party + missing evidence.',
      saRef: 'SA 550 · SA 240 · Sec 188',
      docs: [
        doc(
          'v4-led',
          'Ledger & Payment Voucher',
          'ledger',
          'Professional & Consultancy Fees A/c',
          [
            ok('v4-date', 'Date', '21-Mar-2026'),
            ok('v4-vendor', 'Payee', 'Apex Logistics Advisors LLP'),
            ok('v4-amt', 'Fee Paid (excl. GST)', '₹15,00,000'),
            f(
              'v4-auth',
              'Approval Sign-off',
              'Approved verbally by Managing Director only; no Purchase Committee or Audit Committee approval.',
              bad(
                'missing_approval',
                'Consultancy payments above ₹5 Lakhs require Purchase Committee sign-off, and related-party contracts require prior Audit Committee / Board approval under Sec 188.',
                'Sec 188 Companies Act · SA 330'
              )
            ),
          ],
          { refNo: 'PV-26-2204', opensFree: true }
        ),
        doc(
          'v4-mca',
          'Vendor KYC & MCA LLP Master Extract',
          'register',
          'Audit Team MCA Lookup',
          [
            f(
              'v4-partner',
              'Designated Partners (MCA)',
              'Mr. Rajeshwar Patwardhan (90% capital) — brother-in-law of MD Vikram Gokhale; NOT listed in Related Party Register.',
              bad(
                'related_party',
                'Vendor is controlled by a close relative of the Managing Director and was omitted from management’s SA 550 related-party disclosure list.',
                'SA 550 · AS 18 / Ind AS 24'
              )
            ),
            f(
              'v4-deliv',
              'Evidence of Services Rendered',
              'No engagement letter, no site-visit log, and no consultancy report located in client files.',
              bad(
                'missing_evidence',
                'A single-line invoice without deliverable or contract is insufficient audit evidence that services were actually received.',
                'SA 500'
              )
            ),
          ],
          { date: '09-Apr-2026' }
        ),
      ],
    },
    {
      id: 'v5',
      code: 'VCH-05',
      title: 'Factory Fire & Marine Insurance Renewal',
      amountLabel: '₹9.60 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Entire 12-month policy premium (01 Jan 2026 – 31 Dec 2026) expensed to Insurance A/c in FY 2025–26.',
      correctConclusion: 'exception',
      managerNote:
        'Only 3 months (Jan–Mar 2026, ₹2.40L) relate to FY 2025–26. The remaining 9 months (₹7.20L) must be deferred as Prepaid Insurance.',
      saRef: 'SA 500 · Accrual Basis',
      docs: [
        doc(
          'v5-led',
          'Insurance Expense Ledger',
          'ledger',
          'Insurance Expense A/c',
          [
            ok('v5-date', 'Posting Date', '05-Jan-2026'),
            ok('v5-insurer', 'Insurer', 'New India Assurance Co. Ltd.'),
            f(
              'v5-amt',
              'Expensed in FY 2025–26',
              '₹9,60,000 (100% charged to P&L; Prepaid Insurance = ₹0)',
              bad(
                'overstatement',
                '9 months of coverage (01-Apr-2026 to 31-Dec-2026, ₹7.20 Lakhs) belong to FY 2026–27 and should be recognized as Prepaid Insurance. Expensing 100% overstates expenses and understates current assets.',
                'Accrual Concept · SA 500'
              )
            ),
          ],
          { refNo: 'PV-26-0118', opensFree: true }
        ),
        doc(
          'v5-pol',
          'Insurance Policy Schedule',
          'contract',
          'New India Assurance Policy #1124001126',
          [
            ok('v5-cov', 'Policy Coverage Period', '01-Jan-2026 to 31-Dec-2026 (12 months)'),
            ok('v5-prem', 'Annual Basic Premium', '₹9,60,000 (+ 18% GST claimed as ITC)'),
          ],
          { date: '02-Jan-2026' }
        ),
      ],
    },
    {
      id: 'v6',
      code: 'VCH-06',
      title: 'Aluminium Castings Batch — Approved Vendor',
      amountLabel: '₹14.10 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Standard raw material purchase from Deccan Foundry Works on 19 Feb 2026. 3-way match reported complete.',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher. PO, GRN (18 Feb 2026), tax invoice, quality clearance, and NEFT payment agree exactly.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v6-led',
          'Purchase Voucher',
          'ledger',
          'Raw Material Purchases',
          [
            ok('v6-date', 'Booking Date', '19-Feb-2026'),
            ok('v6-supp', 'Vendor', 'Deccan Foundry Works (Approved Vendor List #014)'),
            ok('v6-amt', 'Amount (excl. GST)', '₹14,10,000 (1,500 units @ ₹940)'),
          ],
          { refNo: 'PUR-26-2810', opensFree: true }
        ),
        doc(
          'v6-grn',
          '3-Way Match Packet (PO + GRN + Invoice)',
          'grn',
          'Stores & Accounts Payable',
          [
            ok('v6-po', 'PO Ref & Rate', 'PO/25-26/1182 · 1,500 units @ ₹940 = ₹14,10,000'),
            ok('v6-grnd', 'GRN Date & QC', '18-Feb-2026 · 1,500 units passed QC inspection'),
            ok('v6-pay', 'Bank Settlement', 'Paid via RTGS on 15-Mar-2026 within 30-day credit terms'),
          ],
          { date: '18-Feb-2026' }
        ),
      ],
    },
    {
      id: 'v7',
      code: 'VCH-07',
      title: 'Outward Freight & Handling — Konkan Roadlines (March)',
      amountLabel: '₹4.85 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Booked to Outward Freight on 27 Mar 2026. Transporter: Konkan Roadlines (Chakan–JNPT container haulage).',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Comparing VCH-07 against VCH-09 (Inv KRL/26/884 paid on 14 Feb 2026) and the Dispatch Gate Log reveals Inv KRL/26/884-A reuses identical LRs #4401–4408 and Truck MH-12-PQ-4819 with zero March gate exit, is absent from GSTR-2B, and was settled by IMPS to an employee associate’s personal savings account.',
      saRef: 'SA 240 · SA 500 Reliability of Evidence',
      docs: [
        doc(
          'v7-led',
          'Freight Ledger Entry',
          'ledger',
          'Outward Freight A/c',
          [
            ok('v7-date', 'Posting Date', '27-Mar-2026'),
            ok('v7-vendor', 'Transporter', 'Konkan Roadlines'),
            ok('v7-amt', 'Amount', '₹4,85,000'),
            ok('v7-ref', 'Voucher / Invoice Ref', 'Inv KRL/26/884-A · IMPS Advice #IMPS60874421'),
          ],
          { refNo: 'JV-26-1142', opensFree: true }
        ),
        doc(
          'v7-inv',
          'Scanned Transporter Invoice & Payment Advice',
          'invoice',
          'AP Voucher File & Bank Advice',
          [
            f(
              'v7-dup',
              'Invoice Reference, LRs & GSTR-2B Check',
              'Invoice KRL/26/884-A (Dated 27-Mar-2026) · Covers LRs #4401–4408 · Truck MH-12-PQ-4819 · March 2026 GSTR-2B: Not reported by transporter GSTIN',
              bad(
                'fake_or_altered',
                'Cross-check with VCH-09 (Inv KRL/26/884 paid 14-Feb-2026) and the March Gate Log proves LRs #4401–4408 and Truck MH-12-PQ-4819 moved only on 12-Feb-2026. Invoice KRL/26/884-A is an altered duplicate claim.',
                'SA 240 · SA 500 Reliability of Evidence'
              )
            ),
            ok(
              'v7-pay',
              'Bank IMPS Beneficiary Detail',
              'IMPS #60874421 cleared 28-Mar-2026 for ₹4,85,000 · Beneficiary: R. V. Pawar (Deccan Commercial Bank Savings #50100882314)'
            ),
          ],
          { date: '27-Mar-2026' }
        ),
        doc(
          'v7-gate',
          'Plant Dispatch Gate & Weighbridge Log',
          'register',
          'Chakan Gate Security & Dispatch Office',
          [
            ok(
              'v7-mov',
              'Truck MH-12-PQ-4819 & LRs #4401–4408 Log',
              'Last gate exit for Truck MH-12-PQ-4819 carrying LRs #4401–4408 occurred on 12-Feb-2026 (22.40 MT). Zero dispatches for LRs #4401–4408 in March 2026.'
            ),
            ok(
              'v7-gstr',
              'Transporter Master Bank Mandate',
              'Vendor Master on file lists Konkan Roadlines Deccan Commercial Bank Current A/c #50200077190 (Chakan).'
            ),
          ],
          { date: '31-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v8',
      code: 'VCH-08',
      title: 'Industrial Packaging Cartons — Quarterly Lot',
      amountLabel: '₹6.30 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Routine packaging supplies received on 10 Mar 2026 from Western Corrugators Pvt. Ltd.',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher. Fully supported by PO, GRN dated 10 Mar 2026, e-Way bill, and GSTR-2B match.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v8-led',
          'Ledger Extract',
          'ledger',
          'Packing Material Consumed A/c',
          [
            ok('v8-date', 'Posting Date', '11-Mar-2026'),
            ok('v8-vendor', 'Vendor', 'Western Corrugators Pvt. Ltd.'),
            ok('v8-amt', 'Amount (excl. GST)', '₹6,30,000 · GSTR-2B matched · GRN #994 dated 10-Mar-2026'),
          ],
          { refNo: 'PUR-26-3411', opensFree: true }
        ),
        doc(
          'v8-eway',
          'e-Way Bill & Stores Receipt',
          'grn',
          'GST Portal & Stores',
          [
            ok('v8-ewb', 'e-Way Bill #', '28194401882 · Validated on 10-Mar-2026'),
            ok('v8-recv', 'Stores Receipt', '12,000 corrugated boxes received & verified 10-Mar-2026'),
          ],
          { date: '10-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v9',
      code: 'VCH-09',
      title: 'Outward Freight & Handling — Konkan Roadlines (February)',
      amountLabel: '₹4.85 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Booked to Outward Freight on 12 Feb 2026 for Chakan-to-JNPT export container haulage. Transporter: Konkan Roadlines.',
      correctConclusion: 'clean',
      managerNote:
        'Clean original freight voucher. Inv KRL/26/884 agrees to Dispatch Gate exit on 12-Feb-2026 (LRs #4401–4408, Truck MH-12-PQ-4819), matches Feb GSTR-2B, and was settled by NEFT to Konkan Roadlines’ verified corporate current account.',
      saRef: 'SA 500 · SA 330',
      docs: [
        doc(
          'v9-led',
          'Freight Ledger Entry',
          'ledger',
          'Outward Freight A/c',
          [
            ok('v9-date', 'Posting Date', '12-Feb-2026'),
            ok('v9-vendor', 'Transporter', 'Konkan Roadlines (Approved Transporter #TR-04)'),
            ok('v9-amt', 'Amount', '₹4,85,000'),
            ok('v9-ref', 'Invoice Ref', 'KRL/26/884 · LRs #4401–4408'),
          ],
          { refNo: 'JV-26-0835', opensFree: true }
        ),
        doc(
          'v9-inv',
          'Original Transporter Invoice & NEFT Settlement',
          'invoice',
          'Konkan Roadlines & Deccan Commercial Bank Statement',
          [
            ok('v9-invno', 'Tax Invoice & LRs', 'Inv KRL/26/884 (Dated 12-Feb-2026) · LRs #4401–4408 · Truck MH-12-PQ-4819 · Feb GSTR-2B: Matched'),
            ok('v9-neft', 'NEFT Settlement (14-Feb-2026)', 'NEFT UTR HDFCR520260214811034 paid ₹4,75,300 (net of 2% TDS u/s 194C) to Konkan Roadlines Deccan Commercial Bank Current A/c #50200077190'),
          ],
          { date: '14-Feb-2026' }
        ),
        doc(
          'v9-gate',
          'Weighbridge Slip & Container Gate Pass',
          'grn',
          'Chakan Gate Security',
          [
            ok('v9-wb', 'Gate Exit Timestamp', '12-Feb-2026 16:20 IST · Gross Dispatch 22.40 MT · Driver Signed LRs #4401–4408'),
          ],
          { date: '12-Feb-2026' }
        ),
      ],
    },
    {
      id: 'v10',
      code: 'VCH-10',
      title: 'Brass Precision Inserts — Quality Rejection & Credit Note',
      amountLabel: '₹8.20 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Full invoice of ₹8.20 Lakhs booked to Raw Material Purchases on 04 Mar 2026 from Kothari Brass Alloys.',
      correctConclusion: 'exception',
      managerNote:
        'QC Inspection Report dated 07-Mar-2026 rejected 25% of the batch (₹2.05 Lakhs) due to thread-pitch defects, and goods were returned under Return Gate Pass #RGP-119. Debit Note #DN/25-26/088 was emailed to the vendor but never posted in Tally, overstating Purchases and Trade Payables by ₹2.05 Lakhs.',
      saRef: 'SA 500 · SA 330 Purchase Returns',
      docs: [
        doc(
          'v10-led',
          'Purchase Register Entry',
          'ledger',
          'Raw Material Purchases A/c',
          [
            ok('v10-date', 'Booking Date', '04-Mar-2026'),
            ok('v10-supp', 'Supplier', 'Kothari Brass Alloys'),
            ok('v10-amt', 'Gross Invoice Booked (excl. GST)', '₹8,20,000 (4,000 pcs @ ₹205)'),
          ],
          { refNo: 'PUR-26-3188', opensFree: true }
        ),
        doc(
          'v10-qc',
          'QC Rejection Memo, Gate Return Pass & Debit Note File',
          'grn',
          'Quality Control & Stores',
          [
            f(
              'v10-rej',
              'QC Rejection & Unposted Debit Note',
              '1,000 pcs (25% = ₹2,05,000) rejected on 07-Mar-2026; returned via Gate Pass #RGP-119. Debit Note #DN/25-26/088 prepared & emailed, but Credit/Debit Note Ledger shows ₹0 posted.',
              bad(
                'overstatement',
                'Returned defective raw materials worth ₹2.05 Lakhs were never credited against Purchases and Trade Payables, overstating both by ₹2.05 Lakhs.',
                'SA 500 · AS 2 / Ind AS 2'
              )
            ),
            ok('v10-bal', 'Vendor Payable Balance on 31-Mar-2026', '₹8,20,000 outstanding (vendor ledger confirmation shows ₹6,15,000 net payable)'),
          ],
          { date: '07-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v11',
      code: 'VCH-11',
      title: 'Forged Gear Blanks — Approved OEM Lot',
      amountLabel: '₹19.50 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Booked to Raw Material Purchases on 12 Mar 2026 from Bajaj Forge & Stamping Ltd. (Approved OEM supplier).',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher. PO, GRN (12-Mar-2026), metallurgical test certificate, GSTR-2B match, and subsequent NEFT settlement on 10-Apr-2026 tally.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v11-led',
          'Purchase Voucher',
          'ledger',
          'Raw Material Purchases',
          [
            ok('v11-date', 'Booking Date', '12-Mar-2026'),
            ok('v11-supp', 'Supplier', 'Bajaj Forge & Stamping Ltd.'),
            ok('v11-amt', 'Amount (excl. GST)', '₹19,50,000 (3,000 gear blanks @ ₹650)'),
          ],
          { refNo: 'PUR-26-3480', opensFree: true }
        ),
        doc(
          'v11-grn',
          'GRN, Metallurgy Lab Report & GSTR-2B',
          'grn',
          'Stores, QC & GST Portal',
          [
            ok('v11-grnno', 'GRN & QC Clearance', 'GRN/25-26/4109 dated 12-Mar-2026 · 3,000 pcs accepted · Hardness test pass'),
            ok('v11-2b', 'GSTR-2B & Settlement', 'Invoice BFS/26/1902 auto-populated in Mar 2026 GSTR-2B; paid via RTGS on 10-Apr-2026'),
          ],
          { date: '12-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v12',
      code: 'VCH-12',
      title: 'Imported Alloy Steel Bars — Ex-Works / FOB Port Transit',
      amountLabel: '₹16.80 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Booked to Raw Material Purchases on 30 Mar 2026. Supplier: Nippon Steel Trading (Chennai Port dispatch). Truck arrived at Pune plant on 02 Apr 2026.',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher — do not confuse with FOB Destination! Under Ex-Works / FOB Chennai Port terms, risk and rewards passed on 28-Mar-2026 upon Customs Out-of-Charge & carrier handover. Properly included in Year-End Goods-in-Transit closing inventory at ₹16.80 Lakhs.',
      saRef: 'SA 500 · SA 330 Cut-off & Goods-in-Transit',
      docs: [
        doc(
          'v12-led',
          'Purchase Register Entry',
          'ledger',
          'Imported Raw Materials A/c',
          [
            ok('v12-date', 'Booking Date', '30-Mar-2026'),
            ok('v12-supp', 'Supplier', 'Nippon Steel Trading (Chennai Depot)'),
            ok('v12-amt', 'Invoice Value (excl. IGST)', '₹16,80,000 (24 MT Special Alloy Bars)'),
          ],
          { refNo: 'PUR-26-3945', opensFree: true }
        ),
        doc(
          'v12-po',
          'Contract Incoterms & Customs Out-of-Charge',
          'contract',
          'Procurement & CHA Dossier',
          [
            ok('v12-inco', 'Contractual Delivery Terms', 'FOB Chennai Port / Ex-Depot: Title & transit risk transfer to Sahyadri upon carrier handover at Chennai.'),
            ok('v12-ooc', 'Carrier Receipt & Transit Insurance', 'LR #CHN-9921 dated 28-Mar-2026 · Insured under Sahyadri Marine Transit Policy · Arrived Pune 02-Apr-2026'),
          ],
          { date: '28-Mar-2026' }
        ),
        doc(
          'v12-inv',
          'Closing Inventory Reconciliation Schedule',
          'count_sheet',
          'Inventory Valuation File (31-Mar-2026)',
          [
            ok('v12-git', 'Goods-in-Transit Valuation', 'Included in 31-Mar-2026 Closing Inventory under "Raw Material in Transit" at ₹16,80,000 (verified against 02-Apr-2026 GRN).'),
          ],
          { date: '31-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v13',
      code: 'VCH-13',
      title: 'Hydraulic Press Transit Insurance, Freight & Calibration',
      amountLabel: '₹6.40 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Expensed to Miscellaneous Factory Expenses on 03 Feb 2026. Vendor: Bharat Heavy Tools Ltd.',
      correctConclusion: 'exception',
      managerNote:
        'Invoices cover specialized rigging freight, transit insurance, and laser alignment calibration required to bring the newly capitalised 400-Ton Hydraulic Press (₹112.00 Lakhs, Asset #FA-209) to working condition. Under AS 10 / Ind AS 16, directly attributable costs must be capitalised.',
      saRef: 'SA 500 · AS 10 / Ind AS 16',
      docs: [
        doc(
          'v13-led',
          'Ledger Extract',
          'ledger',
          'Miscellaneous Factory Expenses A/c',
          [
            ok('v13-date', 'Posting Date', '03-Feb-2026'),
            ok('v13-vendor', 'Vendor', 'Bharat Heavy Tools Ltd.'),
            f(
              'v13-head',
              'Account Classification',
              'Charged 100% to Miscellaneous Factory Expenses (P&L Revenue Expense)',
              bad(
                'capital_revenue',
                'Freight, transit insurance, erection rigging, and pre-commissioning laser calibration (₹6.40 Lakhs) are directly attributable costs to bring Asset #FA-209 (400-Ton Press) to its location and intended operating condition; must be capitalised under AS 10 / Ind AS 16.',
                'AS 10 / Ind AS 16'
              )
            ),
            ok('v13-amt', 'Amount (excl. GST)', '₹6,40,000'),
          ],
          { refNo: 'JV-26-0719', opensFree: true }
        ),
        doc(
          'v13-wo',
          'Installation Work Order & Fixed Asset Cross-Ref',
          'invoice',
          'Fixed Asset File (#FA-209)',
          [
            ok('v13-desc', 'Invoice Scope', 'Low-bed hydraulic trailer freight (₹2.80L) + Transit cover (₹1.10L) + Laser bed calibration prior to trial run (₹2.50L) for 400-Ton Press #FA-209.'),
            ok('v13-fa', 'Asset Commissioned Date', 'Press #FA-209 (₹112.00L base machine) capitalised on 01-Feb-2026 in PPE Register.'),
          ],
          { date: '01-Feb-2026' }
        ),
      ],
    },
    {
      id: 'v14',
      code: 'VCH-14',
      title: 'Air Compressor Quarterly AMC & Consumable Filters',
      amountLabel: '₹3.20 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Routine Q4 preventive maintenance & air-oil filter replacement paid to Atlas Air Systems on 15 Mar 2026.',
      correctConclusion: 'clean',
      managerNote:
        'Clean revenue repair expenditure. Routine AMC and consumable filter swaps maintain existing operating efficiency without extending useful life.',
      saRef: 'SA 500 · AS 10 / Ind AS 16',
      docs: [
        doc(
          'v14-led',
          'Repairs Ledger Entry',
          'ledger',
          'Repairs & Maintenance — Plant',
          [
            ok('v14-date', 'Posting Date', '15-Mar-2026'),
            ok('v14-vendor', 'Vendor', 'Atlas Air Systems India Pvt. Ltd.'),
            ok('v14-amt', 'Amount (excl. GST)', '₹3,20,000 (Q4 AMC + air-oil separator cartridges)'),
          ],
          { refNo: 'PV-26-2091', opensFree: true }
        ),
        doc(
          'v14-amc',
          'AMC Contract & Service Completion Log',
          'contract',
          'Maintenance Department',
          [
            ok('v14-terms', 'AMC Coverage', 'Annual preventive inspection, oil top-up & filter replacement for 3 rotary compressors (₹12.80L p.a., billed ₹3.20L/quarter).'),
            ok('v14-pay', 'Payment Verification', 'NEFT cleared 20-Mar-2026 after 2% TDS u/s 194C; GSTR-2B matched.'),
          ],
          { date: '14-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v15',
      code: 'VCH-15',
      title: 'Civil Compound Wall & Borewell — Capital Addition',
      amountLabel: '₹7.80 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Capitalised under Factory Buildings Additions on 24 Feb 2026. Contractor: Sahyadri Infra Contractors.',
      correctConclusion: 'exception',
      managerNote:
        'Property extract and contractor work order show the borewell and boundary wall were constructed at Survey No. 114/2B, Mulshi — a weekend farmhouse owned personally by MD Vikram Gokhale, NOT at the company’s Chakan MIDC Plot E-42. Fails Rights & Obligations and misappropriates company funds.',
      saRef: 'SA 500 Assertions (Rights & Obligations) · SA 240',
      docs: [
        doc(
          'v15-led',
          'Fixed Asset Additions Ledger',
          'ledger',
          'Fixed Asset Register — Factory Building',
          [
            ok('v15-date', 'Capitalisation Date', '24-Feb-2026'),
            ok('v15-vendor', 'Contractor', 'Sahyadri Infra Contractors'),
            ok('v15-amt', 'Capitalised Cost', '₹7,80,000'),
          ],
          { refNo: 'FA-ADD-26-019', opensFree: true }
        ),
        doc(
          'v15-prop',
          'Contractor Work Order & Site Ownership Extract',
          'contract',
          'Contractor File & 7/12 Land Record',
          [
            f(
              'v15-site',
              'Execution Site & Registered Land Owner',
              'Work executed at Survey No. 114/2B, Mulshi Valley. 7/12 Revenue Extract lists legal owner: Mr. Vikram Gokhale (Managing Director, personal property). Company factory is MIDC Plot E-42, Chakan.',
              bad(
                'ownership',
                'Company capitalised ₹7.80 Lakhs of civil works constructed on the Managing Director’s personal property. The company holds no legal title or right of control over the asset; reverse from PPE and record as recoverable/unapproved benefit.',
                'SA 500 Rights & Obligations · Sec 185/197'
              )
            ),
            ok('v15-pay', 'Bank Advice', 'Paid via RTGS from company Deccan Commercial Bank Current A/c on 26-Feb-2026'),
          ],
          { date: '22-Feb-2026' }
        ),
      ],
    },
    {
      id: 'v16',
      code: 'VCH-16',
      title: 'Export Container Stuffing & CHA Customs Clearance',
      amountLabel: '₹5.40 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Booked to Clearing & Forwarding Expenses on 22 Mar 2026 for March European export shipments. Vendor: Sahyadri CHA Services.',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher. Verified against 4 Shipping Bills, Let Export Orders dated 20-Mar-2026, GSTR-2B credit, and NEFT payment.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v16-led',
          'Ledger Extract',
          'ledger',
          'Clearing & Forwarding A/c',
          [
            ok('v16-date', 'Posting Date', '22-Mar-2026'),
            ok('v16-vendor', 'Customs Broker', 'Sahyadri CHA Services (ICEGATE Reg #AAACCS8821)'),
            ok('v16-amt', 'Amount (excl. GST)', '₹5,40,000'),
          ],
          { refNo: 'PV-26-2260', opensFree: true }
        ),
        doc(
          'v16-sb',
          'ICEGATE Shipping Bills & CHA Invoice',
          'invoice',
          'Export Documentation File',
          [
            ok('v16-leo', 'Let Export Orders', 'SB #88412–88415 · Vessel sailed JNPT 21-Mar-2026 · FOB export revenue matched'),
            ok('v16-pay', 'TDS & Settlement', '2% TDS deducted u/s 194C; paid via NEFT on 29-Mar-2026'),
          ],
          { date: '20-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v17',
      code: 'VCH-17',
      title: 'ERP Inventory Module Go-Live — Subsequent April Invoice',
      amountLabel: '₹10.50 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Sampled from April 2026 subsequent disbursements / open SOW log. Booked in FY 2025–26 TB = ₹0 (Vendor: TechEdge ERP Solutions Pvt. Ltd.).',
      correctConclusion: 'exception',
      managerNote:
        'User Acceptance & Go-Live Certificate proves Phase 2 ERP rollout completed on 25-Mar-2026 and services were rendered before year-end. Vendor raised invoice on 04-Apr-2026, so AP omitted the year-end accrual, understating FY 2025–26 expenses and trade payables/accruals by ₹10.50 Lakhs.',
      saRef: 'SA 500 Completeness · SA 560 Subsequent Events',
      docs: [
        doc(
          'v17-led',
          'Year-End Accrual Ledger & April Purchase Day Book',
          'ledger',
          'IT & Software Expenses / Unbilled Provisions A/c',
          [
            ok('v17-fy26', 'Booked in FY 2025–26 TB (31-Mar-2026)', '₹0 (No provision recorded in Unbilled Expenses)'),
            f(
              'v17-apr',
              'Booked in FY 2026–27 (04-Apr-2026)',
              '₹10,50,000 booked against Inv #TE/26/0019 dated 04-Apr-2026 for Phase 2 ERP Deployment',
              bad(
                'understatement',
                'Go-Live Certificate confirms Phase 2 implementation was completed and accepted on 25-Mar-2026. Omitting the year-end accrual understates FY 2025–26 expenses and liabilities by ₹10.50 Lakhs.',
                'Accrual Concept · SA 500 Completeness'
              )
            ),
          ],
          { refNo: 'SUB-APR-26-019', opensFree: true }
        ),
        doc(
          'v17-uat',
          'Signed Go-Live & Milestone Acceptance Certificate',
          'contract',
          'IT Steering Committee & TechEdge ERP Solutions',
          [
            ok('v17-date', 'Milestone Completion & Sign-off Date', '25-Mar-2026 — Signed by CIO & Plant Controller (Phase 2 Inventory Module Live in Production)'),
            ok('v17-fee', 'Contracted Milestone Fee', '₹10,50,000 (+18% GST) payable on Go-Live sign-off'),
          ],
          { date: '25-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v18',
      code: 'VCH-18',
      title: 'Staff Welfare & Business Development — Club & Travel Bill',
      amountLabel: '₹4.20 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Booked to Staff Welfare & Business Development on 18 Mar 2026. Payees: Royal Poona Golf & Country Club & Orbit Travels.',
      correctConclusion: 'exception',
      managerNote:
        'Supporting folios reveal a personal club life-membership initiation for the MD’s spouse and a family vacation flight/resort package to Udaipur with zero customer attendees or Board remuneration approval. Non-business personal expenditure cannot be charged to company P&L.',
      saRef: 'SA 500 · Sec 197 · Sec 37(1) Income-tax',
      docs: [
        doc(
          'v18-led',
          'Ledger Extract',
          'ledger',
          'Staff Welfare & Business Development A/c',
          [
            ok('v18-date', 'Posting Date', '18-Mar-2026'),
            ok('v18-amt', 'Amount Charged to P&L', '₹4,20,000 (GST ITC also claimed in ledger)'),
            ok('v18-nar', 'Ledger Narration', 'Executive relationship & client networking meet'),
          ],
          { refNo: 'PV-26-2150', opensFree: true }
        ),
        doc(
          'v18-fol',
          'Club Membership Invoice & Travel Guest Folio',
          'invoice',
          'Royal Poona Golf Club & Orbit Travels',
          [
            f(
              'v18-pers',
              'Beneficiaries & Itinerary Detail',
              'Club initiation (₹2.40L) issued in personal name of Mrs. Anjali Gokhale (spouse) + Udaipur resort & flight tickets (₹1.80L) for 4 family members during Holi break; zero business clients listed.',
              bad(
                'overstatement',
                'Personal club membership and family holiday expenses of ₹4.20 Lakhs are non-business expenditure (Sec 37(1)) and unauthorised director perquisites (Sec 197), overstating company expenses (and claiming blocked ITC u/s 17(5) CGST).',
                'SA 500 · Companies Act Sec 197 · CGST Sec 17(5)'
              )
            ),
            ok('v18-auth', 'Board / NRC Approval', 'No Board or Nomination & Remuneration Committee authorisation on file'),
          ],
          { date: '16-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v19',
      code: 'VCH-19',
      title: 'Sub-Contract CNC Machining Job-Work — Approved Vendor',
      amountLabel: '₹9.80 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Booked to Sub-Contracting & Job-Work Charges on 16 Mar 2026. Vendor: Shree Ganesh Machining Works, Bhosari.',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher. Outward & inward job-work challans u/s 143 CGST match machined quantities, 2% TDS u/s 194C deducted, and GSTR-2B matches.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v19-led',
          'Job-Work Ledger Extract',
          'ledger',
          'Sub-Contracting Charges A/c',
          [
            ok('v19-date', 'Posting Date', '16-Mar-2026'),
            ok('v19-vendor', 'Sub-Contractor', 'Shree Ganesh Machining Works (Vendor #JW-09)'),
            ok('v19-amt', 'Amount (excl. GST)', '₹9,80,000 (TDS u/s 194C @ 2% = ₹19,600 deposited)'),
          ],
          { refNo: 'PV-26-2114', opensFree: true }
        ),
        doc(
          'v19-ch',
          'Job-Work Challans & Stores Reconciliation',
          'grn',
          'Stores & GST Compliance Desk',
          [
            ok('v19-qty', 'Material Movement Tally', '2,800 rough castings sent via ITC-04 challan; 2,792 finished hubs + 8 process scrap pieces returned 15-Mar-2026'),
            ok('v19-pay', 'GSTR-2B & Bank Match', 'Matched in March GSTR-2B; paid via NEFT on 24-Mar-2026'),
          ],
          { date: '15-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v20',
      code: 'VCH-20',
      title: 'CAD/CAM Engineering Software Annual Renewal',
      amountLabel: '₹7.50 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Paid on 01 Oct 2025 to TechSoft India Solutions Pvt. Ltd. and expensed 100% to Software Subscriptions.',
      correctConclusion: 'exception',
      managerNote:
        'Annual SolidWorks & AutoCAD subscription runs from 01 Oct 2025 to 30 Sep 2026 (12 months). Six months (01 Apr – 30 Sep 2026 = ₹3.75 Lakhs) must be carried forward as Prepaid Expenses.',
      saRef: 'SA 500 · Accrual Concept',
      docs: [
        doc(
          'v20-led',
          'Software Subscriptions Ledger',
          'ledger',
          'IT & Software Expenses A/c',
          [
            ok('v20-date', 'Posting Date', '01-Oct-2025'),
            ok('v20-vendor', 'Vendor', 'TechSoft India Solutions Pvt. Ltd.'),
            f(
              'v20-amt',
              'Expensed in FY 2025–26',
              '₹7,50,000 (100% charged to P&L; ₹0 deferred to Prepaid)',
              bad(
                'overstatement',
                'License validity is 01-Oct-2025 to 30-Sep-2026 (12 months). Six months of subscription (₹3.75 Lakhs) pertain to FY 2026–27 and must be reclassified to Prepaid Expenses.',
                'Accrual Basis · SA 500'
              )
            ),
          ],
          { refNo: 'PV-25-1402', opensFree: true }
        ),
        doc(
          'v20-lic',
          'Annual License Certificate & Invoice',
          'contract',
          'TechSoft India Portal',
          [
            ok('v20-term', 'Subscription Period', '01-Oct-2025 to 30-Sep-2026 (15 floating CAD seats)'),
            ok('v20-pay', 'Payment Confirmation', 'Paid ₹8,85,000 (incl. 18% GST) via NEFT on 03-Oct-2025; TDS u/s 194J deducted'),
          ],
          { date: '01-Oct-2025' }
        ),
      ],
    },
    {
      id: 'v21',
      code: 'VCH-21',
      title: 'Industrial Canteen & Shift Refreshment Subsidy (Q4)',
      amountLabel: '₹1.15 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Routine Q4 plant canteen meals subsidy paid to Annapurna Caterers on 25 Mar 2026.',
      correctConclusion: 'clean',
      managerNote:
        'Clean routine operational expense. Supported by monthly biometric shift headcount, FSSAI tax invoice, TDS deduction, and NEFT payment.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v21-led',
          'Staff Canteen Ledger Extract',
          'ledger',
          'Staff Welfare — Factory Canteen A/c',
          [
            ok('v21-date', 'Posting Date', '25-Mar-2026'),
            ok('v21-vendor', 'Caterer', 'Annapurna Industrial Caterers'),
            ok('v21-amt', 'Subsidy Billed', '₹1,15,000 (Jan–Mar 2026 shift meals)'),
          ],
          { refNo: 'PV-26-2308', opensFree: true }
        ),
        doc(
          'v21-log',
          'Meal Tally & NEFT Receipt',
          'invoice',
          'HR & Payroll Welfare Desk',
          [
            ok('v21-cnt', 'Biometric Meal Reconciliation', '4,600 subsidized shift plates × ₹25 net company subsidy = ₹1,15,000'),
            ok('v21-pay', 'Settlement', 'NEFT cleared 28-Mar-2026; GSTR-2B matched'),
          ],
          { date: '24-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v22',
      code: 'VCH-22',
      title: 'Plant Perimeter Security Guard Services (Q4)',
      amountLabel: '₹5.10 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Quarterly security guard contract fee for Chakan factory gates paid to Rakshak Industrial Security Pvt. Ltd.',
      correctConclusion: 'clean',
      managerNote:
        'Clean voucher. Matches signed attendance musters, verified EPF/ESIC deposit challans for deployed guards, 2% TDS u/s 194C, and NEFT transfer.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v22-led',
          'Security Expenses Ledger',
          'ledger',
          'Security & Watchkeeping A/c',
          [
            ok('v22-date', 'Posting Date', '28-Mar-2026'),
            ok('v22-vendor', 'Agency', 'Rakshak Industrial Security Pvt. Ltd.'),
            ok('v22-amt', 'Amount (excl. GST)', '₹5,10,000 (12 guards × 3 months @ ₹14,167/mo rounded)'),
          ],
          { refNo: 'PV-26-2390', opensFree: true }
        ),
        doc(
          'v22-hr',
          'Attendance Muster, EPF Challan & Invoice',
          'invoice',
          'HR Compliance & Admin File',
          [
            ok('v22-att', 'Gate Muster & Statutory Compliance', 'Signed shift roster for Jan–Mar 2026 + ECR EPF/ESIC challans verified'),
            ok('v22-pay', 'Payment', 'Paid via NEFT on 30-Mar-2026 after 2% TDS u/s 194C'),
          ],
          { date: '28-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v23',
      code: 'VCH-23',
      title: 'Precision Die Inserts — Overdue Micro-Enterprise Payable',
      amountLabel: '₹6.90 Lakhs',
      materialityTag: 'qualitative',
      ledgerSummary:
        'Purchased on 15 Nov 2025 from MicroCraft Precision Tools (credit period: 30 days). Principal ₹6.90 Lakhs remains unpaid at 31 Mar 2026; ₹0 interest provided.',
      correctConclusion: 'exception',
      managerNote:
        'Vendor KYC holds a valid Udyam Micro Enterprise certificate. Because ₹6.90 Lakhs remained unpaid 106 days past the 30-day due date (15-Dec-2025 to 31-Mar-2026), statutory compound interest of ₹0.48 Lakhs u/s 16 of MSMED Act, 2006 must be accrued and overdue MSME balances disclosed separately under Schedule III.',
      saRef: 'MSMED Act Sec 15–16 · Schedule III · SA 500',
      docs: [
        doc(
          'v23-led',
          'Vendor Ledger & Interest Provision Check',
          'ledger',
          'Trade Payables & Finance Cost A/c',
          [
            ok('v23-date', 'Original Bill & GRN Date', '15-Nov-2025 (Due 15-Dec-2025 under 30-day PO terms)'),
            ok('v23-prin', 'Closing Payable on 31-Mar-2026', '₹6,90,000 (106 days overdue as at 31-Mar-2026)'),
            f(
              'v23-int',
              'MSME Statutory Interest & Schedule III Tag',
              'Vendor tagged "General Creditor" in Tally; MSME Interest Expense Accrued = ₹0; Schedule III MSME Disclosure = Nil',
              bad(
                'understatement',
                'Registered Micro Enterprise overdue by 106 days triggers mandatory compound interest u/s 16 MSMED Act (computed ₹0.48 Lakhs up to 31-Mar-2026) and mandatory Schedule III MSME ageing disclosure; omitting ₹0.48 Lakhs understates Finance Cost & Payables.',
                'MSMED Act Sec 15–16 · Schedule III'
              )
            ),
          ],
          { refNo: 'PUR-25-1940', opensFree: true }
        ),
        doc(
          'v23-kyc',
          'Udyam Registration Certificate & Interest Working',
          'register',
          'Vendor Master KYC & Audit Working',
          [
            ok('v23-udy', 'Udyam Registration', 'DEMOUDYAM123456 · Micro Enterprise (Manufacturing)'),
            ok('v23-calc', 'Interest Computation Working Note', '₹6,90,000 overdue from 15-Dec-2025 to 31-Mar-2026 (106 days) @ 3× RBI bank rate = ₹48,000 (₹0.48 Lakhs)'),
          ],
          { date: '31-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v24',
      code: 'VCH-24',
      title: 'Chakan Factory Garden Upkeep & Landscaping (Q4)',
      amountLabel: '₹0.85 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        'Routine MIDC green-belt maintenance paid to GreenLeaf Horticulture Services on 20 Mar 2026.',
      correctConclusion: 'clean',
      managerNote:
        'Clean, routine, and immaterial administrative expense supported by monthly invoices and bank settlement.',
      saRef: 'SA 500',
      docs: [
        doc(
          'v24-led',
          'Factory Upkeep Ledger Extract',
          'ledger',
          'Housekeeping & Garden Maintenance A/c',
          [
            ok('v24-date', 'Posting Date', '20-Mar-2026'),
            ok('v24-vendor', 'Vendor', 'GreenLeaf Horticulture Services'),
            ok('v24-amt', 'Amount', '₹85,000 (Q4 maintenance contract)'),
          ],
          { refNo: 'PV-26-2198', opensFree: true }
        ),
        doc(
          'v24-bill',
          'Tax Invoices & Bank Clearing Advice',
          'invoice',
          'Admin Voucher File',
          [
            ok('v24-inv', 'Invoices (Jan–Mar 2026)', '3 monthly bills @ ₹28,333 / ₹28,334 = ₹85,000; signed by Admin Officer'),
            ok('v24-bank', 'NEFT Settlement', 'Cleared Deccan Commercial Bank on 24-Mar-2026'),
          ],
          { date: '20-Mar-2026' }
        ),
      ],
    },
    {
      id: 'v25',
      code: 'VCH-25',
      title: 'Year-End Cash Petty Vouchers — "Urgent Local Die Polishing"',
      amountLabel: '₹2.60 Lakhs',
      materialityTag: 'qualitative',
      ledgerSummary:
        '14 cash vouchers posted between 22 Mar and 30 Mar 2026 in Tooling & Consumables, signed solely by Workshop Foreman.',
      correctConclusion: 'exception',
      managerNote:
        'Fourteen sequential cash slips of ₹18,500–₹19,000 within 9 days lack third-party tax invoices, supplier PAN/GSTIN, and Stores inward gate logs. Insufficient audit evidence and red flag for split cash withdrawals (check Sec 40A(3) / fictitious petty cash padding).',
      saRef: 'SA 500 · SA 240 · Sec 40A(3)',
      docs: [
        doc(
          'v25-led',
          'Cash Book & Tooling Expenses Extract',
          'ledger',
          'Petty Cash Book & Tooling A/c',
          [
            ok('v25-date', 'Posting Window', '22-Mar-2026 to 30-Mar-2026 (14 sequential cash entries)'),
            ok('v25-amt', 'Aggregate Cash Paid', '₹2,60,000 (10 slips @ ₹18,500 + 4 slips @ ₹18,750)'),
            ok('v25-mode', 'Mode of Settlement', 'Cash handed over at workshop desk'),
          ],
          { refNo: 'PCV-26-091..104', opensFree: true }
        ),
        doc(
          'v25-slip',
          'Petty Cash Voucher Bundle & Stores Gate Audit',
          'register',
          'Cashier File & Stores Inward Register',
          [
            f(
              'v25-evid',
              'Third-Party Bills, Supplier KYC & Gate Inward Entry',
              'Self-printed internal slips signed only by Workshop Foreman ("Paid to Ganesh Polishing — cash"). Zero external bill, zero supplier PAN/GSTIN/phone, and zero inward tool movement in Stores Register.',
              bad(
                'missing_evidence',
                'Internal self-prepared petty cash slips without external vendor bills, payee identity, or stores receipt fail SA 500 sufficiency/reliability and suggest split cash disbursements near statutory limits (Sec 40A(3)).',
                'SA 500 · SA 240 · Sec 40A(3)'
              )
            ),
          ],
          { date: '30-Mar-2026' }
        ),
      ],
    },
  ],
  decisions: [
    {
      id: 'vd1',
      prompt:
        'Your cross-check on VCH-07 (Konkan Roadlines March booking, ₹4.85 Lakhs) is below overall materiality of ₹12.00 Lakhs. How should you treat an exception showing signs of document alteration and third-party payment diversion?',
      saRef: 'SA 240 · SA 450',
      options: [
        {
          id: 'vd1-a',
          label:
            'Escalate as qualitative fraud indicator; expand freight & dispatch-approval testing and report to TCWG.',
          correct: true,
          explanation:
            'Even below quantitative materiality, an altered duplicate invoice paid to a third-party personal account is a qualitative fraud indicator (SA 240 / SA 450). You cannot waive it as trivial.',
        },
        {
          id: 'vd1-b',
          label:
            'Waive as trivial since ₹4.85 Lakhs sits below performance materiality (₹9.00 L).',
          correct: false,
          explanation:
            'SA 450 and SA 240 prohibit ignoring potential fraud solely because the individual amount is below quantitative materiality.',
        },
        {
          id: 'vd1-c',
          label:
            'Ask the dispatch clerk directly to submit a fresh original invoice from the transporter to clear the open vouching query.',
          correct: false,
          explanation:
            'Tipping off a potentially implicated employee destroys evidence and breaches SA 240 protocol.',
        },
      ],
    },
    {
      id: 'vd2',
      prompt:
        'On VCH-04 (Apex Logistics Advisors LLP — MD’s brother-in-law, ₹15L, no deliverable), what is your mandatory next step under SA 550?',
      saRef: 'SA 550',
      options: [
        {
          id: 'vd2-a',
          label:
            'Alert team, inspect terms, reassess fraud risk, and seek disclosure & Audit Committee ratification (SA 550).',
          correct: true,
          explanation:
            'SA 550 mandates immediate communication to the team, substantive inspection of the transaction, reconsideration of whether other related parties were concealed, and reporting to TCWG.',
        },
        {
          id: 'vd2-b',
          label:
            'Accept a signed SA 580 representation letter asserting arm’s-length pricing and close the working paper cleanly.',
          correct: false,
          explanation:
            'Written representations alone are never sufficient appropriate audit evidence for an undisclosed related-party transaction lacking deliverables (SA 580 / SA 550).',
        },
        {
          id: 'vd2-c',
          label:
            'Reclassify ₹15 Lakhs into Miscellaneous Expenses to hide the consultancy spike.',
          correct: false,
          explanation:
            'Hiding an undisclosed related-party transaction inside Miscellaneous Expenses conceals a statutory violation.',
        },
      ],
    },
    {
      id: 'vd3',
      prompt:
        'What is the net impact on Sahyadri Auto Components’ FY 2025–26 Profit Before Tax if management posts the required adjustments for VCH-01 (Capex ₹18.40L), VCH-13 (Capex ₹6.40L), VCH-02 (Cut-off ₹24.60L), VCH-05 (Prepaid ₹7.20L), VCH-20 (Prepaid ₹3.75L), and VCH-17 (Unaccrued ERP ₹10.50L)?',
      saRef: 'SA 450 · AS 10 / Ind AS 16',
      options: [
        {
          id: 'vd3-a',
          label:
            'PBT rises (+₹49.85L net of −₹10.50L ERP accrual, less minor pro-rata depreciation on VCH-01/VCH-13).',
          correct: true,
          explanation:
            'Overstated expense reversals total +₹60.35L (₹18.40L + ₹6.40L + ₹24.60L + ₹7.20L + ₹3.75L), partially offset by −₹10.50L unrecorded ERP accrual = +₹49.85L net increase before minor pro-rata depreciation on VCH-01/VCH-13.',
        },
        {
          id: 'vd3-b',
          label:
            'PBT falls as capitalising VCH-01 and VCH-13 triggers a 100% year-one write-off.',
          correct: false,
          explanation:
            'Capitalised assets put to use in February 2026 incur only pro-rata depreciation (~1.5–2 months), far smaller than reversing ₹24.80L of expensed capex.',
        },
        {
          id: 'vd3-c',
          label:
            'Zero impact on PBT because all six items represent balance-sheet-only vendor ledger reclassifications without P&L effect.',
          correct: false,
          explanation:
            'All six errors misstate FY 2025–26 Statement of Profit & Loss expense/purchase lines.',
        },
      ],
    },
    {
      id: 'vd4',
      prompt:
        'Comparing VCH-02 (Bhushan Steels, ₹24.60L, FOB Destination, GRN 03-Apr-2026) with VCH-12 (Nippon Steel Alloy Bars, ₹16.80L, FOB Chennai Port, LR 28-Mar-2026, included in Goods-in-Transit), how should your cut-off working paper conclude?',
      saRef: 'SA 330 · AS 9 / Ind AS 115',
      options: [
        {
          id: 'vd4-a',
          label:
            'Reverse VCH-02 (₹24.60L cut-off error); pass VCH-12 clean (title passed 28-Mar-2026; in Goods-in-Transit).',
          correct: true,
          explanation:
            'Cut-off follows transfer of control/title under contractual delivery terms (Incoterms), not simply warehouse arrival date.',
        },
        {
          id: 'vd4-b',
          label:
            'Reverse both VCH-02 and VCH-12 because neither lorry physically crossed the Pune plant gate before 31 Mar 2026.',
          correct: false,
          explanation:
            'Reversing VCH-12 ignores Ex-Depot/FOB Port transfer of title on 28-Mar-2026 and its matching inclusion in Goods-in-Transit inventory.',
        },
        {
          id: 'vd4-c',
          label:
            'Accept both in FY 25–26 purchases since both invoices carry March 2026 dates.',
          correct: false,
          explanation:
            'Invoice date alone does not govern cut-off when delivery terms are FOB Destination and goods remain with the seller’s carrier until April.',
        },
      ],
    },
  ],
};
