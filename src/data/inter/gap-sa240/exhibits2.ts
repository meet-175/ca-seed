import type { CaseExhibit } from '../types';

export const GAP_SA240_EXHIBITS_BATCH_2: CaseExhibit[] = [
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Management Inquiry Notes & HR Approved Leave / Biometric Attendance Register',
    category: 'Inquiry & HR Records',
    date: '2026-04-05',
    kind: 'document',
    issuer: 'HR & Audit Inquiry File — VayuMart Distribution Pvt. Ltd.',
    referenceNo: 'VM-HR-INQ-2026-05',
    isKeyEvidence: true,
    evidenceRationale:
      'Cross-checking this HR Leave Register against EX-01 proves the central twist: Finance Manager Rohan Deshpande was officially on approved annual leave in Goa from 26–31 March 2026 with zero office entry, directly contradicting his inquiry statement and exposing midnight posting JE-904 (29 Mar 00:14) and JE-902 (26 Mar 23:45).',
    summary:
      'Audit Senior’s SA 240 interview notes with key finance personnel and Managing Director, accompanied by the certified HR leave and Chakan office biometric log for 20–31 March 2026.',
    sections: [
      {
        heading: '1. Certified HR Leave & Biometric Office Entry Log (20–31 March 2026)',
        paragraphs: [
          'Rohan Deshpande (Finance Manager): Approved Annual Leave (Out-of-Station, Goa) from Thursday 26 March 2026 through Tuesday 31 March 2026 (Leave ID #HR-LV-2026-118, approved by MD Vikram Bhosale on 12 March 2026). Last Pune HQ biometric punch: 25 March 2026 at 18:12 IST. Zero physical office entries from 26–31 March 2026.',
          'Priya Nair (AP Executive) & Amit Joshi (GL Accountant): Present on weekdays during regular office hours (09:30–18:30 IST). Zero biometric entries on Saturday 21 March, Sunday 22 March, or Sunday 29 March 2026.',
        ],
      },
      {
        heading: '2. SA 240 Inquiry Note — Rohan Deshpande (Finance Manager, 05 Apr 2026)',
        paragraphs: [
          'When asked about unusual March closing journals, Mr. Deshpande stated: "All closing entries were standard accruals entered by Amit and Priya during normal daytime working hours before I left on my Goa holiday on 25 March evening. I had zero ERP access while on leave and have no personal link to any logistics vendor."',
          'Note on Contradiction: EX-01 shows four round-sum entries (JE-895, JE-898, JE-902, JE-904, and JE-909) carrying user ID r.deshpande—including JE-902 (26 Mar 23:45) and JE-904 (Sunday 29 Mar 00:14 IST, ₹45.00 Lakhs) during his approved leave.',
        ],
      },
      {
        heading: '3. SA 240 Inquiry Notes — Junior Accounts Staff (Priya Nair & Amit Joshi)',
        paragraphs: [
          'Priya Nair (AP Executive): Confirmed she processed JE-901 (₹12.50 L to Vega Logistics Hub) and JE-912 (₹16.00 L to Apex Cold Packaging) under urgent WhatsApp and email override instructions from Mr. Deshpande without receiving GRNs or KYC files.',
          'Amit Joshi (GL Accountant): Confirmed he posted JE-906 (₹10.00 L repair-to-CWIP transfer) on Sunday evening from home via Mr. Deshpande’s WhatsApp order because "we needed PBT safely past ₹600 Lakhs before audit closing."',
        ],
      },
      {
        heading: '4. SA 240 Inquiry Note — Managing Director Vikram Bhosale (05 Apr 2026)',
        paragraphs: [
          'MD Bhosale stated he "had not noticed individual year-end entries" and emphasized: "Our Board bonus scheme triggers at ₹600 Lakhs PBT. If anything looks messy, let me privately ask Rohan to clean up the ledgers next week rather than creating drama with the Audit Committee or regulators."',
        ],
      },
    ],
    footerNote:
      'HR Leave Register certified by HR Manager Kavita Patwardhan; Inquiry Notes signed by Audit Senior.',
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'ERP Privileged Access Log & SA 240 Fraud Risk Assessment Memo',
    category: 'IT Audit & Risk Workpaper',
    date: '2026-04-06',
    kind: 'document',
    issuer: 'IT Security Audit & Deshmukh, Kulkarni & Associates Workpaper',
    referenceNo: 'DK-WP-SA240-06',
    isKeyEvidence: true,
    evidenceRationale:
      'Confirms remote VPN authentication under r.deshpande from Goa IP ranges during midnight/leave hours (JE-902, JE-904, JE-909), documents single-user approval-queue bypass on VND-412 and VND-419, and sets out SA 240 presumed risks plus Sec 143(12) reporting rules.',
    summary:
      'IT security extraction of March closing VPN sessions and ERP workflow overrides, paired with the audit team’s SA 240 fraud risk and statutory reporting checklist.',
    sections: [
      {
        heading: '1. ERP Authentication & Workflow Override Extract (21–31 March 2026)',
        paragraphs: [
          'Session #VPN-8812 (User: r.deshpande): Authenticated from Panaji, Goa ISP block on Sunday 29 March 2026 at 00:11 IST to 00:18 IST. Used "Super-Controller Direct Post" role (bypassing dual-checker review) to post JE-904 (₹45.00 Lakhs Dr. Unbilled Distributor Receivables / Cr. Distribution Revenue). Zero matching e-way bills or Chakan warehouse dispatch notes exist in the WMS.',
          'Vendor Master Overrides: User r.deshpande unilaterally enabled VND-412 (23 Mar) and VND-419 (28 Mar, while on leave) using single-sign-off privilege, bypassing Procurement Committee KYC.',
        ],
      },
      {
        heading: '2. SA 240 Fraud Risk Factors & Presumed Risks',
        paragraphs: [
          'Presumed Risks under SA 240: (a) Presumed risk of fraud in revenue recognition (evidenced by unsupported ₹45.00 L JE-904 unbilled revenue and ₹18.00 L JE-909 incentive accrual); (b) Management override of controls (evidenced by Super-Controller direct postings, off-hours/weekend/leave entries, and override of AP/vendor KYC).',
          'Fraud Triangle Assessment: Incentive/Pressure = ₹600.00 L PBT bonus cliff (EX-03); Opportunity = unsegregated Super-Controller ERP role and unchecked weekend/leave posting; Rationalisation = MD/FM willingness to "hit target first and tidy later."',
        ],
      },
      {
        heading: '3. Statutory Reporting Framework Note',
        paragraphs: [
          'Under SA 240, suspected management fraud must be communicated promptly to Those Charged With Governance (Audit Committee / Board Chair Anjali Gokhale)—never delegated back to the suspected Finance Manager.',
          'Under Section 143(12) of the Companies Act, 2013 read with Rule 13, an auditor who has reason to believe an offence of fraud involving an individual amount of ₹1 Crore (₹100.00 Lakhs) or above is being committed by officers/employees must report to the Board/Audit Committee within 2 days seeking reply within 45 days, then file Form ADT-4 with the Central Government within 15 days. Fraud below ₹1 Crore is reported to the Board/Audit Committee within 2 days and disclosed in the Board’s Report (plus CARO 2020 Clause 3(xi)). Note: Here single entry JE-904 is ₹45.00 L (< ₹1 Cr), while the combined orchestrated scheme is ₹143.00 L PBT inflation + ₹28.50 L vendor siphoning = ₹171.50 L (≥ ₹1 Cr).',
        ],
      },
    ],
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Routine Fleet Diesel & Highway Toll Monthly Register (March 2026)',
    category: 'Routine Operations (Clean)',
    date: '2026-04-01',
    kind: 'table',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant routine operating schedule: all 4 cold-chain freight lanes reconcile cleanly to JE-881 (₹14.25 Lakhs), verified against FASTag logs and signed GRNs with zero fraud indicators.',
    summary:
      'Monthly route-wise diesel, reefer fuel, and toll expense reconciliation for Sahyadri Transport Services (VND-108).',
    unitNote: 'Amounts in ₹ Lakhs.',
    columns: [
      { key: 'corridor', label: 'Freight Corridor', type: 'text', align: 'left' },
      { key: 'trips', label: 'Verified Trips', type: 'number', align: 'right' },
      { key: 'costLakhs', label: 'Cost (₹ L)', type: 'currency', align: 'right' },
      { key: 'status', label: 'Vouching Status', type: 'text', align: 'left' },
    ],
    rows: [
      { corridor: 'Pune – Nagpur Cold Chain', trips: 28, costLakhs: 5.40, status: 'Matched to LR & FASTag' },
      { corridor: 'Pune – Nashik Dairy Run', trips: 22, costLakhs: 3.15, status: 'Matched to LR & FASTag' },
      { corridor: 'Chakan – Mumbai Hub', trips: 34, costLakhs: 3.60, status: 'Matched to LR & FASTag' },
      { corridor: 'Nagpur – Amravati Feeder', trips: 16, costLakhs: 2.10, status: 'Matched to LR & FASTag' },
    ],
    footnote: 'Total verified freight = ₹14.25 Lakhs (ties exactly to clean entry JE-881).',
  },
  {
    id: 'ex-08',
    code: 'EX-08',
    title: 'Annual Office Stationery, Printer Toner & Pantry AMC Renewal',
    category: 'Routine Admin (Immaterial)',
    date: '2026-03-20',
    kind: 'document',
    issuer: 'Admin & Facilities Desk — VayuMart Distribution Pvt. Ltd.',
    referenceNo: 'SOS-2026-09',
    isKeyEvidence: false,
    evidenceRationale:
      'Irrelevant distractor: routine ₹0.48 Lakh annual pantry and stationery invoice (below the ₹1.60 Lakh Clearly Trivial Threshold) with proper three-quote approval.',
    summary:
      'Approved annual maintenance and consumables renewal invoice for the Pune corporate office pantry and print room.',
    sections: [
      {
        heading: 'Invoice Summary — Sahyadri Office Supplies (#SOS-2026-09)',
        paragraphs: [
          'Annual printer toner cartridges, A4 paper reams, and coffee-vending machine AMC for FY 2026–27: ₹0.48 Lakhs (inclusive of GST), approved by Admin Officer after 3 competitive quotes. Below Clearly Trivial Threshold (₹1.60 Lakhs) and unrelated to March closing entries.',
        ],
      },
    ],
  },
];
