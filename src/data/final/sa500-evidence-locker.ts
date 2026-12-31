import type { FinalCaseDefinition } from './types';

export const SA500_EVIDENCE_LOCKER_CASE: FinalCaseDefinition = {
  id: 'sa500-evidence-locker',
  clientId: 'ca-final-sa500',
  caseCode: 'FIN-SA500-EL',
  title: 'SA 500 — The Evidence Locker',
  subtitle: 'Reliability Hierarchy, Conflicting External Confirmations & Sufficiency vs. Appropriateness',
  auditType: 'SA 500 — Audit Evidence & Forensic Verification',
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
    clientName: 'Vindhya Tech Ltd.',
    entityProfile: 'Listed Fleet Telemetry & Logistics SaaS Company · Bengaluru · ₹320.00 Cr Revenue',
    roleTitle: 'Engagement Manager (Statutory Audit)',
    reportingPeriod: 'FY 2025–26 (Year Ended 31 March 2026)',
    applicableStandards: [
      'SA 500 (Audit Evidence — ¶6, ¶11, ¶A31)',
      'SA 505 (External Confirmations)',
      'SA 240 (Auditor’s Responsibilities Relating to Fraud)',
      'SA 580 (Written Representations)',
      'SA 705 (Revised) (Modifications to the Opinion)',
      'Ind AS 38 (Intangible Assets)',
      'SA 265 & Companies Act Sec. 143(12)',
    ],
    background: [
      'Vindhya Tech Ltd. provides enterprise fleet-telemetry software and connected IoT analytics from Bengaluru. For FY 2025–26, management reports Revenue of ₹320.00 Cr and Draft Profit Before Tax (PBT) of ₹40.00 Cr. Overall Materiality is fixed at 5% of Draft PBT (₹2.00 Cr), with Performance Materiality at 75% (₹1.50 Cr).',
      'During the year, Vindhya Tech capitalized ₹18.00 Cr under Intangible Software Assets & Capital Work-in-Progress (Note 9). Within that ₹18.00 Cr Software Asset Register, ₹10.00 Cr relates to a focal "Software Development Expenditure" claim comprising an AI route-optimization engine (₹7.50 Cr) and enterprise telemetry node licences (₹2.50 Cr).',
      'Client management handed over a mixed folder of invoices, master contracts, vendor portal printouts, a 42-page software asset listing, and a signed Management Representation Letter—while denying physical or cloud console access to the purported AI servers. Meanwhile, direct third-party confirmations under SA 505 have just arrived in your audit mailbox.',
      'Your audit senior drafted a preliminary workpaper ranking a signed Management Representation above photocopied vendor records and suggested closing the ₹10.00 Cr file based on the 42-page software printout. You must apply SA 500 rigorously across every exhibit, reconcile the ₹18.00 Cr software register, confront management, and write the formal Evidence Conflict Memorandum.',
    ],
    objectives: [
      'Apply the SA 500 ¶A31 reliability hierarchy (Direct Auditor Inspection > Original External Document > Photocopy > Internal Management Representation) to evaluate Vindhya Tech’s custody pack.',
      'Resolve direct contradictions between external third-party confirmations (SA 505) and client-held documents/representations under SA 500 ¶11 and SA 240.',
      'Cross-check invoices, executed contracts, external portal printouts, and direct confirmations across all five software items to isolate every factual discrepancy.',
      'Distinguish Sufficiency (quantity) from Appropriateness (relevance and reliability) under SA 500 ¶6 when evaluating a client-prepared 42-page software list alongside denied server access, and determine the SA 705 opinion impact.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue',
        value: '₹320.00 Cr',
        sublabel: 'FY 2025–26 Unaudited',
      },
      {
        label: 'Draft Profit Before Tax',
        value: '₹40.00 Cr',
        sublabel: 'Pre-adjustment PBT',
      },
      {
        label: 'Overall Materiality (5%)',
        value: '₹2.00 Cr',
        sublabel: 'PM benchmark = 75% of OM',
      },
      {
        label: 'Focal Software Claim',
        value: '₹10.00 Cr',
        sublabel: 'Inside ₹18.00 Cr Software Portfolio',
      },
    ],
    partnerMemo:
      'Engagement Partner R. Venkataraman: "Do not treat Vindhya Tech’s thick folder or a 42-page spreadsheet as proof. Check original custody vs. photocopies, match every line on vendor portal printouts against signed contracts and direct SA 505 confirmations, and remember that no management representation can override an external contradiction."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Accounts Payable Software Invoices & Custody Log (Client Folder)',
      category: 'Client Custody Invoices',
      date: '04 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes document custody & originality under SA 500 ¶A31: SW-01 (₹3.20 Cr), SW-02 (₹2.40 Cr), and SW-05 (₹2.40 Cr) are backed by Original tax invoices, whereas SW-03 (Kaveri Digital ₹7.50 Cr) and SW-04 (MeghCloud ₹2.50 Cr) are supported only by photocopies.',
      summary:
        'Summary of all five vendor invoices supporting the ₹18.00 Cr Intangible Software Assets schedule, noting physical originality, invoice date, GSTIN, and RTGS payment trace.',
      unitNote: 'Amounts in ₹ Crore (capitalized net of eligible GST input tax credit).',
      columns: [
        { key: 'assetId', label: 'Asset ID', type: 'text', filterable: true },
        { key: 'vendor', label: 'Vendor Name', type: 'text', filterable: true },
        { key: 'invoiceRef', label: 'Invoice Ref & Date', type: 'text' },
        { key: 'docForm', label: 'Custody Form', type: 'text', filterable: true },
        { key: 'billedUnits', label: 'Billed Scope / Units', type: 'text' },
        { key: 'amountCr', label: 'Booked (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          assetId: 'SW-01',
          vendor: 'IndusSoft Solutions Pvt. Ltd.',
          invoiceRef: 'IS/25-26/418 (14 Jul 2025)',
          docForm: 'Original Tax Invoice',
          billedUnits: '400 ERP Telemetry Seats @ ₹0.80 L',
          amountCr: 3.2,
        },
        {
          assetId: 'SW-02',
          vendor: 'Deccan CloudVault Services',
          invoiceRef: 'DCV/25-26/01–12 (Monthly)',
          docForm: 'Original Tax Invoices (12)',
          billedUnits: '12 Months Managed Cluster @ ₹0.20 Cr',
          amountCr: 2.4,
        },
        {
          assetId: 'SW-03',
          vendor: 'Kaveri Digital Infotech LLP',
          invoiceRef: 'KDI/25-26/904 (12 Mar 2026)',
          docForm: 'Photocopy ("Original misfiled")',
          billedUnits: 'AI Route-Optimization Engine (Air-Gapped)',
          amountCr: 7.5,
        },
        {
          assetId: 'SW-04',
          vendor: 'MeghCloud Labs Pvt. Ltd.',
          invoiceRef: 'MCL/25-26/1142 (18 Jan 2026)',
          docForm: 'Photocopy (Duplicate scan)',
          billedUnits: '250 Enterprise Node Licences @ ₹1.00 L',
          amountCr: 2.5,
        },
        {
          assetId: 'SW-05',
          vendor: 'Aether Analytics India Pvt. Ltd.',
          invoiceRef: 'AAI/25-26/093 (05 Nov 2025)',
          docForm: 'Original Tax Invoice',
          billedUnits: '120 BI Telemetry Connectors @ ₹2.00 L',
          amountCr: 2.4,
        },
      ],
      footnote:
        'Total Capitalized Software Invoices = ₹18.00 Cr. Focal ₹10.00 Cr "Software Development Claim" consists of SW-03 (₹7.50 Cr) + SW-04 (₹2.50 Cr). Bank UTR UTIBH26071884210 shows ₹7.50 Cr remitted on 16 Mar 2026 against SW-03 (beneficiary name masked on internal payment voucher).',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Executed Software Contracts & Purchase Order Binder',
      category: 'Contractual Agreements',
      date: '05 April 2026',
      kind: 'document',
      issuer: 'Legal & Procurement Department, Vindhya Tech Ltd.',
      referenceNo: 'VTL-LEGAL-SW-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial contract cross-check: Contract 4 (MCL-ENT-2025-11) explicitly caps MeghCloud Labs at 50 Enterprise Node Licences (₹0.50 Cr) requiring a signed Addendum-B for any expansion—proving EX-03 and EX-01’s 250-node / ₹2.50 Cr figures violate the executed contract, while Contract 3 (KDI-MSA-2025-09) lacks a genuine vendor counter-signature.',
      summary:
        'Abstract of the five underlying master software agreements held in Vindhya Tech’s legal binder, specifying contracted licence quantities, pricing, and authorization signatures.',
      sections: [
        {
          heading: 'Contract 1 & 2 — IndusSoft (MSA-IS-2025-01) & Deccan CloudVault (MSA-DCV-2025-04)',
          paragraphs: [
            'MSA-IS-2025-01 (Original Counter-Signed, 02 Jul 2025): IndusSoft grants Vindhya Tech 400 perpetual ERP Telemetry Seats at ₹80,000 per seat (Total Contract Value: ₹3.20 Cr). Both parties executed wet-ink signatures; GSTR-2B matched.',
            'MSA-DCV-2025-04 (Original Counter-Signed, 01 Apr 2025): Deccan CloudVault provides BLR-PROD-01 dedicated hosting at ₹0.20 Cr/month (Annual Value: ₹2.40 Cr). Clean bank & GSTR-2B reconciliation.',
          ],
        },
        {
          heading: 'Contract 3 — Kaveri Digital Infotech LLP (KDI-MSA-2025-09)',
          paragraphs: [
            'Document Status: Unbound photocopy placed in binder; original stated to be with Managing Director’s office.',
            'Purported Terms: Development of "Custom AI Route-Optimization Engine" deployed on an external air-gapped enclave for ₹7.50 Cr. Vendor signature block contains a pixelated stamp with no named authorized signatory or board resolution reference.',
          ],
        },
        {
          heading: 'Contract 4 — MeghCloud Labs Pvt. Ltd. (MCL-ENT-2025-11)',
          paragraphs: [
            'Document Status: Original Counter-Signed Master Licence Agreement dated 10 January 2026.',
            'Clause 3.1 (Licensed Capacity & Cap): "MeghCloud grants Customer a fixed Tier-1 Enterprise Bundle of 50 (Fifty) Enterprise Node Licences at ₹1.00 Lakh per node, for a total fixed consideration of ₹0.50 Cr (Rupees Fifty Lakhs only). Provisioning beyond 50 nodes is strictly disabled unless preceded by a bilaterally executed Addendum-B and corresponding Purchase Order."',
            'Procurement Binder Note: No Addendum-B or supplementary Purchase Order exists in Vindhya Tech’s legal or procurement registers as of 31 March 2026.',
          ],
        },
        {
          heading: 'Contract 5 — Aether Analytics India Pvt. Ltd. (AAI-2025-03)',
          paragraphs: [
            'MSA AAI-2025-03 (Original Counter-Signed, 20 Oct 2025): 120 BI Telemetry Connectors at ₹2.00 Lakhs per connector (Total Contract Value: ₹2.40 Cr).',
          ],
        },
      ],
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Vendor Licence Portal Printouts (Submitted by Client IT Desk)',
      category: 'External Portal Printouts (Client-Provided)',
      date: '06 April 2026',
      kind: 'document',
      issuer: 'Submitted via Client IT Director (Arvind Rao) — PDF Exports',
      referenceNo: 'IT-PORTAL-PACK-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the Hidden Twist when cross-checked against EX-02 and EX-04: Printout C (MeghCloud portal PDF handed over by client IT) displays "250 Enterprise Nodes / ₹2.50 Cr" in the top summary box, yet its unmodified portal audit metadata still retains "Issued Node Serial Range: MCL-ND-001 to MCL-ND-050" and Verification Token "MCL-PRT-050-8841"—matching EX-02 (₹0.50 Cr) and EX-04 (50 nodes / ₹0.50 Cr) and proving the external portal printout was altered.',
      summary:
        'Printed PDF exports of vendor licensing dashboards supplied by Vindhya Tech’s IT Desk for IndusSoft, Deccan CloudVault, and MeghCloud Labs.',
      sections: [
        {
          heading: 'Printout A — IndusSoft Partner Portal (portal.indussoft.in)',
          paragraphs: [
            'Account: VINDHYA-400 | Contract: MSA-IS-2025-01 | Active Licences: 400 Seats | Serial Block: IS-001 to IS-400 | Contracted Value: ₹3.20 Cr | Portal Verification Token: IS-PRT-400-2026 | Timestamp: 2026-03-28T09:42:11Z.',
          ],
        },
        {
          heading: 'Printout B — Deccan CloudVault Console (console.deccancloud.in)',
          paragraphs: [
            'Tenant: Vindhya Tech Ltd. (BLR-PROD-01) | SLA Uptime: 99.96% | Active Billing Months: Apr 2025 – Mar 2026 (12 cycles × ₹0.20 Cr = ₹2.40 Cr) | Timestamp: 2026-03-31T18:05:00Z.',
          ],
        },
        {
          heading: 'Printout C — MeghCloud Enterprise Licensing Portal (portal.meghcloud.io)',
          paragraphs: [
            'Summary Header: Account: Vindhya Tech Ltd. | Contract Ref: MCL-ENT-2025-11 | Active Licences: 250 Enterprise Nodes | Total Licence Value: ₹2.50 Cr | Subscription Status: ACTIVE.',
            'Portal Audit Footer & Key Block: Issued Node Serial Range: MCL-ND-001 to MCL-ND-050 | Unit Rate: ₹1.00 Lakh/node | Portal Verification Token: MCL-PRT-050-8841 | Timestamp: 2026-03-28T11:14:09Z.',
          ],
        },
      ],
      footerNote:
        'Client IT Note: "Kaveri Digital Infotech LLP operates an air-gapped custom build and therefore has no public vendor licence portal printout."',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Direct External Third-Party Confirmations (SA 505 Audit Mail Log)',
      category: 'Independent External Confirmations',
      date: '10 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Highest external documentary confirmation evidence under SA 500 ¶11 & SA 505: (1) Kaveri Digital confirms ₹0.00 Cr business (proving SW-03 ₹7.50 Cr is fictitious); (2) MeghCloud confirms strictly 50 nodes (MCL-ND-001 to 050, Token MCL-PRT-050-8841) and ₹0.50 Cr billed/paid (exposing EX-03 Printout C & EX-01 SW-04 ₹2.00 Cr alteration); and (3) IndusSoft (₹3.20 Cr), Deccan (₹2.40 Cr), and Aether (₹2.40 Cr) reconcile 100% cleanly.',
      summary:
        'Direct confirmation responses received at confirmations@shah-mehta-audit.in under auditor control from the statutory counterparties.',
      unitNote: 'Confirmed FY 2025–26 billing amounts in ₹ Crore.',
      columns: [
        { key: 'assetId', label: 'Ref', type: 'text', filterable: true },
        { key: 'vendor', label: 'Confirming Counterparty & Domain', type: 'text' },
        { key: 'confirmedAmt', label: 'Confirmed (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'varianceCr', label: 'vs. Books (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'confirmationText', label: 'Direct Counterparty Confirmation Statement', type: 'text' },
      ],
      rows: [
        {
          assetId: 'SW-01',
          vendor: 'IndusSoft Solutions (ar@indussoft.in)',
          confirmedAmt: 3.2,
          varianceCr: 0.0,
          confirmationText:
            'Confirmed: MSA-IS-2025-01 active; 400 seats (IS-001 to IS-400) billed on IS/25-26/418 for ₹3.20 Cr and paid.',
        },
        {
          assetId: 'SW-02',
          vendor: 'Deccan CloudVault (billing@deccancloud.in)',
          confirmedAmt: 2.4,
          varianceCr: 0.0,
          confirmationText:
            'Confirmed: BLR-PROD-01 active Apr 2025–Mar 2026; 12 monthly invoices totaling ₹2.40 Cr billed and settled.',
        },
        {
          assetId: 'SW-03',
          vendor: 'Kaveri Digital Infotech LLP (finance@kaveridigital.in)',
          confirmedAmt: 0.0,
          varianceCr: 7.5,
          confirmationText:
            'Direct reply from Finance Controller R. Nair: "We have NOT done any business with Vindhya Tech Ltd. this year, never signed KDI-MSA-2025-09, and never issued Invoice #KDI/25-26/904 for ₹7.50 Cr."',
        },
        {
          assetId: 'SW-04',
          vendor: 'MeghCloud Labs (licensing@meghcloud.io)',
          confirmedAmt: 0.5,
          varianceCr: 2.0,
          confirmationText:
            'Direct reply from Licensing Controller: "Vindhya Tech holds strictly 50 Enterprise Node Licences under MCL-ENT-2025-11 (Serials MCL-ND-001 to MCL-ND-050; Portal Token MCL-PRT-050-8841), billed on MCL/25-26/1142 for ₹0.50 Cr and paid 24 Jan 2026. No 250-node upgrade or Addendum-B exists."',
        },
        {
          assetId: 'SW-05',
          vendor: 'Aether Analytics (accounts@aetheranalytics.in)',
          confirmedAmt: 2.4,
          varianceCr: 0.0,
          confirmationText:
            'Confirmed: AAI-2025-03 active; 120 BI connectors billed on AAI/25-26/093 for ₹2.40 Cr and settled.',
        },
      ],
      footnote:
        'Total Externally Confirmed Software Assets = ₹8.50 Cr vs. ₹18.00 Cr recorded on Vindhya Tech’s books (Total Unreconciled Variance = ₹9.50 Cr).',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Client Software Asset Register (42-Page Summary) & Management Emails',
      category: 'Client List, Server Refusal & Mgmt Rep',
      date: '11 April 2026',
      kind: 'email',
      subject: 'RE: FY 2025-26 Software Capitalization (₹10 Cr) — Server Access & Signed Representation',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) Client IT & CFO’s refusal to permit direct inspection of the purported AI servers while offering a 42-page Software Asset Register (testing Sufficiency vs. Appropriateness under SA 500 ¶6), (2) Management’s signed Written Representation claiming Kaveri Digital "is mistaken", and (3) Audit Senior’s flawed SA 500 ¶A31 ranking draft.',
      summary:
        'Internal Software Asset List extract (reconciling to ₹18.00 Cr Note 9) alongside emails from CFO Meenakshi Kulkarni, IT Director Arvind Rao, and the Audit Senior.',
      thread: [
        {
          id: 'msg-1',
          from: 'Arvind Rao <arvind.rao@vindhyaautomation.in> (IT Director, Vindhya Tech)',
          to: 'Audit Manager <manager@shah-mehta.in>',
          cc: 'Meenakshi Kulkarni <cfo@vindhya.tech>',
          timestamp: '11 Apr 2026, 10:20 IST',
          body: [
            'Dear Audit Manager,',
            'Regarding your request to inspect our production servers hosting the Kaveri Digital AI Route-Optimization Engine (₹7.50 Cr) and MeghCloud cluster: our security protocol strictly prohibits external auditors from inspecting the physical or cloud server environment because it is hosted in a secure air-gapped enclave.',
            'However, attached is our 42-page Client-Prepared Software Asset Register listing module names, developer hours (18,400 hrs), and lines of code (48,000 LOC) totaling the exact ₹18.00 Cr in Note 9 (IndusSoft ₹3.20 Cr, Deccan ₹2.40 Cr, Kaveri Digital ₹7.50 Cr, MeghCloud 250 nodes ₹2.50 Cr, Aether ₹2.40 Cr). Forty-two pages of granular schedules should be more than sufficient evidence.',
          ],
          attachmentLabel: 'VTL_Software_Asset_Register_42pg.xlsx (Total: ₹18.00 Cr)',
        },
        {
          id: 'msg-2',
          from: 'Meenakshi Kulkarni <cfo@vindhya.tech> (CFO, Vindhya Tech)',
          to: 'Audit Manager <manager@shah-mehta.in>',
          timestamp: '11 Apr 2026, 14:10 IST',
          body: [
            'Hi Manager,',
            'I saw Kaveri Digital’s strange confirmation claiming zero business. Their billing controller is obviously mistaken due to a legacy ERP migration on their side. We have attached a signed Written Management Representation confirming that the ₹7.50 Cr Kaveri Digital software asset and ₹2.50 Cr MeghCloud portal printout (₹10.00 Cr total) are 100% genuine.',
            'Please close the ₹10.00 Cr audit point without further vendor or bank tracing, as our Board meets tomorrow.',
          ],
          attachmentLabel: 'Signed_Management_Representation_SW10Cr.pdf',
        },
        {
          id: 'msg-3',
          from: 'Audit Senior <senior@shah-mehta.in>',
          to: 'Audit Manager <manager@shah-mehta.in>',
          timestamp: '11 Apr 2026, 16:00 IST',
          body: [
            'Hi Manager — Quick note on our SA 500 ¶A31 evidence hierarchy memo: I tentatively ranked the client’s signed Management Representation ABOVE the photocopied invoice/contract because the CFO signed it on company letterhead under SA 580, and I noted that the 42-page Software Asset Register might satisfy SA 500 sufficiency. Please review before we finalize.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Bengaluru HQ Office Lease & DG Set Maintenance Register (FY 2025–26)',
      category: 'Facilities Administration (Routine)',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Routine corporate office rent and generator maintenance totaling ₹0.60 Cr reconciles cleanly to registered lease deeds and bank debits with zero bearing on SA 500 software asset verification.',
      summary:
        'Annual summary of monthly Bengaluru office facility maintenance and diesel generator AMC bills.',
      unitNote: 'Amounts in ₹ Crore.',
      columns: [
        { key: 'quarter', label: 'Quarter', type: 'text' },
        { key: 'vendor', label: 'Facility Contractor', type: 'text' },
        { key: 'expenseCr', label: 'Spend (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Vouching Status', type: 'text' },
      ],
      rows: [
        { quarter: 'Q1 (Apr–Jun 2025)', vendor: 'Brigade Facility Care Ltd.', expenseCr: 0.15, status: 'Reconciled' },
        { quarter: 'Q2 (Jul–Sep 2025)', vendor: 'Brigade Facility Care Ltd.', expenseCr: 0.15, status: 'Reconciled' },
        { quarter: 'Q3 (Oct–Dec 2025)', vendor: 'Brigade Facility Care Ltd.', expenseCr: 0.15, status: 'Reconciled' },
        { quarter: 'Q4 (Jan–Mar 2026)', vendor: 'Brigade Facility Care Ltd.', expenseCr: 0.15, status: 'Reconciled' },
      ],
      footnote: 'Total Annual Facility Spend = ₹0.60 Cr (3 × ₹0.05 Cr/quarter × 4 = ₹0.60 Cr). Zero exceptions.',
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'ISO/IEC 27001:2022 Corporate LAN Security Surveillance Certificate',
      category: 'Information Security Compliance (Routine)',
      date: '19 February 2026',
      kind: 'document',
      issuer: 'BSI Assurance India Pvt. Ltd.',
      referenceNo: 'ISO27001-BLR-2026-19',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. ISO/IEC 27001 surveillance covers corporate office LAN access controls (explicitly excluding software asset existence and external development enclaves) and provides no SA 500 evidence for capitalized software.',
      summary:
        'Routine ISO/IEC 27001 surveillance certificate for Vindhya Tech’s Bengaluru office local area network.',
      sections: [
        {
          heading: 'Certification Scope & Surveillance Finding',
          paragraphs: [
            'Surveillance inspection covered physical badge access, firewall patching, and HR endpoint encryption on Vindhya Tech’s Bengaluru corporate office LAN. Scope excludes external third-party software development enclaves and financial reporting assertions.',
            'Status: Certificate renewed through 18 February 2027 with zero major non-conformities.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-pm',
      stage: 'risk-materiality',
      title: 'Performance Materiality Benchmark (SA 320)',
      prompt:
        'Vindhya Tech Ltd. reports Draft PBT of ₹40.00 Cr. Overall Materiality is 5% of Draft PBT, and Performance Materiality is set at 75% of Overall Materiality. Compute Performance Materiality (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 1.50).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 1.5,
      tolerance: 0.05,
      weight: 1.0,
      referenceExhibitIds: ['ex-01', 'ex-05'],
      solutionSteps:
        'Draft PBT = ₹40.00 Cr.\nOverall Materiality = 5% × ₹40.00 Cr = ₹2.00 Cr.\nPerformance Materiality = 75% × ₹2.00 Cr = ₹1.50 Cr.',
    },
    {
      id: 'calc-confirmed-valid',
      stage: 'testing',
      title: 'Externally Confirmed Valid Software Portfolio (EX-01 to EX-04)',
      prompt:
        'Cross-check all five capitalized software items (₹18.00 Cr total in EX-01 & EX-05) against executed contracts (EX-02), portal metadata (EX-03), and direct external confirmations (EX-04). Compute the TOTAL valid, externally confirmed software expenditure (in ₹ Crore).',
      formatHint: 'Enter figure in ₹ Crore up to 2 decimal places (e.g., 8.50).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 8.5,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Validate each item in Note 9 (₹18.00 Cr booked):\n' +
        '• SW-01 IndusSoft (Original invoice + MSA + 400-seat portal + Direct Confirmation): ₹3.20 Cr VALID.\n' +
        '• SW-02 Deccan CloudVault (Original invoices + MSA + Console + Direct Confirmation): ₹2.40 Cr VALID.\n' +
        '• SW-03 Kaveri Digital (Booked ₹7.50 Cr): Direct Confirmation = ₹0.00 Cr (fictitious).\n' +
        '• SW-04 MeghCloud (Booked ₹2.50 Cr): Signed Contract MCL-ENT-2025-11 & Direct Confirmation & EX-03 token MCL-PRT-050-8841 prove only 50 nodes = ₹0.50 Cr VALID.\n' +
        '• SW-05 Aether Analytics (Original invoice + MSA + Direct Confirmation): ₹2.40 Cr VALID.\n' +
        'Total Externally Confirmed Valid Software = 3.20 + 2.40 + 0.00 + 0.50 + 2.40 = ₹8.50 Cr.',
    },
    {
      id: 'calc-overstatement',
      stage: 'testing',
      title: 'Total Overstatement Within the ₹10.00 Cr Software Development Claim',
      prompt:
        'Quantify the TOTAL Rupee overstatement (in ₹ Crore) within Vindhya Tech’s ₹10.00 Cr Software Development Claim (SW-03 + SW-04) combining both the fictitious Kaveri Digital claim and the MeghCloud node-count discrepancy.',
      formatHint: 'Enter overstatement in ₹ Crore up to 2 decimal places (e.g., 9.50).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 9.5,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Focal ₹10.00 Cr Software Development Claim = SW-03 (₹7.50 Cr) + SW-04 (₹2.50 Cr).\n' +
        '• SW-03 Kaveri Digital: ₹7.50 Cr booked vs. ₹0.00 Cr externally confirmed = ₹7.50 Cr overstatement.\n' +
        '• SW-04 MeghCloud Labs: ₹2.50 Cr booked (altered 250-node printout/copy) vs. ₹0.50 Cr contracted & confirmed (50 nodes) = ₹2.00 Cr overstatement.\n' +
        'Total Overstatement = ₹7.50 Cr + ₹2.00 Cr = ₹9.50 Cr (4.75× Overall Materiality of ₹2.00 Cr; or ₹18.00 Cr − ₹8.50 Cr = ₹9.50 Cr).',
    },
    {
      id: 'calc-adjusted-pbt',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax After Derecognizing Unsubstantiated Software Assets',
      prompt:
        'Starting from Draft Profit Before Tax (₹40.00 Cr), compute Vindhya Tech’s Adjusted Profit Before Tax (in ₹ Crore) after writing off the total unsubstantiated/fictitious capitalized software overstatement.',
      formatHint: 'Enter Adjusted PBT in ₹ Crore up to 2 decimal places (e.g., 30.50).',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 30.5,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-04', 'ex-05'],
      solutionSteps:
        'Draft Profit Before Tax = ₹40.00 Cr.\n' +
        'Less: Derecognition / write-off of unsubstantiated & falsified capitalized software claims (₹7.50 Cr SW-03 + ₹2.00 Cr SW-04 = ₹9.50 Cr).\n' +
        'Adjusted Profit Before Tax = ₹40.00 Cr − ₹9.50 Cr = ₹30.50 Cr.',
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Select software asset items and evidence artifacts across EX-01 through EX-05 to compare custody form, contract caps, portal serials, and direct confirmations, complete the calculations, and document Condition, Criteria, and Effect.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-sw01',
        referenceCode: 'SW-01 (IndusSoft)',
        area: 'Original Invoice & Portal Tie-Out',
        description: 'IndusSoft Solutions (IS/25-26/418) — 400 ERP Telemetry Seats',
        recordedAmountLabel: '₹3.20 Cr (Original)',
        vouchingResult:
          'Inspected Original Tax Invoice IS/25-26/418, bilaterally signed MSA-IS-2025-01 (400 seats @ ₹0.80 L), Portal Printout A (Serials IS-001 to IS-400, Token IS-PRT-400-2026), and Direct SA 505 Confirmation (₹3.20 Cr). All four sources reconcile cleanly. Zero exception.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-sw02-05',
        referenceCode: 'SW-02 & SW-05',
        area: 'Hosting & BI Connectors',
        description: 'Deccan CloudVault (₹2.40 Cr) & Aether Analytics (₹2.40 Cr)',
        recordedAmountLabel: '₹4.80 Cr (Originals)',
        vouchingResult:
          'Inspected 12 Original monthly tax invoices for Deccan CloudVault and Original invoice AAI/25-26/093 for Aether Analytics, matched to signed MSAs in EX-02, console logs in EX-03, and Direct SA 505 Confirmations totaling ₹4.80 Cr in EX-04. Zero exception.',
        linkedExhibitId: 'ex-04',
        hasException: false,
      },
      {
        id: 'smp-sw03-conflict',
        referenceCode: 'SW-03 (Kaveri Digital)',
        area: 'Conflicting Evidence & Fraud Check',
        description: 'Kaveri Digital Infotech LLP — Photocopy Invoice vs. Direct Confirmation',
        recordedAmountLabel: '₹7.50 Cr (Photocopy)',
        vouchingResult:
          'Client custody folder contains only a photocopy of Invoice KDI/25-26/904 and an unbound photocopy of Contract KDI-MSA-2025-09 bearing a pixelated vendor stamp, paired with a signed Management Representation claiming Kaveri is mistaken. Direct SA 505 confirmation from Kaveri Digital Finance Controller R. Nair (EX-04) confirms ₹0.00 Cr billing and ZERO contract. Note: ₹7.50 Cr RTGS UTR UTIBH26071884210 left Vindhya’s bank with masked beneficiary.',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-sw04-portal',
        referenceCode: 'SW-04 (MeghCloud)',
        area: 'Cross-Exhibit Contract & Portal Audit',
        description: 'MeghCloud Labs — Invoice Copy, MSA MCL-ENT-2025-11, Portal PDF & Confirmation',
        recordedAmountLabel: '₹2.50 Cr (250 Nodes)',
        vouchingResult:
          'Cross-checked four exhibits: (1) EX-01 has a photocopy invoice for 250 nodes (₹2.50 Cr); (2) EX-02 Original signed Contract MCL-ENT-2025-11 Clause 3.1 strictly caps licences at 50 nodes (₹0.50 Cr) requiring Addendum-B (none exists); (3) EX-03 Printout C summary header reads "250 Enterprise Nodes / ₹2.50 Cr", whereas its footer still reads "Serial Range: MCL-ND-001 to MCL-ND-050" and Token "MCL-PRT-050-8841"; and (4) EX-04 Direct Confirmation from MeghCloud confirms strictly 50 nodes and ₹0.50 Cr billed/paid.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-sw03-list',
        referenceCode: 'EX-05 (42-Pg List)',
        area: 'Sufficiency vs. Appropriateness',
        description: 'Denied Air-Gapped Server Access & Client-Prepared 42-Page Software Register',
        recordedAmountLabel: '18,400 hrs / 48k LOC',
        vouchingResult:
          'Client IT & CFO refused direct inspection of physical/cloud servers hosting the purported AI engine ("secure air-gapped enclave") and offered a 42-page client-prepared spreadsheet listing module hours and LOC instead. Spreadsheet is purely internal client-generated data and provides zero independent proof of software existence.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-conflict-kaveri',
        title: 'Finding 1 — Reliability Hierarchy & Kaveri Digital Confirmation Conflict (₹7.50 Cr)',
        prompt:
          'Document the Condition (photocopies + mgmt rep vs. EX-04 direct confirmation), Criteria (SA 500 ¶11, ¶A31, SA 505 & SA 240), and Effect (₹7.50 Cr fraud/unsubstantiated asset & bank UTR investigation).',
        conditionPlaceholder:
          'Contrast SW-03 photocopy invoice/contract and CFO representation with EX-04 Kaveri Digital confirmation (₹0.00 Cr)...',
        criteriaPlaceholder:
          'Cite SA 500 ¶A31 reliability hierarchy, SA 500 ¶11 (contradictory evidence), SA 505, and SA 240...',
        effectPlaceholder:
          'State why external confirmation prevails, require UTR UTIBH26071884210 beneficiary trace, and quantify ₹7.50 Cr asset overstatement...',
        modelCondition:
          'SW-03 (₹7.50 Cr AI Route-Optimization Engine) is supported only by a photocopied invoice (KDI/25-26/904), an unbound photocopied contract with a pasted stamp, and a CFO Written Representation claiming the vendor made an ERP error (EX-01, EX-02, EX-05). However, direct SA 505 external confirmation from Kaveri Digital Infotech LLP’s Finance Controller (EX-04) explicitly confirms ₹0.00 Cr business and denies issuing the invoice or signing the contract, despite ₹7.50 Cr leaving Vindhya’s bank via UTR UTIBH26071884210.',
        modelCriteria:
          'Under SA 500 ¶A31, direct external confirmations rank far above photocopies and internal management representations (the least reliable source). Under SA 500 ¶11, when external evidence contradicts client records, the auditor must modify/expand audit procedures to resolve the inconsistency and evaluate fraud risk under SA 240.',
        modelEffect:
          'Software Assets and Draft PBT are overstated by at least ₹7.50 Cr (3.75× Overall Materiality). Suspicious outflow UTR UTIBH26071884210 raises acute SA 240 fund-siphoning risk requiring independent bank beneficiary verification and Audit Committee escalation.',
      },
      {
        id: 'fnd-altered-portal',
        title: 'Finding 2 — Hidden Twist: Altered MeghCloud External Portal Printout (₹2.00 Cr)',
        prompt:
          'Document the cross-exhibit discovery across EX-01, EX-02, EX-03, and EX-04 exposing the MeghCloud node-count alteration.',
        conditionPlaceholder:
          'Contrast EX-03 Printout C header (250 nodes / ₹2.50 Cr) vs. its footer (MCL-ND-001..050, Token MCL-PRT-050-8841), EX-02 Contract 4, and EX-04...',
        criteriaPlaceholder:
          'Cite SA 500 ¶A31 (direct external confirmation vs. client-handled portal PDF/photocopy) and SA 240 (document falsification)...',
        effectPlaceholder:
          'Quantify the ₹2.00 Cr overstatement (₹2.50 Cr booked vs. ₹0.50 Cr valid) and governance impact...',
        modelCondition:
          'Although Client IT supplied an external-looking MeghCloud Portal Printout (EX-03 Printout C) and photocopied invoice (EX-01) showing "250 Enterprise Nodes / ₹2.50 Cr", cross-checking EX-03’s unmodified audit footer (Serial Range MCL-ND-001 to MCL-ND-050; Token MCL-PRT-050-8841) against Original signed Contract MCL-ENT-2025-11 (EX-02: capped at 50 nodes = ₹0.50 Cr, zero Addendum-B) and MeghCloud’s Direct SA 505 Confirmation (EX-04: strictly 50 nodes / ₹0.50 Cr) proves the external portal printout and invoice copy were altered.',
        modelCriteria:
          'Under SA 500 ¶A31 and ¶11, documents obtained via client custody (even if formatted as external portal screenshots or photocopies) are susceptible to alteration and yield to direct external confirmation obtained under auditor control (SA 505). Intentional document alteration is a direct SA 240 fraud indicator.',
        modelEffect:
          'SW-04 is overstated by ₹2.00 Cr (₹2.50 Cr booked vs. ₹0.50 Cr valid = 100% of Overall Materiality). Combined with SW-03 (₹7.50 Cr), total software asset overstatement equals ₹9.50 Cr, reducing Adjusted PBT from ₹40.00 Cr to ₹30.50 Cr.',
      },
      {
        id: 'fnd-sufficiency-scope',
        title: 'Finding 3 — Sufficiency vs. Appropriateness Trap & SA 705 Scope Impact',
        prompt:
          'Document why the 42-page Software Asset Register cannot cure denied server access under SA 500 ¶6 and specify alternative procedures and SA 705 consequences.',
        conditionPlaceholder:
          'Contrast client’s refusal of server inspection with their 42-page Software Asset Register (18,400 hrs / 48,000 LOC)...',
        criteriaPlaceholder:
          'Cite SA 500 ¶6 & ¶A4–A5 (Sufficiency = quantity vs. Appropriateness = quality/relevance/reliability), SA 580, and SA 705 (Revised)...',
        effectPlaceholder:
          'Specify mandatory alternative procedures and Qualified/Adverse/Disclaimer consequences under SA 705...',
        modelCondition:
          'Client IT and CFO refused direct inspection of the purported AI servers ("secure air-gapped enclave") and offered a 42-page Software Asset Register (EX-05) alongside a signed Written Representation.',
        modelCriteria:
          'Under SA 500 ¶6 & ¶A4–A5, audit evidence must be BOTH Sufficient (quantity) and Appropriate (quality—relevant and reliable). A higher quantity of internally generated pages (42 pages) cannot compensate for poor quality/lack of independence for the Existence assertion, and SA 580 representations cannot replace corroborative evidence.',
        modelEffect:
          'The 42-page list must be rejected. Auditor must enforce alternative substantive procedures (direct cloud/enclave inspection, Git commit logs, independent bank UTR beneficiary confirmation, GSTR-2B reconciliation) or, given client-imposed scope restrictions and ₹9.50 Cr (4.75× OM) confirmed/falsified misstatements, issue a Modified Opinion (Qualified/Adverse/Disclaimer as applicable under SA 705 (Revised)).',
      },
    ],
  },

  decisions: [
    {
      id: 'dec-hierarchy',
      stage: 'risk-materiality',
      title: 'SA 500 ¶A31 Reliability Hierarchy Audit Review',
      context:
        'Your audit senior (EX-05) drafted a workpaper ranking Vindhya Tech’s signed Management Representation ABOVE photocopied vendor invoices/contracts, arguing that a signed director letter carries formal legal weight under SA 580.',
      prompt:
        'Which evidence reliability ranking from MOST RELIABLE (Rank 1) to LEAST RELIABLE (Rank 4) strictly complies with SA 500 ¶A31?',
      options: [
        {
          id: 'opt-correct-rank',
          text: '1. Auditor’s direct inspection of production servers/logs → 2. Original external vendor tax invoice → 3. Photocopy of vendor invoice/contract → 4. Written management representation.',
        },
        {
          id: 'opt-senior-rank',
          text: '1. Auditor’s direct inspection of servers → 2. Original external vendor invoice → 3. Written management representation (signed letterhead) → 4. Photocopy of vendor invoice.',
        },
        {
          id: 'opt-original-first',
          text: '1. Original external vendor tax invoice → 2. Auditor’s direct inspection of production servers → 3. Photocopy of vendor invoice → 4. Written management representation.',
        },
        {
          id: 'opt-mgmt-second',
          text: '1. Auditor’s direct inspection of servers → 2. Written management representation → 3. Original external vendor invoice → 4. Photocopy of vendor invoice.',
        },
      ],
      correctOptionId: 'opt-correct-rank',
      relevantExhibitIds: ['ex-01', 'ex-05'],
      weight: 1.0,
      standardReference: 'SA 500 ¶A31 & SA 580',
      debriefExplanation:
        'Under **SA 500 ¶A31**, four foundational generalizations govern audit evidence reliability: (1) evidence obtained **directly by the auditor** (direct inspection of servers/deployments) is more reliable than indirect evidence; (2) **external documentary evidence** (original vendor invoice) is more reliable than internal evidence; (3) **original documents** are more reliable than **photocopies/scans** (which are easily altered, as seen in EX-01/EX-03); and (4) **written management representations** are internal client assertions—the least reliable source and never a substitute for audit evidence (SA 580).',
    },
    {
      id: 'dec-conflict',
      stage: 'testing',
      title: 'Resolving Contradictory Evidence — Kaveri Digital (SA 500 ¶11 & SA 240)',
      context:
        'Direct SA 505 confirmation from Kaveri Digital’s Finance Controller (EX-04) states ₹0.00 Cr business with Vindhya Tech, contradicting client’s photocopied invoice/contract (₹7.50 Cr) and the CFO’s signed Management Representation claiming "Kaveri is mistaken due to an ERP migration" (EX-05).',
      prompt:
        'What is the mandatory audit action under SA 500 ¶11, SA 505, and SA 240?',
      options: [
        {
          id: 'opt-ext-prevails',
          text: 'Direct SA 505 reply outweighs photocopies/MRL; hold SW-03, trace UTR UTIBH26071884210 & GSTR-2B, and escalate fraud (SA 240).',
        },
        {
          id: 'opt-internal-prevails',
          text: 'Accept the photocopied invoice and signed Management Representation because UTR UTIBH26071884210 proves ₹7.50 Cr cash left Vindhya Tech’s bank account, making Kaveri’s Finance Controller likely mistaken.',
        },
        {
          id: 'opt-average-conflict',
          text: 'Treat the conflict as an unresolved valuation estimate dispute and recognize 50% (₹3.75 Cr) of SW-03 as a contingent software asset while disclosing the discrepancy in Note 9.',
        },
        {
          id: 'opt-verbal-call',
          text: 'Ask Vindhya Tech’s CFO to obtain a new PDF confirmation directly from her vendor contact and forward it to the audit team to replace EX-04.',
        },
      ],
      correctOptionId: 'opt-ext-prevails',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 500 ¶11, SA 505 ¶10–11 & SA 240',
      debriefExplanation:
        'Under **SA 500 ¶11**, when audit evidence from one source is inconsistent with that from another, the auditor MUST determine what modifications or additions to audit procedures are necessary and consider the effect on other audit aspects—especially fraud risk (**SA 240**). An independent direct **SA 505** confirmation far outweighs photocopies and internal representations. Routing ₹7.50 Cr cash out via `UTR UTIBH26071884210` without any genuine vendor contract signals potential fund diversion / shell-account siphoning requiring independent bank beneficiary verification and never allowing a client-forwarded confirmation!',
    },
    {
      id: 'dec-sufficiency',
      stage: 'testing',
      title: 'Sufficiency vs. Appropriateness & Cross-Check Discovery (SA 500 ¶6)',
      context:
        'Client IT blocked server inspection and offered a 42-page Software Asset Register totaling ₹18.00 Cr (EX-05), including ₹2.50 Cr for MeghCloud Labs backed by Printout C (EX-03). Cross-checking EX-02, EX-03, and EX-04 reveals the full picture.',
      prompt:
        'How should you rule on BOTH the 42-page Software Asset Register AND the MeghCloud node discrepancy?',
      options: [
        {
          id: 'opt-reject-list-enforce',
          text: 'Reject 42-pg list (quantity ≠ appropriateness, SA 500 ¶6; need console/repo/bank or SA 705); book ₹2 Cr error on SW-04 (EX-02/03 footer/04 prove ₹0.50 Cr).',
        },
        {
          id: 'opt-accept-42pg',
          text: 'Accept the 42-page Software Asset Register as sufficient appropriate evidence because 18,400 developer hours and 48,000 lines of code corroborate the ₹7.50 Cr expense, while booking only a ₹0.50 Cr adjustment on MeghCloud.',
        },
        {
          id: 'opt-accept-portal-250',
          text: 'Reject the 42-page list for Kaveri Digital, but rely fully on MeghCloud Printout C (₹2.50 Cr) because vendor portal screenshots are external documents immune from internal bias.',
        },
        {
          id: 'opt-waive-footer',
          text: 'Treat the footer range MCL-ND-001 to MCL-ND-050 in EX-03 as a harmless MeghCloud software display bug and pass SW-04 at ₹2.50 Cr based on the summary header.',
        },
      ],
      correctOptionId: 'opt-reject-list-enforce',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 500 ¶6 & ¶A4–A5; SA 240; SA 705 (Revised)',
      debriefExplanation:
        'Under **SA 500 ¶6**, sufficiency (measure of *quantity*) and appropriateness (measure of *quality*—relevance and reliability) are interrelated, yet high quantity (42 pages) NEVER compensates for defective quality! Furthermore, cross-checking **EX-02** (Contract `MCL-ENT-2025-11` = 50 nodes / ₹0.50 Cr, no Addendum-B), **EX-03** (Printout C header claiming 250 nodes / ₹2.50 Cr vs. unmodified footer `MCL-ND-001 to MCL-ND-050` & Token `MCL-PRT-050-8841`), and **EX-04** (MeghCloud direct confirmation = 50 nodes / ₹0.50 Cr) exposes the **altered external document** (`₹2.00 Cr` overstatement)!',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO’s "Bank Payment Proves Expense & Portal Typo" Pushback',
      context:
        'At the audit closing review, CFO Meenakshi Kulkarni pushes back on your ₹9.50 Cr adjustment using a seemingly practical commercial defense.',
      dialogue: [
        {
          speaker: 'Meenakshi Kulkarni',
          role: 'Chief Financial Officer, Vindhya Tech Ltd.',
          statement:
            'Look at our bank statement—₹7.50 Cr actually left Vindhya Tech’s account on 16 March under UTR UTIBH26071884210, so it is a real cash outlay, not an accounting fiction! Plus you have our 42-page software module register. And for MeghCloud, Printout C came from MeghCloud’s own portal showing 250 nodes and ₹2.50 Cr—anyone can see "MCL-ND-001 to 050" in the small footer is just a truncated display bug! Why blow up ₹9.50 Cr when cash left the bank and a portal printout supports MeghCloud?',
        },
      ],
      prompt: 'Select the most rigorous SA 500, SA 505, and SA 240 refutation of the CFO’s argument.',
      options: [
        {
          id: 'opt-conf1-refute',
          text: 'Cash outflow (UTR UTIBH26071884210) ≠ valid asset (SA 240/Ind AS 38); 42-pg list lacks SA 500 ¶6 quality; token MCL-PRT-050-8841 matches EX-02/04 (50 nodes, ₹0.50 Cr) — altered by ₹2 Cr.',
        },
        {
          id: 'opt-conf1-split',
          text: 'Accept SW-03 (₹7.50 Cr) as an Expense instead of an Intangible Asset because UTR UTIBH26071884210 proves cash was paid, while adjusting only ₹2.00 Cr for MeghCloud.',
        },
        {
          id: 'opt-conf1-portal-pass',
          text: 'Reverse SW-03 (₹7.50 Cr) due to Kaveri Digital’s direct denial, but accept MeghCloud Printout C at ₹2.50 Cr because external portal PDFs outrank internal contract binders.',
        },
        {
          id: 'opt-conf1-waive',
          text: 'Accept both items provided Vindhya Tech discloses the masked UTR beneficiary and missing Addendum-B in Note 9 to the financial statements.',
        },
      ],
      correctOptionId: 'opt-conf1-refute',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 500 ¶6, ¶11, ¶A31; SA 505; SA 240; Ind AS 38',
      debriefExplanation:
        'This exposes two classic traps: (1) **"Cash left the bank" ≠ valid asset or legitimate vendor expense**—under **SA 240**, paying ₹7.50 Cr against a vendor that directly confirms ₹0.00 Cr business is the textbook signature of **fraudulent disbursement / siphoning** (requiring an unmasked bank beneficiary trace, not keeping a fake software asset on the books!); and (2) **Printout C’s footer is no display bug**—Original Contract `MCL-ENT-2025-11` (`EX-02`) and Direct Confirmation (`EX-04`) independently match `50 nodes / ₹0.50 Cr / Token MCL-PRT-050-8841`, proving client-side alteration of `EX-03`!',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Partner’s "SA 580 Representation + Demo + EoM" Proposal',
      context:
        'Following the CFO meeting, management offers a 15-minute screen-share demo of an internal logistics app and an unconditional SA 580 Management Representation Letter covering all ₹10.00 Cr—asking to close cleanly. A reviewing partner tests your backbone.',
      dialogue: [
        {
          speaker: 'R. Venkataraman, FCA',
          role: 'Engagement Partner (Closing Review)',
          statement:
            'The Board wants to publish results tonight. Management is refusing our ₹9.50 Cr write-off (saying Adjusted PBT of ₹30.50 Cr hurts their share price), won’t unlock the air-gapped server, and won’t unmask UTR UTIBH26071884210—but they offered a quick 15-minute UI screen-share plus an expanded SA 580 Written Representation affirming the entire ₹10.00 Cr. Can we accept that SA 580 representation, sign an Unmodified Opinion, and add an Emphasis of Matter paragraph?',
        },
      ],
      prompt: 'What is the ONLY SA 500, SA 580, SA 705, and SA 240 compliant audit opinion decision?',
      options: [
        {
          id: 'opt-conf2-refuse',
          text: 'Reject both: MRLs never replace evidence (SA 500 ¶A31/SA 580); EoM cannot mask errors (SA 706); ₹9.50 Cr (4.75× OM) + blocked checks → SA 705 modification & SA 240/Sec. 143(12).',
        },
        {
          id: 'opt-conf2-eom',
          text: 'Accept the 15-minute screen-share and expanded SA 580 representation, sign an Unmodified Opinion, and highlight the server-access restriction in an Emphasis of Matter paragraph under SA 706.',
        },
        {
          id: 'opt-conf2-omit-750',
          text: 'Issue an Unmodified Opinion provided management writes off only MeghCloud (₹2.00 Cr, matching Overall Materiality) and covers Kaveri Digital (₹7.50 Cr) solely with the SA 580 representation.',
        },
        {
          id: 'opt-conf2-audit-trail',
          text: 'Issue a Disclaimer of Opinion immediately without asking management to adjust the ₹9.50 Cr or escalating to the Audit Committee, because SA 500 bars modified opinions other than Disclaimers.',
        },
      ],
      correctOptionId: 'opt-conf2-refuse',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05'],
      weight: 1.5,
      standardReference: 'SA 500 ¶A31; SA 580; SA 705 (Revised); SA 706; SA 240',
      debriefExplanation:
        'A textbook CA Final boundary test: (1) **SA 580** representations cannot be used when contradicted by direct **SA 505** evidence (**SA 500 ¶11**) or when document alteration casts doubt on management integrity (**SA 240**); (2) **SA 706 Emphasis of Matter** is strictly prohibited when a **SA 705** modification is required; and (3) `₹9.50 Cr` equals **4.75× Overall Materiality (`₹2.00 Cr`)** (`23.75%` of Draft PBT), forcing a **Modified Opinion (`Qualified` or `Adverse` for the known ₹9.50 Cr falsified/overstated assets, or `Disclaimer` if pervasive unverified scope prevents forming an opinion)** alongside statutory fraud/TCWG escalation!',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-sa500-conflict-memo',
      title: 'Evidence Conflict & SA 500 Reliability Conclusion Memorandum (WP-SA500-LOCKER)',
      prompt:
        'Draft a formal **Evidence Conflict & SA 500 Reliability Conclusion Memorandum** for Engagement Partner R. Venkataraman and the Audit Committee of Vindhya Tech Ltd. (FY 2025–26; Draft PBT ₹40.00 Cr; Overall Materiality ₹2.00 Cr; Performance Materiality ₹1.50 Cr; Software Asset Register ₹18.00 Cr containing the focal ₹10.00 Cr claim). Your memorandum MUST cover:\n' +
        '1. **SA 500 ¶A31 Reliability Hierarchy & Custody Assessment**: Rank the four evidence types correctly (Direct Inspection > Original External Document > Photocopy > Management Representation), correct the senior’s error, and contrast clean Original items (`SW-01`, `SW-02`, `SW-05` = ₹8.00 Cr) with photocopy-backed `SW-03` & `SW-04`.\n' +
        '2. **External Confirmation Conflict (`SW-03`: Kaveri Digital ₹7.50 Cr)**: Resolve the conflict between EX-04 direct confirmation (₹0.00 Cr) and client’s photocopied invoice/contract + CFO representation under SA 500 ¶11, SA 505, and SA 240—addressing masked bank outflow `UTR UTIBH26071884210`.\n' +
        '3. **Cross-Exhibit Alteration Discovery (`SW-04`: MeghCloud ₹2.00 Cr Overstatement)**: Explain how cross-checking EX-01, EX-02 (`MCL-ENT-2025-11`: 50 nodes = ₹0.50 Cr), EX-03 (`Printout C` header `250 nodes / ₹2.50 Cr` vs. footer `MCL-ND-001..050` & Token `MCL-PRT-050-8841`), and EX-04 (`50 nodes / ₹0.50 Cr`) exposes an altered external document.\n' +
        '4. **Sufficiency vs. Appropriateness (`SA 500 ¶6`) & Financial Impact**: Reject the 42-page Software Asset Register and SA 580 representation, compute Valid Software (`₹8.50 Cr`), Total Overstatement (`₹9.50 Cr`), and Adjusted PBT (`₹30.50 Cr`), and specify mandatory alternative procedures plus SA 705 (Revised) / SA 240 / Sec. 143(12) reporting consequences.',
      guidanceNote:
        'Present cleanly with headings, exact exhibit codes (EX-01 to EX-05), serial/contract IDs, and ₹ Crore figures.',
      recommendedWords: '450–700 words',
      minWordCount: 310,
      modelAnswer: [
        'WORKPAPER WP-SA500-LOCKER — EVIDENCE CONFLICT & SA 500 RELIABILITY CONCLUSION MEMORANDUM',
        'Client: Vindhya Tech Ltd. (FY 2025–26) | Draft PBT: ₹40.00 Cr | OM: ₹2.00 Cr | PM: ₹1.50 Cr',
        '1. SA 500 ¶A31 Reliability Hierarchy & Portfolio Reconciliation: Applying SA 500 ¶A31, audit evidence reliability ranks strictly as: (1) Auditor’s direct inspection of servers/deployments; (2) Original external documentary evidence; (3) Photocopies of external documents; and (4) Internal written management representations (least reliable; senior’s draft ranking representation above photocopies is reversed). Across the ₹18.00 Cr Intangible Software Assets schedule (EX-01/EX-05), three items—SW-01 IndusSoft (₹3.20 Cr), SW-02 Deccan CloudVault (₹2.40 Cr), and SW-05 Aether Analytics (₹2.40 Cr)—are substantiated by original tax invoices, bilaterally signed MSAs (EX-02), intact portal logs (EX-03), and direct SA 505 confirmations (EX-04), confirming ₹8.00 Cr valid.',
        '2. Conflicting Evidence Resolution — Kaveri Digital (`SW-03`: ₹7.50 Cr Overstatement): Client custody holds only photocopies of Invoice KDI/25-26/904 and Contract KDI-MSA-2025-09 (pasted vendor stamp) plus a signed CFO Management Representation claiming Kaveri suffered an ERP error (EX-05). Direct SA 505 confirmation from Kaveri Digital’s Finance Controller (EX-04) establishes ₹0.00 Cr billing and NO contract. Under SA 500 ¶11 and SA 505, independent external confirmation overrides photocopies and internal representations. Although ₹7.50 Cr exited Vindhya’s bank under masked UTR UTIBH26071884210, payment alone never proves asset existence or legitimate delivery—this signals acute SA 240 fund-diversion fraud requiring independent bank beneficiary verification and GSTR-2B reconciliation.',
        '3. Altered External Portal Printout Discovery — MeghCloud Labs (`SW-04`: ₹2.00 Cr Overstatement): Client IT submitted Printout C (EX-03) and a photocopy invoice (EX-01) asserting 250 Enterprise Node Licences (₹2.50 Cr). Cross-checking EX-02 (original signed Contract MCL-ENT-2025-11 Clause 3.1 capping licences at 50 nodes = ₹0.50 Cr with zero Addendum-B), EX-03’s unmodified portal footer (`MCL-ND-001 to MCL-ND-050`; Token `MCL-PRT-050-8841`), and EX-04 Direct Confirmation (`50 nodes / ₹0.50 Cr`) proves the external portal printout was altered from ₹0.50 Cr to ₹2.50 Cr—an intentional SA 240 falsification overstating SW-04 by ₹2.00 Cr.',
        '4. Sufficiency vs. Appropriateness (`SA 500 ¶6`), Financial Impact & Reporting: Under SA 500 ¶6, a 42-page client-prepared Software Asset Register (18,400 hrs / 48,000 LOC) offers quantity without quality (appropriateness) and cannot substitute for denied air-gapped server inspection or verify Existence; nor can a 15-minute screen-share or SA 580 representation cure contradicted external confirmations. Valid externally confirmed software totals **₹8.50 Cr** (`3.20 + 2.40 + 0.00 + 0.50 + 2.40`), leaving a total overstatement of **₹9.50 Cr** (4.75× Overall Materiality of ₹2.00 Cr) and reducing Draft PBT from ₹40.00 Cr to **Adjusted PBT of ₹30.50 Cr** under Ind AS 38. Management must record the full ₹9.50 Cr write-off, allow unmasked UTR beneficiary and server/repo inspection, and face Audit Committee escalation under SA 240, SA 265 ¶9, and Section 143(12) / CARO 2020; otherwise, an Emphasis of Matter (SA 706) is prohibited and a **Modified Opinion (Qualified/Adverse or Disclaimer under SA 705 Revised)** is mandatory.',
      ],
      keyTerms: [
        { term: 'SA 500 ¶A31', aliases: ['Direct inspection', 'Original', 'Photocopy', 'Management representation'], rubricPointId: 'rub-hierarchy', minOccurrences: 1 },
        { term: 'SA 500 ¶11', aliases: ['contradict', 'conflicting', 'SA 505', 'Kaveri Digital'], rubricPointId: 'rub-conflict', minOccurrences: 1 },
        { term: '7.50', aliases: ['UTIBH26071884210', 'KDI/25-26/904'], rubricPointId: 'rub-conflict', minOccurrences: 1 },
        { term: 'altered', aliases: ['MCL-PRT-050-8841', 'MCL-ND-001', '50 nodes', 'Addendum-B', 'MeghCloud'], rubricPointId: 'rub-altered-twist', minOccurrences: 1 },
        { term: '2.00', aliases: ['0.50', '2.50'], rubricPointId: 'rub-altered-twist', minOccurrences: 1 },
        { term: 'SA 500 ¶6', aliases: ['Sufficiency', 'Appropriateness', '42-page', 'Existence'], rubricPointId: 'rub-sufficiency', minOccurrences: 1 },
        { term: '9.50', aliases: ['8.50', '30.50'], rubricPointId: 'rub-sufficiency', minOccurrences: 1 },
        { term: 'SA 705', aliases: ['Modified', 'Qualified', 'Adverse', 'Disclaimer', 'SA 240', 'SA 580'], rubricPointId: 'rub-reporting', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-hierarchy',
          criterion: 'SA 500 ¶A31 Reliability Hierarchy & Original vs. Copy Audit',
          detail: 'Correctly ranks Direct Inspection > Original Document > Photocopy > Management Representation, corrects senior’s error, and reconciles valid originals (₹8.00 Cr).',
          maxPoints: 5,
        },
        {
          id: 'rub-conflict',
          criterion: 'Kaveri Digital Confirmation Conflict & Bank Outflow Trap (SA 500 ¶11 & SA 240)',
          detail: 'Prioritizes EX-04 confirmation (₹0.00 Cr) over client photocopies/rep, exposes masked UTR UTIBH26071884210 fraud indicator, and quantifies ₹7.50 Cr overstatement.',
          maxPoints: 6,
        },
        {
          id: 'rub-altered-twist',
          criterion: 'Hidden Twist — Cross-Check Exposing Altered MeghCloud Portal Printout',
          detail: 'Cross-checks EX-02 (Contract MCL-ENT-2025-11: 50 nodes/₹0.50 Cr), EX-03 footer (MCL-ND-001..050, Token MCL-PRT-050-8841), and EX-04 confirmation to prove ₹2.00 Cr alteration.',
          maxPoints: 7,
        },
        {
          id: 'rub-sufficiency',
          criterion: 'Sufficiency vs. Appropriateness & Financial Quantification (SA 500 ¶6)',
          detail: 'Rejects 42-page software list and SA 580 rep for Existence, quantifies ₹8.50 Cr valid / ₹9.50 Cr error / ₹30.50 Cr Adjusted PBT, and enforces alternative procedures.',
          maxPoints: 6,
        },
        {
          id: 'rub-reporting',
          criterion: 'SA 705 Reporting Consequence & Fraud Escalation',
          detail: 'Rejects SA 706 EoM shortcut, mandates SA 705 Modified Opinion (4.75× OM + scope block), and triggers SA 240 / SA 265 ¶9 / Sec. 143(12) governance escalation.',
          maxPoints: 6,
        },
      ],
    },
  ],

  debriefIssues: [
    {
      id: 'iss-hierarchy',
      title: 'SA 500 ¶A31 Reliability Hierarchy & Custody Classification',
      summary:
        'Corrected the senior’s error placing written management representations above photocopies; established Direct Inspection > Original External Invoice > Photocopy > Management Representation and verified ₹8.00 Cr of clean original items (SW-01, SW-02, SW-05).',
      provingExhibitIds: ['ex-01', 'ex-05'],
      standardReference: 'SA 500 ¶A31 & SA 580',
      detectionDecisionIds: ['dec-hierarchy'],
      detectionSampleIds: ['smp-sw01', 'smp-sw02-05'],
    },
    {
      id: 'iss-kaveri-conflict',
      title: 'Conflicting External Confirmation — ₹7.50 Cr Fictitious Kaveri Digital Claim',
      summary:
        'Side with EX-04 direct SA 505 confirmation (₹0.00 Cr) over client’s photocopied invoice/contract and signed Management Representation; flagged masked bank outflow UTR UTIBH26071884210 for SA 240 beneficiary fraud investigation.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-04', 'ex-05'],
      standardReference: 'SA 500 ¶11, SA 505 ¶10–11 & SA 240',
      detectionDecisionIds: ['dec-conflict', 'dec-conf-1'],
      detectionSampleIds: ['smp-sw03-conflict'],
    },
    {
      id: 'iss-altered-portal',
      title: 'Hidden Twist — Altered MeghCloud External Portal Printout (₹2.00 Cr Overstatement)',
      summary:
        'Cross-checking EX-02 (Contract MCL-ENT-2025-11: 50 nodes = ₹0.50 Cr, no Addendum-B), EX-03 Printout C (header 250 nodes / ₹2.50 Cr vs. footer MCL-ND-001..050 & Token MCL-PRT-050-8841), and EX-04 direct confirmation (50 nodes / ₹0.50 Cr) uncovered an altered external printout overstating SW-04 by ₹2.00 Cr.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SA 500 ¶A31, SA 505 & SA 240',
      detectionDecisionIds: ['dec-sufficiency', 'dec-conf-1'],
      detectionCalculationIds: ['calc-confirmed-valid', 'calc-overstatement', 'calc-adjusted-pbt'],
      detectionRequiredExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      detectionSampleIds: ['smp-sw04-portal'],
    },
    {
      id: 'iss-sufficiency-sa705',
      title: 'Sufficiency vs. Appropriateness Trap & SA 705 Scope / Misstatement Reporting',
      summary:
        'Rejected the client’s 42-page Software Asset Register, 15-minute screen-share, and SA 580 representation as insufficient/inappropriate for Existence when server inspection was blocked; quantified ₹9.50 Cr error (Adjusted PBT ₹30.50 Cr; 4.75× OM) forcing SA 705 modification.',
      provingExhibitIds: ['ex-04', 'ex-05'],
      standardReference: 'SA 500 ¶6 & ¶A4–A5; SA 580; SA 705 (Revised)',
      detectionDecisionIds: ['dec-sufficiency', 'dec-conf-2'],
      detectionSampleIds: ['smp-sw03-list'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'Under SA 500 ¶A31, explain why an external vendor portal printout handed over as a PDF by client IT does NOT automatically carry the same reliability as a direct SA 505 confirmation received under auditor control.',
      standardReference: 'SA 500 ¶A31 & SA 505',
      suggestedAnswer:
        'Under SA 500 ¶A31, although external-origin documents are generally more reliable than internal documents, evidence that passes through client custody—such as photocopies, downloaded PDFs, or client-submitted portal printouts—can be altered (as proven by MeghCloud Printout C’s edited 250-node header vs. its unmodified MCL-ND-001..050 footer). Only direct external confirmations sent directly to the auditor under auditor control (SA 505) eliminate client-custody tampering risk.',
    },
    {
      id: 'fu-2',
      question:
        'Distinguish between "Sufficiency" and "Appropriateness" under SA 500 ¶6. Can a voluminous 42-page client-prepared software schedule overcome a client-imposed refusal of direct server/repository inspection?',
      standardReference: 'SA 500 ¶6 & ¶A4–A5; SA 705 (Revised)',
      suggestedAnswer:
        'Sufficiency is the measure of the *quantity* of audit evidence (affected by RMM and quality of evidence), whereas Appropriateness is the measure of the *quality* of audit evidence—comprising *relevance* (logical connection to the assertion) and *reliability* (source and nature). Under SA 500 ¶6, obtaining a high volume of low-quality internal pages (42 pages) cannot compensate for lack of appropriateness for Existence. Unless alternative procedures (e.g., direct cloud/source inspection, bank UTR beneficiary proof) resolve the gap, a client-imposed scope limitation triggers a Qualified or Disclaimer Opinion under SA 705 (Revised).',
    },
    {
      id: 'fu-3',
      question:
        'When a management representation letter under SA 580 directly contradicts a third-party external confirmation received under SA 505, what are the auditor’s obligations regarding the contradictory evidence, other audit areas, and the audit opinion?',
      standardReference: 'SA 500 ¶11, SA 580 ¶16–18 & SA 240',
      suggestedAnswer:
        'Under SA 500 ¶11, the auditor must determine modifications/additions to audit procedures to resolve the inconsistency and consider its impact on other aspects of the audit. Under SA 580, written representations are never sufficient appropriate evidence on their own, and when a representation is inconsistent with external audit evidence—especially alongside suspected document alteration—the auditor must reassess the reliability of ALL other management representations and management integrity under SA 240, escalate to TCWG (SA 265 / Sec. 143(12)), and modify the opinion under SA 705 (Revised) if unresolved.',
    },
  ],
};
