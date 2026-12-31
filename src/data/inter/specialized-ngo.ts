import type { InterCaseDefinition } from './types';

export const SPECIALIZED_NGO_EXTENSION: InterCaseDefinition = {
  id: 'specialized-ngo',
  clientId: 'ngo',
  caseCode: 'INT-NGO-EXT',
  mode: 'inter',
  title: 'Aasha Foundation — NGO Fund Tracer & Grant Audit',
  subtitle:
    'Cash Book, Grant Deeds, FCRA Designated Bank, Draft Utilisation Certificate, Shared Overheads Reconciliation & Statutory Reporting',
  auditType: 'NGO & Charitable Trust Audit (FY 2025–26)',

  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 4,
    testing: 12,
    confrontation: 3,
    'written-report': 8,
    debrief: 4,
  },

  interSupport: {
    hintLevelPenalties: [1, 1, 2],
    conceptRefresher: {
      title: 'NGO & Trust Audit Recap — Income-tax Act Governance, Funds & FCRA',
      penaltyPoints: 3,
      summary:
        'Plain-language summary of fund accounting rules, tax statute applicability for FY 2025–26, and trust audit reporting.',
      keyPoints: [
        'Which Income-tax Act governs FY 2025–26: The Income-tax Act, 2025 comes into force from 1 April 2026 (Tax Year 2026–27 onwards). Because Aasha Foundation’s reporting period is FY 2025–26 (1 April 2025 to 31 March 2026), it is governed by the Income-tax Act, 1961 (Sec. 11(1)(d), Sec. 12A / 12AB, Sec. 13(1)(c), Form 10B / Form 10BB — verify exact sub-rules and form thresholds).',
        'Restricted vs. Unrestricted Funds: Donor-restricted grants (government project grants, CSR project grants, written Corpus under Sec. 11(1)(d), and FCRA grants) may ONLY be spent on the permitted objects specified in the Grant Deed. General donations support routine administration.',
        'Shared Overheads & Utilisation Certificates (UCs): Never verify a Utilisation Certificate in isolation. Trace vague summary lines back to the Cash Book / Journal Vouchers and test them against the Grant Deed’s eligible-cost clauses.',
        'Specified Person Benefit & Materiality: Even a modest diversion of trust/restricted funds to a Trustee or Specified Person triggers Sec. 13(1)(c) and must be reported in the statutory tax audit report (Form 10B / 10BB) under SA 250 and modified under SA 705 if unadjusted.',
      ],
      references: [
        'Income-tax Act, 1961 (governing FY 2025–26 ending 31 March 2026) vs. Income-tax Act, 2025 (effective 1 April 2026)',
        'Sec. 11(1)(d), Sec. 12A / 12AB, Sec. 13(1)(c) & Form 10B / Form 10BB',
        'FCRA, 2010 — Designated Bank Segregation & 20% Administrative Cap',
        'SA 250 (Consideration of Laws and Regulations) & SA 705 (Modifications to the Opinion)',
      ],
    },
  },

  briefing: {
    clientName: 'Aasha Foundation (NGO Trust)',
    entityProfile:
      'Registered Public Charitable Trust (3 Orphanages: Pune, Nashik & Satara) · FY 2025–26 · Income-tax Act, 1961 Applicable (2025 Act effective 1 Apr 2026)',
    roleTitle: 'Audit Senior — Charitable Trust & FCRA Assurance Desk',
    reportingPeriod: 'FY 2025–26 (1 April 2025 – 31 March 2026)',
    applicableStandards: [
      'Income-tax Act, 1961 (Governing FY 2025–26) · Income-tax Act, 2025 takes effect from 1 April 2026',
      'Sec. 11(1)(d), Sec. 12A / 12AB, Sec. 13(1)(c) & Form 10B / Form 10BB',
      'FCRA, 2010 (Designated FCRA Bank Account & 20% Administrative Expense Cap)',
      'SA 250 (Consideration of Laws and Regulations), SA 500 (Audit Evidence) & SA 705 (Modifications to the Opinion)',
      'ICAI Technical Guide on Accounting for Not-for-Profit Organisations (NPOs)',
    ],
    background: [
      'Alongside your receipt-bucket classification and voucher-diversion review, the Engagement Partner has uploaded the full FY 2025–26 working file for Aasha Foundation: the Multi-Column Cash & Bank Book (EX-01), VidyaShakti & Corpus Grant Deeds (EX-02), the FCRA Designated National Industrial Bank Account (EX-03), Management’s Draft Utilisation Certificate for the ₹40.00 Lakh VidyaShakti Grant (EX-04), Trustee Correspondence (EX-05), and two routine unit memos.',
      'Because the audit year ends on 31 March 2026, compliance is assessed under the Income-tax Act, 1961 (while keeping note that the Income-tax Act, 2025 takes effect from 1 April 2026). Check all section numbers and Form 10B / 10BB thresholds.',
      'Examine the exhibits carefully, verify FCRA and grant fund reconciliations, trace every line of the Draft Utilisation Certificate against the Cash Book and Grant Deed clauses, respond to the Managing Trustee’s pushback, and draft both the Corrected Fund-Wise Statement and Statutory Qualification Paragraph.',
    ],
    objectives: [
      'Verify opening, inflow, utilisation, and closing balances across Corpus, VidyaShakti Restricted Grant, FCRA, and Unrestricted General funds.',
      'Confirm FCRA designated bank segregation and compliance with the 20% administrative expense cap.',
      'Cross-check every line item on Draft Utilisation Certificate (EX-04) against Cash Book vouchers (EX-01) and Grant Deed eligibility clauses (EX-02).',
      'Compile a reconciled Fund-Wise Statement and a compliant qualification paragraph under SA 705 / SA 250 & Income-tax Act, 1961.',
    ],
    financialSnapshot: [
      {
        label: 'Governing Tax Statute',
        value: 'IT Act, 1961',
        sublabel: 'FY 2025–26 (2025 Act w.e.f. 1 Apr 2026)',
      },
      {
        label: 'VidyaShakti Restricted Grant',
        value: '₹40.00 Lakhs',
        sublabel: 'Draft UC Claims ₹38.40L Utilised',
      },
      {
        label: 'FCRA Vaccination Fund',
        value: '₹33.60 Lakhs',
        sublabel: 'Op ₹4.50L + Grant ₹28.50L + Int ₹0.60L',
      },
      {
        label: 'Unrestricted General Funds',
        value: '₹36.90 Lakhs',
        sublabel: 'Op ₹6.50L + Receipts ₹30.40L',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Do not sign a Utilisation Certificate just because the arithmetic down the column adds up. Trace vague summary lines back to journal vouchers in the Cash Book and match them word-for-word against the Grant Deed."',
  },

  exhibits: [
    {
      id: 'ngo-ex-01',
      code: 'EX-01',
      title: 'Multi-Fund Cash Book & Bank Ledger Summary (FY 2025–26)',
      category: 'Cash Book & Vouchers',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Master cash and bank summary revealing exact receipts, opening/closing balances across funds, and details of JV-612 (₹3.00 Lakhs — 60% of Pune Head-Office rent/electricity/admin) and JV-648 (₹1.80 Lakhs — 60% of gala & software) charged directly to the VidyaShakti Restricted Grant Bank A/c.',
      summary:
        'Full-year summary of inflows and disbursements across Unrestricted General Fund, VidyaShakti Restricted Grant Bank A/c, FCRA Designated Bank A/c, and Corpus FD.',
      unitNote:
        'Amounts in ₹ (Rupees). Liquid closing balances across General (₹7.60L draft), VidyaShakti (₹1.60L draft), and FCRA (₹9.20L) total ₹18,40,000 before audit adjustment; Corpus FD = ₹47,00,000.',
      columns: [
        { key: 'voucherRef', label: 'Ref / Date', type: 'text' },
        { key: 'fundAccount', label: 'Fund Account', type: 'text', filterable: true },
        { key: 'flowType', label: 'Flow', type: 'text', filterable: true },
        { key: 'particulars', label: 'Cash Book / Journal Narration', type: 'text' },
        { key: 'amountRs', label: 'Amount (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          voucherRef: 'OP · 01 Apr 25',
          fundAccount: 'Corpus Endowment FD',
          flowType: 'Receipt / Balance',
          particulars: 'Opening Earmarked Bank FD (Sec. 11(5) compliant)',
          amountRs: 3500000,
        },
        {
          voucherRef: 'REC-1044 · 19 Aug 25',
          fundAccount: 'Corpus Endowment FD',
          flowType: 'Receipt / Balance',
          particulars: 'Written Corpus Donation placed in earmarked FD (Sec. 11(1)(d))',
          amountRs: 1200000,
        },
        {
          voucherRef: 'REC-1081 · 10 May 25',
          fundAccount: 'VidyaShakti Restricted Grant',
          flowType: 'Receipt / Balance',
          particulars: 'VidyaShakti Rural Education & Nutrition Grant received in Grant Bank A/c',
          amountRs: 4000000,
        },
        {
          voucherRef: 'JV-301..540 · FY26',
          fundAccount: 'VidyaShakti Restricted Grant',
          flowType: 'Disbursement',
          particulars: 'Nutrition & Milk Supplies (Nashik & Satara orphanages — bills verified)',
          amountRs: 1420000,
        },
        {
          voucherRef: 'JV-340..580 · FY26',
          fundAccount: 'VidyaShakti Restricted Grant',
          flowType: 'Disbursement',
          particulars: 'School Uniforms, Textbooks & Classroom Desks (unit delivery verified)',
          amountRs: 1180000,
        },
        {
          voucherRef: 'JV-402..595 · FY26',
          fundAccount: 'VidyaShakti Restricted Grant',
          flowType: 'Disbursement',
          particulars: 'Direct Unit Classroom Teacher & Caregiver Stipends (Nashik & Satara)',
          amountRs: 760000,
        },
        {
          voucherRef: 'JV-612 · 20 Feb 26',
          fundAccount: 'VidyaShakti Restricted Grant',
          flowType: 'Disbursement',
          particulars:
            'Transfer: 60% Apportionment of Pune Head-Office Rent, Electricity & Trustee Office Admin (Total ₹5,00,000 × 60%)',
          amountRs: 300000,
        },
        {
          voucherRef: 'JV-648 · 26 Mar 26',
          fundAccount: 'VidyaShakti Restricted Grant',
          flowType: 'Disbursement',
          particulars:
            'Transfer: 60% Apportionment of Annual Fundraising Gala & General Tally/Audit Software Renewal (Total ₹3,00,000 × 60%)',
          amountRs: 180000,
        },
        {
          voucherRef: 'OP · 01 Apr 25',
          fundAccount: 'Unrestricted General Fund',
          flowType: 'Receipt / Balance',
          particulars: 'Opening Cash & General Bank Balance',
          amountRs: 650000,
        },
        {
          voucherRef: 'REC-1062/65/69 · FY26',
          fundAccount: 'Unrestricted General Fund',
          flowType: 'Receipt / Balance',
          particulars: 'Charity Marathon ₹14.20L + UPI Walk-in ₹9.80L + Patron Dues ₹6.40L',
          amountRs: 3040000,
        },
        {
          voucherRef: 'PV-101..610 · FY26',
          fundAccount: 'Unrestricted General Fund',
          flowType: 'Disbursement',
          particulars: 'Direct Orphanage Groceries, Staff Payroll & Home Repairs (Vouched)',
          amountRs: 2610000,
        },
        {
          voucherRef: 'JV-613/649 · Mar 26',
          fundAccount: 'Unrestricted General Fund',
          flowType: 'Disbursement',
          particulars: 'Remaining 40% Balance of Pune HO Rent/Utilities (₹2.00L) & Gala/Software (₹1.20L)',
          amountRs: 320000,
        },
        {
          voucherRef: 'NET · 31 Mar 26',
          fundAccount: 'FCRA Designated Bank A/c',
          flowType: 'Receipt / Balance',
          particulars: 'FCRA Net Closing Bank Balance per EX-03 (Op ₹4.50L + ₹28.50L + ₹0.60L − ₹24.40L)',
          amountRs: 920000,
        },
      ],
      footnote:
        'Draft Closing Balances per Cash Book (31 Mar 2026): Corpus FD = ₹47,00,000 | VidyaShakti Restricted Grant = ₹1,60,000 (₹40.00L − ₹38.40L) | Unrestricted General Fund = ₹7,60,000 (₹36.90L − ₹29.30L) | FCRA Bank = ₹9,20,000.',
    },
    {
      id: 'ngo-ex-02',
      code: 'EX-02',
      title: 'Executed Grant Deeds & Endowment Letters (VidyaShakti & Corpus)',
      category: 'Grant Agreements',
      date: '10 May 2025',
      kind: 'document',
      issuer: 'VidyaShakti Grant Council & Donor Estate',
      referenceNo: 'VS-EDU-2025-88',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes binding donor restrictions: Clause 4.3 of the VidyaShakti Grant Deed strictly forbids charging Pune Head-Office rent, utilities, trustee office admin, software, or general fundraising costs to the ₹40.00 Lakh grant.',
      summary:
        'Key operative terms extracted from the ₹40,00,000 VidyaShakti Grant Deed and the Corpus Endowment Letter.',
      sections: [
        {
          heading: 'Part A — VidyaShakti Rural Education & Nutrition Grant Deed (₹40,00,000)',
          paragraphs: [
            'Sanction Ref: VS-EDU-2025-88 (Dated 10 May 2025) | Sanctioned Principal: ₹40,00,000 | Period Covered: FY 2025–26 (1 April 2025 to 31 March 2026).',
            'Clause 4.1 (Permitted Objects): Funds shall be utilised exclusively at the Nashik Girls Wing and Satara Rural Unit for student nutrition & milk supplies, school uniforms & textbooks, classroom furniture, and direct unit classroom teacher/caregiver stipends.',
            'Clause 4.3 (Zero Overhead Prohibition): No part of the Grant shall be applied toward Pune Head-Office premises rent, head-office electricity or utilities, Managing Trustee office administration, accounting or audit software renewals, or general public fundraising gala expenses. All such central shared overheads shall be met exclusively from the Grantee’s Unrestricted General Fund.',
            'Clause 5.2 (Unspent Balance Treatment): Any unspent grant balance at 31 March 2026 after excluding ineligible charges shall remain restricted in a separate unspent grant liability/reserve pending donor rollover approval or refund.',
          ],
        },
        {
          heading: 'Part B — Estate Corpus Endowment Direction (₹12,00,000 + ₹35,00,000 Op)',
          paragraphs: [
            'Written donor instruction (REC-1044): “Sum of ₹12,00,000 to be held permanently as part of the Trust’s Corpus under Sec. 11(1)(d) of the Income-tax Act, 1961 (applicable to FY 2025–26), invested in approved modes.” Matches existing ₹35,00,000 Corpus FD.',
          ],
        },
      ],
      footerNote:
        'Note: Because FY 2025–26 ends on 31 March 2026, compliance is evaluated under the Income-tax Act, 1961; the Income-tax Act, 2025 applies prospectively from 1 April 2026.',
    },
    {
      id: 'ngo-ex-03',
      code: 'EX-03',
      title: 'FCRA Designated National Industrial Bank Bank Account & Administrative Cap Ledger (FY 2025–26)',
      category: 'FCRA Account',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Verifies dedicated FCRA bank segregation (Op ₹4.50L + Receipt ₹28.50L + Bank Interest ₹0.60L = ₹33.60L available), vouched project outlay (₹21.30L direct + ₹3.10L FCRA admin = ₹24.40L), Closing FCRA Balance (₹9.20L), and admin ratio (10.88% vs. 20% FCRA, 2010 limit).',
      summary:
        'Summary of all inflows, project disbursements, permitted administrative expenses, and closing balance in the designated FCRA bank account.',
      unitNote:
        'Amounts in ₹ (Rupees). Governed by FCRA, 2010 & FCRA Rules (20% cap on administrative expenses from foreign contribution receipts).',
      columns: [
        { key: 'ref', label: 'Ref / Date', type: 'text' },
        { key: 'head', label: 'FCRA Ledger Line Item', type: 'text', filterable: true },
        { key: 'amountRs', label: 'Amount (₹)', type: 'currency', align: 'right' },
        { key: 'auditCheck', label: 'Verification & Compliance Status', type: 'text' },
      ],
      rows: [
        {
          ref: '01 Apr 2025',
          head: 'Opening FCRA Designated Bank Balance',
          amountRs: 450000,
          auditCheck: 'Agreed to prior-year audited balance & National Industrial Bank bank confirmation',
        },
        {
          ref: 'REC-1049 · 18 Jul 25',
          head: 'Global Child Aid Foundation — Foreign Grant',
          amountRs: 2850000,
          auditCheck: 'Credited directly to National Industrial Bank Sansad Marg New Delhi FCRA A/c',
        },
        {
          ref: 'FY 2025–26',
          head: 'Bank Interest Credited in FCRA Account',
          amountRs: 60000,
          auditCheck: 'Verified to bank statements (Total Available = ₹33,60,000)',
        },
        {
          ref: 'FC-01..FC-18',
          head: 'Direct Rural Vaccination Camps, Cold-Chain Vans & Medicines',
          amountRs: -2130000,
          auditCheck: '100% vouched to cold-chain vendor bills & rural camp logs',
        },
        {
          ref: 'FC-ADM-01..04',
          head: 'Permitted FCRA Project Coordination & Compliance Filing',
          amountRs: -310000,
          auditCheck: '3,10,000 / 28,50,000 = 10.88% of foreign contribution (< 20% FCRA cap)',
        },
        {
          ref: '31 Mar 2026',
          head: 'Closing FCRA Bank Balance',
          amountRs: 920000,
          auditCheck: 'Reconciled to 31 Mar 2026 FCRA bank balance certificate (zero domestic mixing)',
        },
      ],
    },
    {
      id: 'ngo-ex-04',
      code: 'EX-04',
      title: 'Draft Utilisation Certificate — VidyaShakti Grant (For CA Certification)',
      category: 'Utilisation Certificate',
      date: '08 April 2026',
      kind: 'document',
      issuer: 'Trust Accountant — Aasha Foundation',
      referenceNo: 'AF-UC-VS-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Shows management claiming ₹38,40,000 utilised (leaving ₹1,60,000 unspent) by burying JV-612 & JV-648 (₹4,80,000) under a benign-sounding line “Program Facilitation & Unit Support Allocation” without disclosing they are Head-Office shared overheads prohibited by EX-02 Clause 4.3.',
      summary:
        'Draft Utilisation Certificate (UC) submitted by the Trust Accountant for statutory auditor sign-off under Grant Ref VS-EDU-2025-88.',
      sections: [
        {
          heading: 'Certificate Summary Table (Prepared by Trust Accountant)',
          paragraphs: [
            '1. Opening Unspent Balance (01 April 2025): ₹0',
            '2. Grant Received During FY 2025–26 (REC-1081): ₹40,00,000',
            '3. Eligible Direct Expenditure Claimed:',
            '   · Nutrition & Milk Supplies (Nashik & Satara Units): ₹14,20,000',
            '   · School Uniforms, Textbooks & Classroom Desks: ₹11,80,000',
            '   · Direct Unit Teacher & Caregiver Stipends: ₹7,60,000',
            '   · Program Facilitation & Unit Support Allocation (Ref: JV-612 & JV-648): ₹4,80,000',
            '4. Total Claimed Grant Utilisation (FY 2025–26): ₹38,40,000 (96.0%)',
            '5. Unspent Closing Grant Balance (31 March 2026): ₹1,60,000',
          ],
        },
        {
          heading: 'Proposed Auditor Certification Paragraph (Unsigned)',
          paragraphs: [
            '“Certified that out of ₹40,00,000 sanctioned under Grant VS-EDU-2025-88, a sum of ₹38,40,000 has been utilised strictly in accordance with the terms and conditions of the Grant Deed, leaving ₹1,60,000 unspent at 31 March 2026.”',
          ],
        },
      ],
    },
    {
      id: 'ngo-ex-05',
      code: 'EX-05',
      title: 'Email Thread: Managing Trustee & Accountant on Overheads & Tax Audit Forms',
      category: 'Client Correspondence',
      date: '14 April 2026',
      kind: 'email',
      subject: 'RE: VidyaShakti Overhead Apportionment, Form 10B/10BB & FY26 Audit Sign-Off',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents management admitting the 60% shared overhead shift to VidyaShakti Grant (to boost General Fund closing balance) and pressuring the auditor to sign the UC and keep the statutory report clean.',
      summary:
        'Internal trust correspondence explaining why 60% of central Pune Head-Office rent, fundraising gala, and accounting software costs were posted to VidyaShakti Grant.',
      thread: [
        {
          id: 'ngo-em-1',
          from: 'Trust Accountant <accounts@aashafoundation.example>',
          to: 'Managing Trustee <trustee@aashafoundation.example>',
          timestamp: '09 April 2026 · 04:10 PM',
          body: [
            'Sir,',
            'With the general charity gala, Tally/audit software renewal (₹3,00,000 total) and Pune Head Office rent & utilities (₹5,00,000 total), charging all ₹8,00,000 to Unrestricted General Fund would drop our General Fund closing balance down to ₹2,80,000.',
            'To keep General Fund reserves healthier at ₹7,60,000, I transferred 60% (₹4,80,000 via JV-612 and JV-648) to the VidyaShakti Grant and labelled it “Program Facilitation & Unit Support Allocation” on the Draft Utilisation Certificate.',
            'Also please confirm with the auditors whether Form 10B or Form 10BB applies for FY 2025–26 since the new Income-tax Act, 2025 began on 1 April 2026.',
          ],
        },
        {
          id: 'ngo-em-2',
          from: 'Managing Trustee <trustee@aashafoundation.example>',
          to: 'Audit Desk <audit.desk@deshmukhca.example>',
          timestamp: '14 April 2026 · 10:30 AM',
          body: [
            'Dear Audit Team,',
            'All three orphanages depend on our Pune Head Office and software! Charging 60% (₹4.80 Lakhs) of those common costs to VidyaShakti is fair cost-sharing—please certify the ₹38.40 Lakh Draft UC and treat both the overhead split and that personal advance voucher you spotted as minor governance notes without qualifying our Income-tax audit report.',
          ],
        },
      ],
    },
    {
      id: 'ngo-ex-06',
      code: 'EX-06',
      title: 'Nashik Unit Republic Day Celebration & Volunteer Roster',
      category: 'Routine Operational File',
      date: '26 January 2026',
      kind: 'document',
      issuer: 'Nashik Hostel Warden — Aasha Foundation',
      referenceNo: 'AF-NSK-2026-09',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine operational distractor: details weekend volunteer shifts and ₹18,500 petty snack vouchers properly paid from Unrestricted General Fund inside PV-101..610 with zero compliance defect.',
      summary:
        'Routine orphanage Republic Day cultural programme attendance roster and minor refreshment settlement note.',
      sections: [
        {
          heading: 'Event Summary & Refreshment Vouchers',
          paragraphs: [
            'Eighteen student volunteers participated in the 26 January 2026 flag-hoisting ceremony at Nashik Girls Wing. Petty snacks and stationery prizes totalling ₹18,500 were paid cleanly out of the Unrestricted General Fund petty cash box and duly included inside PV-101..610 (₹26,10,000).',
          ],
        },
      ],
    },
    {
      id: 'ngo-ex-07',
      code: 'EX-07',
      title: 'Head-Office Fire Extinguisher AMC Renewal Quotation (FY 2026–27)',
      category: 'Routine Admin Quote',
      date: '29 March 2026',
      kind: 'document',
      issuer: 'SafeGuard Fire Systems (Fictional Vendor)',
      referenceNo: 'QTN-2026-441',
      isKeyEvidence: false,
      evidenceRationale:
        'Administrative distractor: forward-looking FY 2026–27 quotation of ₹24,000 for refilling 12 fire extinguishers; carries no accounting impact on FY 2025–26 fund balances or audit report.',
      summary:
        'Vendor quotation for upcoming annual fire-extinguisher inspection contract starting April 2026.',
      sections: [
        {
          heading: 'Quotation Summary (Prospective FY 2026–27)',
          paragraphs: [
            'Annual maintenance quotation for 12 ABC dry-powder cylinders across Pune, Nashik, and Satara premises at ₹2,000 per cylinder (₹24,000 total for FY 2026–27). Purchase order not yet issued at 31 March 2026.',
          ],
        },
      ],
    },
  ],

  calculations: [
    {
      id: 'ngo-calc-01',
      stage: 'risk-materiality',
      title: 'Closing FCRA Designated Bank Balance (31 March 2026)',
      prompt:
        'Using EX-03 (FCRA Designated Bank Account), verify the Closing FCRA Bank Balance in ₹ Lakhs as at 31 March 2026.',
      formatHint: 'Enter balance in ₹ Lakhs up to 2 decimal places (e.g., 9.20).',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 9.2,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ngo-ex-03'],
      solutionSteps:
        'Opening Balance ₹4.50L + Foreign Grant ₹28.50L + FCRA Bank Interest ₹0.60L = ₹33.60L available. Less Direct Project Expenses ₹21.30L and Permitted FCRA Admin ₹3.10L (= ₹24.40L utilised) → Closing FCRA Bank Balance = ₹9.20 Lakhs (FCRA admin share = 3.10 / 28.50 = 10.88% < 20% cap).',
      hints: {
        level1: 'Check every inflow and outflow row inside EX-03.',
        level2: 'Add Opening + Foreign Receipt + Interest, then subtract Direct Project and FCRA Admin expenses.',
        level3: '(4.50 + 28.50 + 0.60) − (21.30 + 3.10) = 33.60 − 24.40 = ₹9.20 Lakhs.',
      },
    },
    {
      id: 'ngo-calc-02',
      stage: 'testing',
      title: 'Total Grant-Ineligible Vouchers Included in Draft UC Line 4',
      prompt:
        'Cross-check Draft Utilisation Certificate Line 4 (“Program Facilitation & Unit Support Allocation”, EX-04) against EX-01 (Cash Book) and EX-02 (Grant Deed Clause 4.3) to quantify the ineligible shared overhead charged to VidyaShakti Grant (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 4.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ngo-ex-01', 'ngo-ex-02', 'ngo-ex-04'],
      solutionSteps:
        'JV-612 (₹3.00 Lakhs = 60% of Pune HO Rent & Electricity) + JV-648 (₹1.80 Lakhs = 60% of Gala & General Software) = ₹4.80 Lakhs. Both categories are explicitly banned by VidyaShakti Grant Deed Clause 4.3 (EX-02).',
      hints: {
        level1: 'Look up JV-612 and JV-648 inside EX-01 Cash Book and read EX-02 Clause 4.3.',
        level2: 'Sum the two disallowed central overhead apportionments booked to VidyaShakti Restricted Grant.',
        level3: '₹3.00 Lakhs (JV-612) + ₹1.80 Lakhs (JV-648) = ₹4.80 Lakhs.',
      },
    },
    {
      id: 'ngo-calc-03',
      stage: 'testing',
      title: 'Corrected Unspent VidyaShakti Restricted Grant Balance (31 March 2026)',
      prompt:
        'After excluding ineligible vouchers from the ₹40.00 Lakh VidyaShakti Grant (EX-02 & EX-04), compute the true unspent restricted grant balance as at 31 March 2026.',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 6.4,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ngo-ex-01', 'ngo-ex-02', 'ngo-ex-04'],
      solutionSteps:
        'True Eligible Grant Utilisation = ₹14.20L + ₹11.80L + ₹7.60L = ₹33.60 Lakhs (or Draft UC ₹38.40L − ₹4.80L ineligible = ₹33.60L). Corrected Unspent Restricted Grant = ₹40.00L − ₹33.60L = ₹6.40 Lakhs (vs. ₹1.60L reported in Draft UC).',
      hints: {
        level1: 'Compare the ₹40.00 Lakh total grant received against only the expenses permitted by Clause 4.1.',
        level2: 'Corrected Unspent = Grant Received (₹40.00L) − Eligible Utilisation (₹38.40L − Disallowed ₹4.80L).',
        level3: '₹40.00L − ₹33.60L = ₹6.40 Lakhs (which equals Draft ₹1.60L + Restored ₹4.80L).',
      },
    },
    {
      id: 'ngo-calc-04',
      stage: 'testing',
      title: 'Corrected Closing Unrestricted General Fund Balance (31 March 2026)',
      prompt:
        'Once the disallowed Head-Office shared overheads verified above are reclassified back from VidyaShakti Grant to the Unrestricted General Fund (EX-01), compute the corrected Closing Unrestricted General Fund balance.',
      formatHint: 'Enter amount in ₹ Lakhs up to 2 decimal places.',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 2.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ngo-ex-01', 'ngo-ex-05'],
      solutionSteps:
        'Available Unrestricted Funds = ₹6.50L Opening + ₹30.40L Receipts = ₹36.90 Lakhs. Total Unrestricted Outflows after correction = ₹26.10L Direct Home Ops + ₹8.00L Full Central HO/Gala/Software Overheads (₹3.20L already booked + ₹4.80L reclassified) = ₹34.10 Lakhs. Corrected Closing Balance = ₹36.90L − ₹34.10L = ₹2.80 Lakhs (or Draft ₹7.60L − ₹4.80L).',
      hints: {
        level1: 'Start with the Draft General Fund closing balance in EX-01 footnote (₹7.60 Lakhs) or recompute total General Fund receipts minus 100% of HO overheads.',
        level2: 'Draft Closing (₹7.60L) − Reclassified Shared Overheads (₹4.80L) = Corrected General Fund Closing.',
        level3: '₹7.60L − ₹4.80L = ₹2.80 Lakhs (check: ₹6.40L VidyaShakti + ₹2.80L General + ₹9.20L FCRA = ₹18.40L total bank cash!).',
      },
    },
  ],

  decisions: [
    {
      id: 'ngo-dec-01',
      stage: 'risk-materiality',
      title: 'Governing Tax Statute for FY 2025–26 & FCRA Bank Segregation Check',
      context:
        'Before certifying Aasha Foundation’s FY 2025–26 audit file (year ended 31 March 2026), confirm the applicable Income-tax statute and assess FCRA compliance in EX-03.',
      prompt:
        'Which regulatory conclusion accurately governs FY 2025–26 tax reporting and FCRA compliance?',
      options: [
        {
          id: 'opt-a',
          text: 'Income-tax Act, 1961 governs FY 2025–26 (2025 Act w.e.f. 1 Apr 2026); EX-03 shows valid National Industrial Bank FCRA segregation & 10.88% admin (< 20% limit).',
        },
        {
          id: 'opt-b',
          text: 'Because the audit report is signed after 1 April 2026, FY 2025–26 must be audited retrospectively under the Income-tax Act, 2025, and EX-03 breaches FCRA rules because bank interest of ₹60,000 was credited into the FCRA account.',
        },
        {
          id: 'opt-c',
          text: 'FY 2025–26 falls under the Income-tax Act, 1961, and EX-03 violates FCRA’s 20% administrative cap because ₹3.10L of coordination expenses equals 31.0% of direct outlays.',
        },
        {
          id: 'opt-d',
          text: 'Both Acts apply equally, letting the trust transfer ₹9.20L FCRA cash into General Fund.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ngo-ex-02', 'ngo-ex-03', 'ngo-ex-05'],
      weight: 1,
      standardReference:
        'Income-tax Act, 1961 vs. Income-tax Act, 2025 (w.e.f. 1 Apr 2026); FCRA, 2010',
      debriefExplanation:
        'The Income-tax Act, 2025 applies prospectively from 1 April 2026 (Tax Year 2026–27 onwards). Therefore, FY 2025–26 (ended 31 March 2026) remains governed by the Income-tax Act, 1961 (verify Form 10B/10BB thresholds). Under EX-03, FCRA funds are properly segregated, bank interest inside the FCRA account is permissible FCRA money, and ₹3.10L / ₹28.50L = 10.88% sits well below the 20% FCRA administrative cap.',
      hints: {
        level1: 'Check the effective date of the Income-tax Act, 2025 (1 April 2026) relative to FY 2025–26 (ending 31 March 2026).',
        level2: 'Compute FCRA admin percentage against total foreign contribution received: ₹3.10 Lakhs / ₹28.50 Lakhs.',
        level3: 'Select Income-tax Act, 1961 for FY 2025–26 + clean FCRA segregation with 10.88% admin (< 20% limit).',
      },
    },
    {
      id: 'ngo-dec-02',
      stage: 'testing',
      title: 'Cross-Exhibit Evaluation of Draft UC Line 4 (EX-01, EX-02 & EX-04)',
      context:
        'You have inspected EX-04 (“Program Facilitation & Unit Support Allocation — JV-612 & JV-648: ₹4,80,000”) alongside EX-01 Cash Book and EX-02 Grant Deed.',
      prompt:
        'What does reconciling EX-04 against EX-01 and EX-02 establish regarding the VidyaShakti Grant?',
      options: [
        {
          id: 'opt-a',
          text: 'EX-04 hides ₹4.80L banned HO rent/gala/software overheads, breaching Clause 4.3 & understating unspent grant (₹6.40L actual vs. ₹1.60L shown).',
        },
        {
          id: 'opt-b',
          text: 'Because unit children benefit indirectly from Pune Head Office administration and accounting software, JV-612 and JV-648 satisfy Grant Deed Clause 4.1 and Draft UC (₹38.40L) can be certified unmodified.',
        },
        {
          id: 'opt-c',
          text: 'Only JV-648 (₹1.80L gala & software) is ineligible while JV-612 (₹3.00L rent) is automatically allowed under NPO indirect-cost norms regardless of Clause 4.3.',
        },
        {
          id: 'opt-d',
          text: '₹4.80L affects only General Fund and needs no UC or unspent grant adjustment.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ngo-ex-01', 'ngo-ex-02', 'ngo-ex-04'],
      weight: 1.5,
      standardReference: 'SA 500, SA 705 & Grant Deed Clause 4.3',
      debriefExplanation:
        'Reading EX-04 alone makes ₹4.80 Lakhs look like direct unit support. Cross-checking EX-01 Cash Book exposes JV-612 & JV-648 as 60% of central Pune Head-Office rent, fundraising gala, and software, which Grant Deed Clause 4.3 (EX-02) explicitly bans. This overstates eligible grant utilisation and understates the closing unspent restricted grant liability by ₹4.80 Lakhs.',
      hints: {
        level1: 'Does Clause 4.3 of EX-02 permit "fair apportionment" of Head-Office rent, gala, or software?',
        level2: 'Trace what JV-612 and JV-648 actually paid for inside EX-01 Cash Book.',
        level3: 'Select the option identifying that ₹4.80 Lakhs of Clause 4.3-banned HO overheads are disguised in Draft UC, understating unspent restricted balance by ₹4.80 Lakhs.',
      },
    },
    {
      id: 'ngo-dec-03',
      stage: 'confrontation',
      title: 'Managing Trustee Pushback on Central Overhead Allocation (EX-05)',
      context:
        'During the closing meeting, the Managing Trustee presses you to sign Draft Utilisation Certificate EX-04 as submitted and keep the ₹4.80 Lakh shared overhead charge inside VidyaShakti Grant.',
      dialogue: [
        {
          speaker: 'Managing Trustee',
          role: 'Aasha Foundation Board',
          statement:
            'Look at EX-05: Pune Head Office supports every home, so allocating 60% of rent, software, and our gala is basic cost accounting! If you push ₹4.80 Lakhs back into General Fund, our General reserve falls to ₹2.80 Lakhs. Sign the ₹38.40 Lakh UC or put a soft footnote.',
        },
      ],
      prompt: 'How must the auditor respond to the Managing Trustee’s proposal on JV-612 & JV-648?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse ₹38.40L UC: Clause 4.3 bans HO/gala/software. Reclassify ₹4.80L to General Fund (₹6.40L unspent; ₹2.80L General) or qualify under SA 705.',
        },
        {
          id: 'opt-b',
          text: 'Certify the ₹38.40L UC on management’s assurance that 60% reflects reasonable head-office time spent, and obtain a signed Managing Trustee representation letter under SA 580.',
        },
        {
          id: 'opt-c',
          text: 'Retain the ₹4.80 Lakhs inside VidyaShakti Grant expenses but issue an Emphasis of Matter paragraph under SA 706 explaining the trust’s cost-allocation policy without modifying the closing restricted fund balances.',
        },
        {
          id: 'opt-d',
          text: 'Shift ₹4.80L to the FCRA Account (EX-03) so General Fund stays at ₹7.60L.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ngo-ex-01', 'ngo-ex-02', 'ngo-ex-04', 'ngo-ex-05'],
      weight: 1.5,
      standardReference: 'SA 705, SA 706 & Grant Deed Binding Restrictions',
      debriefExplanation:
        'Reasonableness or internal cost-accounting preferences cannot override explicit legal prohibitions in a signed Grant Deed (Clause 4.3). Certifying a UC that violates Clause 4.3 would be false certification, and shifting domestic overheads into FCRA is illegal under FCRA, 2010. Nor can an Emphasis of Matter cure misstated fund balances under SA 706.',
      hints: {
        level1: 'Can a management representation letter or an EOM override an explicit ban in Clause 4.3 of the Grant Deed?',
        level2: 'Never move domestic HO overheads into FCRA (illegal!), and never accept a misstated Restricted vs. Unrestricted fund split.',
        level3: 'Refuse certification unless ₹4.80 Lakhs is reclassified back to General Fund (leaving ₹6.40L Unspent Grant & ₹2.80L General Fund), otherwise qualify/refuse under SA 705.',
      },
    },
    {
      id: 'ngo-dec-04',
      stage: 'confrontation',
      title: 'Combined Statutory Audit Reporting (Diversion + Unadjusted Overheads)',
      context:
        'Suppose management refuses both adjustments: neither restoring the Trustee personal diversion spotted in the Expense Ledger nor reclassifying the ₹4.80 Lakh VidyaShakti shared overheads.',
      prompt:
        'Which statutory reporting stance properly complies with SA 250, SA 705, and the governing Income-tax Act for FY 2025–26?',
      options: [
        {
          id: 'opt-a',
          text: 'Qualified Opinion (SA 705) for ₹4.80L grant breach & Trustee diversion; report in Form 10B/10BB u/s 12A/12AB & 13(1)(c) (IT Act 1961).',
        },
        {
          id: 'opt-b',
          text: 'Issue an Unmodified Opinion with a Material Uncertainty Related to Going Concern section under SA 570, because losing ₹4.80 Lakhs of General Fund creates short-term cash tightness.',
        },
        {
          id: 'opt-c',
          text: 'Report only under the Income-tax Act, 2025 in Form 10B without modifying the trust financial statement opinion under SA 705, and accept the Managing Trustee’s verbal promise of repayment next financial year.',
        },
        {
          id: 'opt-d',
          text: 'Skip qualification if misstatements stay below 5% of ₹47L Corpus FD.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ngo-ex-01', 'ngo-ex-02', 'ngo-ex-04', 'ngo-ex-05'],
      weight: 1,
      standardReference:
        'SA 250, SA 705 & Income-tax Act, 1961 (Sec. 12A/12AB, Sec. 13(1)(c), Form 10B/10BB)',
      debriefExplanation:
        'For FY 2025–26 (governed by Income-tax Act, 1961; 2025 Act effective 1 Apr 2026), both the Specified Person diversion (Sec. 13(1)(c)) and the ₹4.80 Lakh Grant Deed breach represent material quantitative and qualitative non-compliance (SA 250). When management refuses correction, a Qualified Opinion (SA 705) plus specific statutory disclosures in Form 10B / 10BB are mandatory.',
      hints: {
        level1: 'Check three things: which Income-tax Act governs FY 2025–26, whether SA 250 ignores qualitative trustee benefit, and whether going concern applies.',
        level2: 'Trustee personal benefit under Sec. 13(1)(c) is qualitatively material regardless of size, and SA 705 requires a Qualified Opinion.',
        level3: 'Select Qualified Opinion (SA 705) + explicit Form 10B/10BB reporting under Sec. 12A/12AB & Sec. 13(1)(c) of the Income-tax Act, 1961.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Inspect underlying vouchers and fund documents in Aasha Foundation’s binder to test compliance across restricted grants, FCRA rules, and shared overheads, then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'ngo-smp-01',
        referenceCode: 'SMP-01',
        area: 'VidyaShakti Direct Program',
        description: 'Nutrition, Uniforms, Books & Direct Teacher Stipends (EX-01 & EX-04)',
        recordedAmountLabel: '₹33.60 Lakhs',
        vouchingResult:
          'Verified vendor delivery challans, unit attendance registers, and bank debits across Nashik & Satara units (₹14.20L + ₹11.80L + ₹7.60L = ₹33.60L). 100% aligned with Grant Deed Clause 4.1. Zero exception.',
        linkedExhibitId: 'ngo-ex-01',
        hasException: false,
      },
      {
        id: 'ngo-smp-02',
        referenceCode: 'SMP-02',
        area: 'VidyaShakti UC Line 4',
        description: 'JV-612 & JV-648 (“Program Facilitation & Unit Support Allocation”)',
        recordedAmountLabel: '₹4.80 Lakhs',
        vouchingResult:
          'EXCEPTION: Trace to Cash Book (EX-01) confirms JV-612 (₹3.00L = 60% Pune HO Rent & Electricity) and JV-648 (₹1.80L = 60% Gala & General Software). Directly prohibited by Grant Deed Clause 4.3 (EX-02); overstates UC utilisation and understates unspent grant balance by ₹4.80 Lakhs.',
        linkedExhibitId: 'ngo-ex-04',
        hasException: true,
      },
      {
        id: 'ngo-smp-03',
        referenceCode: 'SMP-03',
        area: 'FCRA Designated Bank A/c',
        description: 'Global Child Aid Grant Utilisation & 20% Admin Cap Check (EX-03)',
        recordedAmountLabel: '₹24.40L Out · ₹9.20L Close',
        vouchingResult:
          'Vouched ₹21.30L cold-chain & camp bills plus ₹3.10L FCRA coordination expenses against National Industrial Bank New Delhi FCRA statements. Admin ratio = ₹3.10L / ₹28.50L = 10.88% (< 20% statutory cap). Zero domestic commingling. Zero exception.',
        linkedExhibitId: 'ngo-ex-03',
        hasException: false,
      },
      {
        id: 'ngo-smp-04',
        referenceCode: 'SMP-04',
        area: 'Corpus Endowment FD',
        description: 'Written Corpus Donation REC-1044 & Existing FD (EX-01 & EX-02)',
        recordedAmountLabel: '₹47.00 Lakhs FD',
        vouchingResult:
          'Verified donor written Sec. 11(1)(d) corpus letter (₹12.00L) plus opening FD (₹35.00L) in scheduled bank FDs conforming to Sec. 11(5) investment modes. Zero exception.',
        linkedExhibitId: 'ngo-ex-02',
        hasException: false,
      },
      {
        id: 'ngo-smp-05',
        referenceCode: 'SMP-05',
        area: 'Routine Unit Event',
        description: 'Nashik Republic Day Refreshments (EX-06)',
        recordedAmountLabel: '₹0.185 Lakhs',
        vouchingResult:
          'Petty cash snacks & prizes (₹18,500) properly paid from Unrestricted General Fund and included in PV-101..610 (₹26.10L). Zero exception.',
        linkedExhibitId: 'ngo-ex-06',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'ngo-fnd-01',
        title: 'Finding 1 — Disallowed Shared Head-Office Overheads Charged to VidyaShakti Grant',
        prompt:
          'Document the cross-document discrepancy between Draft UC (EX-04), Cash Book (EX-01), and Grant Deed Clause 4.3 (EX-02).',
        conditionPlaceholder: 'State ₹4.80L JV-612 & JV-648 details and Draft UC label...',
        criteriaPlaceholder: 'Cite Grant Deed Clause 4.3 and NPO fund accounting rules...',
        effectPlaceholder: 'Quantify ₹4.80L shift in Unspent Grant (₹6.40L) & General Fund (₹2.80L)...',
        modelCondition:
          'Draft Utilisation Certificate (EX-04) includes ₹4.80 Lakhs labelled “Program Facilitation & Unit Support Allocation”, which EX-01 Cash Book shows is 60% of Pune HO rent/utilities (JV-612: ₹3.00L) and fundraising gala/software (JV-648: ₹1.80L).',
        modelCriteria:
          'VidyaShakti Grant Deed Clause 4.3 (EX-02) strictly forbids charging head-office rent, utilities, trustee admin, software, or fundraising costs to the restricted grant.',
        modelEffect:
          'Eligible grant utilisation drops from ₹38.40L to ₹33.60L, unspent restricted grant liability rises from ₹1.60L to ₹6.40L, and Unrestricted General Fund closing balance drops from ₹7.60L to ₹2.80L.',
      },
      {
        id: 'ngo-fnd-02',
        title: 'Finding 2 — Statutory Act Transition & Form 10B / 10BB + SA 250 Scope',
        prompt:
          'Document which Income-tax Act applies to FY 2025–26 and how trustee benefit / grant breaches impact tax audit reporting.',
        conditionPlaceholder: 'Identify FY 2025–26 period vs. 1 April 2026 Income-tax Act, 2025 date...',
        criteriaPlaceholder: 'Cite Income-tax Act, 1961 (Sec. 12A/12AB, 13(1)(c), Form 10B/10BB) & SA 250...',
        effectPlaceholder: 'State impact on audit qualification and tax reporting...',
        modelCondition:
          'FY 2025–26 ends 31 March 2026; management questioned whether the Income-tax Act, 2025 (effective 1 April 2026) governs this audit and asked to waive qualification on trustee/grant exceptions.',
        modelCriteria:
          'Income-tax Act, 1961 governs FY 2025–26 (2025 Act takes effect 1 April 2026). Specified Person benefit (Sec. 13(1)(c)) and restricted grant violations must be evaluated under SA 250 and reported in Form 10B / 10BB plus SA 705.',
        modelEffect:
          'Audit report must apply Income-tax Act, 1961 standards, verify Form 10B/10BB applicability, and carry an SA 705 Qualified Opinion unless both trustee diversion and ₹4.80L grant misallocation are rectified.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'ngo-wq-01',
      title: 'Part 1 — Corrected Fund-Wise Statement (FY 2025–26)',
      prompt:
        'Prepare a concise, reconciled Fund-Wise Statement for Aasha Foundation for FY 2025–26 showing Opening Balance, Additions/Receipts, Corrected Eligible Utilisation, Audit Reclassification (if any), and Corrected Closing Balance across all four funds (Corpus FD, VidyaShakti Restricted Grant, FCRA Designated A/c, and Unrestricted General Fund).',
      guidanceNote:
        'Ensure total liquid bank balances across VidyaShakti (₹6.40L), FCRA (₹9.20L), and General Fund (₹2.80L) reconcile to ₹18.40 Lakhs alongside ₹47.00 Lakhs Corpus FD.',
      recommendedWords: '120–190 words',
      modelAnswer: [
        'AASHA FOUNDATION — CORRECTED FUND-WISE STATEMENT FOR FY 2025–26 (ALL AMOUNTS IN ₹ LAKHS)',
        '1. Corpus Endowment Fund (Restricted FD · Sec. 11(1)(d)): Opening ₹35.00L + Written Corpus Addition (REC-1044) ₹12.00L − Utilisation ₹0.00L = Closing Balance ₹47.00 Lakhs (held in earmarked FDs).',
        '2. VidyaShakti Restricted Grant (Grant VS-EDU-2025-88): Opening ₹0.00L + Grant Received (REC-1081) ₹40.00L − Eligible Direct Project Spend ₹33.60L (excluding ₹4.80L disallowed HO rent, gala & software per JV-612 & JV-648, reversed to General Fund) = Corrected Unspent Restricted Closing Balance ₹6.40 Lakhs (Draft UC overstated utilisation at ₹38.40L / understated unspent at ₹1.60L).',
        '3. FCRA Designated Bank A/c (National Industrial Bank New Delhi): Opening ₹4.50L + Foreign Grant ₹28.50L + Interest ₹0.60L (= ₹33.60L available) − Direct Vaccination ₹21.30L − Permitted FCRA Admin ₹3.10L (10.88% < 20% cap) = Closing Balance ₹9.20 Lakhs.',
        '4. Unrestricted General Fund: Opening ₹6.50L + General Donations/Dues ₹30.40L (= ₹36.90L available) − Direct Home Ops ₹26.10L − 100% Central Overheads ₹8.00L (₹3.20L original + ₹4.80L reclassified from VidyaShakti Grant) = Corrected Closing Balance ₹2.80 Lakhs (Draft balance was ₹7.60L).',
        'Reconciliation Total: Liquid Bank Funds = ₹6.40L + ₹9.20L + ₹2.80L = ₹18.40 Lakhs (+ Corpus FD ₹47.00L = Total Trust Funds ₹65.40 Lakhs).',
      ],
      keyTerms: [
        { term: '47.00', aliases: ['47,00,000', '47 Lakhs'] },
        { term: '6.40', aliases: ['6,40,000', '6.4 Lakhs'] },
        { term: '9.20', aliases: ['9,20,000', '9.2 Lakhs'] },
        { term: '2.80', aliases: ['2,80,000', '2.8 Lakhs'] },
        { term: '4.80', aliases: ['4,80,000', '33.60'] },
        { term: '18.40', aliases: ['18,40,000', '65.40'] },
      ],
      rubric: [
        {
          id: 'ngo-r1-1',
          criterion: 'Corpus & FCRA Reconciled Balances (₹47.00L FD & ₹9.20L FCRA)',
          detail:
            'Accurately presents Corpus FD closing at ₹47.00L and FCRA Designated A/c closing at ₹9.20L (including ₹0.60L interest and 10.88% admin ratio).',
          maxPoints: 4,
        },
        {
          id: 'ngo-r1-2',
          criterion: 'VidyaShakti Correction (₹33.60L Eligible / ₹6.40L Unspent)',
          detail:
            'Removes ₹4.80L disallowed HO/gala/software overheads (JV-612 & JV-648), reducing utilised grant to ₹33.60L and restoring unspent restricted grant to ₹6.40L.',
          maxPoints: 5,
        },
        {
          id: 'ngo-r1-3',
          criterion: 'Unrestricted General Fund Correction (₹2.80L) & Total Proof (₹18.40L)',
          detail:
            'Absorbs ₹4.80L reclassified overheads into General Fund (reducing closing surplus from ₹7.60L to ₹2.80L) and reconciles total liquid cash to ₹18.40L.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'List all 4 funds separately: Opening + Receipts − Corrected Outflows = Closing.',
        level2: 'Shift the ₹4.80 Lakhs of JV-612 & JV-648 out of VidyaShakti Grant and into Unrestricted General Fund.',
        level3: 'Verify closing figures: Corpus FD ₹47.00L, VidyaShakti Unspent ₹6.40L, FCRA ₹9.20L, General Fund ₹2.80L (Liquid Total ₹18.40L).',
      },
    },
    {
      id: 'ngo-wq-02',
      title: 'Part 2 — Statutory Audit Qualification Paragraph (SA 705, SA 250 & Income-tax Act, 1961)',
      prompt:
        'Draft the Qualified Opinion and Basis for Qualified Opinion extract for Aasha Foundation’s FY 2025–26 audit report assuming management refuses to rectify BOTH (a) the ₹4.80 Lakh shared overhead misallocation on VidyaShakti Grant and (b) the Specified Person (Trustee) personal diversion identified in the Disbursement Ledger.',
      guidanceNote:
        'State clearly that FY 2025–26 is governed by the Income-tax Act, 1961 (noting the Income-tax Act, 2025 applies from 1 April 2026), cite Sec. 12A/12AB & Sec. 13(1)(c) & Form 10B/10BB, quantify the ₹4.80 Lakh fund misstatement, and avoid mentioning any ICAI Peer Review escalation.',
      recommendedWords: '130–200 words',
      modelAnswer: [
        'QUALIFIED OPINION & BASIS FOR QUALIFIED OPINION (SA 705 / SA 250)',
        'Qualified Opinion: In our opinion and to the best of our information and according to the explanations given to us, except for the effects of the matters described in the Basis for Qualified Opinion section of our report, the financial statements of Aasha Foundation for the year ended 31 March 2026 give a true and fair view in conformity with accounting principles generally accepted in India.',
        'Basis for Qualified Opinion: (1) Improper Charge of Shared Overheads to Restricted Grant — During FY 2025–26, the Trust charged ₹4,80,000 (₹4.80 Lakhs) of Pune Head-Office rent, utilities, fundraising gala, and general accounting software costs (JV-612: ₹3,00,000; JV-648: ₹1,80,000) to the VidyaShakti Restricted Grant in violation of Grant Deed Clause 4.3. Consequently, Restricted Grant utilisation and Unrestricted General Fund surplus are overstated by ₹4,80,000, while Unspent Restricted Grant Liability (₹6,40,000 actual vs. ₹1,60,000 recorded) is understated by ₹4,80,000.',
        '(2) Personal Benefit to Specified Person (Trustee) & Non-Compliance Under SA 250 — As detected in the Trust’s FY 2025–26 Disbursement Ledger, restricted charitable funds were applied toward the personal benefit of a Managing Trustee/Specified Person in contravention of Sec. 12A / Sec. 12AB and Sec. 13(1)(c) of the Income-tax Act, 1961 (the governing statute for FY 2025–26 ending 31 March 2026; Income-tax Act, 2025 applies prospectively from 1 April 2026). These non-compliances are required to be reported specifically in Form 10B / Form 10BB, and impact the Trust’s tax exemption eligibility.',
      ],
      keyTerms: [
        { term: 'Basis for Qualified Opinion', aliases: ['Qualified Opinion', 'except for'] },
        { term: '4,80,000', aliases: ['4.80', 'JV-612', 'Clause 4.3'] },
        { term: 'Income-tax Act, 1961', aliases: ['1961'] },
        { term: 'Income-tax Act, 2025', aliases: ['1 April 2026', '2025 Act'] },
        { term: '13(1)(c)', aliases: ['Specified Person', 'Trustee'] },
        { term: 'Form 10B', aliases: ['Form 10BB', '10B / 10BB'] },
      ],
      rubric: [
        {
          id: 'ngo-r2-1',
          criterion: 'SA 705 Qualified Opinion Framing & Non-EOM Handling',
          detail:
            'Uses proper “except for” Qualified Opinion + Basis for Qualified Opinion format rather than softening misstatements into an EOM.',
          maxPoints: 3,
        },
        {
          id: 'ngo-r2-2',
          criterion: 'Shared Overhead Misstatement (₹4.80L / Clause 4.3)',
          detail:
            'Quantifies ₹4,80,000 (JV-612 & JV-648), explains Grant Deed Clause 4.3 breach, and states exact overstatement of General Fund / understatement of Unspent Grant.',
          maxPoints: 5,
        },
        {
          id: 'ngo-r2-3',
          criterion: 'Trustee Benefit (Sec. 13(1)(c)) & Governing Tax Act Accuracy',
          detail:
            'Cites Trustee personal benefit under SA 250 & Sec. 12A/12AB/13(1)(c), identifies Income-tax Act, 1961 for FY 2025–26 (vs. 2025 Act w.e.f. 1 Apr 2026) and Form 10B/10BB.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Cover TWO separate qualification points: (1) ₹4.80L VidyaShakti overhead violation, and (2) Trustee benefit diversion.',
        level2: 'Cite “except for” (SA 705), Clause 4.3 (₹4,80,000), and state that Income-tax Act, 1961 governs FY 2025–26 while Income-tax Act, 2025 starts 1 April 2026.',
        level3: 'Include exact ₹4.80L effect (Unspent Grant ₹6.40L vs ₹1.60L; General Fund ₹2.80L vs ₹7.60L) + Sec. 12A/12AB/13(1)(c) + Form 10B/10BB under SA 250.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'ngo-iss-01',
      title: 'Governing Tax Act (1961 vs. 2025) & FCRA Designated Account Segregation',
      summary:
        'Confirmed FY 2025–26 (ended 31 March 2026) is governed by the Income-tax Act, 1961 while the Income-tax Act, 2025 takes effect from 1 April 2026, and verified EX-03 Closing FCRA Bank Balance of ₹9.20 Lakhs with 10.88% admin spend (< 20% limit).',
      provingExhibitIds: ['ngo-ex-02', 'ngo-ex-03', 'ngo-ex-05'],
      standardReference:
        'Income-tax Act, 1961 vs. Income-tax Act, 2025 (w.e.f. 1 Apr 2026); FCRA, 2010',
      detectionCalculationIds: ['ngo-calc-01'],
      detectionDecisionIds: ['ngo-dec-01'],
    },
    {
      id: 'ngo-iss-02',
      title: 'Cross-Exhibit Twist — ₹4.80 Lakhs Shared Head-Office Overheads Charged to VidyaShakti Grant',
      summary:
        'Cross-checked Draft UC Line 4 (EX-04) against Cash Book JV-612 & JV-648 (EX-01) and Grant Deed Clause 4.3 (EX-02) to uncover ₹4.80 Lakhs of prohibited Pune Head-Office rent, utilities, gala, and software costs. Restored Unspent Grant Balance from ₹1.60L to ₹6.40L and lowered General Fund closing balance from ₹7.60L to ₹2.80L.',
      provingExhibitIds: ['ngo-ex-01', 'ngo-ex-02', 'ngo-ex-04', 'ngo-ex-05'],
      standardReference: 'SA 500, SA 705 & Grant Deed Clause 4.3',
      detectionCalculationIds: ['ngo-calc-02', 'ngo-calc-03', 'ngo-calc-04'],
      detectionDecisionIds: ['ngo-dec-02', 'ngo-dec-03'],
      detectionRequiredExhibitIds: ['ngo-ex-01', 'ngo-ex-02', 'ngo-ex-04'],
    },
    {
      id: 'ngo-iss-03',
      title: 'Specified Person (Trustee) Benefit & Form 10B / 10BB Statutory Qualification',
      summary:
        'Evaluated trustee personal benefit alongside the unadjusted ₹4.80L grant misallocation, refusing management’s plea to soften reporting via MR letters or EOM and locking SA 705 Qualified Opinion + Form 10B / 10BB disclosure under SA 250.',
      provingExhibitIds: ['ngo-ex-05'],
      standardReference:
        'SA 250, SA 705 & Sec. 12A / 12AB / 13(1)(c) / Form 10B / 10BB',
      detectionDecisionIds: ['ngo-dec-04'],
    },
  ],

  followUpQuestions: [
    {
      id: 'ngo-fu-01',
      question:
        'The Income-tax Act, 2025 comes into effect on 1 April 2026. Which statute governs an NGO audit for FY 2025–26 (ended 31 March 2026) even if the audit report is signed in May 2026, and why must sections/forms like Sec. 12AB, Sec. 13(1)(c), and Form 10B/10BB be carefully verified?',
      standardReference:
        'Income-tax Act, 1961 (FY 2025–26) vs. Income-tax Act, 2025 (w.e.f. 1 Apr 2026)',
      suggestedAnswer:
        'FY 2025–26 (1 April 2025 to 31 March 2026) is governed by the Income-tax Act, 1961 regardless of when the audit report is signed in May 2026; the Income-tax Act, 2025 governs tax years starting from 1 April 2026 onwards. Form 10B vs. Form 10BB depends on prescribed gross receipt, foreign contribution, and outside-India application thresholds, and 1961 Act section references (Sec. 11, 12A/12AB, 13(1)(c)) undergo renumbering under the 2025 Act.',
    },
    {
      id: 'ngo-fu-02',
      question:
        'Why is auditing a charitable trust’s Utilisation Certificate solely by checking its internal addition and bank payments insufficient under SA 500, and how does charging shared head-office expenses distort the Trust’s financial statements?',
      standardReference: 'SA 500, SA 705 & NPO Fund Accounting',
      suggestedAnswer:
        'A Utilisation Certificate can conceal ineligible central overheads behind broad labels like “Program Facilitation Allocation” (EX-04). Under SA 500, the auditor must vouch summary lines to underlying Cash Book journal vouchers (EX-01) and verify donor eligibility under the signed Grant Deed (EX-02). Charging prohibited shared overheads to a restricted grant artificially inflates General Fund reserves (₹7.60L vs ₹2.80L) while concealing an unspent restricted liability (₹6.40L vs ₹1.60L).',
    },
    {
      id: 'ngo-fu-03',
      question:
        'If a Trustee uses ₹5,00,000 of restricted trust funds for a personal expense—representing less than 5% of total trust receipts—can the auditor omit modifying the report or reporting it in Form 10B / 10BB on materiality grounds?',
      standardReference: 'SA 250, SA 320, SA 705 & Sec. 13(1)(c)',
      suggestedAnswer:
        'No. Under SA 320 and SA 250, materiality is both quantitative and qualitative. Diversion of charitable trust funds for the direct or indirect benefit of a Specified Person (Trustee) violates fiduciary trust law and triggers statutory tax consequences under Sec. 13(1)(c) regardless of percentage size, requiring explicit reporting in Form 10B / Form 10BB and modification under SA 705 if uncorrected.',
    },
  ],
};
