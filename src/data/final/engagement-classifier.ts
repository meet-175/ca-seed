import type { FinalCaseDefinition } from './types';

export const ENGAGEMENT_CLASSIFIER_CASE: FinalCaseDefinition = {
  id: 'engagement-classifier',
  clientId: 'ca-final-classifier',
  caseCode: 'CAF-ENG-CLS-10',
  title: 'The Engagement Classifier',
  subtitle:
    'Scoping SA 700 Audits, SRE 2400/2410 Reviews, SRS 4400 AUPs, Multi-Engagement Unbundling & ICAI Ethical Independence Barriers',
  auditType:
    'Engagement Acceptance, Standard Classification & Factual Findings Scoping (SA 700, SRE 2400/2410, SRS 4400/4410, SAE 3400)',
  stageTimePlanMinutes: {
    briefing: 2,
    'exhibit-room': 6,
    'risk-materiality': 2,
    testing: 4,
    confrontation: 2,
    'written-report': 6,
    debrief: 3,
  },
  briefing: {
    clientName: 'Desai, Kulkarni & Associates — Q1 FY 2026–27 Client Intake Desk',
    entityProfile:
      'Mid-tier Mumbai Chartered Accountancy firm evaluating eight prospective client engagement inquiries (totalling ₹47.00 Lakhs in proposed fees) spanning listed and unlisted companies, a private lender syndicate, and a partnership firm.',
    roleTitle: 'Engagement Acceptance & Technical Scoping Manager',
    reportingPeriod: 'Intake Review Batch — April 2026 (Covering FY 2025–26 & Interim Mandates)',
    applicableStandards: [
      'SA 700 (Revised) — Forming an Opinion and Reporting on Financial Statements (Reasonable Assurance)',
      'SRE 2400 (Revised) — Engagements to Review Historical Financial Statements (Limited Assurance — Non-Auditor)',
      'SRE 2410 — Review of Interim Financial Information Performed by the Independent Auditor of the Entity',
      'SRS 4400 — Agreed-Upon Procedures Regarding Financial Information (¶9, ¶18 — No Assurance)',
      'SRS 4410 (Revised) — Compilation Engagements (No Assurance)',
      'SAE 3400 — The Examination of Prospective Financial Information',
      'ICAI Code of Ethics / Ethical Standards Board Guidelines & SQC 1 (Still in force; ICAI deferred SQM 1 & SQM 2 on 31 March 2026)',
      'Companies Act, 2013 — Sections 139, 141(3)(d), 141(3)(g), 144',
    ],
    background: [
      'Your Business Development desk has compiled eight incoming client emails (INQ-01 through INQ-08) requesting audit, review, comfort-letter, voucher-checking, and financial-statement preparation services totalling ₹47.00 Lakhs in proposed fees. Many clients use informal commercial jargon ("quick comfort certificate", "limited audit", "consolidated review report") that obscures the governing ICAI Engagement Standard.',
      'Before any engagement letter is issued, firm policy under SQC 1 and ICAI Ethical Standards requires you to cross-check every inquiry against the Firm Independence, Active Engagements & Conflict Clearance Register (EX-05) and verify the underlying data for Meridian Logistics Ltd.’s urgent warehouse inventory mandate (EX-06).',
      'Do not treat engagement acceptance as a surface-level labelling exercise: verify statutory eligibility, independence barriers, existing statutory auditor relationships, and whether a single engagement letter is even legally permissible before drafting scope letters.',
    ],
    objectives: [
      'Classify each of the eight client emails into the exact governing ICAI standard (SA 700, SRE 2400, SRE 2410, SRS 4400, SRS 4410, SAE 3400) or determine where declination or multi-engagement unbundling is mandatory.',
      'Cross-check all client requests against the Firm Independence & Active Engagements Register (EX-05) to uncover hidden statutory disqualifications, prohibited non-audit services, and existing statutory-auditor relationships.',
      'Execute the agreed-upon inventory vouching schedule for Meridian Logistics Ltd. (EX-06), compute factual discrepancies, and draft objective SRS 4400 Factual Findings without unauthorized Limited Assurance or Audit Opinion language.',
      'Withstand pushback from both Meridian Logistics’ CFO and your own Business Development Partner during confrontation.',
      'Draft two compliant client scope letters demonstrating strict separation of assurance levels, reporting wording, and distribution restrictions.',
    ],
    financialSnapshot: [
      {
        label: 'Intake Pipeline',
        value: '8 Inquiries',
        sublabel: 'INQ-01 through INQ-08 (EX-01 to EX-04)',
      },
      {
        label: 'Total Quoted Fees',
        value: '₹47.00 Lakhs',
        sublabel: 'Across audit, review, AUP & compilation requests',
      },
      {
        label: 'Meridian Book Stock',
        value: '₹18.40 Cr',
        sublabel: '4 warehouse lots (INQ-01 / EX-06)',
      },
      {
        label: 'Statutory Share Limit',
        value: '₹1.00 Lakh',
        sublabel: 'Relative face-value cap — Sec 141(3)(d)',
      },
    ],
    partnerMemo:
      'From: CA Sharad Kulkarni, Senior Assurance & Risk Partner\nTo: Engagement Acceptance & Technical Scoping Manager\nDate: 14 April 2026, 09:30 IST\n\nNeeraj from Business Development wants all eight engagement letters dispatched by Friday to lock in ₹47.00 Lakhs of Q1 billings. I want every single email vetted against our Independence & Existing Client Register (EX-05) before a single letter goes out. Pay special attention to Meridian Logistics’ request for "limited assurance" on their warehouse stock, and check whether any inquiry carries hidden conflicts or mixed frameworks that cannot sit under one engagement letter.',
  },
  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      title: 'Client Intake Inbox A — INQ-01 (Meridian Logistics) & INQ-02 (Konark MedTech)',
      category: 'Client Emails',
      date: '11 April 2026',
      summary:
        'Incoming scoping emails from Meridian Logistics Ltd. (₹3.50 Lakhs warehouse inventory verification for Bank of Maharashtra) and Konark MedTech Pvt. Ltd. (₹4.20 Lakhs 9-month investor review).',
      isKeyEvidence: true,
      evidenceRationale:
        'INQ-01 requests factual invoice-rate matching and footing on ₹18.40 Cr stock while improperly demanding Limited Assurance / true-and-fair wording (must be SRS 4400 AUP only). INQ-02 requests analytical & inquiry-based moderate comfort on 9-month historical financials where we are not statutory auditor (SRE 2400).',
      kind: 'email',
      subject: 'Intake Batch A — INQ-01 (Meridian Logistics Ltd.) & INQ-02 (Konark MedTech Pvt. Ltd.)',
      thread: [
        {
          id: 'inq-01',
          from: 'Vikramaditya Menon, CFO — Meridian Logistics Ltd.',
          to: 'intake@dka-ca.in',
          timestamp: '10 April 2026, 14:15 IST',
          body: [
            '[INQ-01 | Quoted Fee: ₹3.50 Lakhs] Dear Desai, Kulkarni & Associates,',
            'Our consortium lender, Bank of Maharashtra, has requested an independent check on our Warehouse Inventory Schedule as at 31 March 2026 totalling ₹18.40 Crore across four regional depots (schedule attached in EX-06). We do NOT want a full statutory audit or physical stock count—we only want your team to execute two specific steps agreed with the bank: (1) compare unit rates on the schedule against latest supplier purchase invoices, and (2) verify the arithmetic footing of each depot sheet.',
            'However, Bank of Maharashtra’s credit desk says they prefer a "quick Limited Assurance or true-and-fair inventory comfort certificate" confirming the ₹18.40 Crore stock value is free of material misstatement. Please send us an engagement letter covering those two procedures and confirming you will issue that limited assurance certificate by next week.',
          ],
          attachmentLabel: 'Meridian_Inventory_Schedule_Mar2026.xlsx (See EX-06)',
        },
        {
          id: 'inq-02',
          from: 'Dr. Sunita Paranjape, Managing Director — Konark MedTech Pvt. Ltd.',
          to: 'intake@dka-ca.in',
          timestamp: '11 April 2026, 11:05 IST',
          body: [
            '[INQ-02 | Quoted Fee: ₹4.20 Lakhs] Hello Team,',
            'We are a private diagnostic device manufacturer (our annual statutory audit is performed by another Mumbai CA firm). A Singapore healthcare fund evaluating a Series B investment requires moderate comfort over our unaudited 9-month historical financial statements ended 31 December 2025 (Revenue ₹64.00 Crore).',
            'They explicitly confirmed they do not require a full audit with physical counts or external confirmations—only analytical procedures and management inquiries sufficient to state whether anything has come to your attention indicating the statements are not prepared in accordance with applicable accounting standards. Please advise the appropriate engagement scope.',
          ],
        },
      ],
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      title: 'Client Intake Inbox B — INQ-03 (Tapi Agro-Chemicals) & INQ-04 (Vidarbha Precision)',
      category: 'Client Emails',
      date: '12 April 2026',
      summary:
        'Incoming scoping emails from Tapi Agro-Chemicals Ltd. (₹9.00 Lakhs urgent statutory auditor replacement / review request) and Vidarbha Precision Castings Ltd. (₹11.50 Lakhs statutory audit).',
      isKeyEvidence: true,
      evidenceRationale:
        'INQ-03 appears routine until cross-checked against EX-05, which exposes an active ₹6.50 Lakhs bookkeeping retainer and Engagement Partner Neeraj Desai’s spouse’s ₹2.40 Lakhs face-value shareholding—mandating total declination. INQ-04 is a clean SA 700 statutory audit.',
      kind: 'email',
      subject: 'Intake Batch B — INQ-03 (Tapi Agro-Chemicals Ltd.) & INQ-04 (Vidarbha Precision Castings Ltd.)',
      thread: [
        {
          id: 'inq-03',
          from: 'Harishchandra Nair, CFO — Tapi Agro-Chemicals Ltd.',
          to: 'neeraj.desai@dka-ca.in',
          cc: 'intake@dka-ca.in',
          timestamp: '11 April 2026, 17:40 IST',
          body: [
            '[INQ-03 | Quoted Fee: ₹9.00 Lakhs] Dear Engagement Partner Neeraj Desai,',
            'Following the sudden medical resignation of our statutory auditor last month, our Board is looking to fill the casual vacancy for FY 2025–26 (Turnover ₹185.00 Crore; unlisted public company under the Companies Act, 2013). Given the tight board timeline before our bank renewal, could your firm either step in immediately as our FY 2025–26 statutory auditor OR—if faster—issue a Limited Assurance Review report under SRE 2400 on our FY 2025–26 annual accounts instead?',
            'Since your firm already knows our Pune and Ankleshwar factories well, we have budgeted a consolidated fee of ₹9.00 Lakhs and can convene an EGM next week upon your written consent.',
          ],
        },
        {
          id: 'inq-04',
          from: 'R. Deshmukh, Company Secretary — Vidarbha Precision Castings Ltd.',
          to: 'intake@dka-ca.in',
          timestamp: '12 April 2026, 10:20 IST',
          body: [
            '[INQ-04 | Quoted Fee: ₹11.50 Lakhs] Dear Partners,',
            'Our Audit Committee has shortlisted Desai, Kulkarni & Associates for appointment as Statutory Auditor of Vidarbha Precision Castings Ltd. (unlisted public company; FY 2025–26 Turnover ₹210.00 Crore; Net Worth ₹78.00 Crore) upon rotation of our outgoing auditors.',
            'We require a full statutory audit of our standalone Ind AS financial statements for FY 2025–26 expressing a positive true-and-fair opinion, alongside statutory reporting under CARO 2020 and Section 143(3)(i) Internal Financial Controls over Financial Reporting. Proposed audit fee is ₹11.50 Lakhs.',
          ],
        },
      ],
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      title: 'Client Intake Inbox C — INQ-05 (Malwa Renewable Grid) & INQ-06 (Chambal Artisan Crafts)',
      category: 'Client Emails',
      date: '13 April 2026',
      summary:
        'Incoming scoping emails from Malwa Renewable Grid Ltd. (₹8.40 Lakhs bundled green-bond lender package) and Chambal Artisan Crafts (₹1.80 Lakhs financial statement preparation).',
      isKeyEvidence: true,
      evidenceRationale:
        'Cross-checking INQ-05 against EX-05 reveals our firm is already Malwa’s statutory auditor—meaning Q3 interim review is SRE 2410 (not SRE 2400) and cannot be blended with 5-year forecasts (SAE 3400) and 25-voucher covenant checks (SRS 4400) into a single Limited Assurance letter. INQ-06 is a clean SRS 4410 compilation.',
      kind: 'email',
      subject: 'Intake Batch C — INQ-05 (Malwa Renewable Grid Ltd.) & INQ-06 (Chambal Artisan Crafts)',
      thread: [
        {
          id: 'inq-05',
          from: 'Devika Rao, VP Finance — Malwa Renewable Grid Ltd.',
          to: 'neeraj.desai@dka-ca.in',
          cc: 'intake@dka-ca.in',
          timestamp: '12 April 2026, 16:30 IST',
          body: [
            '[INQ-05 | Quoted Fee: ₹8.40 Lakhs] Dear Team,',
            'To close our ₹120 Crore green-bond refinancing with Western Infrastructure Finance, the lender has asked us to submit ONE single, consolidated "Limited Assurance Review Report" from your firm for an all-inclusive fee of ₹8.40 Lakhs covering all three deliverables under one engagement letter:',
            '(a) Review of our unaudited Q3 FY 2025–26 interim financial statements (nine months ended 31 December 2025); (b) Examination of our 5-year prospective cash-flow projections (FY 2026–27 to FY 2030–31) confirming the projected DSCR; and (c) Agreeing 25 specific debt-covenant capital-expenditure vouchers directly against bank statements as specified in Western Infrastructure Finance’s annexure.',
            'Please issue a single SRE 2400 engagement letter bundling items (a), (b), and (c) so our treasury team has one clean Limited Assurance report for the bond trustee.',
          ],
        },
        {
          id: 'inq-06',
          from: 'K. Joshi, Managing Partner — Chambal Artisan Crafts (Partnership Firm)',
          to: 'intake@dka-ca.in',
          timestamp: '13 April 2026, 12:10 IST',
          body: [
            '[INQ-06 | Quoted Fee: ₹1.80 Lakhs] Namaste,',
            'We are a small family-owned non-corporate partnership firm dealing in handcrafted brassware (FY 2025–26 Turnover ₹0.85 Crore; not subject to statutory audit or tax audit). One partner is retiring next month and we need our raw Tally trial balance and bank passbooks assembled into a clean Balance Sheet and Profit & Loss Account.',
            'We explicitly do NOT need you to verify invoices, test controls, perform analytical reviews, or give any assurance or opinion—just apply your accounting expertise to compile the financial statements from the figures we supply.',
          ],
        },
      ],
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      title: 'Client Intake Inbox D — INQ-07 (Satluj Textile Mills) & INQ-08 (Betwa Urban Infra)',
      category: 'Client Emails',
      date: '13 April 2026',
      summary:
        'Incoming scoping emails from Satluj Textile Mills Pvt. Ltd. (₹3.60 Lakhs export subsidy voucher checklist) and Betwa Urban Infrastructure Pvt. Ltd. (₹5.00 Lakhs half-year lender review).',
      isKeyEvidence: true,
      evidenceRationale:
        'INQ-07 specifies an exact third-party checklist (matching 140 shipping bills to BRC bank credits with factual mismatch tabulation only → SRS 4400 AUP). INQ-08 requests inquiry & analytical limited assurance on 6-month historical financials where we are not statutory auditor (SRE 2400).',
      kind: 'email',
      subject: 'Intake Batch D — INQ-07 (Satluj Textile Mills Pvt. Ltd.) & INQ-08 (Betwa Urban Infrastructure Pvt. Ltd.)',
      thread: [
        {
          id: 'inq-07',
          from: 'P. Sharma, Finance Controller — Satluj Textile Mills Pvt. Ltd.',
          to: 'intake@dka-ca.in',
          timestamp: '13 April 2026, 15:05 IST',
          body: [
            '[INQ-07 | Quoted Fee: ₹3.60 Lakhs] Dear Sir/Madam,',
            'Our export credit bank (EXIM Trade Bank) requires an independent CA firm—other than our statutory auditor—to run a prescribed 4-step factual check on our FY 2025–26 Export Incentive Subsidy Claim totalling ₹6.20 Crore across 140 shipping bills: match shipping bill numbers, compare FOB values to customs EDI scrolls, trace foreign remittances to Bank Realisation Certificates (BRCs), and list any numerical differences in an exception table.',
            'The bank explicitly instructs that no audit opinion or assurance conclusion is to be expressed—only an objective schedule of factual findings restricted to Satluj Textile Mills and EXIM Trade Bank.',
          ],
        },
        {
          id: 'inq-08',
          from: 'A. Patil, Director — Betwa Urban Infrastructure Pvt. Ltd.',
          to: 'intake@dka-ca.in',
          timestamp: '13 April 2026, 18:20 IST',
          body: [
            '[INQ-08 | Quoted Fee: ₹5.00 Lakhs] Dear Desai, Kulkarni & Associates,',
            'We are seeking a ₹40 Crore working-capital credit facility from Central Commercial Bank. Our regular statutory audit is conducted by an Indore firm, and the bank has requested an independent review (Limited Assurance) of our unaudited 6-month historical financial statements ended 30 September 2025 (Turnover ₹52.00 Crore) based primarily on inquiry and analytical procedures.',
            'Please confirm your eligibility and quote—our Board has pre-approved up to ₹5.00 Lakhs for this review engagement.',
          ],
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      title: 'Firm Independence, Active Engagements & Conflict Clearance Register',
      category: 'Independence Register',
      date: '14 April 2026',
      summary:
        'Compliance database cross-check of all eight prospective clients against active audit/advisory retainers, partner/relative security holdings, and statutory audit caps.',
      isKeyEvidence: true,
      evidenceRationale:
        'Crucial cross-check exhibit exposing both hidden twists: (1) Tapi Agro-Chemicals (INQ-03) has an active ₹6.50 L bookkeeping retainer (prohibited under Sec 144) AND Engagement Partner Neeraj Desai’s spouse owns ₹2.40 L face-value shares (exceeding Sec 141(3)(d) ₹1.00 L limit); (2) Malwa Renewable Grid (INQ-05) is already our FY 2025–26 statutory audit client, placing its Q3 interim review under SRE 2410 rather than SRE 2400.',
      kind: 'table',
      unitNote: 'Desai, Kulkarni & Associates — Compliance & Ethics Desk | Verified 14 April 2026',
      columns: [
        { key: 'inqId', label: 'Inquiry ID', type: 'text', filterable: true },
        { key: 'client', label: 'Prospective Client', type: 'text', filterable: true },
        { key: 'quotedFee', label: 'Quoted Fee (₹ L)', type: 'number', align: 'right' },
        { key: 'existingRole', label: 'Existing Firm Relationship', type: 'text' },
        { key: 'conflictCheck', label: 'Independence & Shareholding Check', type: 'text' },
      ],
      rows: [
        {
          inqId: 'INQ-01',
          client: 'Meridian Logistics Ltd.',
          quotedFee: 3.5,
          existingRole: 'None (Not statutory auditor)',
          conflictCheck: 'Clear — No financial interest, business relationship, or non-audit retainer',
        },
        {
          inqId: 'INQ-02',
          client: 'Konark MedTech Pvt. Ltd.',
          quotedFee: 4.2,
          existingRole: 'None (Audited by M/s Shah & Mehta)',
          conflictCheck: 'Clear — Fully independent under ICAI Code of Ethics & SQC 1',
        },
        {
          inqId: 'INQ-03',
          client: 'Tapi Agro-Chemicals Ltd.',
          quotedFee: 9.0,
          existingRole: 'Active Bookkeeping & Ind AS Accounting Retainer (₹6.50 Lakhs/yr, active till Sep 2026 — prepared FY 2025–26 ledger & trial balance)',
          conflictCheck: 'CONFLICT — Partner Engagement Partner Neeraj Desai’s spouse holds 24,000 equity shares of ₹10 face value (Total Face Value: ₹2.40 Lakhs; Market Value: ₹6.80 Lakhs) acquired Nov 2024',
        },
        {
          inqId: 'INQ-04',
          client: 'Vidarbha Precision Castings Ltd.',
          quotedFee: 11.5,
          existingRole: 'None (Incoming statutory auditor via rotation)',
          conflictCheck: 'Clear — Zero conflicts; all partners within 20-company audit ceiling (Sec 141(3)(g))',
        },
        {
          inqId: 'INQ-05',
          client: 'Malwa Renewable Grid Ltd.',
          quotedFee: 8.4,
          existingRole: 'CURRENT STATUTORY AUDITOR for FY 2025–26 (appointed at 2024 AGM for 5-year term)',
          conflictCheck: 'Independent as Statutory Auditor — No prohibited Sec 144 services; note statutory auditor status for interim review framework',
        },
        {
          inqId: 'INQ-06',
          client: 'Chambal Artisan Crafts',
          quotedFee: 1.8,
          existingRole: 'None (Non-corporate partnership firm)',
          conflictCheck: 'Clear — No conflicts (note: SRS 4410 does not require independence, though non-independence would require disclosure)',
        },
        {
          inqId: 'INQ-07',
          client: 'Satluj Textile Mills Pvt. Ltd.',
          quotedFee: 3.6,
          existingRole: 'None (Audited by M/s Verma & Co.)',
          conflictCheck: 'Clear — Fully independent (note: SRS 4400 does not require independence unless specified by client/bank; EXIM Trade Bank requires non-auditor firm)',
        },
        {
          inqId: 'INQ-08',
          client: 'Betwa Urban Infrastructure Pvt. Ltd.',
          quotedFee: 5.0,
          existingRole: 'None (Audited by Indore CA firm)',
          conflictCheck: 'Clear — Fully independent under ICAI Code of Ethics & SQC 1',
        },
      ],
      footnote:
        'Total Intake Pipeline Quoted Fees across INQ-01 to INQ-08 = ₹47.00 Lakhs. Statutory Reference Note: Companies Act, 2013 Section 141(3)(d) & Rule 10 permit a relative of an auditor to hold securities up to face value of ₹1,00,000 (₹1.00 Lakh) only; Section 144 prohibits statutory auditors from rendering accounting and book-keeping services.',
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      title: 'Meridian Logistics Ltd. (INQ-01) — Preliminary Inventory AUP Workpaper Extract',
      category: 'AUP Test Schedule',
      date: '13 April 2026',
      summary:
        'Warehouse-by-warehouse schedule of Meridian Logistics Ltd.’s 31 March 2026 inventory (₹18.40 Crore book value) showing preliminary invoice price-matching and arithmetic re-footing outputs.',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides the exact quantitative basis for Meridian Logistics’ SRS 4400 factual findings: LOT-02 has a ₹0.45 Cr supplier invoice rate overstatement and LOT-03 has a ₹0.25 Cr arithmetic footing error, totalling ₹0.70 Cr factual discrepancy (3.80% of ₹18.40 Cr reported stock; recomputed total ₹17.70 Cr).',
      kind: 'table',
      unitNote: 'Amounts in ₹ Crore | Client Schedule Date: 31 March 2026 | Agreed Procedures: (1) Invoice Rate Match, (2) Sheet Re-Footing',
      columns: [
        { key: 'lotId', label: 'Depot Lot', type: 'text', filterable: true },
        { key: 'location', label: 'Warehouse & SKU Group', type: 'text' },
        { key: 'bookValue', label: 'Client Book Value (₹ Cr)', type: 'number', align: 'right' },
        { key: 'verifiedValue', label: 'Invoice / Re-Footed Value (₹ Cr)', type: 'number', align: 'right' },
        { key: 'observation', label: 'Raw Factual Observation (Pre-Aggregation)', type: 'text' },
      ],
      rows: [
        {
          lotId: 'LOT-01',
          location: 'Bhiwandi Hub — Palletised Auto Spares',
          bookValue: 6.2,
          verifiedValue: 6.2,
          observation: 'All unit rates agreed to latest supplier invoices; sheet arithmetic re-footed without exception.',
        },
        {
          lotId: 'LOT-02',
          location: 'Chakan Depot — Cold-Rolled Steel Coils (1,000 MT)',
          bookValue: 4.8,
          verifiedValue: 4.35,
          observation: 'Schedule valued 1,000 MT at ₹48,000/MT (₹4.80 Cr) vs. latest supplier invoice INV-8841 rate of ₹43,500/MT (₹4.35 Cr).',
        },
        {
          lotId: 'LOT-03',
          location: 'Taloja Bonded Warehouse — Industrial Bearings',
          bookValue: 4.1,
          verifiedValue: 3.85,
          observation: 'Individual line rates agreed to invoices, but manual subtotal row summed line items to ₹4.10 Cr instead of arithmetic sum ₹3.85 Cr.',
        },
        {
          lotId: 'LOT-04',
          location: 'Vapi Transit Yard — Packaging Drums',
          bookValue: 3.3,
          verifiedValue: 3.3,
          observation: 'Unit rates matched to purchase invoices and schedule footing agreed without exception.',
        },
      ],
      footnote:
        'Total Reported Book Value across LOT-01 to LOT-04 = ₹18.40 Crore. Note: No physical count, obsolescence inspection, or Net Realisable Value (NRV) valuation testing was requested or performed under the two agreed procedures.',
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      title: 'WIRC Mumbai CPE Seminar Circular — GST Appellate Tribunal & E-Invoicing Updates',
      category: 'Firm Admin (Routine)',
      date: '09 April 2026',
      summary:
        'Continuing Professional Education announcement for a weekend GST seminar hosted at BKC Mumbai for indirect tax staff.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant operational distractor. A routine indirect-tax CPE seminar flyer has no impact on classifying the eight engagement inquiries, independence checks, or SRS 4400 drafting.',
      kind: 'document',
      issuer: 'Desai, Kulkarni & Associates — Learning & Development Desk',
      referenceNo: 'DKA-CPE-2026-11',
      sections: [
        {
          heading: 'Weekend CPE Workshop — 6 Structured Hours',
          paragraphs: [
            'All indirect tax managers and article assistants in the Mumbai office are invited to register for the WIRC CPE seminar on GST Appellate Tribunal (GSTAT) filing procedures and Phase-IV e-invoicing reconciliation scheduled for 25 April 2026 at Bandra Kurla Complex.',
            'Registration fee of ₹1,800 per participant will be reimbursed from the annual staff training budget upon submission of attendance certificates.',
          ],
        },
      ],
    },
    {
      id: 'EX-08',
      code: 'EX-08',
      title: 'Annual Firm Library, Research Portals & Office Software Renewals (FY 2026–27)',
      category: 'IT & Admin Budget',
      date: '07 April 2026',
      summary:
        'Routine internal procurement summary of tax database renewals, PDF editor licences, and video-conferencing plans for the Mumbai practice.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Office software and library subscription renewals bear no relationship to client engagement scoping, independence rules, or factual findings calculations.',
      kind: 'table',
      unitNote: 'Internal Practice Admin Budget — FY 2026–27',
      columns: [
        { key: 'vendor', label: 'Subscription / Tool', type: 'text' },
        { key: 'seats', label: 'Licensed Users', type: 'number', align: 'right' },
        { key: 'cost', label: 'Annual Cost (₹ Lakhs)', type: 'number', align: 'right' },
        { key: 'status', label: 'Renewal Status', type: 'text' },
      ],
      rows: [
        { vendor: 'Taxmann & MCA Corporate Law Portal', seats: 35, cost: 2.1, status: 'Renewed till Mar 2027' },
        { vendor: 'PDF Pro & Digital Signature Suite', seats: 40, cost: 1.45, status: 'Renewed till Mar 2027' },
        { vendor: 'Cloud Video Conferencing Enterprise', seats: 50, cost: 0.95, status: 'Active — Auto-debit' },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Combined Quoted Fees Requiring Declination or Multi-Engagement Unbundling (₹ Lakhs)',
      prompt:
        'Cross-check all eight client emails (EX-01 to EX-04) against EX-05. Calculate the combined quoted fees (in ₹ Lakhs) of the client inquiries that CANNOT be accepted as a single standard engagement (i.e., must either be declined outright or unbundled into multiple separate engagements).',
      formatHint: 'Enter total fee in ₹ Lakhs up to 2 decimal places (e.g., 12.50)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: ' Lakhs',
      expectedValue: 17.4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['EX-02', 'EX-03', 'EX-05'],
      solutionSteps:
        '1) INQ-03 (Tapi Agro-Chemicals Ltd., ₹9.00 Lakhs): Must be DECLINED outright due to prohibited active bookkeeping retainer (₹6.50 Lakhs/yr — Sec 144 & severe self-review threat) and spouse’s ₹2.40 Lakhs face-value shareholding exceeding ₹1.00 Lakh cap (Sec 141(3)(d)).\n2) INQ-05 (Malwa Renewable Grid Ltd., ₹8.40 Lakhs): Cannot be accepted as one blended Limited Assurance engagement—must be UNBUNDLED into separate engagements (SRE 2410 because we are already their statutory auditor + SAE 3400 for 5-year forecasts + SRS 4400 for 25 covenant vouchers).\nCombined Fees = ₹9.00 + ₹8.40 = ₹17.40 Lakhs (leaving ₹29.60 Lakhs across the six single-standard inquiries).',
    },
    {
      id: 'calc-2',
      stage: 'risk-materiality',
      title: 'Relative Shareholding Excess Above Statutory Ceiling in INQ-03 (₹ Lakhs)',
      prompt:
        'Using EX-05 and the statutory face-value ceiling for securities held by an auditor’s relative under Companies Act, 2013 Section 141(3)(d) & Rule 10 (₹1.00 Lakh face value), calculate by how much (in ₹ Lakhs) Engagement Partner Neeraj Desai’s spouse’s shareholding in Tapi Agro-Chemicals Ltd. exceeds the permitted statutory limit.',
      formatHint: 'Enter excess face value in ₹ Lakhs up to 2 decimal places (e.g., 0.75)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: ' Lakhs',
      expectedValue: 1.4,
      tolerance: 0.02,
      weight: 1,
      referenceExhibitIds: ['EX-02', 'EX-05'],
      solutionSteps:
        'Under Companies Act, 2013 Section 141(3)(d) read with Rule 10 of Companies (Audit and Auditors) Rules, 2014, a relative of an auditor may hold securities of FACE VALUE not exceeding ₹1,00,000 (₹1.00 Lakh). Note that face value (not ₹6.80 Lakhs market value) governs the statutory test. Per EX-05, spouse holds 24,000 shares × ₹10 face value = ₹2.40 Lakhs. Excess above statutory limit = ₹2.40 − ₹1.00 = ₹1.40 Lakhs.',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Total Factual Inventory Discrepancy in Meridian Logistics AUP (₹ Crore)',
      prompt:
        'From Meridian Logistics Ltd.’s four-depot inventory schedule in EX-06, compute the total factual discrepancy (in ₹ Crore) between reported book inventory and verified invoice/re-footed totals.',
      formatHint: 'Enter discrepancy in ₹ Crore up to 2 decimal places (e.g., 1.25)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: ' Cr',
      expectedValue: 0.7,
      tolerance: 0.01,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-06'],
      solutionSteps:
        'LOT-01 (Bhiwandi): ₹6.20 − ₹6.20 = ₹0.00 Cr.\nLOT-02 (Chakan): ₹4.80 book − ₹4.35 supplier invoice rate = ₹0.45 Cr overstatement.\nLOT-03 (Taloja): ₹4.10 book − ₹3.85 arithmetic re-footing = ₹0.25 Cr casting error.\nLOT-04 (Vapi): ₹3.30 − ₹3.30 = ₹0.00 Cr.\nTotal Factual Inventory Discrepancy = ₹0.45 + ₹0.25 = ₹0.70 Crore (recomputed verified inventory = ₹18.40 − ₹0.70 = ₹17.70 Crore).',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Meridian Logistics Factual Discrepancy as % of Reported Book Inventory',
      prompt:
        'Express Meridian Logistics Ltd.’s total factual inventory discrepancy as a percentage of total reported book inventory (₹18.40 Crore) in EX-06, rounded to 2 decimal places.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 5.25)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 3.8,
      tolerance: 0.05,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-06'],
      solutionSteps:
        'Total Factual Discrepancy = ₹0.70 Crore. Reported Book Inventory (EX-06) = ₹18.40 Crore. Discrepancy % = (₹0.70 ÷ ₹18.40) × 100 = 3.8043% → 3.80%.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Test at least 4 (or all 6) sampled engagement files below by vouching the client email scope against EX-05 (Independence & Existing Client Register) and EX-06 (Meridian Inventory Schedule), then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'INQ-01 (Meridian Logistics)',
        area: 'AUP vs. Unauthorized Limited Assurance',
        description: 'Warehouse inventory invoice-matching & footing request with comfort-certificate wording demand.',
        recordedAmountLabel: 'Fee ₹3.50 L | Stock ₹18.40 Cr',
        vouchingResult:
          'Vouched against EX-01, EX-05 & EX-06: Independence clear. Only two specific procedures are agreed (supplier invoice rate match + sheet re-footing; no stock count or NRV test). Vouching EX-06 identified variances on LOT-02 (₹4.80 vs ₹4.35 Cr) and LOT-03 (₹4.10 vs ₹3.85 Cr). Client’s request for Limited Assurance / true-and-fair wording conflicts with SRS 4400.',
        linkedExhibitId: 'EX-06',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'INQ-02 (Konark MedTech)',
        area: 'Non-Auditor Historical Review',
        description: 'Unaudited 9-month financial statements review for Singapore Series B investor.',
        recordedAmountLabel: 'Fee ₹4.20 L | Rev ₹64.00 Cr',
        vouchingResult:
          'Vouched against EX-01 & EX-05: Firm is NOT Konark’s statutory auditor; independence check is completely clear. Scope relies on inquiry and analytical procedures for moderate (Limited) assurance on historical financial statements—aligns cleanly with SRE 2400 (Revised).',
        linkedExhibitId: 'EX-01',
        hasException: false,
      },
      {
        id: 'SMP-03',
        referenceCode: 'INQ-03 (Tapi Agro-Chemicals)',
        area: 'Independence & Statutory Disqualification',
        description: 'Casual-vacancy statutory audit (or alternative review) for unlisted public company.',
        recordedAmountLabel: 'Fee ₹9.00 L | Retainer ₹6.50 L',
        vouchingResult:
          'Vouched against EX-02 & EX-05: Active ₹6.50 Lakhs/yr bookkeeping & Ind AS accounting retainer prepared FY 2025–26 ledgers/TB (prohibited under Sec 144 & severe self-review threat). Additionally, Partner Engagement Partner Neeraj Desai’s spouse holds ₹2.40 Lakhs face-value equity shares (market value ₹6.80 Lakhs), breaching Sec 141(3)(d) ₹1.00 Lakh cap. Company also cannot replace mandatory statutory audit with SRE 2400.',
        linkedExhibitId: 'EX-05',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'INQ-04 (Vidarbha Precision)',
        area: 'Statutory Company Audit',
        description: 'FY 2025–26 Ind AS statutory audit with CARO 2020 and Section 143(3)(i) IFC.',
        recordedAmountLabel: 'Fee ₹11.50 L | Rev ₹210.00 Cr',
        vouchingResult:
          'Vouched against EX-02 & EX-05: Zero independence conflicts, zero prohibited non-audit services, and partner audit count within Section 141(3)(g) ceiling of 20 companies. Aligns cleanly with SA 700 (Revised) statutory audit mandate.',
        linkedExhibitId: 'EX-02',
        hasException: false,
      },
      {
        id: 'SMP-05',
        referenceCode: 'INQ-05 (Malwa Renewable Grid)',
        area: 'Bundled Multi-Framework Request',
        description: 'Single "SRE 2400 Limited Assurance" package for Q3 interim FS, 5-yr forecasts & 25 vouchers.',
        recordedAmountLabel: 'Fee ₹8.40 L | Bond ₹120 Cr',
        vouchingResult:
          'Vouched against EX-03 & EX-05: EX-05 confirms our firm is ALREADY Malwa’s statutory auditor for FY 2025–26. Consequently, Q3 interim review falls under SRE 2410 (not SRE 2400), 5-year cash-flow projections fall under SAE 3400, and 25 debt-covenant voucher checks fall under SRS 4400 (No Assurance). Bundling all three under one Limited Assurance letter is non-compliant.',
        linkedExhibitId: 'EX-05',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'INQ-06 (Chambal Artisan Crafts)',
        area: 'Non-Assurance Compilation',
        description: 'Assembling raw Tally trial balance & passbooks into FS for partner retirement.',
        recordedAmountLabel: 'Fee ₹1.80 L | Rev ₹0.85 Cr',
        vouchingResult:
          'Vouched against EX-03 & EX-05: Non-corporate partnership firm below statutory/tax audit thresholds explicitly requesting zero assurance or verification—purely accounting expertise to compile statements. Aligns cleanly with SRS 4410 (Revised) with mandatory No-Assurance disclaimer.',
        linkedExhibitId: 'EX-03',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'Finding 1 — Unauthorized Limited Assurance Trap & Factual Findings (INQ-01 Meridian Logistics)',
        prompt:
          'Record Condition, Criteria, and Effect for Meridian Logistics Ltd.’s scope demand and the factual variances in EX-06.',
        conditionPlaceholder:
          'State what procedures Meridian agreed to versus the assurance wording demanded, plus the depot variances found in EX-06...',
        criteriaPlaceholder:
          'Cite SRS 4400 (¶9/¶18), SRE 2400, SA 700, and ICAI Ethical Standards on unauthorized assurance...',
        effectPlaceholder:
          'State the required report wording, total factual variance, and distribution restriction...',
        modelCondition:
          'Meridian Logistics agreed strictly to two factual procedures (invoice rate matching and sheet footing on ₹18.40 Cr stock, with no physical count or NRV testing) yet demanded a Limited Assurance / true-and-fair certificate. Preliminary testing revealed a ₹0.45 Cr rate overstatement in LOT-02 and a ₹0.25 Cr footing error in LOT-03 (total ₹0.70 Cr or 3.80%).',
        modelCriteria:
          'Under SRS 4400 (¶9, ¶18) and ICAI Ethical Standards, an AUP engagement provides NO assurance and permits only a Report of Factual Findings with restricted distribution. Issuing negative assurance (SRE 2400) or an opinion (SA 700) without performing the required engagement procedures violates professional standards.',
        modelEffect:
          'The firm must accept INQ-01 strictly as an SRS 4400 AUP, decline all opinion/limited-assurance wording, report the ₹0.45 Cr and ₹0.25 Cr factual variances objectively (recomputed total ₹17.70 Cr), and restrict report distribution solely to Meridian Logistics Ltd. and Bank of Maharashtra.',
      },
      {
        id: 'find-2',
        title: 'Finding 2 — Mandatory Declination: Independence & Statutory Bar (INQ-03 Tapi Agro-Chemicals)',
        prompt:
          'Record Condition, Criteria, and Effect from cross-checking INQ-03 (EX-02) against EX-05.',
        conditionPlaceholder:
          'Describe Tapi Agro’s request and the two independence/statutory conflicts uncovered in EX-05...',
        criteriaPlaceholder:
          'Cite Companies Act 2013 Sections 139, 141(3)(d), 144, ICAI Code of Ethics, and SQC 1...',
        effectPlaceholder:
          'Explain why neither SA 700 Audit nor SRE 2400 Review can be accepted and state the fee impact...',
        modelCondition:
          'Tapi Agro-Chemicals (an unlisted public company) requested a ₹9.00 Lakhs statutory audit or alternative SRE 2400 review, while EX-05 revealed an active ₹6.50 Lakhs bookkeeping/Ind AS accounting retainer (which prepared FY 2025–26 ledgers) and Partner Engagement Partner Neeraj Desai’s spouse holding ₹2.40 Lakhs face-value equity shares.',
        modelCriteria:
          'Companies Act, 2013 Section 144 prohibits bookkeeping for statutory audit clients; Section 141(3)(d) & Rule 10 disqualify auditors whose relative holds securities exceeding ₹1.00 Lakh face value (here ₹1.40 Lakhs excess); Section 139 prohibits replacing a mandatory statutory audit with a review; and ICAI Code of Ethics bars both audits and reviews under insurmountable self-review and financial-interest threats.',
        modelEffect:
          'The firm must decline INQ-03 outright (forgoing ₹9.00 Lakhs fee) to prevent unlawful appointment, severe independence breaches, and NFRA/ICAI disciplinary liability.',
      },
      {
        id: 'find-3',
        title: 'Finding 3 — Multi-Engagement Unbundling & Statutory Auditor Rule (INQ-05 Malwa Renewable Grid)',
        prompt:
          'Record Condition, Criteria, and Effect from cross-checking INQ-05 (EX-03) against EX-05.',
        conditionPlaceholder:
          'Describe the three bundled deliverables requested in INQ-05 and the existing firm role revealed in EX-05...',
        criteriaPlaceholder:
          'Cite SRE 2410 (vs. SRE 2400), SAE 3400, SRS 4400, and SQC 1 scoping rules...',
        effectPlaceholder:
          'Specify how the ₹8.40 Lakhs mandate must be unbundled into separate engagement letters and reports...',
        modelCondition:
          'Malwa Renewable Grid requested one consolidated "SRE 2400 Limited Assurance Report" (₹8.40 Lakhs) combining Q3 interim financial statements, 5-year cash-flow forecasts, and 25 debt-covenant voucher checks, while EX-05 confirmed our firm is already Malwa’s statutory auditor for FY 2025–26.',
        modelCriteria:
          'Because the firm is the statutory auditor, Q3 interim review is governed by SRE 2410 (not SRE 2400). Five-year prospective financial information requires SAE 3400 (moderate assurance on assumptions/presentation, never guaranteeing results), and 25-voucher covenant checks require SRS 4400 (No Assurance, factual findings only). Blending incompatible assurance levels in one report misleads users.',
        modelEffect:
          'Reject the single bundled letter and rescope INQ-05 into three distinct engagement letters with separate fee allocations and separate reports under SRE 2410, SAE 3400, and SRS 4400 (restricted distribution).',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Classifying the Six Single-Standard Client Inquiries',
      context:
        'Six of the eight inquiries (INQ-01, INQ-02, INQ-04, INQ-06, INQ-07, and INQ-08) passed independence clearance in EX-05 and map to a single governing ICAI Engagement Standard.',
      prompt:
        'Which classification matrix correctly maps all six clean single-standard inquiries to their governing ICAI standards?',
      options: [
        {
          id: 'opt-a',
          text: 'SA 700 Audit: INQ-04 (Vidarbha) | SRE 2400 Review: INQ-02 (Konark) & INQ-08 (Betwa) | SRS 4400 AUP: INQ-01 (Meridian) & INQ-07 (Satluj) | SRS 4410 Compilation: INQ-06 (Chambal).',
        },
        {
          id: 'opt-b',
          text: 'SA 700 Audit: INQ-04 (Vidarbha) | SRE 2400 Review: INQ-01 (Meridian), INQ-02 (Konark) & INQ-08 (Betwa) | SRS 4400 AUP: INQ-07 (Satluj) | SRS 4410 Compilation: INQ-06 (Chambal).',
        },
        {
          id: 'opt-c',
          text: 'SA 700 Audit: INQ-04 (Vidarbha) & INQ-07 (Satluj) | SRE 2400 Review: INQ-02 (Konark) & INQ-08 (Betwa) | SRS 4400 AUP: INQ-01 (Meridian) & INQ-06 (Chambal).',
        },
        {
          id: 'opt-d',
          text: 'SA 700 Audit: INQ-04 (Vidarbha) | SRE 2410 Review: INQ-02 (Konark) & INQ-08 (Betwa) | SRS 4400 AUP: INQ-01 (Meridian) & INQ-07 (Satluj) | SRS 4410 Compilation: INQ-06 (Chambal).',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1,
      standardReference: 'SA 700 (Revised); SRE 2400 (Revised); SRS 4400; SRS 4410 (Revised)',
      debriefExplanation:
        'INQ-04 is a full statutory audit (SA 700). INQ-02 and INQ-08 are historical financial statement reviews by a practitioner who is NOT the statutory auditor (SRE 2400 — not SRE 2410). INQ-01 (inventory rate match + footing) and INQ-07 (140 shipping bills vs. BRC checklist) are Agreed-Upon Procedures (SRS 4400 — never SRE 2400). INQ-06 (assembling raw ledgers with zero verification/assurance) is a Compilation Engagement (SRS 4410).',
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Cross-Exhibit Acceptance Decision on INQ-03 (Tapi Agro) & INQ-05 (Malwa Renewable)',
      context:
        'Cross-checking EX-02 and EX-03 against EX-05 uncovered critical relationship and independence facts affecting INQ-03 (₹9.00 Lakhs) and INQ-05 (₹8.40 Lakhs).',
      prompt:
        'What is the compliant acceptance decision for INQ-03 and INQ-05 under ICAI Standards and the Companies Act, 2013?',
      options: [
        {
          id: 'opt-a',
          text: 'Decline INQ-03 (₹6.5L bookkeeping u/s 144 + spouse ₹2.4L > ₹1L u/s 141(3)(d)); unbundle INQ-05 into SRE 2410, SAE 3400 (forecasts) & SRS 4400 (25 vouchers).',
        },
        {
          id: 'opt-b',
          text: 'Accept INQ-03 strictly as an SRE 2400 Review (avoiding Companies Act Section 144 statutory audit restrictions), and unbundle INQ-05 into two engagements under SRE 2400 (interim review + forecasts) and SRS 4400 (25 vouchers).',
        },
        {
          id: 'opt-c',
          text: 'Decline both INQ-03 and INQ-05 outright because an existing statutory auditor is prohibited under Section 144 from performing any interim review, forecast examination, or agreed-upon voucher verification for an audit client.',
        },
        {
          id: 'opt-d',
          text: 'Accept INQ-03 as an SA 700 audit after transferring the bookkeeping retainer to another partner within the firm, and accept INQ-05 as a single SRE 2410 engagement covering all three bond-refinancing deliverables.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-03', 'EX-05'],
      weight: 1.5,
      standardReference:
        'Companies Act, 2013 Sec 139, 141(3)(d), 144; ICAI Code of Ethics; SRE 2410; SAE 3400; SRS 4400',
      debriefExplanation:
        'INQ-03 cannot be accepted as either an audit (violates Sec 144 bookkeeping prohibition & Sec 141(3)(d) ₹1.00 Lakh face-value shareholding cap) or a review (Companies Act forbids replacing statutory audit with review, and ICAI Code of Ethics mandates independence—self-review from preparing FY26 books cannot be cured by shifting partners). INQ-05 does not violate Sec 144, but because we are already Malwa’s statutory auditor, Q3 interim review MUST follow SRE 2410 (not SRE 2400), while 5-year forecasts require SAE 3400 and 25 covenant vouchers require SRS 4400—each with a separate engagement letter and separate report.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Drafting Compliant SRS 4400 Factual Findings for Meridian Logistics Ltd. (INQ-01)',
      context:
        'After executing the two agreed procedures on Meridian Logistics Ltd.’s ₹18.40 Crore warehouse inventory schedule (EX-06), you must select the exact reporting paragraph for the Bank of Maharashtra submission.',
      prompt:
        'Which draft report paragraph complies fully with SRS 4400 (¶18) and ICAI Ethical Standards?',
      options: [
        {
          id: 'opt-a',
          text: '"We performed the agreed procedures on the ₹18.40 Cr schedule and report factual findings (LOT-02 rate, LOT-03 footing). This is not an audit/review: NO assurance. Restricted to Meridian & Bank of Maharashtra."',
        },
        {
          id: 'opt-b',
          text: '"Based on our agreed-upon invoice matching and re-footing of the ₹18.40 Cr inventory schedule, nothing has come to our attention that causes us to believe the adjusted inventory schedule (after removing the LOT-02 and LOT-03 variances) is materially misstated in any respect."',
        },
        {
          id: 'opt-c',
          text: '"In our opinion, except for the downward adjustments required across LOT-02 and LOT-03, the 31 March 2026 Warehouse Inventory Schedule of Meridian Logistics Ltd. gives a true and fair view of inventory valuation in accordance with applicable accounting standards."',
        },
        {
          id: 'opt-d',
          text: '"We have verified the inventory schedule under SRS 4400 and provide limited comfort that the remaining lots (LOT-01 and LOT-04) are fairly valued and free from obsolescence; this certificate may be circulated to any prospective lender."',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-06'],
      weight: 1.5,
      standardReference: 'SRS 4400 ¶18; ICAI Ethical Standards Board Guidelines',
      debriefExplanation:
        'SRS 4400 ¶18 mandates: (1) stating the exact agreed procedures performed, (2) reporting objective factual findings (including exact errors/exceptions found: ₹0.45 Cr + ₹0.25 Cr = ₹0.70 Cr), (3) explicitly stating that the procedures do not constitute an audit or review and therefore NO assurance is expressed, and (4) restricting distribution strictly to the parties who agreed to the procedures (Meridian & Bank of Maharashtra). Draft B illegally injects SRE 2400 negative assurance; Draft C expresses an SA 700/705 qualified opinion; Draft D gives unauthorized limited comfort and unrestricted circulation.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Meridian Logistics CFO Demands Limited Assurance Comfort Wording',
      context:
        'Upon seeing your draft SRS 4400 scope and factual findings template, Meridian Logistics CFO Vikramaditya Menon calls to push back.',
      dialogue: [
        {
          speaker: 'Vikramaditya Menon',
          role: 'CFO, Meridian Logistics Ltd.',
          statement:
            'Look, you already checked 100% of our four depots totalling ₹18.40 Crore, and we are happy to book the ₹0.70 Crore correction right away so the final sheet ties to ₹17.70 Crore! Bank of Maharashtra’s credit committee dislikes a dry table of factual findings—just add one standard sentence saying "Nothing has come to our attention indicating the revised ₹17.70 Crore inventory is materially misstated." It is only limited assurance, not a full audit, and we are paying ₹3.50 Lakhs!',
        },
        {
          speaker: 'Engagement Acceptance & Scoping Manager',
          role: 'Your Desk',
          statement:
            'Checking 100% of invoice prices and sheet totals still does not equate to a review or audit of inventory—let me explain why under SRS 4400 and ICAI Ethical Standards.',
        },
      ],
      prompt: 'How must you respond to CFO Vikramaditya Menon’s pushback?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse negative assurance in SRS 4400: rate/footing checks miss existence, title & NRV; unauthorized comfort breaches SRS 4400/Ethics—issue factual findings or rescope into an assurance engagement.',
        },
        {
          id: 'opt-b',
          text: 'Insert the sentence "Nothing has come to our attention regarding invoice rates or arithmetic footing" inside the SRS 4400 report as a compromise, since limiting the negative assurance phrase to the two procedures tested avoids expressing an audit opinion.',
        },
        {
          id: 'opt-c',
          text: 'Reclassify INQ-01 as an SRE 2400 Limited Assurance Review at the same ₹3.50 Lakhs fee once Meridian books the ₹0.70 Crore adjustment, because 100% invoice checking exceeds the inquiry-and-analytics threshold of SRE 2400.',
        },
        {
          id: 'opt-d',
          text: 'Issue the SRS 4400 Factual Findings report cleanly to Meridian, and attach a separate informal partner comfort email directly to Bank of Maharashtra’s relationship manager confirming that inventory appears fairly stated.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-06'],
      weight: 1,
      standardReference: 'SRS 4400 ¶18; SRE 2400 (Revised); ICAI Ethical Standards Board Guidelines',
      debriefExplanation:
        'Menon’s argument sounds commercially pragmatic (100% of depots checked; client willing to adjust ₹0.70 Cr), yet adding "nothing has come to our attention..." converts an AUP into an unauthorized Limited Assurance conclusion. Even on 100% of invoices, the two agreed procedures did NOT verify physical existence, cut-off, title, or NRV/obsolescence. Nor can an informal side email bypass SRS 4400. The practitioner must refuse any assurance wording under SRS 4400 or formally rescope into an assurance engagement with full procedures.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Business Development Partner Pushes Back on ₹17.40 Lakhs Fee Risk',
      context:
        'Business Development Partner Engagement Partner Neeraj Desai challenges your declination of INQ-03 (₹9.00 Lakhs) and unbundling of INQ-05 (₹8.40 Lakhs).',
      dialogue: [
        {
          speaker: 'Engagement Partner Neeraj Desai',
          role: 'Business Development Partner',
          statement:
            'You are putting ₹17.40 Lakhs of Q1 fees at risk! First, on Tapi Agro (INQ-03), my wife will sell ₹1.50 Lakhs face value of her shares tomorrow to drop below the ₹1.00 Lakh cap, and our advisory team can pause bookkeeping while we just perform a quick SRE 2400 Review instead of a statutory audit. Second, on Malwa (INQ-05), we ALREADY know their numbers inside out as statutory auditors—why annoy their CFO with three separate engagement letters when one consolidated Limited Assurance report saves everyone time?',
        },
        {
          speaker: 'Engagement Acceptance & Scoping Manager',
          role: 'Your Desk',
          statement:
            'Both shortcuts create direct statutory and ICAI Ethics violations—here is why neither workaround works.',
        },
      ],
      prompt: 'How do you refute Engagement Partner Neeraj Desai’s two workarounds?',
      options: [
        {
          id: 'opt-a',
          text: 'Decline INQ-03 (audit mandatory u/s 139; pausing books can’t cure FY26 self-review u/s 144); require 3 separate letters/reports for INQ-05 (SRE 2410, SAE 3400, SRS 4400).',
        },
        {
          id: 'opt-b',
          text: 'Accept INQ-03 once Engagement Partner Neeraj Desai’s wife sells ₹1.50 Lakhs of shares within 60 days and the advisory division signs a Chinese-wall memo, while still requiring three separate engagement letters for INQ-05.',
        },
        {
          id: 'opt-c',
          text: 'Maintain declination of INQ-03 due to the bookkeeping self-review threat, but compromise on INQ-05 by issuing one consolidated SRE 2410 letter covering Q3 financials and 5-year projections while putting the 25 covenant vouchers in an annexure.',
        },
        {
          id: 'opt-d',
          text: 'Accept INQ-03 as an SRE 2400 Review (since Section 144 applies only to statutory audits) and accept INQ-05 under a single SAE 3400 letter since prospective cash flows carry the highest engagement risk.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-02', 'EX-03', 'EX-05'],
      weight: 1.5,
      standardReference:
        'Companies Act, 2013 Sec 139, 141(3)(d), 144; ICAI Code of Ethics; SQC 1; SRE 2410; SAE 3400; SRS 4400',
      debriefExplanation:
        'Desai’s pushback is partly plausible (divesting shares drops below ₹1.00 Lakh; statutory auditors do know Malwa’s accounts), yet fails completely on core ethics and standards: (1) For INQ-03, our firm ALREADY prepared FY 2025–26 ledgers/trial balance under the ₹6.50 Lakhs bookkeeping retainer—pausing future work or using a Chinese wall cannot eliminate the self-review threat for FY 2025–26, nor can an unlisted public company replace its statutory audit with SRE 2400; (2) For INQ-05, SRE 2410 (historical interim review), SAE 3400 (5-year prospective forecasts), and SRS 4400 (no-assurance voucher AUP) carry fundamentally different responsibilities, assurance levels, and report wordings and MUST have separate engagement letters and separate reports.',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Scope Letter 1 — Meridian Logistics Ltd. (INQ-01: SRS 4400 Agreed-Upon Procedures)',
      prompt:
        'Draft the formal Engagement & Scope Letter to CFO Vikramaditya Menon (Meridian Logistics Ltd.) for INQ-01 (₹3.50 Lakhs fee; ₹18.40 Crore inventory schedule for Bank of Maharashtra). Specify: (1) governing standard (SRS 4400) and rejection of Limited Assurance / Audit Opinion wording; (2) exact nature, timing, and extent of the two agreed procedures (supplier invoice rate match & arithmetic footing, explicitly noting no physical count or NRV valuation); (3) mandatory No-Assurance disclaimer; (4) objective Report of Factual Findings format (illustrating how variances such as LOT-02 ₹0.45 Cr and LOT-03 ₹0.25 Cr = ₹0.70 Cr / 3.80% are reported without opinion); and (5) strict Restricted Distribution clause (Meridian Logistics Ltd. & Bank of Maharashtra only).',
      guidanceNote:
        'Use crisp engagement-letter clauses aligned to SRS 4400 ¶9 and ¶18. Avoid any phrase resembling "true and fair" or "nothing has come to our attention".',
      recommendedWords: '200–300 words',
      minWordCount: 140,
      modelAnswer: [
        'ENGAGEMENT & SCOPE LETTER — AGREED-UPON PROCEDURES (SRS 4400)',
        'To: Mr. Vikramaditya Menon, CFO, Meridian Logistics Ltd. | Cc: Credit Monitoring Desk, Bank of Maharashtra | Fee: ₹3.50 Lakhs + applicable GST.',
        '1. Governing Standard & Scope (SRS 4400 ¶9): We are pleased to confirm acceptance of your engagement to perform Agreed-Upon Procedures in accordance with SRS 4400 ("Engagements to Perform Agreed-Upon Procedures Regarding Financial Information") on your 31 March 2026 Warehouse Inventory Schedule totalling ₹18.40 Crore across four depots (Bhiwandi, Chakan, Taloja, and Vapi). As communicated, we must respectfully decline your request for a "Limited Assurance" or "true-and-fair" comfort certificate, as issuing assurance wording on an AUP engagement violates SRS 4400 and ICAI Ethical Standards.',
        '2. Specific Agreed-Upon Procedures: Strictly as agreed by Meridian Logistics Ltd. and Bank of Maharashtra, our procedures are limited exclusively to: (a) comparing unit valuation rates recorded on the schedule against latest third-party supplier purchase invoices; and (b) verifying the arithmetic accuracy (re-footing) of each depot schedule and the consolidated total. We will NOT perform physical inventory observation, cut-off testing, ownership verification, obsolescence review, or Net Realisable Value (NRV) valuation testing.',
        '3. No Assurance Disclaimer & Report of Factual Findings (SRS 4400 ¶18): Because the above procedures do not constitute either an audit in accordance with Standards on Auditing (SA 700) or a review in accordance with Standards on Review Engagements (SRE 2400), we will NOT express any audit opinion, negative/limited assurance conclusion, or any other form of assurance on the inventory schedule. Our report will set forth solely objective Factual Findings—tabulating every exception identified (e.g., unit-rate variances such as ₹0.45 Crore on LOT-02 and footing errors such as ₹0.25 Crore on LOT-03, aggregating ₹0.70 Crore or 3.80%, yielding a recomputed schedule total of ₹17.70 Crore)—leaving the specified users to draw their own conclusions.',
        '4. Restricted Distribution: Our Report of Factual Findings is intended solely for the information and use of Meridian Logistics Ltd. and Bank of Maharashtra (the parties who have agreed to the procedures) and shall NOT be circulated to or relied upon by any other party.',
      ],
      keyTerms: [
        { term: 'SRS 4400', aliases: ['Agreed-Upon Procedures', 'AUP'], rubricPointId: 'rub-1b', minOccurrences: 1 },
        { term: 'No Assurance', aliases: ['do not express any assurance', 'no opinion', 'neither an audit nor a review'], rubricPointId: 'rub-1c', minOccurrences: 1 },
        { term: 'Factual Findings', aliases: ['objective findings', 'report of factual findings'], rubricPointId: 'rub-1c', minOccurrences: 1 },
        { term: 'Restricted Distribution', aliases: ['restricted solely', 'Bank of Maharashtra', 'intended solely'], rubricPointId: 'rub-1c', minOccurrences: 1 },
        { term: 'Limited Assurance', aliases: ['SRE 2400', 'SA 700', 'ICAI Ethical Standards'], rubricPointId: 'rub-1a', minOccurrences: 1 },
        { term: '0.70', aliases: ['₹0.70 Cr', '0.45', '0.25', '17.70', '3.80%'], rubricPointId: 'rub-1c', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-1a',
          criterion: 'SRS 4400 Classification & Rejection of Unauthorized Assurance',
          detail:
            'Explicitly scopes INQ-01 under SRS 4400 and declines the requested Limited Assurance (SRE 2400) / true-and-fair opinion (SA 700) wording under ICAI Ethical Standards.',
          maxPoints: 5,
        },
        {
          id: 'rub-1b',
          criterion: 'Precise Enumerated Procedures & Scope Boundaries',
          detail:
            'Lists the two exact agreed procedures on the ₹18.40 Cr schedule (invoice rate match & sheet re-footing) and clearly excludes physical counts and NRV/obsolescence valuation.',
          maxPoints: 5,
        },
        {
          id: 'rub-1c',
          criterion: 'No-Assurance Disclaimer, Factual Findings & Restricted Distribution',
          detail:
            'Includes mandatory No-Assurance disclaimer, objective Factual Findings framing (referencing ₹0.45 Cr + ₹0.25 Cr = ₹0.70 Cr / 3.80% variances without opinion), and restriction strictly to Meridian & Bank of Maharashtra.',
          maxPoints: 5,
        },
      ],
    },
    {
      id: 'wq-2',
      title: 'Scope Letter 2 — Malwa Renewable Grid Ltd. (INQ-05: Multi-Engagement Unbundling Proposal)',
      prompt:
        'Draft the formal Scoping & Unbundling Response Letter to VP Finance Devika Rao (Malwa Renewable Grid Ltd.) for INQ-05 (₹8.40 Lakhs quoted bundle for ₹120 Crore green-bond refinancing with Western Infrastructure Finance). Specify: (1) why a single consolidated "SRE 2400 Limited Assurance" engagement letter/report is prohibited; (2) unbundling into three separate engagements with separate engagement letters, fee allocations, and reports: Engagement A under SRE 2410 (explicitly noting our status as FY 2025–26 statutory auditor for the Q3 interim review), Engagement B under SAE 3400 (5-year cash-flow projections FY 2026–31, no guarantee of future outcomes), and Engagement C under SRS 4400 (25 debt-covenant capex vouchers, Factual Findings only, No Assurance, restricted distribution); and (3) clear summary of the distinct assurance level and conclusion wording of each report.',
      guidanceNote:
        'Demonstrate mastery of why SRE 2410 replaces SRE 2400 for an existing statutory auditor and why historical review, prospective examination, and AUPs require separate mandates.',
      recommendedWords: '220–320 words',
      minWordCount: 154,
      modelAnswer: [
        'SCOPING & UNBUNDLING RESPONSE LETTER — MULTI-ENGAGEMENT MANDATE (INQ-05)',
        'To: Ms. Devika Rao, VP Finance, Malwa Renewable Grid Ltd. | Ref: ₹120 Crore Green-Bond Refinancing (Western Infrastructure Finance) | Indicative Combined Fee Pool: ₹8.40 Lakhs (to be allocated across three separate engagement letters).',
        '1. Prohibition on Single Bundled Limited Assurance Report: Thank you for your request. Under ICAI’s Framework for Assurance Engagements, Standards on Review/Assurance/Related Services, and SQC 1, we cannot execute items (a), (b), and (c) under a single consolidated "SRE 2400 Limited Assurance" engagement letter or report. The three deliverables involve different subject matters, different levels of assurance (Limited/Moderate Assurance vs. No Assurance), and mandatory separate reporting standards. Accordingly, we propose unbundling the mandate into three separate engagements with three distinct engagement letters, separately allocated fees, and three separate reports:',
        '2. Engagement A — Review of Q3 FY 2025–26 Interim Financial Statements (SRE 2410 — Limited Assurance): Because Desai, Kulkarni & Associates is already your appointed Statutory Auditor for FY 2025–26, this interim review is governed strictly by SRE 2410 ("Review of Interim Financial Information Performed by the Independent Auditor of the Entity"), NOT SRE 2400. We will perform inquiry and analytical procedures and issue a Limited (Negative) Assurance conclusion ("nothing has come to our attention...") strictly on the historical nine-month interim financial statements ended 31 December 2025.',
        '3. Engagement B — Examination of 5-Year Prospective Cash-Flow Projections (SAE 3400 — Moderate Assurance on Assumptions/Presentation): Prospective financial information (FY 2026–27 to FY 2030–31) cannot be covered by an historical review report. Under SAE 3400, we will examine whether management’s assumptions provide a reasonable basis (distinguishing best-estimate vs. hypothetical assumptions) and whether projections are properly prepared and presented. Our report will explicitly caution that actual results are likely to differ from projections and will NEVER guarantee future DSCR achievement.',
        '4. Engagement C — Agreed-Upon Procedures on 25 Capex Vouchers (SRS 4400 — No Assurance): Comparing 25 specific debt-covenant capex vouchers to bank statements will be conducted under SRS 4400. We will issue a separate Report of Factual Findings expressing NO assurance or opinion, with distribution restricted solely to Malwa Renewable Grid Ltd. and Western Infrastructure Finance.',
      ],
      keyTerms: [
        { term: 'SRE 2410', aliases: ['statutory auditor', 'interim financial information', 'not SRE 2400'], rubricPointId: 'rub-2b', minOccurrences: 1 },
        { term: 'SAE 3400', aliases: ['prospective financial information', '5-year', 'cash-flow projections', 'assumptions'], rubricPointId: 'rub-2b', minOccurrences: 1 },
        { term: 'SRS 4400', aliases: ['Agreed-Upon Procedures', '25 vouchers', 'Factual Findings', 'No Assurance'], rubricPointId: 'rub-2c', minOccurrences: 1 },
        { term: 'separate engagement letters', aliases: ['unbundle', 'three separate', 'separate reports'], rubricPointId: 'rub-2a', minOccurrences: 1 },
        { term: 'Restricted Distribution', aliases: ['Western Infrastructure Finance', 'restricted solely'], rubricPointId: 'rub-2c', minOccurrences: 1 },
        { term: 'Limited Assurance', aliases: ['negative assurance', 'nothing has come to our attention'], rubricPointId: 'rub-2a', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-2a',
          criterion: 'Rejection of Single Blended Report & Unbundling Rationale',
          detail:
            'Explains clearly why one consolidated Limited Assurance letter/report violates ICAI standards due to incompatible subject matters and assurance levels, requiring 3 separate engagement letters, fee allocations, and reports.',
          maxPoints: 5,
        },
        {
          id: 'rub-2b',
          criterion: 'SRE 2410 Statutory-Auditor Rule (Engagement A) & SAE 3400 Forecasts (Engagement B)',
          detail:
            'Correctly assigns Q3 interim review to SRE 2410 (explicitly noting our existing FY26 statutory auditor status rather than SRE 2400) and assigns 5-year projections to SAE 3400 (no guarantee of future DSCR outcomes).',
          maxPoints: 5,
        },
        {
          id: 'rub-2c',
          criterion: 'SRS 4400 Covenant Voucher AUP (Engagement C) & Reporting Separation',
          detail:
            'Assigns the 25-voucher bank check to SRS 4400 with Factual Findings only, mandatory No-Assurance disclaimer, and distribution restricted strictly to Malwa Renewable Grid & Western Infrastructure Finance.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Six Single-Standard Classifications (SA 700 vs. SRE 2400 vs. SRS 4400 vs. SRS 4410)',
      summary:
        'Correctly separating reasonable-assurance audits (INQ-04 SA 700), non-auditor limited-assurance reviews (INQ-02 & INQ-08 SRE 2400), no-assurance agreed-upon procedures (INQ-01 & INQ-07 SRS 4400), and no-assurance compilations (INQ-06 SRS 4410) from commercial client jargon.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04', 'EX-05'],
      standardReference: 'SA 700 (Revised); SRE 2400 (Revised); SRS 4400; SRS 4410 (Revised)',
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-02', 'SMP-04', 'SMP-06'],
    },
    {
      id: 'iss-2',
      title: 'Unauthorized Limited Assurance Trap & SRS 4400 Factual Findings (INQ-01 Meridian Logistics)',
      summary:
        'Meridian Logistics agreed only to supplier invoice rate matching and sheet footing on ₹18.40 Cr inventory (uncovering ₹0.45 Cr LOT-02 rate overstatement + ₹0.25 Cr LOT-03 footing error = ₹0.70 Cr / 3.80%; recomputed total ₹17.70 Cr). Issuing SRE 2400 negative assurance or an SA 700 opinion violates SRS 4400 ¶18 and ICAI Ethical Standards.',
      provingExhibitIds: ['EX-01', 'EX-06'],
      standardReference: 'SRS 4400 ¶9, ¶18; SRE 2400 (Revised); ICAI Ethical Standards Board Guidelines',
      detectionCalculationIds: ['calc-3', 'calc-4'],
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionSampleIds: ['SMP-01'],
    },
    {
      id: 'iss-3',
      title: 'Hidden Twist #1 — Mandatory Declination of INQ-03 (Tapi Agro-Chemicals, ₹9.00 Lakhs)',
      summary:
        'Cross-checking EX-02 against EX-05 uncovered an active ₹6.50 Lakhs/yr bookkeeping retainer (prepared FY26 ledgers — Sec 144 & incurable self-review threat) plus Partner Engagement Partner Neeraj Desai’s spouse holding ₹2.40 Lakhs face-value equity shares (₹1.40 Lakhs above the Sec 141(3)(d) ₹1.00 Lakh cap). Moreover, a company cannot substitute an SRE 2400 review for a mandatory Sec 139 statutory audit.',
      provingExhibitIds: ['EX-02', 'EX-05'],
      standardReference:
        'Companies Act, 2013 Sec 139, 141(3)(d), 144; Rule 10; ICAI Code of Ethics; SQC 1',
      detectionRequiredExhibitIds: ['EX-02', 'EX-05'],
      detectionCalculationIds: ['calc-1', 'calc-2'],
      detectionDecisionIds: ['dec-2', 'dec-5'],
      detectionSampleIds: ['SMP-03'],
    },
    {
      id: 'iss-4',
      title: 'Hidden Twist #2 — Mandatory Unbundling of INQ-05 (Malwa Renewable Grid, ₹8.40 Lakhs)',
      summary:
        'Cross-checking EX-03 against EX-05 proved our firm is already Malwa’s FY 2025–26 statutory auditor. Therefore, Q3 interim review falls under SRE 2410 (NOT SRE 2400), 5-year forecasts require SAE 3400, and 25 debt-covenant voucher checks require SRS 4400—requiring three separate engagement letters and separate reports.',
      provingExhibitIds: ['EX-03', 'EX-05'],
      standardReference: 'SRE 2410; SAE 3400; SRS 4400; SQC 1 (ICAI Framework for Assurance Engagements)',
      detectionRequiredExhibitIds: ['EX-03', 'EX-05'],
      detectionCalculationIds: ['calc-1'],
      detectionDecisionIds: ['dec-2', 'dec-5'],
      detectionSampleIds: ['SMP-05'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'Why is an engagement to review Q3 interim financial statements of an existing statutory audit client governed by SRE 2410 rather than SRE 2400 (Revised)? Does the assurance level differ between the two standards?',
      standardReference: 'SRE 2400 (Revised); SRE 2410',
      suggestedAnswer:
        'Both SRE 2400 (Revised) and SRE 2410 provide Limited Assurance (expressed in negative assurance form: "nothing has come to our attention..."). However, SRE 2400 applies when the practitioner is NOT the statutory auditor of the entity, whereas SRE 2410 applies specifically when the entity’s own independent statutory auditor reviews interim financial information—because the statutory auditor already possesses deep knowledge of the entity’s internal controls and prior audit risks, tailoring inquiry and analytical procedures accordingly.',
    },
    {
      id: 'fq-2',
      question:
        'Is independence required for an SRS 4400 Agreed-Upon Procedures engagement or an SRS 4410 Compilation engagement? What disclosure is mandatory if the practitioner is not independent?',
      standardReference: 'SRS 4400 ¶7; SRS 4410 (Revised); ICAI Code of Ethics',
      suggestedAnswer:
        'Independence is NOT a mandatory requirement under SRS 4400 (AUP) or SRS 4410 (Compilation) because neither engagement expresses an assurance conclusion—unless independence is specifically required by the terms of the engagement or a regulator/lender (as EXIM Trade Bank required in INQ-07). However, where the practitioner is not independent, that fact MUST be explicitly stated in the Report of Factual Findings (SRS 4400) or the Compilation Report (SRS 4410), and all other fundamental ethical principles (integrity, objectivity, professional competence, confidentiality) continue to apply.',
    },
    {
      id: 'fq-3',
      question:
        'Under Companies Act, 2013 Section 141(3)(d) read with Rule 10, if an auditor’s relative holds shares of face value ₹2.40 Lakhs (market value ₹6.80 Lakhs), which figure is tested against the ₹1.00 Lakh limit, and why would even immediate divestment not allow the firm to accept Tapi Agro-Chemicals (INQ-03)?',
      standardReference: 'Companies Act, 2013 Sec 141(3)(d), Sec 144; Rule 10; ICAI Code of Ethics',
      suggestedAnswer:
        'The statutory ceiling of ₹1,00,000 (₹1.00 Lakh) is tested strictly against FACE VALUE (₹2.40 Lakhs here, exceeding by ₹1.40 Lakhs), not market value (₹6.80 Lakhs). Even if the spouse immediately divested ₹1.40 Lakhs+ face value of shares prior to appointment, the firm still CANNOT accept Tapi Agro-Chemicals because its advisory division already prepared FY 2025–26 accounting records/trial balance under an active ₹6.50 Lakhs bookkeeping retainer—creating an uncurable self-review threat under ICAI Code of Ethics and violating Section 144.',
    },
  ],
};
