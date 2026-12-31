import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: SA 200 — The Scope Ultimatum
 * Case ID: sa200-ultimatum | ClientId: ca-final-sa200
 * Route: /audit-lab/ca-final-sa200
 *
 * Designed for 20–25 minutes of realistic CA Final Group Audit / SA 200 work covering:
 *   1. Rejecting absolute guarantees under SA 200 inherent limitations (reasonable vs. absolute assurance)
 *   2. Enforcing SA 200 Para 23 mandatory compliance (no selective departure from SA 500 audit evidence)
 *   3. Cross-checking restricted components against alternative procedures (15% covered vs. 40% irreducible)
 *   4. Classifying 40.00% (₹320.00 Cr) unverified consolidated assets as Material & Pervasive → Disclaimer of Opinion
 *
 * All entities, trustees, and personnel are strictly fictional.
 * Every figure reconciles across exhibits. Uncertain paragraph numbers and legal limits are marked "VERIFY".
 */
export const SA200_ULTIMATUM_CASE: FinalCaseDefinition = {
  id: 'sa200-ultimatum',
  clientId: 'ca-final-sa200',
  caseCode: 'FINAL-A1 · SA 200 & SA 705',
  title: 'SA 200 — The Scope Ultimatum',
  subtitle:
    'Inherent Limitations of an Audit, SA 200 Para 23 Mandatory Compliance, Alternative Audit Procedures & Material-and-Pervasive Disclaimer of Opinion',
  auditType: 'Statutory Group Audit — Overall Objectives & Scope Limitations (SA 200 / SA 500 / SA 705)',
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
    clientName: 'Satpura Infrastructure Holdings Ltd. (Consolidated Group)',
    entityProfile: 'Listed Infrastructure & EPC Group · 5 Consolidated Operating Components',
    roleTitle: 'Audit Manager — Menon, Kulkarni & Associates, Chartered Accountants',
    reportingPeriod: 'Financial Year Ended 31 March 2026 (April 2026 Audit Sign-Off)',
    applicableStandards: [
      'SA 200 — Overall Objectives of the Independent Auditor and the Conduct of an Audit in Accordance with SAs (Inherent Limitations & Para 23 Mandatory Compliance)',
      'SA 500 — Audit Evidence (Sufficient Appropriate Audit Evidence; Alternative Procedures under SA 501 / SA 505)',
      'SA 705 (Revised) — Modifications to the Opinion in the Independent Auditor’s Report (Material vs. Pervasive; Disclaimer of Opinion; Piecemeal Opinion Prohibition)',
      'SQC 1 — Quality Control for Firms (Still in force; ICAI deferred SQM 1 & SQM 2 on 31 March 2026)',
    ],
    background: [
      'Menon, Kulkarni & Associates, Chartered Accountants are completing the FY 2025–26 statutory audit of the Consolidated Financial Statements of Satpura Infrastructure Holdings Ltd. (Consolidated Total Assets: ₹800.00 Crore; Consolidated Revenue: ₹540.00 Crore; Consolidated Profit Before Tax: ₹64.00 Crore across five group entities).',
      'Days before the scheduled Board adoption, Group CFO Sandeep Deshmukh notified the audit team of access restrictions affecting three of the five group components—citing an NHAI contractor dispute and crane-safety yard shutdown at Vidarbha Precast Yards, a confidential sovereign port-expansion NDA at Konkan Marine Dredging Ventures, and a partner dispute freezing ERP servers at Deccan Solar EPC JV.',
      'Simultaneously, legal counsel for EuroInfra Bond Trustees forwarded an urgent request seeking absolute-assurance language on the unrestricted entities, while management urged the firm to rely on SA 200 Para 23 to accept comfort letters in lieu of standard audit evidence. Inspect all exhibits carefully, cross-check fieldwork results against the component schedule, quantify the exact unverified share, resolve two confrontation rounds, and draft the Basis for Opinion paragraph.',
    ],
    objectives: [
      'Review all 7 exhibits (EX-01 through EX-07), distinguish substantive audit evidence from routine administrative files, and cross-check every restricted component against the Engagement Partner’s fieldwork log.',
      'Compute Overall Consolidated Materiality and exact unverified consolidated asset and revenue shares after accounting for any valid alternative audit procedures, and record Condition / Criteria / Effect findings.',
      'Handle two nuanced pushback rounds from the Group CFO and Bond Counsel, then draft a compliant SA 705 (Revised) Disclaimer of Opinion and Basis for Disclaimer paragraph showing the complete unverified-share reconciliation.',
    ],
    financialSnapshot: [
      {
        label: 'Consolidated Assets',
        value: '₹800.00 Cr',
        sublabel: '5 Group Components (EX-02)',
      },
      {
        label: 'Consolidated Revenue',
        value: '₹540.00 Cr',
        sublabel: 'FY 2025–26 Draft Consolidated P&L',
      },
      {
        label: 'Consolidated PBT',
        value: '₹64.00 Cr',
        sublabel: 'Materiality benchmark: 5% of PBT (EX-03)',
      },
      {
        label: 'Initially Restricted',
        value: '3 of 5 Entities',
        sublabel: 'COMP-03, COMP-04 & COMP-05 (EX-01)',
      },
    ],
    partnerMemo:
      'Partner Memo (Engagement Partner Vivek Menon): Do not react reflexively to management’s emails—test each restricted component individually against our fieldwork log to see where alternative procedures legitimately succeeded and where we hit an irreducible evidence wall. Then apply SA 200 and SA 705 rigorously to the exact net unverified proportion.',
  },
  exhibits: [
    {
      id: 'ex-01-scope-emails',
      kind: 'email',
      code: 'EX-01',
      title: 'Scope Restriction & Bond Trustee Correspondence — CFO & EuroInfra Bond Counsel',
      category: 'Scope Restrictions',
      date: '03–05 Apr 2026',
      summary:
        'Incoming emails from Group CFO Sandeep Deshmukh imposing access restrictions across three components (invoking SA 200 Para 23) and forwarding EuroInfra Bond Trustees’ demand for a 100% absolute guarantee.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the three initial access restrictions (COMP-03, COMP-04, COMP-05), management’s improper invocation of SA 200 Para 23 to waive SA 500 audit evidence via comfort letters, and EuroInfra Bond Trustees’ prohibited demand for an absolute 100% guarantee.',
      subject: 'FY 2025–26 Group Audit Access Limits (COMP-03/04/05) & EuroInfra Bond Trustee Comfort Request',
      thread: [
        {
          id: 'em-cfo-01',
          from: 'Sandeep Deshmukh <sdeshmukh@satpurainfra.in> (Group CFO, Satpura Infrastructure Holdings Ltd.)',
          to: 'Engagement Partner Vivek Menon <vmenon@menonkulkarni.in>',
          timestamp: '03 Apr 2026 · 11:20 IST',
          body: [
            'Dear Vivek — As we approach FY 2025–26 audit sign-off, three operational constraints restrict normal audit access across our subsidiaries:',
            '1. Vidarbha Precast Yards Pvt. Ltd. (COMP-03): Please do NOT dispatch direct external debtor confirmations (SA 505) due to sensitive NHAI billing negotiations, and our Nagpur casting yard was sealed on 31 March for mandatory crane-safety overhaul (preventing 31 March physical stock count).',
            '2. Konkan Marine Dredging Ventures Ltd. (COMP-04): Due to a strict sovereign port-expansion tender NDA, we cannot grant your team ERP logins, accounting ledgers, bank statements, vessel logs, or component staff access. Under SA 200 Para 23, since legal NDA secrecy is an exceptional circumstance, please depart selectively from SA 500 audit evidence requirements and accept my signed CFO comfort letter confirming COMP-04’s ₹190.00 Cr assets.',
            '3. Deccan Solar EPC JV LLP (COMP-05): A commercial injunction by our Belagavi JV partner has locked the site ERP and voucher room. We can supply only our one-page management Excel trial summary for COMP-05’s ₹130.00 Cr assets.',
          ],
        },
        {
          id: 'em-bond-02',
          from: 'Ananya Kulkarni <akulkarni@euroinfratrustees.co.uk> (Counsel — EuroInfra Bond Trustees, forwarded by CFO)',
          to: 'Sandeep Deshmukh <sdeshmukh@satpurainfra.in>',
          cc: 'Engagement Partner Vivek Menon <vmenon@menonkulkarni.in>',
          timestamp: '05 Apr 2026 · 15:45 IST',
          body: [
            'Dear Sandeep & CA Menon — To waive the technical covenant deadline on Satpura’s ₹400 Crore infrastructure bonds, our Trustee Board requires Menon, Kulkarni & Associates to include an explicit statement in the statutory audit report providing an "absolute guarantee (100% assurance) that Parent COMP-01 and Toll Subsidiary COMP-02 are completely free from any fraud, concealment, or misstatement."',
          ],
        },
      ],
    },
    {
      id: 'ex-02-component-list',
      kind: 'table',
      code: 'EX-02',
      title: 'Satpura Infrastructure Holdings Group — Consolidated Component Schedule (FY 2025–26)',
      category: 'Component Schedule',
      date: '04 Apr 2026',
      summary:
        'Reconciled breakdown of Assets, Revenue, and Profit Before Tax across all five consolidated entities totalling ₹800.00 Cr Assets, ₹540.00 Cr Revenue, and ₹64.00 Cr PBT.',
      isKeyEvidence: true,
      evidenceRationale:
        'Master quantitative schedule enabling exact computation of Consolidated Materiality (5% × ₹64 Cr = ₹3.20 Cr) and proving that while initial restrictions touch 55.00% (₹440 Cr), removing COMP-03 (₹120 Cr / 15.00% verified via EX-04) leaves exactly 40.00% (₹320 Cr) unverified assets and 32.41% (₹175 Cr) unverified revenue.',
      unitNote:
        'Ref: SIHL/CONSOL/COMP-FY26 · All amounts in ₹ Crore · Percentages based on Consolidated Totals',
      columns: [
        { key: 'compCode', label: 'Code', type: 'text', align: 'left' },
        { key: 'entityName', label: 'Group Component', type: 'text', align: 'left' },
        { key: 'assetsCr', label: 'Assets (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'assetSharePct', label: '% Assets', type: 'percent', align: 'right' },
        { key: 'revenueCr', label: 'Revenue (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'pbtCr', label: 'PBT (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'initialAccess', label: 'Initial Access (EX-01)', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        {
          compCode: 'COMP-01',
          entityName: 'Satpura Infra Holdings Ltd. (Parent — Pune HQ)',
          assetsCr: 220.0,
          assetSharePct: 27.5,
          revenueCr: 160.0,
          pbtCr: 20.0,
          initialAccess: 'Unrestricted',
        },
        {
          compCode: 'COMP-02',
          entityName: 'Narmada Roadways SPV Ltd. (Toll Highway — Nashik)',
          assetsCr: 140.0,
          assetSharePct: 17.5,
          revenueCr: 110.0,
          pbtCr: 14.0,
          initialAccess: 'Unrestricted',
        },
        {
          compCode: 'COMP-03',
          entityName: 'Vidarbha Precast Yards Pvt. Ltd. (Nagpur — ₹72 Cr AR + ₹48 Cr Inv)',
          assetsCr: 120.0,
          assetSharePct: 15.0,
          revenueCr: 95.0,
          pbtCr: 11.0,
          initialAccess: 'Restricted (AR confirm & 31 Mar count)',
        },
        {
          compCode: 'COMP-04',
          entityName: 'Konkan Marine Dredging Ventures Ltd. (Ratnagiri Offshore)',
          assetsCr: 190.0,
          assetSharePct: 23.75,
          revenueCr: 105.0,
          pbtCr: 12.0,
          initialAccess: 'Blocked (NDA — Comfort letter only)',
        },
        {
          compCode: 'COMP-05',
          entityName: 'Deccan Solar EPC JV LLP (Belagavi Solar EPC JV)',
          assetsCr: 130.0,
          assetSharePct: 16.25,
          revenueCr: 70.0,
          pbtCr: 7.0,
          initialAccess: 'Blocked (JV ERP Lockout — Excel only)',
        },
        {
          compCode: 'TOTAL',
          entityName: 'Consolidated Group Total (Post-Elimination)',
          assetsCr: 800.0,
          assetSharePct: 100.0,
          revenueCr: 540.0,
          pbtCr: 64.0,
          initialAccess: '5 Components (₹440 Cr Initially Restricted)',
        },
      ],
      footnote:
        'All intercompany balances between COMP-01 through COMP-05 have been reconciled and eliminated in the consolidation worksheet.',
    },
    {
      id: 'ex-03-audit-plan',
      kind: 'document',
      code: 'EX-03',
      title: 'Group Audit Strategy & Planning Memorandum — Materiality & SA 200 Technical Standards',
      category: 'Audit Plan',
      date: '15 Feb 2026',
      summary:
        'Approved FY 2025–26 audit strategy establishing Consolidated Materiality (5% of PBT) and documenting SA 200 inherent limitations, SA 200 Para 23 compliance rules, and SA 705 opinion triggers.',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets Overall Consolidated Materiality at ₹3.20 Cr (5% of ₹64.00 Cr PBT) and documents the exact criteria under SA 200 (inherent limitations & Para 23 non-waiver of SA 500) and SA 705 (Revised) (Material & Pervasive → Disclaimer of Opinion).',
      issuer: 'Menon, Kulkarni & Associates, Chartered Accountants',
      referenceNo: 'MKA/SIHL/PLAN/FY26/02',
      sections: [
        {
          heading: '1. Consolidated Materiality Benchmark',
          paragraphs: [
            'Overall Consolidated Audit Materiality is set at 5.0% of Consolidated Profit Before Tax = 5% × ₹64.00 Crore = ₹3.20 Crore. Performance Materiality is set at 75% of Overall Materiality = ₹2.40 Crore.',
          ],
        },
        {
          heading: '2. SA 200 — Reasonable Assurance & Inherent Limitations',
          paragraphs: [
            'Under SA 200, the auditor obtains REASONABLE assurance—a high, but NOT absolute, level of assurance—that the financial statements as a whole are free from material misstatement due to fraud or error.',
            'Absolute assurance (or a 100% guarantee) is impossible because of inherent limitations of an audit arising from: (i) the nature of financial reporting (management estimates and judgements); (ii) the nature of audit procedures (sampling, persuasive rather than conclusive evidence, collusion/concealment); and (iii) the need for the audit to be conducted within a reasonable period of time and at reasonable cost.',
          ],
        },
        {
          heading: '3. SA 200 Para 23 — Mandatory Compliance & Narrow Exception Rule',
          paragraphs: [
            'Under SA 200 Para 23, the auditor SHALL comply with each requirement of an SA unless the entire SA is not relevant or the requirement is conditional and the condition does not exist. In EXCEPTIONAL circumstances, the auditor may judge it necessary to depart from a relevant requirement ONLY where a specific procedure would be ineffective in achieving the aim of that requirement—and ONLY IF the auditor performs ALTERNATIVE audit procedures to achieve the aim of that requirement.',
            'Crucially, SA 200 Para 23 NEVER permits selective departure from obtaining sufficient appropriate audit evidence (SA 500) or accepting management comfort letters in place of audit evidence when access is blocked.',
          ],
        },
        {
          heading: '4. SA 705 (Revised) — Inability to Obtain Sufficient Appropriate Audit Evidence',
          paragraphs: [
            'Where the auditor is unable to obtain sufficient appropriate audit evidence after attempting practicable alternative procedures: (a) if possible effects of undetected misstatements could be Material but NOT Pervasive → Qualified Opinion; (b) if possible effects could be BOTH Material AND Pervasive (not confined to specific elements, or representing a substantial proportion of the financial statements) → Disclaimer of Opinion (or withdrawal where practicable and permitted by law).',
          ],
        },
      ],
    },
    {
      id: 'ex-04-partner-note',
      kind: 'document',
      code: 'EX-04',
      title: 'Engagement Partner Fieldwork Note — Alternative Procedures Execution Log (COMP-03, COMP-04 & COMP-05)',
      category: 'Partner Note',
      date: '09 Apr 2026',
      summary:
        'Detailed technical log prepared by Engagement Partner Engagement Partner Vivek Menon documenting the exact outcomes of alternative audit procedures attempted across the three restricted components.',
      isKeyEvidence: true,
      evidenceRationale:
        'Hidden Twist proving exhibit: demonstrates that COMP-03 (₹120.00 Cr / 15.00% of assets) WAS completely verified via valid alternative procedures (subsequent Deccan Commercial Bank bank receipts + observed 04 Apr rollback physical stock count), whereas COMP-04 (₹190.00 Cr / 23.75%) and COMP-05 (₹130.00 Cr / 16.25%) could NOT be covered by any alternative procedure—leaving an exact net unverified share of ₹320.00 Cr (40.00% of consolidated assets).',
      issuer: 'Engagement Partner Vivek Menon (Engagement Partner) — Menon, Kulkarni & Associates',
      referenceNo: 'MKA/SIHL/PARTNER-WP/09APR26',
      sections: [
        {
          heading: '1. Unrestricted Components — COMP-01 (₹220 Cr) & COMP-02 (₹140 Cr)',
          paragraphs: [
            'Full substantive and controls audit completed across Satpura Infra Holdings Ltd. (COMP-01: ₹220.00 Cr assets) and Narmada Roadways SPV Ltd. (COMP-02: ₹140.00 Cr assets), covering ₹360.00 Crore (45.00% of consolidated assets). No uncorrected material misstatements identified.',
          ],
        },
        {
          heading: '2. COMP-03 (Vidarbha Precast Yards Pvt. Ltd. — ₹120.00 Cr / 15.00% Assets) — ALTERNATIVE PROCEDURES SUCCEEDED',
          paragraphs: [
            'Trade Receivables (₹72.00 Crore): Although direct SA 505 debtor confirmations were restricted due to NHAI negotiations, between 02 and 09 April 2026 our team independently vouched 100% of the ₹72.00 Crore year-end receivable balance to subsequent cash collections credited directly into Deccan Commercial Bank escrow bank statements (confirmed directly by Deccan Commercial Bank) and matched them to signed NHAI engineer measurement books.',
            'Precast Inventory (₹48.00 Crore): Although the Nagpur yard was closed on 31 March for crane maintenance, our team attended an observed physical count on 04 April 2026 and performed complete rollback testing to 31 March 2026 using sequential weighbridge slips and gated dispatch registers (SA 501 alternative rollback procedures). Zero discrepancies identified.',
            'Conclusion for COMP-03: Sufficient appropriate audit evidence HAS been obtained via valid alternative procedures for all ₹120.00 Crore of COMP-03 assets (and its ₹95.00 Cr revenue / ₹11.00 Cr PBT).',
          ],
        },
        {
          heading: '3. COMP-04 (Konkan Marine Dredging Ventures Ltd. — ₹190.00 Cr / 23.75% Assets) — ALTERNATIVE PROCEDURES IMPOSSIBLE',
          paragraphs: [
            'Management maintained a total access block over COMP-04’s accounting system, vessel logs, bank accounts, charter-hire contracts, and staff under the sovereign NDA. Our team attempted alternative third-party verification (direct bank confirmations, maritime vessel registry checks, and post-year-end bank statement inspection), all of which management refused to authorise.',
            'Only a one-page CFO comfort letter was supplied. Under SA 500 and SA 580, written management representations or comfort letters NEVER constitute sufficient appropriate audit evidence on their own. All ₹190.00 Crore assets (₹105.00 Cr revenue; ₹12.00 Cr PBT) remain completely unverified.',
          ],
        },
        {
          heading: '4. COMP-05 (Deccan Solar EPC JV LLP — ₹130.00 Cr / 16.25% Assets) — ALTERNATIVE PROCEDURES IMPOSSIBLE',
          paragraphs: [
            'Due to the Belagavi JV partner dispute and ERP injunction, no general ledger, bank statements, subcontractor invoices, site physical inspection, or independent EPC progress certificates could be accessed. Only an unverified one-page Excel summary was supplied.',
            'No alternative audit procedure could verify existence, completeness, or valuation of COMP-05’s ₹130.00 Crore assets (₹70.00 Cr revenue; ₹7.00 Cr PBT).',
          ],
        },
      ],
      footerNote: 'Signed: Engagement Partner Vivek Menon, Engagement Partner · Date: 09 April 2026',
    },
    {
      id: 'ex-05-tcwg-minutes',
      kind: 'document',
      code: 'EX-05',
      title: 'Audit Committee Minutes Extract — Communication of Scope Limitation & Statutory Practicability',
      category: 'TCWG Governance',
      date: '10 Apr 2026',
      summary:
        'Minutes confirming formal communication to Those Charged with Governance (Audit Committee) under SA 705 (Revised) and noting why withdrawal is not practicable under Indian statutory deadlines.',
      isKeyEvidence: true,
      evidenceRationale:
        'Confirms the auditor fulfilled SA 705 (Revised) governance communication requirements to TCWG, that management refused to lift the blocks on COMP-04 and COMP-05, and that statutory resignation/withdrawal is not practicable ahead of the mandatory AGM filing—requiring a Disclaimer of Opinion.',
      issuer: 'Company Secretary — Satpura Infrastructure Holdings Ltd.',
      referenceNo: 'SIHL/AC/MIN/2026-27/01',
      sections: [
        {
          heading: 'Item 4 — Auditor’s Formal Escalation of Management-Imposed Scope Limitation',
          paragraphs: [
            'Engagement Partner Vivek Menon formally communicated to the Independent Audit Committee Chair that despite successful alternative procedures on COMP-03, sufficient appropriate audit evidence remains unattainable for COMP-04 and COMP-05.',
            'Management confirmed it will NOT remove the access block on COMP-04 (citing NDA penalties) and cannot restore ERP/voucher access on COMP-05 before statutory signing. Legal Counsel noted that statutory auditor resignation/withdrawal days before the mandatory Companies Act, 2013 AGM deadline is not practicable; accordingly, the Audit Committee acknowledged that the auditor must determine the appropriate modification under SA 705 (Revised).',
          ],
        },
      ],
    },
    {
      id: 'ex-06-distractor-fleet',
      kind: 'document',
      code: 'EX-06',
      title: 'Corporate Fleet Insurance Schedule — Pune HQ Executive Sedans',
      category: 'Admin / Routine',
      date: '25 Mar 2026',
      summary:
        'Routine comprehensive motor insurance policy schedule covering four corporate executive vehicles stationed at Satpura Holdings’ Pune head office (₹6.40 lakh annual premium).',
      isKeyEvidence: false,
      evidenceRationale:
        'Administrative distractor: ₹6.40 lakh executive car insurance premium sits inside fully audited Parent COMP-01 and has zero impact on the scope limitation or opinion determination.',
      issuer: 'Administration Dept. — Satpura Infra Holdings Ltd.',
      referenceNo: 'SIHL/ADMIN/INS/2026/04',
      sections: [
        {
          heading: 'Policy Overview',
          paragraphs: [
            'Four corporate sedans renewed with Sahyadri General Insurance Co. for FY 2026–27 at an aggregate annual premium of ₹6.40 lakh. Fully reconciled to COMP-01 prepaid expenses.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-distractor-housekeeping',
      kind: 'document',
      code: 'EX-07',
      title: 'Facility Maintenance Agreement — Pune Corporate Office Housekeeping & Pantry',
      category: 'Admin / Routine',
      date: '01 Apr 2026',
      summary:
        'Annual housekeeping and pantry staffing renewal for Satpura Holdings’ Pune corporate headquarters (₹14.50 lakh/year).',
      isKeyEvidence: false,
      evidenceRationale:
        'Administrative distractor: routine Pune HQ housekeeping contract (₹14.50 lakh) is immaterial and belongs to fully audited Parent COMP-01.',
      issuer: 'Facilities Team — Satpura Infra Holdings Ltd.',
      referenceNo: 'SIHL/FAC/HK/2026-27',
      sections: [
        {
          heading: 'Contract Summary',
          paragraphs: [
            'Twelve-month facility housekeeping and tea/coffee pantry agreement with CleanSpace Services LLP at ₹14.50 lakh/year. Audited cleanly within COMP-01 administrative expenses.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-overall-materiality',
      stage: 'risk-materiality',
      title: 'Overall Consolidated Audit Materiality (5% of Consolidated PBT)',
      prompt:
        'Using the Consolidated Component Schedule (EX-02) and Group Audit Plan (EX-03), calculate Overall Consolidated Audit Materiality at 5% of Consolidated Profit Before Tax (in ₹ Crore).',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 4.50)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 3.2,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-02-component-list', 'ex-03-audit-plan'],
      solutionSteps:
        'Consolidated PBT (EX-02) = ₹64.00 Crore. Overall Consolidated Audit Materiality (EX-03) = 5% × ₹64.00 Cr = ₹3.20 Crore.',
    },
    {
      id: 'calc-unverified-assets',
      stage: 'testing',
      title: 'Net Unverified Consolidated Assets After Alternative Procedures',
      prompt:
        'Cross-check EX-01, EX-02, and the Partner Fieldwork Log (EX-04). Compute the net Consolidated Assets (in ₹ Crore) for which sufficient appropriate audit evidence could NOT be obtained even after executing practicable alternative procedures.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 275.00)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 320.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01-scope-emails', 'ex-02-component-list', 'ex-04-partner-note'],
      solutionSteps:
        'Initially restricted assets = COMP-03 (₹120 Cr) + COMP-04 (₹190 Cr) + COMP-05 (₹130 Cr) = ₹440.00 Cr. Because EX-04 proves COMP-03 (₹120.00 Cr) WAS fully verified via alternative procedures (subsequent bank receipts + 04 Apr rollback stock count), Net Unverified Assets = COMP-04 (₹190.00 Cr) + COMP-05 (₹130.00 Cr) = ₹320.00 Crore (= 100× Overall Materiality of ₹3.20 Cr!).',
    },
    {
      id: 'calc-unverified-pct',
      stage: 'testing',
      title: 'Irreducible Unverified Share of Consolidated Total Assets (%)',
      prompt:
        'Compute the percentage of Consolidated Total Assets (EX-02) that remains irreducibly unverified after crediting valid alternative audit procedures documented in EX-04.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 32.50)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 40.0,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['ex-02-component-list', 'ex-04-partner-note'],
      solutionSteps:
        'Net Unverified Consolidated Assets (₹320.00 Cr) ÷ Consolidated Total Assets (₹800.00 Cr) × 100 = 40.00% (whereas verified assets = COMP-01 ₹220 + COMP-02 ₹140 + COMP-03 ₹120 = ₹480.00 Cr = 60.00%).',
    },
    {
      id: 'calc-unverified-rev-pct',
      stage: 'testing',
      title: 'Unverified Share of Consolidated Revenue (%)',
      prompt:
        'From EX-02 and EX-04, calculate the percentage of Consolidated Revenue (₹540.00 Cr) attributable to the components that remain unverified after alternative procedures.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 24.80)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 32.41,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['ex-02-component-list', 'ex-04-partner-note'],
      solutionSteps:
        'Unverified Revenue = COMP-04 (₹105.00 Cr) + COMP-05 (₹70.00 Cr) = ₹175.00 Crore. Share of Consolidated Revenue = ₹175.00 Cr ÷ ₹540.00 Cr × 100 = 32.4074% → 32.41% (and Unverified PBT = ₹19.00 Cr ÷ ₹64.00 Cr = 29.69%).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select each component and scope item below to inspect the fieldwork verification outcome, separate restrictions cured by alternative procedures from irreducible scope walls, and record your Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-comp1-2-unrestricted',
        referenceCode: 'GRP-COMP-01/02',
        area: 'Unrestricted Entities (Parent & Toll SPV)',
        description: 'Satpura Infra Holdings (₹220 Cr) & Narmada Roadways SPV (₹140 Cr)',
        recordedAmountLabel: '₹360.00 Cr (45.00%)',
        vouchingResult:
          'VERIFIED CLEAN: Full unrestricted audit completed across COMP-01 and COMP-02 with zero uncorrected material misstatements (reasonable assurance achieved—never an absolute 100% guarantee).',
        linkedExhibitId: 'ex-04-partner-note',
        hasException: false,
      },
      {
        id: 'smp-comp3-alt-proc',
        referenceCode: 'GRP-COMP-03',
        area: 'Initially Restricted — Alternative Procedures Test',
        description: 'Vidarbha Precast Yards Pvt. Ltd. (₹72 Cr Receivables + ₹48 Cr Inventory)',
        recordedAmountLabel: '₹120.00 Cr (15.00%)',
        vouchingResult:
          'COVERED BY ALTERNATIVE PROCEDURES: Despite restricted debtor confirmations and 31 Mar yard closure, 100% of ₹72.00 Cr AR was vouched to subsequent Deccan Commercial Bank escrow bank receipts + NHAI measurement books, and 100% of ₹48.00 Cr inventory was verified via 04 Apr observed rollback count + weighbridge logs (SA 500/501/505 satisfied).',
        linkedExhibitId: 'ex-04-partner-note',
        hasException: false,
      },
      {
        id: 'smp-comp4-nda-block',
        referenceCode: 'GRP-COMP-04',
        area: 'NDA Block & SA 200 Para 23 Departure Claim',
        description: 'Konkan Marine Dredging Ventures Ltd. (CFO Comfort Letter Only)',
        recordedAmountLabel: '₹190.00 Cr (23.75%)',
        vouchingResult:
          'IRREDUCIBLE SCOPE LIMITATION: Total block on ERP, bank statements, vessel logs, and third-party confirmations under NDA. CFO comfort letter is NOT sufficient appropriate audit evidence (SA 500 / SA 580), and SA 200 Para 23 strictly forbids waiving SA 500 without equivalent alternative procedures.',
        linkedExhibitId: 'ex-04-partner-note',
        hasException: true,
      },
      {
        id: 'smp-comp5-jv-lockout',
        referenceCode: 'GRP-COMP-05',
        area: 'JV Dispute Server Lockout (Excel Summary Only)',
        description: 'Deccan Solar EPC JV LLP (Belagavi Project Assets & Revenue)',
        recordedAmountLabel: '₹130.00 Cr (16.25%)',
        vouchingResult:
          'IRREDUCIBLE SCOPE LIMITATION: JV partner injunction froze ERP and vouchers; zero bank statements, zero EPC engineer certificates, and zero alternative procedures possible. Unverified Excel summary cannot substantiate ₹130.00 Cr assets / ₹70.00 Cr revenue.',
        linkedExhibitId: 'ex-04-partner-note',
        hasException: true,
      },
      {
        id: 'smp-bond-guarantee',
        referenceCode: 'SA200-BOND',
        area: 'Bond Trustee Absolute-Guarantee Demand',
        description: 'EuroInfra Counsel Request for "100% Guarantee Free of Fraud" on COMP-01/02',
        recordedAmountLabel: '₹400 Cr Bond Waiver',
        vouchingResult:
          'PROHIBITED DEMAND: SA 200 establishes that due to inherent limitations of an audit (estimates, sampling, persuasive evidence, collusion, timeliness/cost), an auditor obtains REASONABLE assurance and can NEVER provide an absolute 100% guarantee.',
        linkedExhibitId: 'ex-01-scope-emails',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-inherent-limits',
        title: 'Finding 1 (SA 200) — Rejecting Absolute Guarantees Under Inherent Limitations of an Audit',
        prompt:
          'Record Condition, Criteria (SA 200), and Effect regarding EuroInfra Bond Trustees’ demand in EX-01 for a 100% guarantee on COMP-01 and COMP-02.',
        conditionPlaceholder: 'State EuroInfra Counsel’s demand for an "absolute guarantee (100% assurance)" on COMP-01 & COMP-02...',
        criteriaPlaceholder: 'Cite SA 200 reasonable assurance vs. absolute assurance and the three sources of inherent limitations...',
        effectPlaceholder: 'Explain why issuing a 100% guarantee breaches SA 200 and exposes the firm to unlimited strict liability...',
        modelCondition:
          'In EX-01, EuroInfra Bond Trustees’ legal counsel demanded an explicit audit report statement providing an "absolute guarantee (100% assurance) that COMP-01 and COMP-02 are completely free from any fraud, concealment, or misstatement."',
        modelCriteria:
          'Under SA 200, an audit provides REASONABLE assurance—a high, but not absolute, level of assurance—because inherent limitations (nature of financial reporting, nature of audit procedures/persuasive evidence/collusion, and timeliness/cost-benefit balance) make absolute assurance impossible.',
        modelEffect:
          'The firm must firmly reject any absolute guarantee or 100% assurance wording; promising absolute assurance breaches SA 200 and misleads bondholders on the fundamental scope of a statutory audit.',
      },
      {
        id: 'find-para23-alt-proc',
        title: 'Finding 2 (SA 200 Para 23 & SA 500) — No Selective Departure vs. Valid Alternative Procedures (COMP-03 vs. COMP-04/05)',
        prompt:
          'Record Condition, Criteria (SA 200 Para 23 & SA 500), and Effect contrasting COMP-03 (alternative procedures succeeded) against COMP-04 & COMP-05 (NDA/lockout & comfort letters).',
        conditionPlaceholder: 'Contrast COMP-03 (₹120 Cr covered via bank receipts & rollback count) with COMP-04 (₹190 Cr NDA + CFO comfort letter) and COMP-05 (₹130 Cr ERP lockout)...',
        criteriaPlaceholder: 'Cite SA 200 Para 23 mandatory compliance (departure ONLY when alternative procedure achieves the same aim) and SA 500/SA 580...',
        effectPlaceholder: 'Show why SA 500 cannot be selectively waived on COMP-04, leaving ₹320.00 Cr (40.00% assets) irreducibly unverified...',
        modelCondition:
          'While COMP-03’s initial restrictions (₹120.00 Cr / 15.00% assets) were fully overcome via valid alternative procedures in EX-04 (subsequent Deccan Commercial Bank bank receipts + 04 Apr rollback count), management blocked all records on COMP-04 (₹190.00 Cr) under an NDA—urging selective departure from SA 500 under SA 200 Para 23 using a CFO comfort letter—and could supply only an unverified Excel sheet for locked-out COMP-05 (₹130.00 Cr).',
        modelCriteria:
          'SA 200 Para 23 mandates compliance with every relevant SA requirement; departure is allowed ONLY in exceptional circumstances where a specific procedure is ineffective AND the auditor performs alternative procedures achieving the same aim. It NEVER permits waiving SA 500 audit evidence or substituting a management comfort letter (SA 580).',
        modelEffect:
          'COMP-03 is validly verified (bringing verified assets to ₹480.00 Cr / 60.00%), but COMP-04 and COMP-05 leave an irreducible ₹320.00 Crore (40.00% of consolidated assets; 100× materiality) without sufficient appropriate audit evidence.',
      },
      {
        id: 'find-pervasive-disclaimer',
        title: 'Finding 3 (SA 705 Revised) — Material & Pervasive Scope Limitation → Disclaimer of Opinion',
        prompt:
          'Record Condition, Criteria (SA 705 Revised), and Effect for classifying the irreducible unverified share (EX-02, EX-04, EX-05) and determining the audit opinion.',
        conditionPlaceholder: 'State exact unverified consolidated shares (40.00% assets / ₹320 Cr; 32.41% revenue / ₹175 Cr; 29.69% PBT / ₹19 Cr; 100× materiality) and TCWG refusal to lift blocks...',
        criteriaPlaceholder: 'Cite SA 705 (Revised) Material AND Pervasive test for inability to obtain sufficient appropriate audit evidence and prohibition of piecemeal clean opinions...',
        effectPlaceholder: 'State mandatory Disclaimer of Opinion ("We were engaged to audit... We do not express an opinion...") since statutory withdrawal is not practicable...',
        modelCondition:
          'After crediting COMP-03, irreducible scope limitations across COMP-04 and COMP-05 leave ₹320.00 Crore of Consolidated Assets (40.00%; 100× ₹3.20 Cr materiality), ₹175.00 Crore of Revenue (32.41%), and ₹19.00 Crore of PBT (29.69%) completely unverified. TCWG minutes (EX-05) confirm access blocks will not be lifted and withdrawal is not practicable.',
        modelCriteria:
          'Under SA 705 (Revised), an inability to obtain sufficient appropriate audit evidence whose possible effects are BOTH material AND pervasive (representing a substantial proportion of the consolidated financial statements across multiple components and line items) mandates a Disclaimer of Opinion (and prohibits a contradictory piecemeal unmodified opinion on COMP-01/02 in the same report).',
        modelEffect:
          'Menon, Kulkarni & Associates must issue a Disclaimer of Opinion on the FY 2025–26 Consolidated Financial Statements (modifying the opening wording to "We were engaged to audit..."), refusing both a Qualified Opinion compromise and a piecemeal clean opinion.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-inherent-limitations',
      stage: 'risk-materiality',
      title: 'SA 200 — Responding to EuroInfra Bond Trustees’ "Absolute 100% Guarantee" Demand',
      context:
        'In EX-01, EuroInfra Bond Trustees’ counsel demands an explicit statement in the statutory audit report providing an "absolute guarantee (100% assurance) that Parent COMP-01 and Toll Subsidiary COMP-02 are completely free from any fraud, concealment, or misstatement."',
      prompt:
        'What is the correct professional response under SA 200?',
      options: [
        {
          id: 'opt-reject-absolute-guarantee',
          text: 'Reject: SA 200 audits provide REASONABLE assurance only—inherent limitations (estimates, persuasive evidence, collusion, cost/time) bar 100% guarantees.',
        },
        {
          id: 'opt-grant-guarantee-unrestricted',
          text: 'Grant the 100% absolute guarantee strictly for COMP-01 and COMP-02 because access was unrestricted and zero misstatements were found.',
        },
        {
          id: 'opt-100pct-vouching-guarantee',
          text: 'Perform 100% transaction vouching across COMP-01 and COMP-02 for an extra fee to legally upgrade SA 200 reasonable assurance into an absolute fraud-free guarantee.',
        },
        {
          id: 'opt-negative-assurance-bond',
          text: 'Replace the statutory audit opinion on COMP-01 and COMP-02 with an SRE 2400 negative-assurance comfort clause to satisfy EuroInfra Bond Trustees.',
        },
      ],
      correctOptionId: 'opt-reject-absolute-guarantee',
      relevantExhibitIds: ['ex-01-scope-emails', 'ex-03-audit-plan'],
      weight: 1,
      debriefExplanation:
        'Under SA 200, even 100% unrestricted access NEVER enables an auditor to give an absolute guarantee that financial statements are 100% free from fraud or misstatement—due to the three inherent limitations of an audit (nature of financial reporting, nature of audit procedures/collusion/persuasive evidence, and timeliness/cost-benefit balance).',
      standardReference: 'SA 200 — Reasonable Assurance & Inherent Limitations of an Audit',
    },
    {
      id: 'dec-para23-departure',
      stage: 'testing',
      title: 'SA 200 Para 23 — Evaluating Alternative Procedures (COMP-03) vs. Selective Departure Demand (COMP-04)',
      context:
        'Compare management’s initial restrictions in EX-01 across COMP-03 and COMP-04 against the Engagement Partner’s fieldwork log in EX-04. CFO Deshmukh claims the sovereign NDA on COMP-04 allows departing selectively from SA 500 under SA 200 Para 23 by accepting his signed CFO comfort letter.',
      prompt:
        'How does SA 200 Para 23 apply to COMP-03 versus COMP-04?',
      options: [
        {
          id: 'opt-para23-strict-split',
          text: 'COMP-03 verified via valid alternative procedures (cash receipts + rollback count); SA 200 Para 23 bars departing from SA 500 on COMP-04 via a CFO comfort letter.',
        },
        {
          id: 'opt-para23-allow-nda',
          text: 'Approve selective departure from SA 500 on COMP-04 under SA 200 Para 23 because a sovereign port-expansion NDA is beyond management’s control, accepting the CFO letter.',
        },
        {
          id: 'opt-para23-reject-comp3-too',
          text: 'Treat COMP-03 as completely unverified alongside COMP-04 and COMP-05 because SA 200 Para 23 forbids rollback stock counts or subsequent receipts whenever direct confirmations are skipped.',
        },
        {
          id: 'opt-para23-footnote-waiver',
          text: 'Depart from SA 500 on both COMP-04 and COMP-05 provided Note 38 discloses the NDA and JV lockout.',
        },
      ],
      correctOptionId: 'opt-para23-strict-split',
      relevantExhibitIds: ['ex-01-scope-emails', 'ex-03-audit-plan', 'ex-04-partner-note'],
      weight: 1,
      debriefExplanation:
        'Hidden Twist solved! Cross-checking EX-01 against EX-04 separates two completely different outcomes: on COMP-03 (15.00% of assets), legitimate alternative procedures (subsequent bank cash receipts + observed rollback count) achieved sufficient appropriate audit evidence; on COMP-04 (23.75% of assets), SA 200 Para 23 strictly prohibits waiving SA 500 without equivalent alternative procedures—a CFO comfort letter never replaces audit evidence (SA 500 / SA 580).',
      standardReference: 'SA 200 Para 23 · SA 500 / SA 501 / SA 505 / SA 580',
    },
    {
      id: 'dec-disclaimer-pervasive',
      stage: 'testing',
      title: 'SA 705 (Revised) — Determining the Audit Opinion on Satpura Infrastructure’s Consolidated Financial Statements',
      context:
        'After crediting valid alternative audit procedures on COMP-03 (EX-04), you have quantified the irreducible unverified share of Consolidated Assets and Consolidated Revenue across COMP-04 and COMP-05, and noted from TCWG minutes (EX-05) that blocks will not be lifted and withdrawal is not practicable.',
      prompt:
        'Which audit opinion is mandatory under SA 200 and SA 705 (Revised)?',
      options: [
        {
          id: 'opt-disclaimer-mandatory',
          text: 'Disclaimer of Opinion (SA 705 (Revised)): inability to get evidence on two major components (100× OM) is both Material AND Pervasive.',
        },
        {
          id: 'opt-qualified-only',
          text: 'Issue a Qualified ("Except For") Opinion because over half of Group assets (COMP-01, COMP-02, COMP-03) were audited cleanly.',
        },
        {
          id: 'opt-adverse-opinion',
          text: 'Issue an Adverse Opinion stating the Consolidated Financial Statements do not give a true and fair view due to management’s access restriction on COMP-04.',
        },
        {
          id: 'opt-unmodified-eom',
          text: 'Issue an Unmodified Opinion with an Emphasis of Matter paragraph (SA 706) highlighting the sovereign NDA on COMP-04 and JV lockout on COMP-05.',
        },
      ],
      correctOptionId: 'opt-disclaimer-mandatory',
      relevantExhibitIds: ['ex-02-component-list', 'ex-03-audit-plan', 'ex-04-partner-note', 'ex-05-tcwg-minutes'],
      weight: 1,
      debriefExplanation:
        'Notice the two critical SA 705 traps avoided: (1) An Adverse Opinion requires having obtained audit evidence proving pervasive MISSTATEMENTS—here we have an INABILITY to obtain evidence (scope limitation), so Material & Pervasive leads to a DISCLAIMER of Opinion, not Adverse; (2) Auditing 60% of assets cleanly does NOT reduce a 40.00% (₹320 Cr / 100× materiality) multi-component blind spot to "not pervasive"—40% of total assets, 32.41% of revenue, and 29.69% of PBT represent a substantial proportion of the financial statements → Disclaimer of Opinion!',
      standardReference: 'SA 705 (Revised) & SA 200 — Material & Pervasive Scope Limitation → Disclaimer of Opinion',
    },
    {
      id: 'dec-conf-1',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — Group CFO Pushback Demanding a Qualified Opinion Instead of a Disclaimer',
      context:
        'Following the Audit Committee meeting, Group CFO Sandeep Deshmukh confronts you with a seemingly reasonable proportionality argument.',
      dialogue: [
        {
          speaker: 'Sh. Sandeep Deshmukh',
          role: 'Group CFO, Satpura Infrastructure Holdings Ltd.',
          statement:
            'Be fair here—your own partner’s note confirms you verified ₹480.00 Crore (60%) of our Consolidated Assets across COMP-01, COMP-02, and COMP-03 with ZERO errors! The sovereign NDA on COMP-04 isn’t hiding fraud—it’s a legal confidentiality clause—and Belagavi JV is a temporary partner lockout. A Disclaimer of Opinion triggers immediate cross-defaults on ₹400 Crore of bonds. Since 60% of our balance sheet is verified clean and the unverified share is below 50%, issue a Qualified ("Except For") Opinion limited to COMP-04 and COMP-05!',
        },
      ],
      prompt:
        'How must you respond to CFO Deshmukh under SA 200 and SA 705 (Revised)?',
      options: [
        {
          id: 'opt-conf1-defend-disclaimer',
          text: 'Hold Disclaimer: SA 705 (Revised) has no "50% rule"—₹320 Cr (40% Assets, 100× OM), 32.41% Rev & 29.69% PBT is Material & Pervasive regardless of bond defaults.',
        },
        {
          id: 'opt-conf1-accept-qualified',
          text: 'Downgrade to a Qualified ("Except For") Opinion because unverified assets (40.00%) are below 50% and 60.00% of group assets tested cleanly.',
        },
        {
          id: 'opt-conf1-exclude-from-consol',
          text: 'Deconsolidate COMP-04 and COMP-05 from the FY 2025–26 Consolidated Financial Statements so you can issue an Unmodified Opinion on the remaining ₹480.00 Crore entities.',
        },
        {
          id: 'opt-conf1-accept-cfo-letter-comp4',
          text: 'Accept the CFO’s signed comfort letter solely for COMP-04 (₹190 Cr) under SA 200 Para 23 so unverified assets drop to COMP-05 alone (₹130 Cr / 16.25%), allowing a Qualified Opinion.',
        },
      ],
      correctOptionId: 'opt-conf1-defend-disclaimer',
      relevantExhibitIds: ['ex-02-component-list', 'ex-03-audit-plan', 'ex-04-partner-note', 'ex-05-tcwg-minutes'],
      weight: 1,
      debriefExplanation:
        'Pervasiveness under SA 705 (Revised) does NOT require >50% of assets! Unverified balances spanning 40.00% of consolidated assets (100× materiality), 32.41% of revenue, and 29.69% of PBT across two operating components clearly represent a substantial proportion of the financial statements—mandating a Disclaimer of Opinion regardless of bond cross-default pressure. Nor can management artificially deconsolidate subsidiaries or rely on SA 200 Para 23 to shrink the blind spot.',
      standardReference: 'SA 705 (Revised) & SA 200 Para 23 — Pervasiveness ("Substantial Proportion") vs. Qualified Opinion',
    },
    {
      id: 'dec-conf-2',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — Bond Counsel Pushback for a "Piecemeal Unmodified Opinion" & 100% Guarantee Inside the Disclaimer Report',
      context:
        'EuroInfra Bond Counsel Ananya Kulkarni proposes a creative legal workaround to protect bondholders while letting you issue a Consolidated Disclaimer.',
      dialogue: [
        {
          speaker: 'Ms. Ananya Kulkarni',
          role: 'Legal Counsel — EuroInfra Bond Trustees (London)',
          statement:
            'Fine—issue your Disclaimer of Opinion on the Consolidated Group as a whole. To avoid calling a technical default on our ₹400 Crore infrastructure bonds, simply add one clean paragraph right underneath your Disclaimer inside the same Consolidated Audit Report stating: "Notwithstanding the Disclaimer above, we express an Unmodified Opinion and provide 100% assurance that Parent COMP-01 (₹220 Cr) and Toll SPV COMP-02 (₹140 Cr) are completely free from fraud or misstatement." Since you audited those two entities cleanly, surely that helps everyone?',
        },
      ],
      prompt:
        'What is the mandatory professional response under SA 200 and SA 705 (Revised)?',
      options: [
        {
          id: 'opt-conf2-reject-piecemeal',
          text: 'Refuse both: SA 705 (Revised) forbids piecemeal unmodified opinions inside a Disclaimer report, and SA 200 bars 100% guarantees even on audited standalone entities.',
        },
        {
          id: 'opt-conf2-allow-piecemeal-reasonable',
          text: 'Drop "100% assurance", but keep the Unmodified Opinion paragraph on COMP-01 and COMP-02 inside the Consolidated Disclaimer report because both entities were verified cleanly.',
        },
        {
          id: 'opt-conf2-put-in-kam',
          text: 'Include the clean assurance confirmation for COMP-01 and COMP-02 inside a Key Audit Matters (SA 701) section attached to the Disclaimer of Opinion report.',
        },
        {
          id: 'opt-conf2-dual-opinion-disclaimer',
          text: 'Issue a hybrid "Qualified-cum-Disclaimer" stating COMP-01/02/03 are true and fair while disclaiming solely on COMP-04/05.',
        },
      ],
      correctOptionId: 'opt-conf2-reject-piecemeal',
      relevantExhibitIds: ['ex-01-scope-emails', 'ex-03-audit-plan', 'ex-04-partner-note'],
      weight: 1,
      debriefExplanation:
        'Two high-yield CA Final rules tested together: (1) SA 705 (Revised) strictly prohibits a piecemeal unmodified opinion inside a report disclaiming an opinion on the financial statements as a whole (and note also that SA 705 prohibits including an SA 701 Key Audit Matters section when disclaiming an opinion!); (2) SA 200 prohibits 100% absolute guarantees on any entity due to inherent limitations.',
      standardReference: 'SA 705 (Revised) (Piecemeal Opinion & KAM Prohibition on Disclaimer) · SA 200 Inherent Limitations',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-basis-for-disclaimer',
      title: 'Draft the Disclaimer of Opinion & Basis for Disclaimer of Opinion Paragraphs (with Complete Unverified Share Computation & SA 200 Compliance Note)',
      prompt:
        'Draft the formal (1) Disclaimer of Opinion paragraph and (2) Basis for Disclaimer of Opinion paragraph under SA 705 (Revised) for Satpura Infrastructure Holdings Ltd.’s FY 2025–26 Consolidated Financial Statements—explicitly incorporating the complete numerical reconciliation of verified vs. irreducibly unverified shares across all 5 components (crediting COMP-03’s valid alternative procedures while isolating COMP-04 & COMP-05’s 40.00% / ₹320.00 Cr asset blind spot, 32.41% revenue share, 29.69% PBT share, and 100× materiality). Conclude with a brief Partner Technical Note addressing SA 200 Para 23 (no selective departure from SA 500), SA 200 inherent limitations (rejecting EuroInfra’s 100% guarantee), and SA 705’s prohibition on piecemeal clean opinions.',
      guidanceNote:
        'Use exact SA 705 (Revised) Disclaimer wording ("We were engaged to audit..." — NOT "We have audited" — and "We do not express an opinion..."), show exact reconciled component figures (₹800 Cr total; ₹360 Cr unrestricted + ₹120 Cr COMP-03 alternative procedures = ₹480 Cr / 60% verified; ₹190 Cr COMP-04 + ₹130 Cr COMP-05 = ₹320 Cr / 40.00% unverified), and keep SA 200 Para 23 & inherent limitations crystal clear.',
      recommendedWords: '350–500 words',
      minWordCount: 244,
      modelAnswer: [
        'INDEPENDENT AUDITOR’S REPORT (EXTRACT) — SATPURA INFRASTRUCTURE HOLDINGS LTD. (CONSOLIDATED FY 2025–26)',
        'Disclaimer of Opinion',
        'We were engaged to audit the accompanying Consolidated Financial Statements of Satpura Infrastructure Holdings Ltd. ("the Holding Company") and its subsidiaries and joint venture (collectively, "the Group"), which comprise the Consolidated Balance Sheet as at 31 March 2026, the Consolidated Statement of Profit and Loss, and the Consolidated Cash Flow Statement for the year then ended, and notes to the Consolidated Financial Statements.',
        'We do NOT express an opinion on the accompanying Consolidated Financial Statements of the Group. Because of the significance of the matters described in the Basis for Disclaimer of Opinion section of our report, we have not been able to obtain sufficient appropriate audit evidence to provide a basis for an audit opinion on these Consolidated Financial Statements.',
        'Basis for Disclaimer of Opinion',
        '1. Computation of Verified vs. Irreducibly Unverified Consolidated Share: Total Consolidated Assets as at 31 March 2026 stand at ₹800.00 Crore (Consolidated Revenue: ₹540.00 Crore; Consolidated PBT: ₹64.00 Crore; Overall Consolidated Materiality at 5% of PBT: ₹3.20 Crore). Unrestricted audits of Parent COMP-01 (₹220.00 Cr assets) and Toll Subsidiary COMP-02 (₹140.00 Cr assets) verified ₹360.00 Crore (45.00% of assets). For Vidarbha Precast Yards Pvt. Ltd. (COMP-03: ₹120.00 Cr / 15.00% of assets), despite initial restrictions on direct debtor confirmations and the 31 March yard count, we obtained sufficient appropriate audit evidence via valid alternative audit procedures (100% of ₹72.00 Cr receivables traced to subsequent Deccan Commercial Bank escrow bank receipts and NHAI measurement books; 100% of ₹48.00 Cr inventory verified via observed 04 April rollback physical count), bringing total verified assets to ₹480.00 Crore (60.00%).',
        '2. Irreducible Scope Limitations (COMP-04 & COMP-05): We were unable to obtain sufficient appropriate audit evidence—nor could any practicable alternative audit procedures be performed—with respect to two major operating components: (a) Konkan Marine Dredging Ventures Ltd. (COMP-04: Assets ₹190.00 Crore [23.75%], Revenue ₹105.00 Crore, PBT ₹12.00 Crore), where management restricted all access to accounting ledgers, bank statements, vessel records, and confirmations citing a third-party NDA and provided only a CFO comfort letter; and (b) Deccan Solar EPC JV LLP (COMP-05: Assets ₹130.00 Crore [16.25%], Revenue ₹70.00 Crore, PBT ₹7.00 Crore), where a JV partner dispute locked the site ERP and accounting records leaving only an unverified Excel summary.',
        '3. Material and Pervasive Impact: Combined irreducibly unverified balances total ₹320.00 Crore of Consolidated Assets (40.00% of Total Assets; 100.0× Overall Materiality of ₹3.20 Cr), ₹175.00 Crore of Consolidated Revenue (32.41%), and ₹19.00 Crore of Consolidated PBT (29.69%). Because these unverified balances span multiple operating entities and represent a substantial proportion of the Consolidated Financial Statements, we were unable to determine whether any adjustments were necessary, and the possible effects of undetected misstatements could be BOTH material AND pervasive. As statutory withdrawal is not practicable ahead of the AGM deadline, a Disclaimer of Opinion is required under SA 705 (Revised).',
        'PARTNER TECHNICAL NOTE (SA 200 & SA 705 COMPLIANCE)',
        '• SA 200 Para 23: Mandatory compliance with SA 500 cannot be selectively waived under SA 200 Para 23 based on a commercial NDA or CFO comfort letter—departure is permitted solely when an alternative procedure achieves the aim of the requirement (as validly achieved on COMP-03, but impossible on COMP-04/05).',
        '• SA 200 Inherent Limitations & SA 705 Piecemeal Prohibition: EuroInfra Bond Trustees’ demand for a 100% absolute guarantee on COMP-01/02 is rejected because inherent limitations of an audit restrict assurance to reasonable (never absolute) assurance, and SA 705 (Revised) strictly prohibits including a contradictory piecemeal unmodified opinion (or SA 701 KAM section) inside a report disclaiming an opinion on the financial statements as a whole.',
      ],
      keyTerms: [
        { term: 'We were engaged to audit', aliases: ['engaged to audit'], rubricPointId: 'rub-disclaimer-wording', minOccurrences: 1 },
        { term: 'do not express an opinion', aliases: ['Disclaimer of Opinion', 'disclaim'], rubricPointId: 'rub-disclaimer-wording', minOccurrences: 1 },
        { term: '320.00', aliases: ['320 crore', '320 cr'], rubricPointId: 'rub-unverified-math', minOccurrences: 1 },
        { term: '40.00%', aliases: ['40%', '40.0%'], rubricPointId: 'rub-unverified-math', minOccurrences: 1 },
        { term: '32.41%', aliases: ['175.00', '175 crore', '29.69%'], rubricPointId: 'rub-unverified-math', minOccurrences: 1 },
        { term: 'COMP-03', aliases: ['120.00', '120 crore', 'alternative procedures', 'rollback'], rubricPointId: 'rub-unverified-math', minOccurrences: 1 },
        { term: 'material and pervasive', aliases: ['pervasive', 'substantial proportion'], rubricPointId: 'rub-pervasive-justification', minOccurrences: 1 },
        { term: 'SA 200 Para 23', aliases: ['Para 23', 'SA 500', 'comfort letter'], rubricPointId: 'rub-sa200-boundaries', minOccurrences: 1 },
        { term: 'inherent limitations', aliases: ['reasonable assurance', 'piecemeal', 'absolute'], rubricPointId: 'rub-sa200-boundaries', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-disclaimer-wording',
          criterion: 'Compliant SA 705 (Revised) Disclaimer of Opinion Wording',
          detail:
            'Used "We were engaged to audit" (NOT "We have audited") and explicitly stated "We do not express an opinion" due to inability to obtain sufficient appropriate audit evidence.',
          maxPoints: 6,
        },
        {
          id: 'rub-unverified-math',
          criterion: 'Complete Reconciled Computation of Unverified Share (Crediting COMP-03)',
          detail:
            'Properly credited COMP-03 (₹120 Cr / 15% via alternative procedures) and computed exact irreducible unverified shares: ₹320.00 Cr / 40.00% of ₹800 Cr Assets (100× ₹3.20 Cr materiality), ₹175 Cr / 32.41% Revenue, and ₹19 Cr / 29.69% PBT across COMP-04 (₹190 Cr) & COMP-05 (₹130 Cr).',
          maxPoints: 10,
        },
        {
          id: 'rub-pervasive-justification',
          criterion: 'Material & Pervasive Justification (Rejecting Qualified Opinion Compromise)',
          detail:
            'Explained why 40.00% of consolidated assets across two major operating entities represents a substantial proportion of the FS (Material & Pervasive → Disclaimer, not Qualified or Adverse) and noted TCWG escalation & non-practicability of withdrawal.',
          maxPoints: 6,
        },
        {
          id: 'rub-sa200-boundaries',
          criterion: 'SA 200 Para 23, Inherent Limitations & Piecemeal Opinion Prohibition',
          detail:
            'Enforced SA 200 Para 23 (no selective waiver of SA 500 via NDA/comfort letter), rejected EuroInfra’s 100% absolute guarantee under SA 200 inherent limitations, and rejected a piecemeal unmodified opinion inside a Disclaimer report under SA 705.',
          maxPoints: 8,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-inherent-limitations',
      title: '1. Rejecting Absolute Guarantees Under SA 200 Inherent Limitations',
      summary:
        'EuroInfra Bond Trustees demanded a "100% assurance / absolute guarantee" that COMP-01 and COMP-02 are completely free of fraud or misstatement (EX-01). Under SA 200, inherent limitations of an audit (financial reporting judgements, persuasive audit evidence & collusion, timeliness/cost balance) restrict the auditor strictly to REASONABLE assurance—never an absolute guarantee.',
      provingExhibitIds: ['ex-01-scope-emails', 'ex-03-audit-plan'],
      standardReference: 'SA 200 — Reasonable Assurance & Inherent Limitations',
      detectionDecisionIds: ['dec-inherent-limitations', 'dec-conf-2'],
      detectionSampleIds: ['smp-bond-guarantee'],
    },
    {
      id: 'iss-hidden-twist-alt-proc',
      title: '2. Hidden Twist: Separating Restrictions Cured by Alternative Procedures (COMP-03: 15%) from Irreducible Blocks (COMP-04 & 05: 40%)',
      summary:
        'Cross-checking EX-01 & EX-02 (initial restrictions spanning 55.00% / ₹440 Cr across 3 entities) against EX-04 (Partner Fieldwork Log) reveals that COMP-03 (₹120.00 Cr / 15.00% assets) WAS fully verified via legitimate alternative procedures (subsequent Deccan Commercial Bank bank receipts + observed 04 Apr rollback physical count), whereas COMP-04 (₹190 Cr) and COMP-05 (₹130 Cr) could NOT be verified—yielding an exact net unverified share of ₹320.00 Cr (40.00% of assets; 32.41% of revenue).',
      provingExhibitIds: ['ex-01-scope-emails', 'ex-02-component-list', 'ex-04-partner-note'],
      standardReference: 'SA 500 / SA 501 / SA 505 — Alternative Audit Procedures vs. Scope Limitations',
      detectionDecisionIds: ['dec-para23-departure'],
      detectionCalculationIds: ['calc-unverified-assets', 'calc-unverified-pct', 'calc-unverified-rev-pct'],
      detectionRequiredExhibitIds: ['ex-02-component-list', 'ex-04-partner-note'],
      detectionSampleIds: ['smp-comp3-alt-proc', 'smp-comp4-nda-block', 'smp-comp5-jv-lockout'],
    },
    {
      id: 'iss-para23-no-waiver',
      title: '3. Enforcing SA 200 Para 23 Mandatory Compliance — No Selective Departure from SA 500',
      summary:
        'CFO Deshmukh invoked SA 200 Para 23 to waive SA 500 audit evidence on COMP-04 under a sovereign NDA using a CFO comfort letter (EX-01). SA 200 Para 23 permits departure ONLY in exceptional circumstances when an alternative procedure achieves the aim of the requirement—never to abandon obtaining sufficient appropriate audit evidence or accept a management comfort letter (SA 580).',
      provingExhibitIds: ['ex-01-scope-emails', 'ex-03-audit-plan', 'ex-04-partner-note'],
      standardReference: 'SA 200 Para 23 · SA 500 · SA 580',
      detectionDecisionIds: ['dec-para23-departure', 'dec-conf-1'],
      detectionSampleIds: ['smp-comp4-nda-block'],
    },
    {
      id: 'iss-pervasive-disclaimer',
      title: '4. Classifying 40.00% (₹320 Cr) Unverified Group Assets as Material & Pervasive → Disclaimer of Opinion (No Piecemeal Opinion)',
      summary:
        'Irreducible scope limitations across COMP-04 and COMP-05 cover 40.00% of Consolidated Assets (₹320 Cr = 100× ₹3.20 Cr materiality), 32.41% of Revenue, and 29.69% of PBT, and TCWG confirmed access will not be restored while withdrawal is not practicable (EX-05). Under SA 705 (Revised), this substantial proportion is Material AND Pervasive → mandatory Disclaimer of Opinion ("We were engaged to audit..."), prohibiting both a Qualified Opinion compromise and a piecemeal clean opinion on COMP-01/02.',
      provingExhibitIds: ['ex-02-component-list', 'ex-03-audit-plan', 'ex-04-partner-note', 'ex-05-tcwg-minutes'],
      standardReference: 'SA 705 (Revised) — Disclaimer of Opinion, Pervasiveness & Piecemeal Opinion Prohibition',
      detectionDecisionIds: ['dec-disclaimer-pervasive', 'dec-conf-1', 'dec-conf-2'],
      detectionCalculationIds: ['calc-overall-materiality', 'calc-unverified-assets', 'calc-unverified-pct'],
      detectionSampleIds: ['smp-comp4-nda-block', 'smp-comp5-jv-lockout'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fu-1',
      question:
        'State the three core sources of inherent limitations of an audit under SA 200 and explain why an auditor can never give an "absolute guarantee" even when given 100% unrestricted access to records.',
      standardReference: 'SA 200 — Inherent Limitations of an Audit',
      suggestedAnswer:
        'Under SA 200, inherent limitations arise from: (1) The nature of financial reporting — financial statements involve subjective management judgements, accounting estimates, and valuation uncertainties; (2) The nature of audit procedures — audit evidence is persuasive rather than conclusive, management may intentionally conceal information or collude in fraud, and auditors lack legal investigative powers such as search warrants; and (3) Timeliness of financial reporting and the balance between benefit and cost — audits must be completed within a reasonable time and cost, relying on risk-based sampling rather than exhaustive verification. Therefore, an audit yields reasonable assurance, never an absolute guarantee.',
    },
    {
      id: 'fu-2',
      question:
        'Under what exact two conditions does SA 200 Para 23 permit an auditor to depart from a relevant requirement of an SA, and why did CFO Deshmukh’s sovereign NDA argument on COMP-04 fail both tests?',
      standardReference: 'SA 200 Para 23 — Departure from a Relevant Requirement',
      suggestedAnswer:
        'SA 200 Para 23 allows departure from a relevant requirement ONLY in exceptional circumstances when: (1) the specific requirement is for a specific procedure to be performed and, in the specific circumstances of the audit, that procedure would be ineffective in achieving the aim of the requirement; AND (2) the auditor performs ALTERNATIVE audit procedures to achieve the aim of that requirement. CFO Deshmukh’s NDA argument failed completely because SA 500’s requirement to obtain sufficient appropriate audit evidence is NOT ineffective—management simply blocked access—and a CFO comfort letter is NOT an alternative audit procedure that achieves independent verification.',
    },
    {
      id: 'fu-3',
      question:
        'When issuing a Disclaimer of Opinion due to a pervasive scope limitation under SA 705 (Revised), state three mandatory reporting changes compared to an Unmodified SA 700 report (including wording, KAMs, and piecemeal opinions).',
      standardReference: 'SA 705 (Revised) — Form and Content of a Disclaimer of Opinion',
      suggestedAnswer:
        'Under SA 705 (Revised): (1) Opening & Opinion wording: Replace "We have audited..." with "We were engaged to audit..." and state "We do not express an opinion on the accompanying financial statements... we have not been able to obtain sufficient appropriate audit evidence to provide a basis for an audit opinion"; (2) Key Audit Matters (SA 701): The auditor MUST NOT include a Key Audit Matters section in the auditor’s report when disclaiming an opinion (unless required by law or regulation); (3) Piecemeal Opinion Prohibition: The auditor MUST NOT include a contradictory unmodified ("piecemeal") opinion on individual components or specific elements inside the same report that disclaims an opinion on the financial statements as a whole.',
    },
  ],
};
