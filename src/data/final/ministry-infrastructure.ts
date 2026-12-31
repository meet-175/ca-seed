import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: Ministry of Infrastructure — PSU Propriety, Performance & C&AG Audit
 * Case ID: ministry-infrastructure | ClientId: ca-final-ministry-infrastructure
 * Route: /audit-lab/ca-final-ministry-infrastructure
 *
 * Designed for 30-40 minutes of realistic CA Final PSU / C&AG audit work.
 * All entities, ministries, PSUs, contractors, and officials are strictly fictional.
 * All figures reconcile to ₹380.00 Crore FY 2025-26 project expenditure across exhibits
 * (except documented audit exceptions).
 * Uncertain paragraph numbers, GFR rule numbers, and statutory thresholds are marked "VERIFY".
 */
export const MINISTRY_INFRASTRUCTURE_CASE: FinalCaseDefinition = {
  id: 'ministry-infrastructure',
  clientId: 'ca-final-ministry-infrastructure',
  caseCode: 'FINAL-A3 · C&AG & PSU',
  title: 'Ministry of Infrastructure — Propriety, Performance & C&AG Audit',
  subtitle:
    'Public Expenditure Propriety, Tender Norms, Grant Utilisation, 3 Es Performance Audit & C&AG Sec. 143(5)/(6) Reporting',
  auditType: 'PSU Statutory, Propriety & Compliance Audit (C&AG Directions)',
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
    clientName: 'National Highway & Logistics Infrastructure Corp. Ltd. (NHLICL — Ministry of Infrastructure)',
    entityProfile: 'Wholly-Owned Central PSU (Government Company u/s 2(45)) · Eastern Freight Corridor Phase-II',
    roleTitle: 'Senior Audit Manager — Kulkarni & Menon, Chartered Accountants (C&AG Appointed Auditors)',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'Companies Act, 2013 — Sec. 139(5) (C&AG Appointment), Sec. 143(5) (C&AG Directions), Sec. 143(6) (60-Day Supplementary Audit) & Sec. 143(7) (Test Audit)',
      'Constitution of India — Article 151 (C&AG Reports laid before Parliament; PAC & CoPU oversight)',
      'C&AG Auditing Standards & Performance Audit Guidelines (Economy, Efficiency, Effectiveness — 3 Es; Compliance & Propriety Audit Canons)',
      'General Financial Rules (GFR), 2017 — Public Procurement, Anti-Splitting & Grant Utilisation Certificates (Form GFR 12-A / 12-C)',
      'SA 200, SA 315, SA 320, SA 330, SA 500 & SA 700 (Revised) — Financial Statement Audit & Reporting',
    ],
    background: [
      'Kulkarni & Menon, Chartered Accountants, have been appointed by the Comptroller and Auditor General of India (C&AG) under Section 139(5) of the Companies Act, 2013 as Statutory Auditors of National Highway & Logistics Infrastructure Corporation Ltd. (NHLICL), a wholly-owned Central Public Sector Undertaking under the Ministry of Infrastructure.',
      'During FY 2025–26, NHLICL received ₹420.00 Crore in Central Government capital grants for its flagship Eastern Freight Corridor Phase-II project and booked ₹380.00 Crore of project expenditure across 12 work orders (Draft Pre-Tax Surplus: ₹100.00 Crore; Unspent Grant carried forward: ₹40.00 Crore).',
      'The Office of the Principal Director of Commercial Audit (PDCA), C&AG, has issued mandatory Section 143(5) directions covering procurement compliance, delegation of financial powers, capital grant utilisation, and expenditure propriety. You must inspect the tender register, bid evaluations, treasury vouchers, utilisation certificates, and engineering progress logs, quantify exceptions, handle senior management pushback, and draft formal Condition–Criteria–Cause–Effect audit observations.',
    ],
    objectives: [
      'Inspect all 8 engagement exhibits (EX-01 through EX-08), reconcile the ₹380.00 Crore FY 2025–26 project expenditure across procurement, treasury, utilisation, and site engineering records, and separate relevant evidence from routine administrative files.',
      'Establish materiality and audit scope under SA 320 and C&AG guidelines, select testing samples, quantify avoidable expenditure and unsupported grant utilisation within tolerance, and record structured Condition / Criteria / Effect findings.',
      'Resolve two pushback rounds from NHLICL leadership during Confrontation, then draft formal PSU Audit Observations (Condition, Criteria, Cause, Effect) addressing Propriety, Performance (3 Es), and Parliamentary accountability.',
    ],
    financialSnapshot: [
      {
        label: 'FY 2025–26 Project Spend',
        value: '₹380.00 Cr',
        sublabel: '12 work orders (WO-101 to WO-112)',
      },
      {
        label: 'Central Grant Received',
        value: '₹420.00 Cr',
        sublabel: '₹380.00 Cr certified utilised; ₹40.00 Cr unspent',
      },
      {
        label: 'Draft Pre-Tax Surplus',
        value: '₹100.00 Cr',
        sublabel: 'Pre-audit FY 2025–26 statement',
      },
      {
        label: 'CGM Single-Order Limit',
        value: '₹10.00 Cr',
        sublabel: 'Above ₹10 Cr: Open E-Tender + Board Tender Committee',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Meenakshi Menon): In a PSU audit under C&AG directions, clean vouchers and signed Utilisation Certificates are only the starting point. Always reconcile financial disbursements and tender records against independent physical engineering logs and delegation thresholds before signing off.',
  },
  exhibits: [
    {
      id: 'ex-01-cag-direction',
      kind: 'document',
      code: 'EX-01',
      title: 'C&AG Section 143(5) Directions & NHLICL Delegation of Financial Powers Extract',
      category: 'C&AG Mandate',
      date: '12 Jan 2026',
      issuer: 'Office of the Principal Director of Commercial Audit (PDCA), C&AG',
      referenceNo: 'PDCA/INFRA/143(5)/2025-26/418',
      summary:
        'Official C&AG statutory directions under Section 143(5), Section 143(6) 60-day supplementary audit notice, and NHLICL Board Delegation of Financial Powers (DoFP) procurement ceilings.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the binding Section 143(5) reporting scope, the ₹10.00 Crore CGM single-order limit, the strict anti-splitting & Open E-Tender rule, and the 60-day C&AG Section 143(6) supplementary audit timeline.',
      sections: [
        {
          heading: '1. Statutory Directions under Section 143(5) of the Companies Act, 2013',
          paragraphs: [
            'Pursuant to appointment under Section 139(5) of the Companies Act, 2013, Kulkarni & Menon, Chartered Accountants, are directed to submit a specific report on the following areas for FY 2025–26 along with financial impact quantification:',
            '(a) Whether procurement of civil works, toll systems, and capital machinery complied with open competitive tendering norms, Delegation of Financial Powers (DoFP), and canons of financial propriety (prudence, economy, absence of avoidable extra expenditure).',
            '(b) Whether Central Government capital grants received from the Ministry of Infrastructure (₹420.00 Crore in FY 2025–26) were accounted for strictly on actual physical work progress and supported by genuine Utilisation Certificates (GFR Form 12-A / 12-C) rather than year-end parking of funds.',
            '(c) Whether major capital outlays achieved the Performance Audit criteria of Economy, Efficiency, and Effectiveness (3 Es), specifically verifying that procured assets were deployed productively without avoidable idling.',
          ],
        },
        {
          heading: '2. Extract of NHLICL Delegation of Financial Powers (DoFP) & GFR Procurement Norms',
          paragraphs: [
            '• Works / Procurement up to ₹10.00 Crore per work/package: Chief General Manager (Projects & Procurement) may approve via Limited Tender Inquiry (minimum 3 empaneled vendors).',
            '• Works / Procurement above ₹10.00 Crore and up to ₹50.00 Crore: Mandatory Open E-Tender on Central Public Procurement Portal (CPPP) + technical & financial evaluation by Tender Evaluation Committee + approval by Board Tender Committee (BTC).',
            '• Works / Procurement above ₹50.00 Crore: Mandatory Open E-Tender + BTC recommendation + Full Board of Directors approval (with Ministry Infrastructure Appraisal Committee concurrence).',
            '• Prohibition on Splitting of Demands (GFR Rule 148 / 157 & NHLICL Procurement Manual Clause 4.6): A single homogeneous work, contiguous corridor stretch, or functionally linked requirement SHALL NOT be split into multiple smaller tenders/work orders to bring the value within a lower approving authority’s financial limit or to avoid Open E-Tendering.',
            '• Bid Evaluation Integrity: Evaluation criteria must be disclosed upfront in the RFP/NIT. Post-bid introduction of unpublished technical criteria after opening of price bids is strictly prohibited; L1 technically compliant bids cannot be bypassed without recorded, objective justification and BTC approval.',
          ],
        },
        {
          heading: '3. Section 143(6) Supplementary Audit & Parliamentary Accountability',
          paragraphs: [
            'Upon receipt of the Statutory Auditor’s Report and Section 143(5) Report, the C&AG retains statutory authority under Section 143(6) within 60 days to conduct a supplementary audit and issue comments upon or supplement the audit report. Such comments are annexed to the financial statements placed before the Annual General Meeting and, where selected for C&AG Audit Reports under Article 151 of the Constitution of India, submitted to the President to be laid before Parliament for examination by the Public Accounts Committee (PAC) / Committee on Public Undertakings (CoPU).',
          ],
        },
      ],
      footerNote:
        'Issued by PDCA (Infrastructure & Transport), New Delhi · Copy to CMD, NHLICL & Financial Adviser, Ministry of Infrastructure.',
    },
    {
      id: 'ex-02-tender-register',
      kind: 'table',
      code: 'EX-02',
      title: 'FY 2025–26 Master Tender & Work Order Register (Eastern Freight Corridor Phase-II)',
      category: 'Tender File',
      date: '01 Apr 2026',
      summary:
        'Complete population of all 12 work orders awarded and billed during FY 2025–26 totaling ₹380.00 Crore, showing tender mode, approving authority, award dates, contractor names, and contract values.',
      isKeyEvidence: true,
      evidenceRationale:
        'Master ₹380.00 Crore procurement population revealing WO-102 (awarded at ₹68.00 Cr), WO-103 (₹46.00 Cr), WO-104 (₹40.00 Cr), and three closely dated sub-₹10 Cr Limited Tenders (WO-105, WO-106, WO-107 totaling ₹28.50 Cr) approved by CGM (Projects) to the same vendor for adjacent corridor stretches.',
      unitNote:
        'Ref: NHLICL/PROC/REG/2025-26 · All values in ₹ Crore · Total 12 Work Orders = ₹380.00 Crore · Sort or filter by Tender Mode / Approver',
      columns: [
        { key: 'woNo', label: 'WO #', type: 'text', align: 'left' },
        { key: 'contractor', label: 'Contractor / Vendor', type: 'text', align: 'left', filterable: true },
        { key: 'scope', label: 'Package Scope & Chainage', type: 'text', align: 'left' },
        { key: 'tenderMode', label: 'Tender Mode', type: 'text', align: 'left', filterable: true },
        { key: 'approver', label: 'Approving Authority', type: 'text', align: 'left', filterable: true },
        { key: 'awardDate', label: 'Award Date', type: 'date', align: 'left' },
        { key: 'valueCr', label: 'Award Value (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'paidCr', label: 'Paid FY25-26 (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        { woNo: 'WO-101', contractor: 'Ganga Valley Precast Works', scope: 'Precast Bridge Girders (Km 0–25)', tenderMode: 'Open E-Tender', approver: 'Full Board', awardDate: '2025-04-18', valueCr: 92.0, paidCr: 92.0 },
        { woNo: 'WO-102', contractor: 'Sahyadri Civilcon Pvt. Ltd.', scope: 'Highway Culvert & Drainage Package (Km 25–45)', tenderMode: 'Open E-Tender', approver: 'Full Board (TEC Rec.)', awardDate: '2025-06-04', valueCr: 68.0, paidCr: 68.0 },
        { woNo: 'WO-103', contractor: 'Deccan Heavy Earthmovers Ltd.', scope: 'Tunnel Boring & Laser Asphalt Sensor Fleet (Sector B)', tenderMode: 'Open E-Tender', approver: 'Board Tender Comm.', awardDate: '2025-06-12', valueCr: 46.0, paidCr: 46.0 },
        { woNo: 'WO-104', contractor: 'Narmada Smart Toll Systems Pvt. Ltd.', scope: 'Automated RFID & ANPR Toll Plazas (4 Plazas, Km 0–80)', tenderMode: 'Open E-Tender', approver: 'Board Tender Comm.', awardDate: '2025-08-05', valueCr: 40.0, paidCr: 40.0 },
        { woNo: 'WO-105', contractor: 'Sahyadri Civilcon Pvt. Ltd.', scope: 'Roadside Concrete Crash Barriers (Km 45–50, 5 km)', tenderMode: 'Limited Tender', approver: 'CGM (Projects)', awardDate: '2025-10-08', valueCr: 9.6, paidCr: 9.6 },
        { woNo: 'WO-106', contractor: 'Sahyadri Civilcon Pvt. Ltd.', scope: 'Roadside Concrete Crash Barriers (Km 50–55, 5 km)', tenderMode: 'Limited Tender', approver: 'CGM (Projects)', awardDate: '2025-10-10', valueCr: 9.4, paidCr: 9.4 },
        { woNo: 'WO-107', contractor: 'Sahyadri Civilcon Pvt. Ltd.', scope: 'Roadside Concrete Crash Barriers (Km 55–60, 5 km)', tenderMode: 'Limited Tender', approver: 'CGM (Projects)', awardDate: '2025-10-12', valueCr: 9.5, paidCr: 9.5 },
        { woNo: 'WO-108', contractor: 'Konkan Highway Barriers Ltd.', scope: 'Roadside Concrete Crash Barriers (Km 60–80, 20 km)', tenderMode: 'Open E-Tender', approver: 'Board Tender Comm.', awardDate: '2025-09-20', valueCr: 30.0, paidCr: 30.0 },
        { woNo: 'WO-109', contractor: 'Satpura Structural Steel Ltd.', scope: 'Steel Foot Overbridges & Signage (Km 10–40)', tenderMode: 'Open E-Tender', approver: 'Board Tender Comm.', awardDate: '2025-05-15', valueCr: 34.0, paidCr: 34.0 },
        { woNo: 'WO-110', contractor: 'Godavari Solar Lighting Co.', scope: 'Corridor LED & Solar High-Mast Lighting', tenderMode: 'Open E-Tender', approver: 'Board Tender Comm.', awardDate: '2025-07-02', valueCr: 21.5, paidCr: 21.5 },
        { woNo: 'WO-111', contractor: 'Kaveri Geotechnical Consultants', scope: 'Soil Testing & Bridge Load Audit', tenderMode: 'Open E-Tender', approver: 'Board Tender Comm.', awardDate: '2025-05-10', valueCr: 11.0, paidCr: 11.0 },
        { woNo: 'WO-112', contractor: 'Deccan Tree & Slope Stabilization Co.', scope: 'Roadside Bio-Embankment & Green Belt (Distinct Scope)', tenderMode: 'Limited Tender', approver: 'CGM (Projects)', awardDate: '2025-11-14', valueCr: 9.0, paidCr: 9.0 },
      ],
      footnote:
        'Reconciliation: Total Awarded & Paid in FY 2025–26 across WO-101 to WO-112 = ₹380.00 Crore. Matches Treasury Payment Ledger (EX-04) and Grant Utilisation Summary (EX-05).',
    },
    {
      id: 'ex-03-bid-comparison',
      kind: 'document',
      code: 'EX-03',
      title: 'Bid Comparison Sheet & Tender Evaluation Minutes (WO-102 & WO-108 Benchmarks)',
      category: 'Bid Evaluation',
      date: '02 Jun 2025',
      issuer: 'Tender Evaluation Committee (TEC) — NHLICL Procurement Wing',
      referenceNo: 'NHLICL/TEC/MIN/2025/WO-102',
      summary:
        'Financial and technical bid evaluation tabulation for WO-102 (Culvert & Drainage Package, Km 25–45) plus the contemporaneous Open E-Tender rate record for WO-108 (Crash Barriers).',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves arbitrary post-bid technical disqualification of L1 bidder Vindhya Infra (₹58.50 Cr) after financial bids were opened, resulting in a ₹68.00 Cr award to L2 Sahyadri Civilcon (₹9.50 Cr avoidable extra cost); also documents the ₹1.50 Cr/km Open E-Tender benchmark on WO-108.',
      sections: [
        {
          heading: '1. WO-102 — Highway Culvert & Drainage Package (Km 25–45, Inland Plain Terrain)',
          paragraphs: [
            'Published RFP Eligibility Criteria (NIT dated 05 Apr 2025): (i) Minimum average annual turnover of ₹100.00 Cr in last 3 years; (ii) At least 2 completed inland highway culvert/drainage contracts >= ₹35.00 Cr each; (iii) Valid ISO 9001 certificate and ₹1.50 Cr EMD.',
            'Initial Technical Scrutiny (14 May 2025): All three bidders — Vindhya Infra Projects Ltd., Sahyadri Civilcon Pvt. Ltd., and Bharat Concrete Works — were declared 100% technically responsive on every published RFP criterion. Price bids were opened electronically on 18 May 2025:',
            '• L1 — Vindhya Infra Projects Ltd.: Quoted ₹58.50 Crore (Turnover ₹210 Cr; 4 prior highway culvert projects completed on schedule; zero litigation).',
            '• L2 — Sahyadri Civilcon Pvt. Ltd.: Quoted ₹68.00 Crore (+16.24% above L1; +₹9.50 Crore higher).',
            '• L3 — Bharat Concrete Works: Quoted ₹71.20 Crore (+21.71% above L1).',
          ],
        },
        {
          heading: '2. Post-Bid Technical Re-Evaluation Note (29 May 2025 — 11 Days After Price Bid Opening)',
          paragraphs: [
            'Minute signed by CGM (Projects) Harishankar Tiwari (Chair, TEC): "Although Vindhya Infra Projects Ltd. passed initial scrutiny and emerged L1 at ₹58.50 Crore, the Committee now considers it desirable that the contractor possess prior experience of at least 3 coastal marine bridge projects in high-salinity Western Ghats zones. As Vindhya Infra’s experience is in inland highway corridors whereas L2 Sahyadri Civilcon completed coastal works in 2021, Vindhya Infra is disqualified post-opening and WO-102 is recommended for award to L2 Sahyadri Civilcon Pvt. Ltd. at ₹68.00 Crore without re-tendering."',
            'Dissenting Margin Note (Junior Technical Member — unsigned in final Board pack): "Km 25–45 is 240 km inland on dry Deccan plateau terrain; coastal marine experience was never in the RFP and was inserted only after seeing price bids."',
          ],
        },
        {
          heading: '3. Contemporaneous Open E-Tender Rate Benchmark — WO-108 (Km 60–80 Crash Barriers)',
          paragraphs: [
            'For record comparison, Open E-Tender NIT/2025/CB-08 for 20 km of M-40 slip-form concrete roadside crash barriers (Km 60–80, identical IRC specification to Km 45–60) attracted 6 competitive bidders on CPPP and closed on 20 Sep 2025 with L1 Konkan Highway Barriers Ltd. at ₹30.00 Crore total (unit rate = ₹1.50 Crore per km, inclusive of batching, reinforcement, and curing).',
          ],
        },
      ],
    },
    {
      id: 'ex-04-payment-vouchers',
      kind: 'table',
      code: 'EX-04',
      title: 'Treasury Payment Vouchers & Bank Disbursement Ledger (FY 2025–26)',
      category: 'Payment Vouchers',
      date: '31 Mar 2026',
      summary:
        'Itemized treasury disbursement ledger totaling ₹380.00 Crore with voucher dates, contractor invoices, Measurement Book (MB) verification status, and disbursement remarks.',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking EX-04 with EX-02 & EX-06 exposes both hidden twists: (1) WO-105/106/107 settled on the exact same day (15 Nov 2025) against sequential SCPL/CB-45-60/PART-1..3 invoices at ₹1.90 Cr/km from a single Km 52 batching plant; (2) PV-25340 released ₹24.00 Cr on 28 Mar 2026 to Narmada Smart Toll without an MB entry or completion certificate solely to avoid Central Grant lapse.',
      unitNote:
        'Ref: NHLICL/FIN/PAY-LEDGER/2025-26 · All figures in ₹ Crore · Total Disbursements = ₹380.00 Crore',
      columns: [
        { key: 'voucherNo', label: 'Voucher #', type: 'text', align: 'left' },
        { key: 'payDate', label: 'Pay Date', type: 'date', align: 'left' },
        { key: 'woNo', label: 'WO #', type: 'text', align: 'left', filterable: true },
        { key: 'payee', label: 'Payee / Contractor', type: 'text', align: 'left', filterable: true },
        { key: 'amountCr', label: 'Paid (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'mbStatus', label: 'MB / Eng. Cert.', type: 'text', align: 'left', filterable: true },
        { key: 'remarks', label: 'Invoice & Treasury Remarks', type: 'text', align: 'left' },
      ],
      rows: [
        { voucherNo: 'PV-25091', payDate: '2025-06-24', woNo: 'WO-103', payee: 'Deccan Heavy Earthmovers Ltd.', amountCr: 46.0, mbStatus: 'Yard Receipt Only', remarks: '100% paid on delivery to Central Storage Yard; Tunnel Sector B forest clearance pending; 12-mo OEM warranty expires 21 Jun 2026.' },
        { voucherNo: 'PV-25142', payDate: '2025-08-19', woNo: 'WO-102', payee: 'Sahyadri Civilcon Pvt. Ltd.', amountCr: 68.0, mbStatus: 'MB Verified (100%)', remarks: 'Final milestone settlement at L2 contract rate (₹68.00 Cr vs L1 ₹58.50 Cr quote).' },
        { voucherNo: 'PV-25204', payDate: '2025-11-15', woNo: 'WO-105', payee: 'Sahyadri Civilcon Pvt. Ltd.', amountCr: 9.6, mbStatus: 'MB Verified (100%)', remarks: 'Inv SCPL/CB-45-60/PART-1 · 5 km @ ₹1.92 Cr/km avg (BOQ ₹1.90 Cr/km base); batching plant Km 52; same RTGS batch.' },
        { voucherNo: 'PV-25205', payDate: '2025-11-15', woNo: 'WO-106', payee: 'Sahyadri Civilcon Pvt. Ltd.', amountCr: 9.4, mbStatus: 'MB Verified (100%)', remarks: 'Inv SCPL/CB-45-60/PART-2 · 5 km @ ₹1.88 Cr/km avg (BOQ ₹1.90 Cr/km base); batching plant Km 52; same RTGS batch.' },
        { voucherNo: 'PV-25206', payDate: '2025-11-15', woNo: 'WO-107', payee: 'Sahyadri Civilcon Pvt. Ltd.', amountCr: 9.5, mbStatus: 'MB Verified (100%)', remarks: 'Inv SCPL/CB-45-60/PART-3 · 5 km @ ₹1.90 Cr/km; batching plant Km 52; all 3 WOs paid same day (combined ₹28.50 Cr = ₹1.90 Cr/km).' },
        { voucherNo: 'PV-25219', payDate: '2025-12-12', woNo: 'WO-108', payee: 'Konkan Highway Barriers Ltd.', amountCr: 30.0, mbStatus: 'MB Verified (100%)', remarks: 'Inv KHB/60-80/FINAL · 20 km @ ₹1.50 Cr/km Open E-Tender rate; 100% commissioned.' },
        { voucherNo: 'PV-25288', payDate: '2026-01-10', woNo: 'WO-104', payee: 'Narmada Smart Toll Systems Pvt. Ltd.', amountCr: 16.0, mbStatus: 'MB Verified (40%)', remarks: 'Tranche 1 (40% milestone): Plazas 1 & 2 civil works verified by Chief Engineer.' },
        { voucherNo: 'PV-25340', payDate: '2026-03-28', woNo: 'WO-104', payee: 'Narmada Smart Toll Systems Pvt. Ltd.', amountCr: 24.0, mbStatus: 'NO MB / NO Site Cert.', remarks: 'Final 60% tranche released on Dir. Finance note citing UC-04 (27 Mar 2026) "to avoid lapse of Ministry FY 25-26 Grant before 31 Mar"; PBG held.' },
        { voucherNo: 'PV-25341', payDate: '2026-02-26', woNo: 'WO-101/109-112', payee: 'Clean Compliant Contractors (5 WOs)', amountCr: 167.5, mbStatus: 'MB Verified (100%)', remarks: 'Reconciled aggregate of WO-101 (₹92.0 Cr), WO-109 (₹34.0 Cr), WO-110 (₹21.5 Cr), WO-111 (₹11.0 Cr), WO-112 (₹9.0 Cr) — all fully verified.' },
      ],
      footnote:
        'Total Project Disbursements FY 2025–26 = 46.0 + 68.0 + 9.6 + 9.4 + 9.5 + 30.0 + 16.0 + 24.0 + 167.5 = ₹380.00 Crore.',
    },
    {
      id: 'ex-05-utilisation-certs',
      kind: 'document',
      code: 'EX-05',
      title: 'Central Grant Utilisation Certificates (GFR Form 12-A / 12-C Summary) Filed with Ministry',
      category: 'Utilisation Certs',
      date: '27 Mar 2026',
      issuer: 'Finance & Accounts Wing, NHLICL (Countersigned by Director Finance & CGM Projects)',
      referenceNo: 'NHLICL/GRANT-UC/MOI/2025-26/FINAL',
      summary:
        'Summary of Utilisation Certificates submitted to the Ministry of Infrastructure certifying ₹380.00 Crore of the ₹420.00 Crore FY 2025–26 Central Grant as fully utilised.',
      isKeyEvidence: true,
      evidenceRationale:
        'Contains UC-04 dated 27 March 2026 certifying 100% physical commissioning and ₹40.00 Crore full utilisation for WO-104 — directly contradicted by Chief Engineer site log EX-06 showing only 40% (₹16.00 Cr) completed as at 31 March 2026; also contains UC-03 certifying productive deployment of idle equipment WO-103.',
      sections: [
        {
          heading: '1. Grant Reconciliation Statement Submitted to Ministry of Infrastructure',
          paragraphs: [
            'Total FY 2025–26 Central Capital Grant Released by Ministry of Infrastructure: ₹420.00 Crore.',
            'Total Expenditure Certified as Fully Utilised (UC-01 through UC-05): ₹380.00 Crore (90.48% absorption).',
            'Unspent Grant Balance Carried Forward (with Ministry revalidation request): ₹40.00 Crore.',
          ],
        },
        {
          heading: '2. Schedule of Signed Utilisation Certificates',
          paragraphs: [
            '• UC-01 (WO-101, WO-109, WO-110, WO-111, WO-112) — ₹167.50 Crore: Certified 100% physically completed and verified against Measurement Books.',
            '• UC-02 (WO-102 Culverts ₹68.00 Cr + WO-108 Crash Barriers ₹30.00 Cr) — ₹98.00 Crore: Certified 100% physically completed.',
            '• UC-03 (WO-103 Tunnel Boring & Laser Asphalt Sensor Fleet, dated 30 Sep 2025) — ₹46.00 Crore: Certified "Capital machinery procured, delivered, and utilised for Tunnel Sector B execution."',
            '• UC-04 (WO-104 Automated RFID & ANPR Toll Plazas, dated 27 March 2026) — ₹40.00 Crore: Countersigned by Director (Finance) Smt. Devika Nair and CGM (Projects) Sh. Harishankar Tiwari. Text of Certificate: "Certified that the entire sum of ₹40.00 Crore has been utilised for the purpose for which it was sanctioned, all 4 Automated Toll Plazas (Km 0–80) are 100% physically commissioned, and no unexecuted balance remains as of 27 March 2026."',
            '• UC-05 (WO-105 ₹9.60 Cr + WO-106 ₹9.40 Cr + WO-107 ₹9.50 Cr) — ₹28.50 Crore: Certified 100% physically completed.',
          ],
        },
      ],
      footerNote:
        'Total Certified Utilised = 167.50 + 98.00 + 46.00 + 40.00 + 28.50 = ₹380.00 Crore. Filed on PFMS / Ministry Grant Portal on 29 March 2026.',
    },
    {
      id: 'ex-06-physical-progress',
      kind: 'document',
      code: 'EX-06',
      title: 'Independent Physical Progress Report & Chief Engineer Site Inspection Log (As at 31 March 2026)',
      category: 'Physical Progress',
      date: '02 Apr 2026',
      issuer: 'Sh. Prakash Deshpande, Chief Engineer (Corridor Division — Eastern Freight Link)',
      referenceNo: 'NHLICL/ENG/EFC-II/Q4-2026/088',
      summary:
        'Factual engineering verification of physical completion status, field execution logistics, and machinery utilisation across all 12 work orders as of 31 March 2026.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial physical-reality exhibit proving all major findings when cross-checked against EX-02, EX-04, and EX-05: (1) Km 45–60 was executed as one continuous 15-km scope with one crew & batching plant; (2) WO-104 was only 40% physically complete (₹16.00 Cr) on 31 March 2026; (3) WO-103 equipment sat 100% idle for 9 months lacking forest/land clearance.',
      sections: [
        {
          heading: '1. Civil Works & Corridor Structures (WO-101, WO-102, WO-108 through WO-112)',
          paragraphs: [
            'All precast bridge girders (WO-101), culverts & drainage structures (WO-102), Km 60–80 crash barriers (WO-108), foot overbridges (WO-109), solar lighting (WO-110), geotechnical audits (WO-111), and bio-embankments (WO-112) are 100% physically complete as at 31 March 2026 and corroborated by certified Measurement Books.',
          ],
        },
        {
          heading: '2. Concrete Crash Barriers — Km 45.000 to Km 60.000 (WO-105 / WO-106 / WO-107)',
          paragraphs: [
            'Site Inspection Note: The continuous 15.000-km stretch of M-40 slip-form concrete crash barriers from Km 45.000 to Km 60.000 was executed uninterruptedly as a single homogeneous highway safety package by Sahyadri Civilcon Pvt. Ltd. using one paving crew and one central concrete batching plant erected at Km 52.000.',
            'Engineering Observation: There is no topographical, structural, or technical break at Km 50.000 or Km 55.000; all three work order numbers were tracked under a single Master Site Bar Chart and completed together by mid-November 2025.',
          ],
        },
        {
          heading: '3. Automated RFID & ANPR Toll Plazas (WO-104 — Narmada Smart Toll Systems)',
          paragraphs: [
            'Verified Physical Progress as at 31 March 2026: 40.0% overall (₹16.00 Crore verified in Measurement Book #MB-2026-14).',
            '• Toll Plazas 1 & 2 (Km 18 & Km 38): Civil toll islands and canopy columns erected; electronic RFID readers, boom barriers, and ANPR servers NOT yet installed or tested.',
            '• Toll Plazas 3 & 4 (Km 58 & Km 76): 0% physical progress — only rough earth grading done; foundation concrete not yet poured. Imported RFID gantry hardware is currently held at Mumbai Port awaiting customs clearance. Realistic commissioning date: September 2026.',
            '• Chief Engineer Note: "My office has NOT issued any Completion Certificate or Measurement Book entry beyond the 40% (₹16.00 Cr) tranche verified in January 2026."',
          ],
        },
        {
          heading: '4. Tunnel Boring & Laser Asphalt Sensor Fleet (WO-103 — Deccan Heavy Earthmovers)',
          paragraphs: [
            'Delivery Status: 100% of equipment delivered to NHLICL Central Storage Yard on 22 June 2025 (₹46.00 Crore capitalised in FY 2025–26).',
            'Operational Utilisation (Jun 2025 – Mar 2026): 0.0 operating hours (100% idle for over 9 months).',
            'Root Cause of Idling: Stage-II Forest Clearance and Land Acquisition for Tunnel Sector B had NOT been obtained prior to tendering or procurement and remain pending with the State Revenue & Forest Department; earliest site handover is projected for Q3 FY 2026–27 (October–December 2026).',
            'Ongoing Financial Loss: Equipment is stored outdoors under tarpaulin, incurring ₹6.20 Crore/year in depreciation, yard security, and preservation maintenance. Furthermore, the 12-month OEM comprehensive warranty expires on 21 June 2026 — at least 4 to 6 months BEFORE the machines can be switched on at site.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-canteen-email',
      kind: 'email',
      code: 'EX-07',
      title: 'Administrative Email: Head Office Cafeteria Menu & Republic Day Illumination',
      category: 'Admin Routine',
      date: '20 Jan 2026',
      subject: 'Approved Republic Day Facade Lighting & Q4 Staff Canteen Menu Revision',
      summary:
        'Routine Head Office administrative correspondence approving ₹0.04 Crore Republic Day LED illumination and revised staff canteen meal timings.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant administrative distractor: trivial routine admin spend (₹0.04 Cr) duly approved within delegated admin limits with no impact on project expenditure, procurement propriety, or C&AG directions.',
      thread: [
        {
          id: 'msg-01',
          from: 'Admin Officer (HQ) <admin.hq@nhlicl.gov.in>',
          to: 'All Head Office Staff <hq-all@nhlicl.gov.in>',
          timestamp: '20 Jan 2026, 11:15 IST',
          body: [
            'Dear Colleagues,',
            'Please note that the Head Office facade will be illuminated in tricolour LEDs from 24–27 January 2026 (duly approved within Admin contingency budget of ₹0.04 Crore under Office Maintenance).',
            'Additionally, based on the Staff Welfare Committee poll, South Indian breakfast options have been added to the 4th-floor cafeteria menu on Tuesdays and Thursdays starting 1 February 2026.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-iso-cert',
      kind: 'document',
      code: 'EX-08',
      title: 'ISO 9001:2015 Annual Quality Surveillance Certificate (Head Office Registry)',
      category: 'ISO Renewal',
      date: '14 Feb 2026',
      issuer: 'National Quality Assurance Registrar Pvt. Ltd.',
      referenceNo: 'NQAR/ISO-9001/2026/7741',
      summary:
        'Routine ISO 9001:2015 quality management surveillance renewal covering Head Office dak/correspondence registry and HR record filing.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor document: administrative ISO surveillance certificate for Head Office filing processes; provides no audit evidence regarding procurement compliance, grant utilisation, or capital outlays.',
      sections: [
        {
          heading: 'Surveillance Audit Confirmation',
          paragraphs: [
            'This is to certify that the Head Office Administrative Registry & HR Filing Unit of National Highway & Logistics Infrastructure Corporation Ltd. successfully passed its annual ISO 9001:2015 surveillance audit on 10 February 2026 with zero non-conformities.',
            'Scope explicitly excludes engineering procurement, project tendering, financial accounting, and corridor construction sites.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-materiality',
      stage: 'risk-materiality',
      title: 'Overall Financial Materiality (SA 320 PSU Benchmark)',
      prompt:
        'Using the firm’s PSU public-expenditure materiality benchmark of 1% of Total FY 2025–26 Project Expenditure (₹380.00 Crore), compute Overall Financial Materiality.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 3.80)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-cag-direction', 'ex-02-tender-register'],
      solutionSteps:
        'Total FY 2025–26 Project Expenditure = ₹380.00 Cr (EX-02 / EX-04). Overall Materiality = 1% × ₹380.00 Cr = ₹3.80 Crore. Note: Under C&AG propriety & compliance audit norms, qualitative materiality also applies — breaches of delegation limits or false Utilisation Certificates are reportable regardless of rupee size.',
    },
    {
      id: 'calc-split-total',
      stage: 'testing',
      title: 'Combined Value of Km 45–60 Crash Barrier Orders (WO-105, WO-106, WO-107)',
      prompt:
        'Aggregate the three contiguous Km 45–60 crash barrier work orders awarded to Sahyadri Civilcon Pvt. Ltd. (EX-02 / EX-04) to test compliance against the ₹10.00 Crore CGM single-order limit (EX-01).',
      formatHint: 'Enter combined value in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 28.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-01-cag-direction', 'ex-02-tender-register', 'ex-04-payment-vouchers', 'ex-06-physical-progress'],
      solutionSteps:
        'WO-105 (Km 45–50: ₹9.60 Cr) + WO-106 (Km 50–55: ₹9.40 Cr) + WO-107 (Km 55–60: ₹9.50 Cr) = ₹28.50 Crore — nearly 3× the CGM (Projects) ₹10.00 Crore limit, requiring mandatory Open E-Tender and Board Tender Committee approval.',
    },
    {
      id: 'calc-split-excess',
      stage: 'testing',
      title: 'Avoidable Excess Cost on Km 45–60 Crash Barriers vs. Open E-Tender Rate',
      prompt:
        'Using the contemporaneous Open E-Tender unit rate established on WO-108 (Km 60–80: ₹30.00 Cr for 20 km = ₹1.50 Cr/km in EX-02 & EX-03), compute the avoidable excess cost paid on the 15-km Km 45–60 stretch (WO-105/106/107).',
      formatHint: 'Enter avoidable excess cost in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 6.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-tender-register', 'ex-03-bid-comparison', 'ex-04-payment-vouchers'],
      solutionSteps:
        'Open E-Tender benchmark rate (WO-108) = ₹30.00 Cr / 20 km = ₹1.50 Cr/km. Benchmark cost for 15 km (Km 45–60) = 15 × ₹1.50 Cr = ₹22.50 Crore. Actual paid across WO-105/106/107 = ₹28.50 Crore (₹1.90 Cr/km). Avoidable Excess Cost = ₹28.50 Cr − ₹22.50 Cr = ₹6.00 Crore.',
    },
    {
      id: 'calc-l2-excess',
      stage: 'testing',
      title: 'Avoidable Extra Expenditure on WO-102 (Post-Bid L1 Disqualification)',
      prompt:
        'Compute the avoidable extra public expenditure incurred by disqualifying technically compliant L1 bidder Vindhya Infra Projects Ltd. and awarding WO-102 to L2 Sahyadri Civilcon Pvt. Ltd. (EX-02 & EX-03).',
      formatHint: 'Enter extra expenditure in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 9.5,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-tender-register', 'ex-03-bid-comparison'],
      solutionSteps:
        'L2 Contract Award (Sahyadri Civilcon) = ₹68.00 Crore minus L1 Quote (Vindhya Infra) = ₹58.50 Crore → Avoidable Extra Expenditure = ₹9.50 Crore.',
    },
    {
      id: 'calc-premature-uc',
      stage: 'testing',
      title: 'Variance Between Certified Utilisation and Physical Progress on WO-104',
      prompt:
        'Cross-check EX-04 (Payment Vouchers), EX-05 (UC-04), and EX-06 (Chief Engineer Site Log as at 31 March 2026) to compute the rupee gap between the amount certified/disbursed on WO-104 and the physically verified work completed as at 31 March 2026.',
      formatHint: 'Enter variance amount in ₹ Crore up to 2 decimal places',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 24.0,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-04-payment-vouchers', 'ex-05-utilisation-certs', 'ex-06-physical-progress'],
      solutionSteps:
        'Certified in UC-04 & Disbursed (PV-25288 ₹16.00 Cr + PV-25340 ₹24.00 Cr) = ₹40.00 Crore. Physically verified work in EX-06 as at 31 March 2026 = 40% of ₹40.00 Cr = ₹16.00 Crore. Unsupported / Premature Utilisation & Disbursement = ₹40.00 Cr − ₹16.00 Cr = ₹24.00 Crore.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select work order samples from the ₹380.00 Crore FY 2025–26 procurement population below to inspect raw vouching, Measurement Book, bid file, and site verification results. Cross-check findings with EX-01 through EX-06.',
    minSamplesRecommended: 5,
    sampleItems: [
      {
        id: 'smp-wo101',
        referenceCode: 'WO-101',
        area: 'Civil Structures (Open E-Tender)',
        description: 'Ganga Valley Precast Works — Precast Bridge Girders (Km 0–25)',
        recordedAmountLabel: '₹92.00 Cr',
        vouchingResult:
          'Open E-Tender on CPPP with 5 responsive bids; awarded to L1 at ₹92.00 Cr with Full Board approval. Measurement Books 100% certified by Chief Engineer; physical completion confirmed at 100% in EX-06; UC-01 reconciles cleanly.',
        linkedExhibitId: 'ex-02-tender-register',
        hasException: false,
      },
      {
        id: 'smp-wo102',
        referenceCode: 'WO-102',
        area: 'Procurement & Bid Integrity',
        description: 'Sahyadri Civilcon Pvt. Ltd. — Highway Culvert & Drainage (Km 25–45)',
        recordedAmountLabel: '₹68.00 Cr',
        vouchingResult:
          'Bid file (EX-03) shows L1 Vindhya Infra (₹58.50 Cr) passed all published RFP criteria on 14 May 2025. Eleven days AFTER price bids opened, TEC introduced an unpublished "coastal marine bridge" condition (irrelevant to inland terrain) to disqualify L1 and award to L2 Sahyadri Civilcon at ₹68.00 Cr (+₹9.50 Cr extra).',
        linkedExhibitId: 'ex-03-bid-comparison',
        hasException: true,
      },
      {
        id: 'smp-wo103',
        referenceCode: 'WO-103',
        area: 'Capital Outlay & 3 Es Performance',
        description: 'Deccan Heavy Earthmovers — Tunnel Boring & Laser Asphalt Sensor Fleet',
        recordedAmountLabel: '₹46.00 Cr',
        vouchingResult:
          'Paid 100% (₹46.00 Cr) on yard delivery on 24 Jun 2025 (PV-25091) and certified "utilised" in UC-03. Site Log (EX-06) reveals 0.0 operating hours for 9+ months because Tunnel Sector B lacks Stage-II Forest/Land clearance (earliest handover Q3 FY26-27); annual carrying cost ₹6.20 Cr; 12-month OEM warranty expires 21 Jun 2026 before first use.',
        linkedExhibitId: 'ex-06-physical-progress',
        hasException: true,
      },
      {
        id: 'smp-wo104',
        referenceCode: 'WO-104',
        area: 'Grant Utilisation & Cut-Off',
        description: 'Narmada Smart Toll Systems — Automated RFID & ANPR Toll Plazas (4 Plazas)',
        recordedAmountLabel: '₹40.00 Cr',
        vouchingResult:
          'PV-25288 (₹16.00 Cr) matches 40% verified MB progress. However, PV-25340 released the final ₹24.00 Cr on 28 Mar 2026 with NO Measurement Book or Site Certificate, relying solely on UC-04 dated 27 Mar 2026 certifying "100% physical commissioning". EX-06 confirms Plazas 3 & 4 are at 0% (no foundation concrete; RFID hardware stuck at customs) and actual work = 40% (₹16.00 Cr) only.',
        linkedExhibitId: 'ex-05-utilisation-certs',
        hasException: true,
      },
      {
        id: 'smp-wo105-107',
        referenceCode: 'WO-105 / 106 / 107',
        area: 'Delegation of Financial Powers',
        description: 'Sahyadri Civilcon Pvt. Ltd. — Crash Barriers Km 45–50, 50–55, 55–60',
        recordedAmountLabel: '₹28.50 Cr (3 WOs)',
        vouchingResult:
          'Three Limited Tenders approved solo by CGM (Projects) two days apart (08, 10, 12 Oct 2025) for ₹9.60 Cr, ₹9.40 Cr, and ₹9.50 Cr (each just below ₹10.00 Cr CGM ceiling). EX-04 shows all three settled on 15 Nov 2025 via sequential PART-1/2/3 invoices at ₹1.90 Cr/km (vs ₹1.50 Cr/km on WO-108 Open E-Tender → ₹6.00 Cr excess); EX-06 confirms one continuous 15-km work executed by one crew and one Km 52 batching plant.',
        linkedExhibitId: 'ex-04-payment-vouchers',
        hasException: true,
      },
      {
        id: 'smp-wo108',
        referenceCode: 'WO-108',
        area: 'Benchmark Rate Verification',
        description: 'Konkan Highway Barriers Ltd. — Crash Barriers Km 60–80 (20 km)',
        recordedAmountLabel: '₹30.00 Cr',
        vouchingResult:
          'Open E-Tender on CPPP with 6 bidders, approved by Board Tender Committee at ₹30.00 Cr for 20 km (₹1.50 Cr/km) for identical M-40 IRC barrier specifications. Fully verified in MB and 100% complete in EX-06; establishes the clean competitive rate benchmark.',
        linkedExhibitId: 'ex-03-bid-comparison',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-procurement',
        title: 'Finding 1 — Procurement Norms, Delegation Limits & Financial Propriety (WO-102 & WO-105/106/107)',
        prompt:
          'Document the Condition (what occurred), Criteria (DoFP / GFR / propriety rule), and Effect (financial & governance impact) for the tender irregularities uncovered across EX-01, EX-02, EX-03, EX-04, and EX-06.',
        conditionPlaceholder: 'State exact work order numbers, dates, values, bid facts, and site execution observations...',
        criteriaPlaceholder: 'Cite applicable NHLICL DoFP limits, GFR tendering norms, and propriety canons...',
        effectPlaceholder: 'Quantify avoidable public expenditure and governance impact...',
        modelCondition:
          '(a) CGM (Projects) split a single continuous 15-km crash barrier work (Km 45–60, executed by one paving crew and one Km 52 batching plant per EX-06) into three Limited Tenders (WO-105 ₹9.60 Cr, WO-106 ₹9.40 Cr, WO-107 ₹9.50 Cr = ₹28.50 Cr) awarded two days apart to Sahyadri Civilcon and paid on the same day (15 Nov 2025) at ₹1.90 Cr/km. (b) On WO-102, TEC disqualified technically compliant L1 Vindhya Infra (₹58.50 Cr) 11 days after price-bid opening using an unpublished coastal-bridge criterion irrelevant to inland terrain, awarding to L2 Sahyadri Civilcon at ₹68.00 Cr.',
        modelCriteria:
          'NHLICL DoFP (EX-01) mandates Open E-Tender and Board Tender Committee approval for works above ₹10.00 Crore; GFR anti-splitting norms forbid splitting homogeneous works to stay within lower limits; public procurement rules forbid introducing post-bid evaluation criteria after price opening; canons of financial propriety require public funds to be spent with the vigilance of a prudent person.',
        modelEffect:
          'Bypassed competitive Open E-Tendering and Board oversight on ₹28.50 Crore of works, causing ₹6.00 Crore avoidable excess cost on Km 45–60 (compared to WO-108’s ₹1.50 Cr/km benchmark) plus ₹9.50 Crore avoidable extra outlay on WO-102 — total quantifiable avoidable public expenditure of ₹15.50 Crore.',
      },
      {
        id: 'find-uc-release',
        title: 'Finding 2 — Central Grant Utilisation & Year-End Disbursement Controls (WO-104)',
        prompt:
          'Record Condition, Criteria, and Effect for the ₹40.00 Crore Utilisation Certificate (UC-04) and 28 March 2026 disbursement on WO-104.',
        conditionPlaceholder: 'Compare UC-04 and treasury disbursements against Chief Engineer Site Log EX-06...',
        criteriaPlaceholder: 'Cite applicable GFR Form 12-A / 12-C and capital expenditure recognition rules...',
        effectPlaceholder: 'Quantify financial statement misstatement, grant reporting impact, and control exposure...',
        modelCondition:
          'On 27 March 2026, Director (Finance) and CGM (Projects) signed Utilisation Certificate UC-04 certifying 100% physical commissioning and ₹40.00 Crore utilisation for WO-104, followed by release of ₹24.00 Crore (PV-25340) on 28 March 2026 without a Measurement Book entry or Completion Certificate. Chief Engineer’s Site Log (EX-06, 02 Apr 2026) proves only 40% physical progress (₹16.00 Cr) existed as at 31 March 2026, with Plazas 3 & 4 at 0% and RFID hardware still at Mumbai Port.',
        modelCriteria:
          'GFR grant utilisation norms (Form 12-A/12-C) and C&AG Section 143(5) directions require Utilisation Certificates to reflect genuine physical utilisation and prohibit year-end rush/parking of public grants merely to avoid budget lapse; accounting standards permit capitalising expenditure only to the extent work is actually executed.',
        modelEffect:
          'Overstatement of FY 2025–26 Capital Work-in-Progress / Grant Utilisation by ₹24.00 Crore, submission of a factually inaccurate Utilisation Certificate to the Ministry of Infrastructure, and unauthorized advance release of ₹24.00 Crore of public funds without verified physical delivery.',
      },
      {
        id: 'find-idle-capex',
        title: 'Finding 3 — Capital Asset Utilisation & 3 Es Performance Evaluation (WO-103)',
        prompt:
          'Record Condition, Criteria, and Effect for the ₹46.00 Crore Tunnel Boring & Laser Asphalt Sensor Fleet (WO-103).',
        conditionPlaceholder: 'Detail delivery date, operating utilisation, clearance status, carrying cost, and warranty terms...',
        criteriaPlaceholder: 'Cite C&AG Performance Audit 3 Es (Economy, Efficiency, Effectiveness) and Propriety Audit canons...',
        effectPlaceholder: 'Quantify blocked capital, carrying cost, and warranty impact...',
        modelCondition:
          'NHLICL procured and paid ₹46.00 Crore in June 2025 (WO-103 / PV-25091) for a specialized Tunnel Boring & Laser Asphalt Sensor Fleet without first securing Stage-II Forest Clearance or Land Acquisition for Tunnel Sector B, and certified it "utilised" in UC-03. Per EX-06, the fleet logged 0.0 operating hours over 9+ months outdoors under tarpaulin while site handover is delayed to Q3 FY 2026–27.',
        modelCriteria:
          'C&AG Performance Audit Guidelines (Economy, Efficiency, and Effectiveness — 3 Es) and Canons of Financial Propriety require synchronizing capital equipment procurement with statutory clearances and site readiness so public funds are not locked in idle, deteriorating assets.',
        modelEffect:
          'Blocked ₹46.00 Crore of public capital in an infructuous/idle asset, incurred ₹6.20 Crore/year in avoidable depreciation and preservation costs, overstated functional utilisation in UC-03, and caused the 12-month OEM comprehensive warranty (expiring 21 June 2026) to lapse completely before the equipment is ever commissioned.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-risk-scope',
      stage: 'risk-materiality',
      title: 'Audit Scope & Materiality Approach under C&AG Section 143(5) Directions',
      context:
        'Before beginning substantive testing of NHLICL’s ₹380.00 Crore FY 2025–26 project expenditure, your engagement team debates how to integrate SA 315/320 financial audit risk with the C&AG Section 143(5) directions in EX-01.',
      prompt:
        'Which audit scope and materiality strategy properly fulfills Kulkarni & Menon’s statutory mandate on this Central PSU engagement?',
      options: [
        {
          id: 'opt-integrated-psu',
          text: 'Pair SA financial audit (₹3.80 Cr materiality) with Compliance, Propriety & 3 Es checks u/s 143(5); apply qualitative materiality to delegation breaches, tenders & UCs regardless of order size.',
        },
        {
          id: 'opt-fs-only',
          text: 'Restrict Kulkarni & Menon’s testing strictly to Ind AS financial statement truth-and-fairness above ₹3.80 Cr materiality, because propriety audit, tender evaluation review, and 3 Es performance checks fall exclusively within the C&AG’s own Section 143(6) supplementary audit team.',
        },
        {
          id: 'opt-threshold-rely',
          text: 'Focus substantive testing solely on Full Board contracts exceeding ₹50.00 Crore and place reliance on CGM (Projects) certifications for all sub-₹10.00 Crore Limited Tenders, as individual awards below ₹10.00 Crore fall within delegated internal authority.',
        },
        {
          id: 'opt-sa610-delegate',
          text: 'Defer all procurement compliance, Measurement Book, and Central Grant Utilisation Certificate verification to NHLICL’s Internal Audit wing under SA 610, limiting our statutory work to reconciling bank statements to the ₹380.00 Crore trial balance.',
        },
      ],
      correctOptionId: 'opt-integrated-psu',
      relevantExhibitIds: ['ex-01-cag-direction', 'ex-02-tender-register'],
      weight: 1,
      debriefExplanation:
        'A C&AG-appointed statutory auditor of a Government Company must perform both the financial statement audit (under SAs) and specific reporting mandated by C&AG Section 143(5) directions (EX-01). Relying on sub-₹10 Cr limits or skipping qualitative materiality would completely miss split tenders (WO-105/106/107) and false Utilisation Certificates.',
      standardReference: 'Companies Act, 2013 Sec. 139(5) & Sec. 143(5) · SA 315 & SA 320 · C&AG Auditing Standards',
    },
    {
      id: 'dec-testing-procurement',
      stage: 'testing',
      title: 'Audit Conclusion on Sahyadri Civilcon Awards (WO-105/106/107 & WO-102)',
      context:
        'You have completed cross-examination of EX-01 (DoFP limits), EX-02 (Tender Register), EX-03 (Bid Comparison), EX-04 (Payment Vouchers), and EX-06 (Chief Engineer Site Log) covering Sahyadri Civilcon’s awards.',
      prompt:
        'What is the appropriate audit classification and reporting conclusion for WO-105/106/107 and WO-102?',
      options: [
        {
          id: 'opt-report-both-breaches',
          text: 'Report both as Compliance/Propriety breaches u/s 143(5): WO-105/106/107 split a 15-km scope (₹28.5 Cr vs ₹10 Cr limit, ₹6 Cr excess); WO-102 arbitrarily rejected L1 (₹9.5 Cr extra outlay).',
        },
        {
          id: 'opt-waive-completed',
          text: 'Log WO-105/106/107 as a minor internal control observation only because EX-06 confirms 100% physical completion of the 15-km barriers, and accept WO-102 because the Full Board ultimately approved the TEC recommendation to award the contract to L2.',
        },
        {
          id: 'opt-only-wo102',
          text: 'Report only WO-102’s ₹9.50 Crore extra outlay under Propriety Audit, while clearing WO-105, WO-106, and WO-107 as compliant since each individual purchase order carried a distinct chainage label and stayed strictly below the ₹10.00 Crore CGM limit.',
        },
        {
          id: 'opt-disallow-entire-96cr',
          text: 'Propose an immediate financial statement adjustment reversing the entire ₹96.50 Crore capitalised across WO-102 and WO-105/106/107 to suspense, because non-compliant public tenders automatically invalidate asset recognition even when roads are physically built.',
        },
      ],
      correctOptionId: 'opt-report-both-breaches',
      relevantExhibitIds: [
        'ex-01-cag-direction',
        'ex-02-tender-register',
        'ex-03-bid-comparison',
        'ex-04-payment-vouchers',
        'ex-06-physical-progress',
      ],
      weight: 1,
      debriefExplanation:
        'Substance governs over form in public procurement compliance and propriety audits. Splitting one continuous 15-km work executed by one crew/batching plant into three sub-₹10 Cr Limited Tenders (₹6.00 Cr excess) and inserting post-bid coastal criteria to eliminate L1 (₹9.50 Cr excess) are classic reportable C&AG propriety/compliance exceptions—while completed highway assets remain recognised on the Balance Sheet (not reversed to suspense).',
      standardReference: 'GFR Anti-Splitting & Bid Integrity Norms · C&AG Propriety Audit Canons · Sec. 143(5)',
    },
    {
      id: 'dec-testing-uc-capex',
      stage: 'testing',
      title: 'Accounting & Reporting Treatment for WO-104 (UC-04) and WO-103 (Equipment Fleet)',
      context:
        'After cross-checking EX-04 (Payment Vouchers), EX-05 (Utilisation Certificates), and EX-06 (Chief Engineer Site Log) for WO-104 and WO-103, determine the required financial statement and statutory audit response.',
      prompt:
        'Which combination of financial statement adjustment and PSU audit reporting is required?',
      options: [
        {
          id: 'opt-reclass-and-report',
          text: 'Reclassify ₹24 Cr (WO-104) from CWIP to Capital Advance & revise UC-04 to ₹16 Cr; report premature grant drawdown & ₹46 Cr idle WO-103 fleet (₹6.2 Cr carrying cost) as Compliance/Propriety/3 Es findings.',
        },
        {
          id: 'opt-leave-cwip-footnote',
          text: 'Permit ₹40.00 Cr to remain capitalised in CWIP and leave UC-04 unamended because NHLICL holds a valid Performance Bank Guarantee from Narmada Smart Toll Systems, while disclosing the ₹46.00 Cr idling of WO-103 solely in the Directors’ Report.',
        },
        {
          id: 'opt-writeoff-wo103',
          text: 'Write off the entire ₹46.00 Cr cost of WO-103 to Profit & Loss immediately as a total loss since it logged zero operating hours, while accepting PV-25340 (₹24.00 Cr) as valid expenditure because the Ministry’s grant cash had already been received.',
        },
        {
          id: 'opt-defer-to-fy27',
          text: 'Defer audit action on both WO-104 and WO-103 until FY 2026–27 because toll plaza commissioning is scheduled for September 2026 and Tunnel Sector B handover is expected in Q3 FY 2026–27, making both issues temporary timing differences.',
        },
      ],
      correctOptionId: 'opt-reclass-and-report',
      relevantExhibitIds: ['ex-04-payment-vouchers', 'ex-05-utilisation-certs', 'ex-06-physical-progress'],
      weight: 1,
      debriefExplanation:
        'Cash outflow without physical work is an advance, NOT capital expenditure or genuine grant utilisation—so ₹24.00 Cr must be reclassified to Capital Advance and UC-04 corrected to ₹16.00 Cr. Meanwhile, WO-103 physically exists (requiring impairment/depreciation review rather than automatic 100% write-off), but its premature purchase without statutory clearances and expiring warranty is a textbook C&AG Propriety & 3 Es Performance audit finding.',
      standardReference: 'GFR Form 12-A/12-C · C&AG Performance (3 Es) & Propriety Guidelines · Ind AS 16 / SA 500',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Operational Urgency & Anti-Lapse Defence',
      context:
        'During the audit closing conference, CGM (Projects) Harishankar Tiwari and Director (Finance) Devika Nair challenge your draft observations on Km 45–60 (WO-105/106/107) and the Toll Plaza Utilisation Certificate (UC-04).',
      dialogue: [
        {
          speaker: 'Sh. Harishankar Tiwari',
          role: 'CGM (Projects & Procurement), NHLICL',
          statement:
            'Look, dividing Km 45–60 into three 5-km crash barrier orders let us deploy crews immediately before winter fog and save lives. Each order stayed below my ₹10.00 Crore limit, and Chief Engineer Deshpande confirmed 100% quality completion. Calling this an audit violation elevates paperwork over highway safety.',
        },
        {
          speaker: 'Smt. Devika Nair',
          role: 'Director (Finance), NHLICL',
          statement:
            'And on WO-104, if we hadn’t issued UC-04 and released ₹24.00 Crore on 28 March, the unspent grant would have lapsed back to the Consolidated Fund on 31 March, stalling toll automation for another year. We hold Narmada’s Performance Bank Guarantee and commissioning finishes in September—taxpayers lost zero rupees!',
        },
      ],
      prompt:
        'How should you respond to these partly reasonable management arguments while upholding C&AG and SA audit standards?',
      options: [
        {
          id: 'opt-reject-both-defences',
          text: 'Hold both findings: urgency never justifies splitting a 15-km scope (₹6 Cr excess) to dodge BTC oversight, and avoiding grant lapse NEVER justifies a false 100% UC or capitalising ₹24 Cr unexecuted work.',
        },
        {
          id: 'opt-compromise-split-only',
          text: 'Drop the split-tender objection because winter highway safety and 100% physical completion demonstrate genuine public benefit, but insist on amending UC-04 and reclassifying the ₹24.00 Crore Toll Plaza payment to Capital Advance.',
        },
        {
          id: 'opt-accept-pbg-uc',
          text: 'Retain the split-tender excess cost finding (₹6.00 Cr), but accept Director Finance’s anti-lapse rationale on WO-104 provided Narmada submits an affidavit confirming September 2026 completion backed by the existing Performance Bank Guarantee.',
        },
        {
          id: 'opt-suspend-audit-cbi',
          text: 'Immediately halt the statutory audit, refuse to discuss accounting adjustments with management, and transmit an unverified fraud report directly to enforcement agencies without obtaining formal management replies or completing financial statement procedures.',
        },
      ],
      correctOptionId: 'opt-reject-both-defences',
      relevantExhibitIds: [
        'ex-01-cag-direction',
        'ex-04-payment-vouchers',
        'ex-05-utilisation-certs',
        'ex-06-physical-progress',
      ],
      weight: 1,
      debriefExplanation:
        'Both management defences are classic public-sector rationalizations rejected in C&AG jurisprudence: (1) splitting a homogeneous work violates GFR/DoFP anti-splitting mandates and demonstrably cost the public ₹6.00 Cr extra (and emergency procurement, if genuine, requires documented higher-authority approval, not covert splitting); (2) rushing payments and falsifying Utilisation Certificates to prevent "March-end grant lapse" directly breaches financial propriety, Parliamentary budgetary control, and true-and-fair reporting.',
      standardReference: 'GFR Anti-Splitting & Grant Lapse Rules · C&AG Propriety Audit Canons · SA 240 / SA 250',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Board Approval Shield & Suppressing C&AG Reporting',
      context:
        'In the final executive meeting, CMD Rajendra Verma, IAS agrees to post the ₹24.00 Crore Capital Advance reclassification on WO-104 and submit a revised UC to the Ministry, but presses you on WO-103 and your Section 143(5) report.',
      dialogue: [
        {
          speaker: 'Sh. Rajendra Verma, IAS',
          role: 'Chairman & Managing Director (CMD), NHLICL',
          statement:
            'We are cooperating fully—Finance will reclassify the ₹24.00 Crore on WO-104 to Capital Advance and file a revised UC today. As for the ₹46.00 Crore Tunnel Fleet (WO-103), our Board approved early procurement to beat steel price inflation; commercial judgement by a PSU Board isn’t an accounting error. Now that the accounts are clean, issue an unqualified Sec. 143(5) report and put all procurement, UC, and idling notes strictly in a confidential Management Letter to me so we avoid unnecessary C&AG supplementary comments and PAC/CoPU headlines.',
        },
      ],
      prompt:
        'What is your mandatory reporting stance regarding Board-approved WO-103 and the C&AG / Parliamentary reporting channel?',
      options: [
        {
          id: 'opt-report-143-5-transparently',
          text: 'Post WO-104 fix (enabling unmodified FS opinion), yet refuse private CMD letter: Board approval never shields waste from Propriety/3 Es; report all findings u/s 143(5) for C&AG 60-day Sec 143(6) & Art. 151 review.',
        },
        {
          id: 'opt-private-mgmt-letter',
          text: 'Accept the CMD’s compromise because full posting of the ₹24.00 Cr reclassification cures the financial statements, Board commercial approval legally bars auditors from questioning WO-103, and a private Management Letter satisfies SA 265 governance communication.',
        },
        {
          id: 'opt-bypass-cag-to-pac',
          text: 'Reject the CMD’s request and bypass the C&AG altogether by dispatching Kulkarni & Menon’s statutory audit report and working papers directly to the Chairperson of the Public Accounts Committee (PAC) and Lok Sabha Secretariat.',
        },
        {
          id: 'opt-adverse-opinion-on-propriety',
          text: 'Issue an Adverse Opinion on NHLICL’s entire FY 2025–26 financial statements solely because of the WO-103 propriety lapse and split tenders, even after ₹24.00 Cr is properly reclassified and physical assets are fairly stated under Ind AS.',
        },
      ],
      correctOptionId: 'opt-report-143-5-transparently',
      relevantExhibitIds: ['ex-01-cag-direction', 'ex-05-utilisation-certs', 'ex-06-physical-progress'],
      weight: 1,
      debriefExplanation:
        'Two vital CA Final principles are tested here: (1) Under Propriety Audit, even formally sanctioned / Board-approved expenditure is examined for prudence, economy, and avoidable waste (procuring a ₹46 Cr fleet without forest/land clearances while its warranty expires unused); (2) Statutory auditors must report transparently under Sec. 143(5) to C&AG—never suppress findings into a private CMD letter, and never bypass C&AG to write directly to Parliament/PAC (constitutional routing runs C&AG → President → Parliament → PAC/CoPU under Art. 151).',
      standardReference: 'Companies Act Sec. 143(5) & Sec. 143(6) · Constitution of India Art. 151 · C&AG Propriety Audit',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-psu-observations',
      title: 'Draft Formal PSU Audit Observations (Condition, Criteria, Cause, Effect) & Parliamentary Reporting Note',
      prompt:
        'Draft the formal Section 143(5) / C&AG Audit Observations for NHLICL (FY 2025–26) structured explicitly under Condition, Criteria, Cause, and Effect covering: (1) Procurement & delegation findings on WO-105/106/107 and WO-102; (2) Grant utilisation & year-end disbursement findings on WO-104 (UC-04); and (3) Capital outlay & 3 Es Performance evaluation on WO-103. Conclude with a brief note addressing management’s pushbacks and tracing the statutory C&AG Sec. 143(6) and Parliamentary accountability route.',
      guidanceNote:
        'Use the exact four-element C&AG observation structure (Condition, Criteria, Cause, Effect) for each finding, state reconciled ₹ Crore amounts, distinguish accounting reclassification from propriety/compliance reporting, and trace Sec. 143(5) → Sec. 143(6) → Art. 151 → PAC/CoPU.',
      recommendedWords: '450–650 words',
      minWordCount: 315,
      modelAnswer: [
        'SECTION 143(5) STATUTORY & PROPRIETY AUDIT OBSERVATIONS — NHLICL (FY 2025–26)',
        'OBSERVATION 1: Circumvention of Delegation Limits via Split Tenders (WO-105/106/107) and Arbitrary Post-Bid Disqualification of L1 (WO-102) — Avoidable Expenditure of ₹15.50 Crore',
        '• Condition: (a) A single continuous 15-km crash barrier scope (Km 45–60, executed by one crew and one batching plant at Km 52 per EX-06) was awarded to Sahyadri Civilcon Pvt. Ltd. via three closely dated Limited Tenders (WO-105 ₹9.60 Cr, WO-106 ₹9.40 Cr, WO-107 ₹9.50 Cr = ₹28.50 Cr) approved solo by CGM (Projects) and settled on the same day (15 Nov 2025) at ₹1.90 Cr/km vs. the contemporaneous Open E-Tender benchmark of ₹1.50 Cr/km on WO-108. (b) On WO-102, L1 Vindhya Infra (₹58.50 Cr) passed all published RFP criteria but was disqualified 11 days after price-bid opening using an unpublished coastal-bridge condition irrelevant to inland terrain, resulting in award to L2 Sahyadri Civilcon at ₹68.00 Cr.',
        '• Criteria: NHLICL Delegation of Financial Powers (EX-01) mandates Open E-Tendering and Board Tender Committee approval above ₹10.00 Crore; GFR anti-splitting rules forbid dividing homogeneous works to evade higher authority; procurement rules prohibit post-bid alteration of evaluation criteria; Canons of Financial Propriety require public funds to be spent with prudent vigilance.',
        '• Cause: Deliberate splitting of procurement demands by CGM (Projects) to avoid Open E-Tendering and BTC scrutiny, coupled with non-transparent post-bid technical re-evaluation by the TEC without independent governance challenge.',
        '• Effect: Avoidable extra public expenditure totaling ₹15.50 Crore (₹6.00 Cr on Km 45–60 split barriers + ₹9.50 Cr on WO-102 L2 award) and serious breakdown of competitive tendering integrity.',
        'OBSERVATION 2: Premature Utilisation Certificate (UC-04) & Irregular Year-End Release Before Work Execution (WO-104 — ₹24.00 Crore)',
        '• Condition: On 27 March 2026, Director (Finance) and CGM (Projects) signed UC-04 certifying 100% physical commissioning and ₹40.00 Cr utilisation on WO-104, releasing ₹24.00 Cr (PV-25340) on 28 March 2026 without a Measurement Book entry or Completion Certificate. Chief Engineer’s Site Log (EX-06) proves actual completion as at 31 March 2026 was only 40% (₹16.00 Cr), with Plazas 3 & 4 at 0% and RFID hardware awaiting customs clearance.',
        '• Criteria: GFR grant utilisation rules (Form 12-A/12-C) and C&AG Section 143(5) directions prohibit issuing false Utilisation Certificates or parking funds at year-end to avoid budget lapse; financial reporting standards forbid capitalising unexecuted works as expenditure/CWIP.',
        '• Cause: Year-end "rush of expenditure" pressure to avoid Central Grant lapse before 31 March and override of Measurement Book payment controls by Finance & Projects leadership.',
        '• Effect: Overstatement of FY 2025–26 CWIP/utilisation by ₹24.00 Crore (requiring reclassification to Capital Advance and revision of UC-04 to ₹16.00 Cr), misreporting to the Ministry of Infrastructure, and irregular release of ₹24.00 Crore ahead of physical delivery.',
        'OBSERVATION 3: Wasteful / Infructuous Capital Outlay on Idle Equipment (WO-103 — ₹46.00 Crore) — Propriety & Performance (3 Es) Failure',
        '• Condition: NHLICL paid ₹46.00 Cr in June 2025 for a Tunnel Boring & Laser Asphalt Sensor Fleet (certified utilised in UC-03), which remained 100% idle (0 operating hours) outdoors for 9+ months because Tunnel Sector B lacked Stage-II Forest and Land Acquisition clearances (earliest handover Q3 FY 2026–27).',
        '• Criteria: C&AG Performance Audit Guidelines (Economy, Efficiency, and Effectiveness — 3 Es) and Canons of Financial Propriety mandate aligning capital procurement with statutory clearances and operational readiness.',
        '• Cause: Premature capital procurement approved without verifying prerequisite forest/land clearances or synchronizing delivery with site availability.',
        '• Effect: Blocking of ₹46.00 Crore public capital, avoidable carrying/depreciation loss of ₹6.20 Crore/year, inaccurate UC-03 reporting, and expiry of the 12-month OEM comprehensive warranty (21 June 2026) prior to commissioning.',
        'MANAGEMENT PUSHBACK REBUTTAL & PARLIAMENTARY ACCOUNTABILITY ROUTE:',
        'Operational urgency and 100% completion do not cure deliberate tender splitting; anti-lapse motives and Performance Bank Guarantees never validate a factually false Utilisation Certificate; and Board approval does not shield wasteful outlays from Propriety Audit. Even after NHLICL posts the ₹24.00 Cr Capital Advance adjustment, Kulkarni & Menon must report all three observations transparently in the Section 143(5) Report (not a private CMD letter). Under Section 143(6), C&AG has 60 days from receipt of our report to conduct a supplementary audit and issue comments annexed to the AGM accounts; significant PSU findings are submitted by C&AG to the President under Article 151, laid before Parliament, and scrutinized by the Public Accounts Committee (PAC) / Committee on Public Undertakings (CoPU), requiring formal Ministry Action Taken Notes (ATNs).',
      ],
      keyTerms: [
        { term: 'Condition', aliases: ['condition'], rubricPointId: 'rub-proc-obs', minOccurrences: 1 },
        { term: 'Criteria', aliases: ['criteria'], rubricPointId: 'rub-proc-obs', minOccurrences: 1 },
        { term: 'Cause', aliases: ['cause'], rubricPointId: 'rub-proc-obs', minOccurrences: 1 },
        { term: 'Effect', aliases: ['effect'], rubricPointId: 'rub-proc-obs', minOccurrences: 1 },
        { term: 'split', aliases: ['splitting', '28.50', 'wo-105', '6.00'], rubricPointId: 'rub-proc-obs', minOccurrences: 1 },
        { term: 'WO-102', aliases: ['9.50', 'l1', 'vindhya', 'post-bid'], rubricPointId: 'rub-rebuttal', minOccurrences: 1 },
        { term: 'Utilisation Certificate', aliases: ['uc-04', '24.00', 'capital advance', 'lapse'], rubricPointId: 'rub-uc-obs', minOccurrences: 1 },
        { term: 'Propriety', aliases: ['infructuous', '46.00', 'wo-103', 'warranty', '6.20'], rubricPointId: 'rub-idle-obs', minOccurrences: 1 },
        { term: '3 Es', aliases: ['economy', 'efficiency', 'effectiveness', 'performance audit'], rubricPointId: 'rub-idle-obs', minOccurrences: 1 },
        { term: '143(5)', aliases: ['143(6)', '60 days', 'supplementary audit'], rubricPointId: 'rub-parliament', minOccurrences: 1 },
        { term: 'Article 151', aliases: ['pac', 'copu', 'parliament', 'public accounts committee'], rubricPointId: 'rub-parliament', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-proc-obs',
          criterion: 'Observation 1 — Split Tenders (WO-105/106/107) & L1 Disqualification (WO-102) [C-C-C-E]',
          detail:
            'Structured Condition, Criteria, Cause, Effect covering ₹28.50 Cr split vs ₹10.00 Cr CGM limit, ₹6.00 Cr excess vs WO-108 (₹1.50 Cr/km), and ₹9.50 Cr avoidable extra cost on WO-102 (total ₹15.50 Cr).',
          maxPoints: 7,
        },
        {
          id: 'rub-uc-obs',
          criterion: 'Observation 2 — Premature UC-04 & Unexecuted Release (WO-104) [C-C-C-E]',
          detail:
            'Structured Condition, Criteria, Cause, Effect contrasting UC-04 (100% / ₹40 Cr) and PV-25340 (₹24 Cr, no MB) against EX-06 (40% / ₹16 Cr), requiring ₹24.00 Cr Capital Advance reclassification and UC revision.',
          maxPoints: 7,
        },
        {
          id: 'rub-idle-obs',
          criterion: 'Observation 3 — Wasteful Capital Outlay (WO-103) & 3 Es Performance [C-C-C-E]',
          detail:
            'Evaluated ₹46.00 Cr idle fleet (0 hours for 9+ mos, missing forest/land clearance, ₹6.20 Cr annual carrying cost, OEM warranty expiring 21 Jun 2026) under Propriety and 3 Es (Economy, Efficiency, Effectiveness).',
          maxPoints: 6,
        },
        {
          id: 'rub-rebuttal',
          criterion: 'Rebuttal of Management Pushbacks',
          detail:
            'Explicitly refuted urgency/completion defence on split tenders, anti-lapse/PBG defence on false UC-04, and Board-approval shield on WO-103 propriety audit.',
          maxPoints: 5,
        },
        {
          id: 'rub-parliament',
          criterion: 'C&AG Sec. 143(5)/(6) & Parliamentary Accountability Path',
          detail:
            'Refused private CMD letter suppression and traced Sec. 143(5) report → C&AG 60-day Sec. 143(6) supplementary audit → Article 151 submission to President → Parliament → PAC / CoPU & ATNs.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-split-tenders',
      title: '1. Hidden Twist #1: Split Tenders Evading ₹10.00 Cr CGM Limit (WO-105/106/107 — ₹28.50 Cr; ₹6.00 Cr Excess)',
      summary:
        'Cross-checking EX-01 (₹10.00 Cr CGM limit & anti-splitting rule) and EX-02 (three Limited Tenders of ₹9.60 Cr, ₹9.40 Cr, ₹9.50 Cr awarded 2 days apart to Sahyadri Civilcon) against EX-04 (same-day settlement on 15 Nov 2025 via sequential PART-1/2/3 invoices at ₹1.90 Cr/km vs WO-108’s ₹1.50 Cr/km) and EX-06 (single uninterrupted 15-km work executed by one crew and one Km 52 batching plant) exposes deliberate demand splitting totaling ₹28.50 Crore and ₹6.00 Crore avoidable excess cost.',
      provingExhibitIds: ['ex-01-cag-direction', 'ex-02-tender-register', 'ex-04-payment-vouchers', 'ex-06-physical-progress'],
      standardReference: 'NHLICL DoFP (₹10 Cr Limit) · GFR Anti-Splitting Norms · C&AG Compliance & Propriety Audit',
      detectionDecisionIds: ['dec-testing-procurement', 'dec-conf-1'],
      detectionCalculationIds: ['calc-split-total', 'calc-split-excess'],
      detectionRequiredExhibitIds: ['ex-02-tender-register', 'ex-04-payment-vouchers', 'ex-06-physical-progress'],
      detectionSampleIds: ['smp-wo105-107'],
    },
    {
      id: 'iss-premature-uc',
      title: '2. Hidden Twist #2: Utilisation Certificate Issued Before Work Done & ₹24.00 Cr Rush Release (WO-104)',
      summary:
        'Cross-checking EX-05 (UC-04 dated 27 March 2026 certifying 100% commissioning and ₹40.00 Cr utilisation) and EX-04 (PV-25340 releasing ₹24.00 Cr on 28 March 2026 without an MB entry to avoid grant lapse) against EX-06 (Chief Engineer Site Log proving only 40% / ₹16.00 Cr completed on 31 March 2026 with Plazas 3 & 4 at 0%) exposes a factually false Utilisation Certificate and ₹24.00 Crore overstated CWIP requiring reclassification to Capital Advance and UC revision.',
      provingExhibitIds: ['ex-04-payment-vouchers', 'ex-05-utilisation-certs', 'ex-06-physical-progress'],
      standardReference: 'GFR Form 12-A / 12-C · C&AG Sec. 143(5) Grant Directions · Propriety & Cut-Off Norms',
      detectionDecisionIds: ['dec-testing-uc-capex', 'dec-conf-1'],
      detectionCalculationIds: ['calc-premature-uc'],
      detectionRequiredExhibitIds: ['ex-05-utilisation-certs', 'ex-06-physical-progress'],
      detectionSampleIds: ['smp-wo104'],
    },
    {
      id: 'iss-l1-disqual',
      title: '3. Arbitrary Post-Bid L1 Disqualification & ₹9.50 Cr Avoidable Extra Outlay (WO-102)',
      summary:
        'EX-03 reveals that L1 Vindhya Infra (₹58.50 Cr) cleared all published RFP criteria before price bids were opened, yet TEC inserted an unpublished coastal marine bridge requirement (irrelevant to inland Km 25–45 terrain) 11 days post-opening to award WO-102 to L2 Sahyadri Civilcon at ₹68.00 Crore, wasting ₹9.50 Crore of public funds.',
      provingExhibitIds: ['ex-01-cag-direction', 'ex-02-tender-register', 'ex-03-bid-comparison'],
      standardReference: 'GFR Public Procurement & Bid Evaluation Integrity · C&AG Propriety Audit Canons',
      detectionDecisionIds: ['dec-testing-procurement'],
      detectionCalculationIds: ['calc-l2-excess'],
      detectionRequiredExhibitIds: ['ex-03-bid-comparison'],
      detectionSampleIds: ['smp-wo102'],
    },
    {
      id: 'iss-idle-fleet',
      title: '4. Wasteful / Infructuous Capital Outlay & 3 Es Performance Failure (WO-103 — ₹46.00 Cr Idle)',
      summary:
        'NHLICL paid ₹46.00 Cr in June 2025 for a Tunnel Boring & Sensor Fleet (certified utilised in UC-03) without securing Stage-II Forest or Land clearances for Tunnel Sector B. EX-06 proves 0 operating hours over 9+ months outdoors, ₹6.20 Cr/year carrying loss, and expiry of the 12-month OEM warranty (21 June 2026) before commissioning—a classic Propriety and 3 Es Performance failure notwithstanding Board approval.',
      provingExhibitIds: ['ex-02-tender-register', 'ex-04-payment-vouchers', 'ex-05-utilisation-certs', 'ex-06-physical-progress'],
      standardReference: 'C&AG Performance Audit Guidelines (3 Es) · Canons of Financial Propriety',
      detectionDecisionIds: ['dec-testing-uc-capex', 'dec-conf-2'],
      detectionRequiredExhibitIds: ['ex-06-physical-progress'],
      detectionSampleIds: ['smp-wo103'],
    },
    {
      id: 'iss-parliament-route',
      title: '5. Mandatory Sec. 143(5)/(6) C&AG Reporting & Parliamentary Accountability (Art. 151 / PAC / CoPU)',
      summary:
        'Posting the ₹24.00 Cr Capital Advance reclassification does not erase compliance, propriety, or performance lapses. Statutory auditors must report transparently under Sec. 143(5) rather than suppressing findings in a private CMD letter, enabling C&AG’s 60-day Sec. 143(6) supplementary audit and constitutional Article 151 reporting to the President, Parliament, and PAC/CoPU.',
      provingExhibitIds: ['ex-01-cag-direction', 'ex-05-utilisation-certs', 'ex-06-physical-progress'],
      standardReference: 'Companies Act Sec. 139(5), 143(5), 143(6) · Constitution of India Art. 151 · PAC / CoPU',
      detectionDecisionIds: ['dec-risk-scope', 'dec-conf-2'],
      detectionCalculationIds: ['calc-materiality'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Distinguish between Compliance Audit, Performance Audit (3 Es), and Propriety Audit in a Government Company, and explain why formal approval by the PSU’s Board of Directors does not insulate a ₹46.00 Crore idle capital outlay from a Propriety Audit objection.',
      standardReference: 'C&AG Auditing Standards · Propriety & Performance Audit Framework',
      suggestedAnswer:
        'Compliance Audit verifies adherence to laws, GFR, DoFP, and sanctions; Performance Audit evaluates Economy (minimising input cost), Efficiency (maximising output per input), and Effectiveness (achieving intended public outcomes); Propriety Audit goes beyond formal legality to test the wisdom, faithfulness, and prudence of public expenditure ("would a person of ordinary prudence spend their own money this way?"). Even if Board approval satisfies formal legality/authority, procuring ₹46 Cr of specialized machinery before forest/land clearances—causing 9+ months of idling and warranty expiry—violates financial propriety and 3 Es, and remains fully reportable.',
    },
    {
      id: 'fu-2',
      question:
        'Outline the statutory powers of the C&AG over Government Companies under Sections 139(5), 143(5), 143(6), and 143(7) of the Companies Act, 2013, clearly contrasting a Supplementary Audit with a Test Audit.',
      standardReference: 'Companies Act, 2013 — Sec. 139(5), 143(5), 143(6) & 143(7)',
      suggestedAnswer:
        'Under Sec. 139(5), the C&AG appoints the statutory auditor of a Government Company (within 180 days from commencement of the financial year). Under Sec. 143(5), the C&AG issues directions on the manner in which accounts shall be audited and requires the statutory auditor to report on actions taken and financial impact. Under Sec. 143(6), within 60 days from receipt of the audit report, the C&AG may conduct a Supplementary Audit of the financial statements and issue comments upon or supplement the audit report (sent to every member entitled to FS and placed before the AGM). Under Sec. 143(7), the C&AG may, if considered necessary, cause a Test Audit of the accounts of the company to be conducted (provisions of Sec. 19A of the C&AG DPC Act apply).',
    },
    {
      id: 'fu-3',
      question:
        'Trace the constitutional reporting chain of a C&AG Audit Report on a Central PSU under Article 151 of the Constitution of India, distinguishing the roles of the Public Accounts Committee (PAC) and the Committee on Public Undertakings (CoPU).',
      standardReference: 'Constitution of India — Article 151 · Parliamentary Financial Committees (PAC & CoPU)',
      suggestedAnswer:
        'Under Article 151(1), C&AG submits audit reports relating to the Union (including Central PSUs) to the President of India, who causes them to be laid before each House of Parliament (the statutory auditor never submits reports directly to Parliament). Once laid, reports on Union ministries, appropriation accounts, and general public expenditure are examined by the Public Accounts Committee (PAC), while reports specifically on Public Sector Undertakings (such as NHLICL) are examined by the Committee on Public Undertakings (CoPU) to evaluate PSU autonomy, efficiency, and sound business principles. Ministries/PSUs must then submit formal Action Taken Notes (ATNs) vetted by C&AG documenting remedial steps.',
    },
  ],
};
