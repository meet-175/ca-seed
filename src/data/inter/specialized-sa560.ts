import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title: 'SA 560 & Ind AS 10 Subsequent Events Quick Reference (CA Intermediate)',
  summary:
    'Events occurring between the balance sheet date (31 March) and the date of the auditor’s report (15 May) must be separated into Adjusting Events (conditions existing at year-end), Non-Adjusting Events (new conditions arising after year-end requiring material disclosure), and Immaterial/Irrelevant post-year-end routine items.',
  keyPoints: [
    'Adjusting events provide additional evidence of conditions that ALREADY existed at the balance sheet date (even if confirmation or court judgment arrives in April).',
    'Non-adjusting events reflect conditions that arose AFTER the balance sheet date (such as post-year-end fires, new insolvencies, dividends declared after March 31, or new loan sanctions)—never alter March 31 numbers, but disclose material ones clearly in Notes.',
    'Do NOT rely solely on summary schedules: verify bank receipts, dates of underlying events, and operational evidence before accepting management’s adjusting vs. non-adjusting tags.',
    'Management’s SA 560 / SA 580 written representation must be dated as near as practicable to (not weeks before) the auditor’s report date; going-concern uncertainties belong in a dedicated MURGC section under SA 570, never an Emphasis of Matter.',
  ],
  references: [
    'SA 560 — Subsequent Events · SA 580 — Written Representations',
    'Ind AS 10 — Events After the Reporting Period',
    'SA 570 — Going Concern (Dedicated MURGC Section)',
    'SA 705 — Modifications to Opinion · SA 706 — Emphasis of Matter',
  ],
  penaltyPoints: 3,
};

const EXHIBITS: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Extended Subsequent Events Register & Finance Draft Classification (Mar 15 – May 12)',
    category: 'Subsequent Events Ledger',
    date: '2026-05-08',
    isKeyEvidence: true,
    summary:
      'CFO’s consolidated 9-item subsequent-event register covering the core WP-C2 items plus 3 additional ambiguous post-year-end developments.',
    evidenceRationale:
      'Key Audit Evidence: Lists all 9 candidate items (EV-1..EV-9) and exposes CFO’s draft tag on EV-7 (Narmada Dyeing House ₹65.00 L) as "Adjusting", which only fails once cross-verified against EX-03’s March 29 RTGS receipt and April 8 boiler fire report.',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Kaveri Spinning & Weaves Ltd. · FY 2025–26 Materiality = ₹60.00 Lakhs (Report Date: 15 May 2026)',
    columns: [
      { key: 'evId', label: 'Event ID & Date', type: 'text' },
      { key: 'item', label: 'Event Description & Source Reference', type: 'text' },
      { key: 'amountL', label: 'Exposure (₹ L)', type: 'number', align: 'right' },
      { key: 'cfoDraft', label: 'CFO Draft Schedule Tag', type: 'text' },
    ],
    rows: [
      {
        evId: 'EV-1 (15 Mar 2026)',
        item: 'Zenith Fabrics insolvency filing (distress began Jan 2026; debtor balance ₹1.85 Cr).',
        amountL: 185.0,
        cfoDraft: 'Pushback: CFO claims "old pre-closing news; omit from SA 560 schedule."',
      },
      {
        evId: 'EV-2 (10 Apr 2026)',
        item: 'Insurance claim rejection on Bin 22 water-damaged yarn (policy non-disclosure).',
        amountL: 35.0,
        cfoDraft: 'Pending: Management requested re-appeal before recognising FY26 loss.',
      },
      {
        evId: 'EV-3 (15 Apr 2026)',
        item: 'High Court judgment in Sundar Textiles litigation (WP-03 carried ₹120.00 L estimate).',
        amountL: 110.0,
        cfoDraft: 'Pending: Management filed appeal and seeks to retain note-only status.',
      },
      {
        evId: 'EV-4 (20 Apr 2026)',
        item: 'Deccan Fabrics insolvency (customer owing ₹450 L to RPT Sri Balaji; ₹320 L DR + ₹150 L loan).',
        amountL: 470.0,
        cfoDraft: 'Excluded: Chair Harshvardhan Mehta labels indirect risk "speculative."',
      },
      {
        evId: 'EV-5 (25 Apr 2026)',
        item: 'Board declaration of final dividend @ ₹2/share on 2.10 Cr shares (payable 1 Jun 2026).',
        amountL: 420.0,
        cfoDraft: 'Note Draft: Listed with request to defer disclosure until AGM notice.',
      },
      {
        evId: 'EV-6 (01 May 2026)',
        item: 'Deccan Commercial Bank ₹8.00 Cr term loan sanction (subject to clearing overdue interest).',
        amountL: 800.0,
        cfoDraft: 'Omitted: MD wants sanction treated as unconditional liquidity relief.',
      },
      {
        evId: 'EV-7 (14 Apr 2026)',
        item: 'Narmada Dyeing House debtor default notice (unpaid ₹65.00 L March invoices; factory shut).',
        amountL: 65.0,
        cfoDraft: 'Tagged ADJUSTING by Finance: "Write off ₹65.00 L in FY26 alongside prior-year bad debts."',
      },
      {
        evId: 'EV-8 (28 Apr 2026)',
        item: 'Post-year-end USD/INR exchange rate drift (₹83.50 at 31 Mar → ₹85.10 at 28 Apr) on FY27 orders.',
        amountL: 18.0,
        cfoDraft: 'Ambiguous: Treasury asked whether Mar 31 export debtors need restatement.',
      },
      {
        evId: 'EV-9 (04 May 2026)',
        item: 'Annual staff canteen & local courier vendor rate contract renewal for FY 2026–27.',
        amountL: 4.2,
        cfoDraft: 'Routine Ops: Included in admin post-closing checklist for completeness.',
      },
    ],
    footnote:
      'Audit senior must verify underlying dates, supporting bank/legal/minutes records, and classification of every item EV-1 through EV-9.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'Board, Risk Committee & Audit Committee Minutes (01 April – 12 May 2026)',
    category: 'Governance Minutes',
    date: '2026-05-06',
    isKeyEvidence: true,
    summary:
      'Certified extracts of subsequent-period Risk Committee, Board of Directors, and Audit Committee meetings through 12 May 2026.',
    evidenceRationale:
      'Key Audit Evidence: Confirms formal dividend declaration (EV-5 ₹420.00 L), Deccan Commercial Bank loan condition precedent (EV-6 ₹800.00 L), post-year-end FX exposure nature (EV-8), immateriality of canteen renewal (EV-9), and Chair Harshvardhan Mehta’s pressure to suppress adjustments and Note 32.',
    kind: 'document',
    issuer: 'Company Secretary — Kaveri Spinning & Weaves Ltd.',
    referenceNo: 'KSW-MINUTES-POST-FY26',
    sections: [
      {
        heading: '1. Risk & Finance Committee Meeting (12 April 2026 — Minute #4 & #6)',
        paragraphs: [
          'Minute #4 (Inventory Claim): Insurer formally declined Bin 22 water-damage claim (₹35.00 L) citing pre-existing roof leakage undisclosed at policy renewal. CFO instructed legal team to review appeal prospects.',
          'Minute #6 (Treasury FX Note): Treasury reported USD/INR moved from ₹83.50 (31 March 2026 RBI reference rate) to ₹85.10 on 28 April 2026, generating ₹18.00 Lakhs notional translation movement strictly on fresh April 2026 FY27 export dispatches.',
        ],
      },
      {
        heading: '2. Board of Directors Meeting (25 April 2026 — Minute #7 & #8)',
        paragraphs: [
          'Minute #7 (Final Dividend): "RESOLVED that a final equity dividend of ₹2.00 per share on 2,10,00,000 equity shares (totaling ₹420.00 Lakhs) for FY 2025–26 be and is hereby recommended/declared subject to shareholder approval, payable on 1 June 2026."',
          'Minute #8 (Routine Contracts & Treasury): Board ratified the annual canteen & local courier renewal for FY 2026–27 at ₹4.20 Lakhs per annum (executed 4 May 2026) and authorized management to pursue Deccan Commercial Bank’s conditional ₹800.00 Lakhs term loan sanction (received 1 May 2026).',
        ],
      },
      {
        heading: '3. Audit Committee Meeting (06 May 2026 — Minute #3: Statutory Audit Completion)',
        paragraphs: [
          'Chair Harshvardhan Mehta addressed the statutory auditors: "First, do not write down Zenith Fabrics (₹185 L) since notice arrived close to audit; second, remove Note 32 on Deccan Fabrics (₹470 L) as it concerns a customer’s customer and alarms lenders; third, keep Narmada Dyeing House (₹65 L) inside FY26 bad-debt write-offs as Finance scheduled so tax shield is maximised."',
          'CFO Ananya Rao added: "Our initial representation letter was signed on 25 April 2026 before I left for Tirupur; updating it to 15 May 2026 is unnecessary paperwork."',
        ],
      },
    ],
    footerNote:
      'Review minutes carefully alongside EX-01 and third-party confirmations to separate adjusting events, material non-adjusting disclosures, and routine FY27 items.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Post-Year-End Bank Trail, Tirupur Fire Brigade Report & Counsel/Insurer Letters',
    category: 'Third-Party Corroboration',
    date: '2026-05-05',
    isKeyEvidence: true,
    summary:
      'Independent third-party corroborations obtained after 31 March 2026 covering debtor settlements, casualty reports, High Court status, insurer finality, and Deccan Commercial Bank credit terms.',
    evidenceRationale:
      'Key Audit Evidence: Cross-referencing Narmada Dyeing House’s 29 March 2026 ₹18.00 L RTGS receipt and 31 March zero-overdue confirmation against the 8 April 2026 Tirupur boiler fire certificate proves EV-7 (₹65.00 L) arose solely AFTER year-end—requiring reclassification from CFO’s Adjusting tag to Non-Adjusting Note 35.',
    kind: 'document',
    issuer: 'Meridian Bank Clearing / TN Fire & Rescue Services / External Counsel / Oriental Assurance',
    referenceNo: 'KSW-3P-SA560-VERIFY',
    sections: [
      {
        heading: '1. Narmada Dyeing House — Bank Clearing & Operational Casualty Dossier',
        paragraphs: [
          '• Meridian Bank Collection Ledger (29 March 2026): Narmada Dyeing House remitted ₹18.00 Lakhs via RTGS (UTR AXBK260889142) against February 2026 bills. At 31 March 2026, remaining balance of ₹65.00 Lakhs fell entirely within the 0–45 day standard credit window (₹0.00 overdue > 45 days), and signed balance confirmation dated 31 March 2026 recorded no financial distress.',
          '• Tamil Nadu Fire & Rescue Services — Tirupur Division Certificate #TN-FB-2026-409 (dated 9 April 2026): Confirms an accidental high-pressure boiler explosion and fire occurred at Narmada Dyeing House’s Tirupur plant at 03:40 hrs on 8 April 2026 (insurance lapsed 1 April 2026), halting plant operations and causing Narmada’s subsequent 14 April 2026 payment default notice.',
        ],
      },
      {
        heading: '2. Sundar Textiles Litigation & Bin 22 Insurance Finality',
        paragraphs: [
          '• External Legal Counsel (V. Raghavan & Associates, 3 May 2026): High Court delivered judgment on 15 April 2026 fixing liability at ₹110.00 Lakhs on the pre-existing FY 2025–26 contract claim (WP-03 carried ₹120.00 L estimate). Company filed an appellate petition, but High Court granted NO STAY; liability of ₹110.00 L is legally enforceable.',
          '• Oriental Commercial Assurance (2 May 2026): Claim #BIN22-904 for ₹35.00 Lakhs water damage (observed at 31 March physical count) is "FINALLY REJECTED under Policy Exclusion 4(b) for pre-existing roof deterioration; zero recovery payable."',
        ],
      },
      {
        heading: '3. Deccan Fabrics Insolvency & Deccan Commercial Bank Term Loan Conditions',
        paragraphs: [
          '• Insolvency Administrator Notice (20 April 2026): Deccan Fabrics admitted into CIRP owing ₹450.00 Lakhs to related party Sri Balaji Traders, jeopardizing Kaveri’s ₹320.00 Lakhs trade receivable and ₹150.00 Lakhs loan (total ₹470.00 Lakhs) from Sri Balaji and amplifying Going Concern uncertainty.',
          '• Deccan Commercial Bank Sanction Letter (1 May 2026): ₹800.00 Lakhs new term loan disbursement strictly prohibited unless Kaveri clears all overdue interest on its existing ₹1,500.00 Lakhs (₹15.00 Cr) facility.',
        ],
      },
    ],
    footerNote:
      'Compare every factual date here against CFO’s classification table in EX-01 before locking FY 2025–26 adjustments and Notes 32–35.',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'CFO Defective Representation Draft, Partner Email & Audit Report Cutoff Summary',
    category: 'Representations & Reporting',
    date: '2026-05-11',
    isKeyEvidence: true,
    summary:
      'Initial management representation letter signed 25 April 2026, Partner Ravi’s email relaying Chair Mehta’s threats, and SA 450 baseline tie-out.',
    evidenceRationale:
      'Key Audit Evidence: Establishes the 20-day representation date gap (25 April vs. 15 May report date), missing SA 560 Clauses (a)–(c), the ₹156.00 L SA 450 uncorrected link (totaling ₹486.00 L / ₹4.86 Cr with ₹330.00 L SA 560 adjustments), and Partner pressure.',
    kind: 'document',
    issuer: 'CFO Office / Engagement Partner Engagement Partner Ravi Sharma',
    referenceNo: 'KSW-SA560-REP-GATE',
    sections: [
      {
        heading: '1. CFO’s Initial Management Representation Letter (Signed 25 April 2026)',
        paragraphs: [
          'Date on Letterhead: 25 April 2026 (20 days prior to the 15 May 2026 Auditor’s Report Date).',
          'Defective Text: "We are not aware of any subsequent events between 31 March 2026 and 25 April 2026 requiring adjustment or disclosure, except routine operational correspondence."',
        ],
      },
      {
        heading: '2. Partner Email & Combined Audit Aggregation Context',
        paragraphs: [
          'Email from Engagement Partner Ravi Sharma (11 May 2026): "Audit Committee Chair Harshvardhan Mehta insists we accept the 25 April representation letter, drop Deccan Note 32, and avoid an Adverse/Modified stance. Note that WP-C1 (SA 450) already carries ₹156.00 Lakhs uncorrected misstatements before counting WP-C2 subsequent-event adjustments."',
          'Audit Report Going Concern Structure Reminder (SA 570): Any unresolved going-concern material uncertainty heightened by Deccan Fabrics and Deccan Commercial Bank conditions must appear in a dedicated Material Uncertainty Related to Going Concern (MURGC) section—never inside an Emphasis of Matter paragraph.',
        ],
      },
    ],
    footerNote:
      'Ensure written representations cover all events right up to the 15 May 2026 auditor’s report date and contain explicit SA 560 Clauses (a), (b), and (c).',
  },
  {
    id: 'ex-05',
    code: 'EX-05',
    title: 'Q4 Statutory TDS Deposit & Form 26Q Challan Register (Clean Distractor)',
    category: 'Tax Compliance Distractor',
    date: '2026-04-30',
    isKeyEvidence: false,
    summary:
      'Verification of March 2026 TDS deductions deposited on 28 April 2026 via OLTAS challans within statutory due dates.',
    evidenceRationale:
      'Not Key SA 560 Exception: Routine statutory deposit of year-end accrued TDS liabilities before due date creates zero post-year-end adjustment or extraordinary disclosure.',
    kind: 'document',
    issuer: 'Kaveri Tax Compliance Cell',
    referenceNo: 'TDS-CHALLAN-FY26-CLEAN',
    sections: [
      {
        heading: '1. OLTAS Challan Verification (April 2026)',
        paragraphs: [
          'March 2026 salary and contractor TDS deductions totaling ₹24.60 Lakhs were deposited on 28 April 2026 and reconcile cleanly to the 31 March 2026 Statutory Dues Payable ledger.',
        ],
      },
    ],
    footerNote: 'Clean compliance distractor exhibit.',
  },
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'ISO 9001 Quality Surveillance Audit & Plant Fire-Drill Certificate (Clean Distractor)',
    category: 'Operational Distractor',
    date: '2026-05-03',
    isKeyEvidence: false,
    summary:
      'Annual ISO 9001:2015 manufacturing quality surveillance report and Coimbatore unit safety drill log.',
    evidenceRationale:
      'Not Key SA 560 Exception: Routine operational certification with zero financial statement impact, contingent liability, or asset impairment.',
    kind: 'document',
    issuer: 'Bureau of Quality Certifications India',
    referenceNo: 'ISO-SURV-2026-CLEAN',
    sections: [
      {
        heading: '1. Surveillance Summary (Coimbatore Unit)',
        paragraphs: [
          'Coimbatore Spinning Unit passed annual ISO 9001 quality surveillance with zero non-conformities and completed mandatory fire-hydrant drill on 3 May 2026.',
        ],
      },
    ],
    footerNote: 'Clean operational distractor exhibit.',
  },
];

export const SPECIALIZED_SA560_EXTENSION: InterCaseDefinition = {
  id: 'audit-desk-sa560-ext',
  clientId: 'sa560-calendar',
  mode: 'inter',
  caseCode: 'INT-560-CALENDAR',
  title: 'SA 560 — The Calendar: Ambiguous Post-Year-End Events, Minutes & Disclosures',
  subtitle:
    '9-Event Timeline Triage, Minutes Cross-Check, Third-Party Corroboration, Memo & Notes 32–35',
  auditType: 'CA Intermediate · Subsequent Events, Representations & Notes (SA 560 / Ind AS 10)',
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
    conceptRefresher: SHARED_CONCEPT_REFRESHER,
    hintLevelPenalties: [1, 1, 2],
    stageHints: {
      'exhibit-room': {
        level1:
          'Flag EX-01 through EX-04 as material evidence across the 9-event register, minutes, third-party confirmations, and representation draft; EX-05 and EX-06 are clean distractors.',
        level2:
          'Cross-check every debtor/event classification in EX-01 against the bank clearing dates and casualty certificates in EX-03 and minutes in EX-02.',
        level3:
          'Look closely at Narmada Dyeing House (EV-7): check EX-03 for its 29 March 2026 payment status and 8 April 2026 fire certificate.',
      },
      'risk-materiality': {
        level1:
          'Include only events whose underlying condition existed at 31 March 2026 inside Adjusting Events, and group material post-year-end events (> ₹60L materiality) for Note disclosures.',
        level2:
          'Verify EV-7 against EX-03 before summing Adjusting Events (EV-1 + EV-2 + EV-3) vs. Material Non-Adjusting Events (EV-4 + EV-5 + EV-6 + EV-7).',
        level3:
          'Verified Adjusting = 185.00 + 35.00 + 110.00 = ₹330.00 Lakhs; Material Non-Adjusting (Notes 32–35) = 470.00 + 420.00 + 800.00 + 65.00 = ₹1,755.00 Lakhs.',
      },
      testing: {
        level1:
          'Combine SA 450 uncorrected misstatements (₹156.00 L in EX-04) with verified SA 560 adjusting items, and count the date gap on CFO’s draft representation in EX-04.',
        level2:
          'Compare April 25, 2026 (draft rep date) against May 15, 2026 (audit report date), and document Condition–Criteria–Effect for EV-7, Minutes/Counsel finality, and Chair Mehta pushback.',
        level3:
          'Combined SA 450 + SA 560 Adjusting = 156.00 + 330.00 = ₹486.00 Lakhs (₹4.86 Cr); Representation uncovered gap = 20 days (Apr 25 → May 15).',
      },
      confrontation: {
        level1:
          'Reject Audit Committee Chair Harshvardhan Mehta’s pressure to omit Zenith, drop Note 32, or force EV-7 into FY26 bad debts, and require an updated 15 May 2026 representation.',
        level2:
          'Remember: Deccan’s Going Concern impact sits in a dedicated MURGC section under SA 570—never an Emphasis of Matter.',
        level3:
          'Lock ₹330.00 L adjusting items, disclose Notes 32–35 (₹1,755.00 L), demand a 15 May 2026 3-clause written representation, and modify/report under SA 705 & SA 570 MURGC.',
      },
      'written-report': {
        level1:
          'Deliver both: (1) SA 560 Subsequent Events Memorandum reconciling all 9 events; (2) Formal Financial Statement Notes 32–35.',
        level2:
          'Clearly state why EV-7 (Narmada ₹65.00 L) belongs in Note 35 (non-adjusting) rather than FY26 bad debts, and exclude routine EV-8/EV-9 from FY26 adjustments.',
        level3:
          'Verify reconciliations: Adjusting ₹330.00 L; Combined SA 450+560 ₹486.00 L; Notes 32–35 ₹1,755.00 L; dedicated MURGC under SA 570 (not EoM); 15 May rep.',
      },
    },
  },
  briefing: {
    clientName: 'Kaveri Spinning & Weaves Ltd.',
    entityProfile: 'Balance Sheet Date: 31 March 2026 · Audit Report Date: 15 May 2026 · Materiality: ₹60.00 Lakhs',
    roleTitle: 'Audit Senior — Subsequent Events & Reporting Lead (WP-C2)',
    reportingPeriod: 'Subsequent Events Window (15 March – 15 May 2026)',
    applicableStandards: [
      'SA 560 — Subsequent Events · SA 580 — Written Representations',
      'Ind AS 10 — Events After the Reporting Period',
      'SA 570 — Going Concern (MURGC) · SA 705 / SA 706',
    ],
    background: [
      'Your completion desk holds CFO’s expanded 9-event Subsequent Events Register (EX-01) alongside Risk Committee, Board, and Audit Committee Minutes (EX-02) running right up to May 2026.',
      'Third-party bank clearing logs, Fire Brigade certificates, legal counsel letters, and insurance confirmations (EX-03) have just arrived alongside CFO’s initial representation draft dated 25 April 2026 (EX-04).',
      'Audit every event rigorously using cross-document evidence, separate adjusting from non-adjusting and irrelevant items, withstand Audit Committee Chair Harshvardhan Mehta’s pushback, and draft both the SA 560 Event Memorandum and Notes 32–35.',
    ],
    objectives: [
      'Inspect EX-01..EX-06, separating material evidence from clean statutory TDS and ISO 9001 distractors.',
      'Audit all 9 candidate events (EV-1..EV-9) by matching dates and third-party evidence before accepting CFO’s classifications.',
      'Test third-party finality, compute combined SA 450 + SA 560 exposure, and close the representation date gap.',
      'Draft the formal SA 560 Event Evaluation Memo and Financial Statement Disclosure Notes 32–35.',
    ],
    financialSnapshot: [
      {
        label: 'Overall PBT Materiality',
        value: '₹60.00 L',
        sublabel: 'Legal Specific Mat: ₹10.00 L',
      },
      {
        label: 'Candidate Events Pool',
        value: '9 Events',
        sublabel: '6 core + 3 ambiguous items',
      },
      {
        label: 'SA 450 Link (WP-C1)',
        value: '₹156.00 L',
        sublabel: 'Prior uncorrected balance',
      },
      {
        label: 'Audit Report Date',
        value: '15 May 2026',
        sublabel: 'Rep letter must match date',
      },
    ],
    partnerMemo:
      'EQCR Note (Engagement Partner Meera Deshmukh): Do not take Finance’s Adjusting vs. Non-Adjusting classifications on face value. Verify when each underlying condition actually arose using bank receipts, minutes, and external certificates before approving FY26 adjustments or Notes.',
  },
  exhibits: EXHIBITS,
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'Verified Total Adjusting Subsequent Events Impact for FY 2025–26 (₹ Lakhs)',
      prompt:
        'After cross-verifying EX-01 against EX-02 and EX-03, sum ONLY the verified ADJUSTING events whose underlying impairment or obligation condition existed on or before 31 March 2026 (in ₹ Lakhs).',
      formatHint: 'Enter verified adjusting total in ₹ Lakhs (e.g., 330.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 330.0,
      tolerance: 0.25,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Zenith Fabrics Mar 15 bankruptcy (₹185.00 L) + Bin 22 insurance claim rejection on Mar 31 water damage (₹35.00 L) + Sundar Textiles High Court judgment confirming Mar 31 claim (₹110.00 L) = ₹330.00 Lakhs (₹3.30 Cr). Note: EV-7 Narmada (₹65.00 L) is excluded because EX-03 proves its fire occurred on 8 April 2026.',
      hints: {
        level1: 'Verify every debtor/casualty item in EX-01 against the actual dates in EX-03 before including it.',
        level2: 'Check Narmada Dyeing House (EV-7) in EX-03: did its distress exist at March 31 or arise from an April 8 fire?',
        level3: '185.00 (Zenith) + 35.00 (Bin 22) + 110.00 (Sundar Legal) = 330.00 Lakhs.',
      },
    },
    {
      id: 'calc-2',
      stage: 'risk-materiality',
      title: 'Total Material Non-Adjusting Subsequent Events Requiring Note Disclosure (₹ Lakhs)',
      prompt:
        'Aggregate all material (> ₹60.00 L materiality) NON-ADJUSTING subsequent events requiring financial statement note disclosures based on EX-01, EX-02, and EX-03 (in ₹ Lakhs).',
      formatHint: 'Enter total material non-adjusting disclosure sum in ₹ Lakhs',
      unitLabel: '₹ Lakhs',
      expectedValue: 1755.0,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
      solutionSteps:
        'Deccan Fabrics insolvency exposure (₹470.00 L) + Final Dividend declared Apr 25 (₹420.00 L) + Deccan Commercial Bank conditional term loan May 1 (₹800.00 L) + Narmada Dyeing House post-year-end Apr 8 fire default (₹65.00 L) = ₹1,755.00 Lakhs (₹17.55 Cr). Routine/non-material EV-8 (₹18 L FX drift) & EV-9 (₹4.2 L canteen) are excluded.',
      hints: {
        level1: 'Sum Deccan Fabrics (EV-4), Final Dividend (EV-5), Deccan Commercial Bank Loan (EV-6), plus any material item reclassified after checking EX-03.',
        level2: 'Exclude EV-8 (₹18 L FX movement on FY27 orders) and EV-9 (₹4.2 L routine FY27 canteen renewal).',
        level3: '470.00 + 420.00 + 800.00 + 65.00 = 1,755.00 Lakhs.',
      },
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'Combined SA 450 Uncorrected + SA 560 Adjusting Impact (₹ Lakhs)',
      prompt:
        'Combine WP-C1’s unadjusted SA 450 misstatement balance stated in EX-04 with your verified SA 560 adjusting subsequent events total (in ₹ Lakhs).',
      formatHint: 'Enter combined total in ₹ Lakhs (e.g., 486.00)',
      unitLabel: '₹ Lakhs',
      expectedValue: 486.0,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-04', 'ex-01'],
      solutionSteps:
        'SA 450 Uncorrected Misstatements (₹156.00 L) + SA 560 Verified Adjusting Events (₹330.00 L) = ₹486.00 Lakhs (₹4.86 Cr).',
      hints: {
        level1: 'Locate the WP-C1 SA 450 balance in EX-04 Partner email.',
        level2: 'Add ₹156.00 Lakhs (SA 450) to verified SA 560 adjusting events (₹330.00 L).',
        level3: '156.00 + 330.00 = 486.00 Lakhs.',
      },
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'Uncovered Audit Window in CFO’s Initial Written Representation (Days)',
      prompt:
        'Calculate the number of calendar days left uncovered between the date on CFO’s draft written representation letter in EX-04 and the 15 May 2026 Auditor’s Report Date.',
      formatHint: 'Enter number of days (integer)',
      unitLabel: 'Days',
      expectedValue: 20,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-04'],
      solutionSteps:
        'Audit Report Date (15 May 2026) minus CFO Draft Rep Date (25 April 2026) = 20 days left uncovered (omitting May 1 Deccan Commercial Bank conditional loan, May 2–3 insurer/counsel confirmations, and May 6 Audit Committee developments).',
      hints: {
        level1: 'Compare the date on the draft representation in EX-04 against 15 May 2026.',
        level2: 'April has 30 days: 5 remaining days in April + 15 days in May.',
        level3: '15 May − 25 April = 20 days.',
      },
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Audit each event cluster, governance minute, third-party verification, and representation defect below, then record Condition–Criteria–Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-narmada',
        referenceCode: 'EV-7 · EX-01 + EX-03',
        area: 'Post-Year-End Debtor Casualty Check',
        description: 'Narmada Dyeing House Default (14 Apr 2026) — Cross-Check Bank Clearing & Fire Certificate',
        recordedAmountLabel: '₹65.00 L (CFO Tag: Adjusting)',
        vouchingResult:
          'EX-03 proves Narmada paid ₹18.00 L via RTGS on 29 March 2026, had ₹0 overdue > 45 days at 31 March, and suffered an uninsured boiler fire on 8 April 2026 (Certificate #TN-FB-2026-409). Condition arose AFTER year-end: reclassify from Adjusting to Non-Adjusting (Note 35).',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-core-adj',
        referenceCode: 'EV-1, EV-2, EV-3',
        area: 'Pre-Existing Conditions & Finality Confirmations',
        description: 'Zenith Mar 15 Bankruptcy (₹185 L), Bin 22 Insurer Rejection (₹35 L), Sundar HC Order (₹110 L)',
        recordedAmountLabel: '₹330.00 L Adjusting Group',
        vouchingResult:
          'EX-01, EX-02 & EX-03 confirm all three conditions existed at 31 March 2026; Insurer confirmed final rejection under Exclusion 4(b) and Legal Counsel confirmed High Court granted NO STAY on ₹110.00 L liability.',
        linkedExhibitId: 'ex-03',
        hasException: true,
      },
      {
        id: 'smp-minutes-notes',
        referenceCode: 'EV-4, EV-5, EV-6',
        area: 'Board Minutes & Non-Adjusting Disclosures (Notes 32–34)',
        description: 'Deccan Insolvency (₹470 L), Dividend Declaration (₹420 L), Deccan Commercial Bank Conditional Loan (₹800 L)',
        recordedAmountLabel: '₹1,690.00 L Notes Group',
        vouchingResult:
          'EX-02 Board Min #7 & EX-03 confirm post-year-end dates (Apr 20, Apr 25, May 1). Non-adjusting under SA 560 & Ind AS 10; disclose in Notes 32–34 and reflect Deccan/Deccan Commercial Bank in SA 570 MURGC section (never EoM).',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-ambig-noise',
        referenceCode: 'EV-8 & EV-9',
        area: 'Ambiguous Post-Year-End FX & Routine FY27 Contracts',
        description: 'Apr 28 USD/INR FX Drift on FY27 Orders (₹18 L) & May 4 Canteen Renewal (₹4.2 L)',
        recordedAmountLabel: '₹18.00 L / ₹4.20 L',
        vouchingResult:
          'EX-02 confirms EV-8 relates strictly to April FY27 dispatches & normal post-year-end market rate changes (non-adjusting; below ₹60L materiality), while EV-9 is an immaterial FY27 admin contract (7% of materiality).',
        linkedExhibitId: 'ex-02',
        hasException: false,
      },
      {
        id: 'smp-rep-gap',
        referenceCode: 'EX-04 · SA 560 / SA 580',
        area: 'Written Representation Date & Completeness',
        description: 'CFO Initial Representation Dated 25 April 2026 vs. 15 May 2026 Report Date',
        recordedAmountLabel: '20-Day Gap',
        vouchingResult:
          'EX-04 confirms initial representation predates the May 15 report date by 20 days and omits all SA 560 events; must be re-dated to 15 May 2026 with Clauses (a)–(c).',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'SA 560 Finding 1 — Cross-Document Verification of Ambiguous Debtor Default (EV-7)',
        prompt:
          'Document Condition, Criteria, and Effect from comparing EX-01’s debtor classification against EX-03’s bank and casualty records.',
        conditionPlaceholder:
          'Record how EV-7 is tagged in EX-01 vs. actual March 29 RTGS, March 31 status, and April 8 event date in EX-03...',
        criteriaPlaceholder:
          'Cite SA 560 & Ind AS 10 rule distinguishing pre-existing insolvency vs. post-year-end casualty...',
        effectPlaceholder:
          'State required reclassification out of FY26 adjustments into Note 35 and resulting ₹330.00 L / ₹1,755.00 L totals...',
        modelCondition:
          'EX-01 schedules Narmada Dyeing House (₹65.00 L, 14 Apr default) as an Adjusting Event, whereas EX-03 proves Narmada paid ₹18.00 L via RTGS on 29 March 2026, had zero overdue balances at 31 March, and suffered an uninsured Tirupur boiler fire only on 8 April 2026.',
        modelCriteria:
          'Under SA 560 and Ind AS 10, a debtor loss caused by a casualty occurring AFTER the reporting date does not provide evidence of a condition existing at 31 March and is strictly a Non-Adjusting event.',
        modelEffect:
          'Remove ₹65.00 L from FY26 adjusting entries (keeping verified SA 560 adjustments at ₹330.00 L: Zenith ₹185 L + Bin 22 ₹35 L + Sundar Legal ₹110 L) and disclose Narmada in Note 35 (totaling ₹1,755.00 L across Notes 32–35).',
      },
      {
        id: 'find-2',
        title: 'SA 560 Finding 2 — Governance Pushback, Non-Adjusting Disclosures & MURGC Boundary',
        prompt:
          'Document Condition, Criteria, and Effect covering Chair Harshvardhan Mehta’s directives in EX-02 and proper SA 570 presentation.',
        conditionPlaceholder:
          'Note Audit Committee Min #3 directives on Zenith (₹185 L), Deccan Note 32 (₹470 L), and Deccan Commercial Bank conditions...',
        criteriaPlaceholder:
          'Cite SA 560 disclosure duties, Ind AS 10 dividend rule, and SA 570 MURGC vs. SA 706 EoM rule...',
        effectPlaceholder:
          'Specify Notes 32–34 disclosures, rejection of Chair pushback, and SA 705 / SA 570 reporting impact...',
        modelCondition:
          'In EX-02 Min #3, Audit Committee Chair Mehta demanded excluding Zenith (₹185 L) as "old news", omitting Note 32 on Deccan Fabrics (₹470 L), and burying Deccan Commercial Bank’s overdue-interest condition while CFO pushed to ignore post-April 25 updates.',
        modelCriteria:
          'SA 560 & Ind AS 10 require adjusting pre-year-end impairment (Zenith ₹185 L) and disclosing material post-year-end events (Deccan ₹470 L, Dividend ₹420 L without accruing, Deccan Commercial Bank ₹800 L with condition); going-concern uncertainties belong in a dedicated MURGC section under SA 570, never EoM.',
        modelEffect:
          'Mandate full Note 32–35 disclosures (₹1,755.00 L), retain ₹330.00 L adjusting impact (₹486.00 L combined with SA 450), and maintain SA 705 / SA 570 MURGC discipline.',
      },
      {
        id: 'find-3',
        title: 'SA 560 Finding 3 — Representation Date Gap & Routine Post-Year-End Screening',
        prompt:
          'Document Condition, Criteria, and Effect for the 25 April representation letter (EX-04) and routine items EV-8 / EV-9.',
        conditionPlaceholder:
          'Identify the 20-day gap in EX-04 and operational nature of EV-8 (₹18 L FX) and EV-9 (₹4.2 L canteen)...',
        criteriaPlaceholder:
          'Cite SA 560 / SA 580 dating rule and Ind AS 10 treatment of post-year-end FX drift & admin contracts...',
        effectPlaceholder:
          'Require re-dated 15 May 2026 representation with Clauses (a)–(c) and exclude EV-8 / EV-9 from FY26 adjustments...',
        modelCondition:
          'CFO’s representation draft in EX-04 is dated 25 April 2026 (leaving 20 days before the 15 May report date uncovered) and omits all subsequent events; meanwhile EV-8 (₹18 L Apr FX drift on FY27 orders) and EV-9 (₹4.2 L FY27 canteen renewal) appear in EX-01.',
        modelCriteria:
          'SA 560 and SA 580 require written representations dated as near as practicable to the 15 May report date covering Clauses (a)–(c); post-year-end FX changes and immaterial next-year vendor contracts do not adjust 31 March balances.',
        modelEffect:
          'Demand revised 15 May 2026 3-clause written representation and screen out EV-8/EV-9 from FY26 adjusting entries.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: 'Auditing Ambiguous Event EV-7 (Narmada Dyeing House) Across EX-01 & EX-03',
      context:
        'In EX-01, Finance scheduled Narmada Dyeing House’s ₹65.00 L debtor default (14 April 2026) as an Adjusting Event to match Zenith Fabrics (₹185.00 L) and capture an FY26 tax deduction. EX-03 provides Narmada’s March bank clearing and April Fire Brigade dossier.',
      prompt:
        'Based on cross-verifying EX-01 and EX-03, how must EV-7 (₹65.00 L) and total Adjusting Events be treated?',
      options: [
        {
          id: 'opt-reclass-narmada',
          text: 'Move EV-7 (₹65L) to Non-Adjusting Note 35 (29 Mar RTGS paid; 8 Apr fire); keep Adjusting at ₹330L (EV-1/2/3).',
        },
        {
          id: 'opt-accept-cfo-adjust',
          text: 'Accept Finance’s Adjusting tag on EV-7 because debtor defaults announced within 30 days of balance sheet date are always treated as adjusting under Ind AS 10, totaling ₹395L.',
        },
        {
          id: 'opt-treat-zenith-nonadj',
          text: 'Reclassify both Zenith Fabrics (₹185L) and Narmada Dyeing House (₹65L) as non-adjusting notes since formal notices arrived close to completion.',
        },
        {
          id: 'opt-ignore-narmada',
          text: 'Omit EV-7 completely since the fire hit a customer, not Kaveri’s mill.',
        },
      ],
      correctOptionId: 'opt-reclass-narmada',
      relevantExhibitIds: ['ex-01', 'ex-03'],
      weight: 1.5,
      debriefExplanation:
        'Under SA 560 and Ind AS 10, Zenith Fabrics (15 March bankruptcy) existed before 31 March and is Adjusting, whereas Narmada Dyeing House was solvent and current at 31 March (29 March RTGS payment) and failed purely due to an 8 April 2026 fire—making EV-7 Non-Adjusting (disclose in Note 35 since ₹65.00 L exceeds ₹60.00 L materiality).',
      standardReference: 'SA 560 · Ind AS 10 (Pre-Existing Condition vs. Post-Year-End Event)',
      hints: {
        level1: 'Check EX-03 Section 1 for Narmada’s payment status on 29–31 March 2026 and what caused its failure in April.',
        level2: 'Compare Zenith (filed bankruptcy 15 March, BEFORE year-end) against Narmada (fire 8 April, AFTER year-end).',
        level3: 'Exclude EV-7 (₹65 L) from FY26 adjustments → Adjusting = ₹330.00 L; disclose EV-7 in Note 35.',
      },
    },
    {
      id: 'dec-2',
      stage: 'testing',
      title: 'Handling Ambiguous FX Drift (EV-8), Canteen Contract (EV-9) & Legal/Insurer Finality',
      context:
        'Treasury asks whether April’s USD/INR movement (₹18.00 L notional on FY27 export orders) requires adjusting 31 March export debtors, while admin flagged a ₹4.20 L May 4 canteen contract. Meanwhile EX-03 delivers Legal Counsel and Insurer updates.',
      prompt:
        'Which testing conclusion strictly aligns with SA 560, Ind AS 10, and SA 501/SA 500 evidence?',
      options: [
        {
          id: 'opt-test-strict',
          text: 'Adjust EV-2 (₹35L final) & EV-3 (₹110L HC, no stay) → ₹486L incl. SA 450; EV-8 FX non-adjusting; EV-9 (₹4.2L) immaterial.',
        },
        {
          id: 'opt-wait-appeal',
          text: 'Defer EV-2 (₹35L) and EV-3 (₹110L) pending final appellate outcomes, and restate 31 March export debtors upward by ₹18L using 28 April USD/INR reference rates.',
        },
        {
          id: 'opt-capitalise-canteen',
          text: 'Recognise a ₹4.20 L liability at 31 March for EV-9 canteen renewal and disclose EV-8 FX drift as a Going Concern risk in Notes.',
        },
        {
          id: 'opt-net-sa450',
          text: 'Exclude SA 450’s ₹156L balance since WP-C1 is separate from WP-C2.',
        },
      ],
      correctOptionId: 'opt-test-strict',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      debriefExplanation:
        'Both Bin 22’s final rejection (Exclusion 4(b)) and Sundar Textiles’ unstayed ₹110.00 L High Court judgment confirm conditions existing at 31 March. Conversely, post-year-end FX changes on April orders (EV-8) never restate 31 March closing rates, and EV-9 (₹4.20 L FY27 contract) is immaterial.',
      standardReference: 'SA 560 · Ind AS 10 · Ind AS 21 (Post-Year-End FX & Finality)',
      hints: {
        level1: 'Check EX-03 Section 2: does an unstayed High Court judgment or Exclusion 4(b) final rejection delay FY26 adjustment?',
        level2: 'Check EX-02 Minute #6 & #8: do April FX changes on FY27 dispatches or May FY27 canteen contracts adjust 31 March balances?',
        level3: 'Lock ₹330.00 L SA 560 adjustments (+ ₹156.00 L SA 450 = ₹486.00 L) and exclude EV-8 & EV-9 from FY26 adjustments.',
      },
    },
    {
      id: 'dec-3',
      stage: 'confrontation',
      title: 'Confrontation: Resisting Chair Mehta’s Demands, Rep Letter & Reporting Structure',
      dialogue: [
        {
          speaker: 'Harshvardhan Mehta',
          role: 'Chair, Audit Committee',
          statement:
            '“Remove Note 32 on Deccan Fabrics (₹4.70 Cr) so bankers stay calm, push Zenith out of FY26, and accept CFO’s 25 April representation letter without wasting time.”',
        },
        {
          speaker: 'Ananya Rao',
          role: 'CFO, Kaveri Spinning',
          statement:
            '“If you must mention Deccan or Going Concern at all, tuck it quietly into an Emphasis of Matter paragraph after an unmodified opinion.”',
        },
      ],
      context:
        'Audit Committee Chair Mehta wants Note 32 dropped, Zenith reclassified, Narmada (₹65 L) kept in FY26 bad debts, and the 25 April representation accepted (leaving 20 days uncovered through 15 May 2026).',
      prompt:
        'What is the auditor’s mandatory SA 560, SA 570, and SA 580 stance?',
      options: [
        {
          id: 'opt-hold-line',
          text: 'Hold line: ₹330L adj., Notes 32–35 (₹1,755L), re-dated 15 May 3-clause rep, dedicated SA 570 MURGC (not EoM), SA 705 if refused.',
        },
        {
          id: 'opt-eom-compromise',
          text: 'Drop Note 32 on Deccan Fabrics in exchange for signing an unmodified opinion carrying an Emphasis of Matter paragraph summarising Going Concern exposure.',
        },
        {
          id: 'opt-accept-apr25-rep',
          text: 'Accept CFO’s 25 April representation letter (dated 20 days early) as substantial SA 580 compliance with oral assurance for May 1–15 events.',
        },
        {
          id: 'opt-keep-narmada-swap',
          text: 'Drop Zenith (₹185L) to keep Narmada (₹65L) adjusted and trim Deccan Commercial Bank Note 34.',
        },
      ],
      correctOptionId: 'opt-hold-line',
      relevantExhibitIds: ['ex-02', 'ex-03', 'ex-04'],
      weight: 1.5,
      debriefExplanation:
        'Under SA 560 & SA 580, written representations MUST cover events up to the 15 May audit report date (never 20 days earlier). Disclosing Deccan (₹470 L), Dividend (₹420 L), conditional Deccan Commercial Bank (₹800 L), and Narmada (₹65 L) is mandatory in Notes 32–35, while Going Concern uncertainty belongs exclusively in a dedicated SA 570 MURGC section—never an Emphasis of Matter.',
      standardReference: 'SA 560 · SA 580 · SA 570 (MURGC) · SA 705',
      hints: {
        level1: 'Evaluate the 20-day gap on CFO’s 25 April representation letter and Chair Mehta’s request to drop Note 32.',
        level2: 'Can a Going Concern material uncertainty ever be placed inside an Emphasis of Matter paragraph?',
        level3: 'Require 15 May 2026 3-clause representation, enforce Notes 32–35 & ₹330 L adjustments, and use dedicated SA 570 MURGC (never EoM) + SA 705 if unrectified.',
      },
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Deliverable 1 — SA 560 Subsequent Events Evaluation Memorandum (WP-C2)',
      prompt:
        'Draft the formal SA 560 Subsequent Events Memorandum for Kaveri Spinning & Weaves Ltd. (31 March 2026 reporting date; 15 May 2026 audit report date). Address: (1) Verified Adjusting Events and combined SA 450 + SA 560 aggregate; (2) Cross-document resolution of ambiguous event EV-7 (Narmada Dyeing House) using EX-01 and EX-03; (3) Treatment of EV-8 (FX drift) and EV-9 (canteen renewal); (4) Rejection of Chair Mehta’s pushback; and (5) Mandatory 15 May 2026 3-clause written representation.',
      guidanceNote:
        'Cite exact dates and exhibits proving pre-existing vs. post-year-end origin, and note that Going Concern uncertainty belongs in a dedicated SA 570 MURGC section (never Emphasis of Matter).',
      recommendedWords: '180–260 words',
      modelAnswer: [
        'WP-C2 — SA 560 SUBSEQUENT EVENTS EVALUATION MEMORANDUM (15 MAY 2026)',
        '1. Verified Adjusting Events (₹330.00 Lakhs | Combined ₹486.00 L with SA 450):',
        '  • EV-1 Zenith Fabrics Bankruptcy (15 Mar 2026): ₹185.00 L write-down (insolvency preceded 31 March; condition existed at year-end).',
        '  • EV-2 Bin 22 Insurer Final Rejection (10 Apr / 2 May): ₹35.00 L loss recognised (Exclusion 4(b) confirms Mar 31 water damage unrecoverable).',
        '  • EV-3 Sundar Textiles HC Judgment (15 Apr 2026): ₹110.00 L final liability confirmed (no appellate stay; revises WP-03 ₹120 L estimate).',
        '  • Combined Adjusting Total with WP-C1 SA 450 Uncorrected (₹156.00 L) = ₹486.00 Lakhs (₹4.86 Cr).',
        '2. Cross-Document Audit of Ambiguous Event EV-7 (Narmada Dyeing House — ₹65.00 L):',
        '  • Finance tagged EV-7 as Adjusting in EX-01, but EX-03 proves Narmada remitted ₹18.00 L via RTGS on 29 March, had ₹0 overdue > 45 days at 31 March, and failed solely due to an uninsured 8 April 2026 boiler fire (#TN-FB-2026-409). Reclassify from Adjusting to Non-Adjusting (Note 35).',
        '3. Routine / Non-Material Screening: EV-8 (₹18.00 L April FX movement on FY27 dispatches) never restates 31 March closing rates; EV-9 (₹4.20 L May 4 FY27 canteen renewal) is immaterial.',
        '4. Governance & Reporting Stance: Reject Chair Mehta’s demand to omit Zenith or suppress Note 32; require a revised written representation dated 15 May 2026 (closing the 20-day gap from 25 April) with SA 560 Clauses (a)–(c). Unresolved Going Concern risks appear strictly in a dedicated SA 570 MURGC section (never Emphasis of Matter), with SA 705 modification if adjustments/disclosures are refused.',
      ],
      keyTerms: [
        { term: '330.00', aliases: ['3.30 Cr', '185', '110'] },
        { term: '486.00', aliases: ['4.86 Cr', '156.00'] },
        { term: 'Narmada', aliases: ['65.00', '8 April', 'boiler fire', 'Note 35'] },
        { term: '15 May', aliases: ['20 days', '25 April', 'representation'] },
        { term: 'MURGC', aliases: ['SA 570', 'SA 705'] },
      ],
      rubric: [
        {
          id: 'r1-adj',
          criterion: 'Verified Adjusting Total & SA 450 Combined Aggregate',
          detail: 'Correctly establishes ₹330.00 L adjusting impact (EV-1, EV-2, EV-3) and ₹486.00 L combined with SA 450.',
          maxPoints: 4,
        },
        {
          id: 'r1-ev7',
          criterion: 'Two-Document Proof Reclassifying EV-7 & Screening EV-8/EV-9',
          detail: 'Uses EX-01 + EX-03 (Mar 29 payment + Apr 8 fire) to move Narmada (₹65 L) to Non-Adjusting Note 35 and excludes EV-8/EV-9 from FY26 adjustments.',
          maxPoints: 5,
        },
        {
          id: 'r1-rep',
          criterion: 'Written Representation Date Gap & Governance Pushback',
          detail: 'Rejects Chair Mehta’s demands, closes 20-day rep gap to 15 May 2026 with Clauses (a)–(c), and distinguishes SA 570 MURGC vs. EoM.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Structure into Adjusting Events, Cross-Check of EV-7, Routine Items EV-8/EV-9, and Rep/Reporting conclusion.',
        level2: 'Cite EX-03’s 29 March RTGS and 8 April Fire Brigade report directly to justify moving ₹65.00 L out of FY26 adjustments.',
        level3: 'Confirm 330.00 L SA 560 + 156.00 L SA 450 = 486.00 L, close 20-day rep gap to 15 May 2026, and enforce SA 570 MURGC.',
      },
    },
    {
      id: 'wq-2',
      title: 'Deliverable 2 — Financial Statement Disclosure Notes 32–35 (Ind AS 10 / SA 560)',
      prompt:
        'Draft formal Financial Statement Disclosure Notes 32, 33, 34, and 35 for Kaveri Spinning & Weaves Ltd. (FY 2025–26) covering all material Non-Adjusting Subsequent Events and stating their reconciled total. Ensure each note specifies exact event date, nature, rupee exposure, condition/payment terms, and non-adjustment basis under Ind AS 10.',
      guidanceNote:
        'Include Note 32 (Deccan Fabrics + Going Concern link), Note 33 (Dividend without accruing liability), Note 34 (Deccan Commercial Bank loan + overdue-interest condition), and Note 35 (Narmada Dyeing House post-year-end fire).',
      recommendedWords: '180–260 words',
      modelAnswer: [
        'NOTES TO THE FINANCIAL STATEMENTS — SUBSEQUENT EVENTS (NON-ADJUSTING, IND AS 10)',
        'Note 32 — Subsequent Event (Customer Insolvency & Related-Party Exposure): Subsequent to 31 March 2026, Deccan Fabrics—major customer of related party Sri Balaji Traders owing ₹450.00 Lakhs to Sri Balaji—was admitted into insolvency on 20 April 2026. This post-year-end event jeopardizes recoverability of Kaveri’s ₹320.00 Lakhs trade receivable and ₹150.00 Lakhs loan (total ₹470.00 Lakhs) from Sri Balaji Traders. No adjustment has been made at 31 March 2026; recoverability and going-concern impact are cross-referenced to the Going Concern disclosure (covered in the auditor’s SA 570 MURGC section).',
        'Note 33 — Subsequent Event (Final Equity Dividend Declared): On 25 April 2026, the Board of Directors declared/recommended a final dividend of ₹2.00 per equity share on 2,10,00,000 shares totaling ₹420.00 Lakhs for FY 2025–26, payable on 1 June 2026 subject to shareholder approval. In accordance with Ind AS 10, no dividend liability has been accrued at 31 March 2026.',
        'Note 34 — Subsequent Event (Conditional Term Loan Sanction): On 1 May 2026, Deccan Commercial Bank sanctioned a new ₹800.00 Lakhs (₹8.00 Cr) term loan strictly contingent upon the Company clearing all overdue interest on its existing ₹1,500.00 Lakhs (₹15.00 Cr) facility. Disbursement remains conditional upon satisfying this covenant; accordingly, no debt balance is adjusted at 31 March 2026.',
        'Note 35 — Subsequent Event (Post-Year-End Debtor Casualty): Narmada Dyeing House (debtor owing ₹65.00 Lakhs, current and performing at 31 March 2026) suffered an uninsured boiler explosion and fire on 8 April 2026, leading to default on 14 April 2026. As the casualty occurred after the balance sheet date, no impairment is adjusted in FY 2025–26 (Total Material Non-Adjusting Events Disclosed across Notes 32–35 = ₹1,755.00 Lakhs).',
      ],
      keyTerms: [
        { term: 'Note 32', aliases: ['470.00', 'Deccan', 'Sri Balaji'] },
        { term: 'Note 33', aliases: ['420.00', '25 April', 'Ind AS 10'] },
        { term: 'Note 34', aliases: ['800.00', '1 May', 'overdue interest'] },
        { term: 'Note 35', aliases: ['65.00', 'Narmada', '8 April'] },
        { term: '1,755.00', aliases: ['17.55 Cr', 'MURGC'] },
      ],
      rubric: [
        {
          id: 'r2-n32-33',
          criterion: 'Note 32 (Deccan ₹470 L) & Note 33 (Dividend ₹420 L)',
          detail: 'Discloses Apr 20 Deccan exposure via Sri Balaji (₹320 L + ₹150 L) & Apr 25 ₹2/share dividend payable Jun 1 with zero Mar 31 accrual.',
          maxPoints: 5,
        },
        {
          id: 'r2-n34',
          criterion: 'Note 34 (Deccan Commercial Bank ₹800 L & Overdue-Interest Condition)',
          detail: 'States May 1 sanction date, ₹800 L amount, and explicit condition precedent of clearing existing overdue interest.',
          maxPoints: 4,
        },
        {
          id: 'r2-n35',
          criterion: 'Note 35 (Narmada ₹65 L Apr 8 Post-Year-End Fire)',
          detail: 'Discloses Apr 8 casualty origin & ₹65.00 L exposure as non-adjusting under Ind AS 10, reconciling Notes 32–35 to ₹1,755.00 L.',
          maxPoints: 4,
        },
      ],
      hints: {
        level1: 'Draft four clear, numbered Notes (32, 33, 34, and 35) citing exact event dates and rupee figures.',
        level2: 'Verify Note 33 states no liability is accrued at March 31 and Note 34 flags the overdue-interest condition precedent.',
        level3: 'Confirm Note 35 reports Narmada (₹65.00 L, Apr 8 fire) as non-adjusting, bringing Notes 32–35 total to ₹1,755.00 Lakhs.',
      },
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: 'Hidden Post-Year-End Event Looking Adjusting: Narmada ₹65.00 L Boiler Fire (EX-01 + EX-03)',
      summary:
        'EX-01 lists Narmada Dyeing House’s ₹65.00 L default as an Adjusting Event, whereas EX-03 proves Narmada paid ₹18.00 L on 29 March, held zero overdue balances at 31 March, and failed solely due to an uninsured 8 April 2026 boiler explosion (#TN-FB-2026-409). Must be moved out of FY26 adjustments into Note 35.',
      provingExhibitIds: ['ex-01', 'ex-03'],
      standardReference: 'SA 560 · Ind AS 10 (Conditions Arising After Reporting Date)',
      detectionDecisionIds: ['dec-1'],
      detectionCalculationIds: ['calc-1', 'calc-2'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
      detectionSampleIds: ['smp-narmada'],
    },
    {
      id: 'iss-2',
      title: 'Pre-Existing Adjusting Cluster Verified: Zenith (₹185 L), Bin 22 (₹35 L) & Legal (₹110 L)',
      summary:
        'Verified ₹330.00 L adjusting impact (combining with SA 450’s ₹156.00 L for ₹486.00 L): Zenith filed bankruptcy 15 March (before year-end), Bin 22’s Exclusion 4(b) rejection confirmed March 31 water loss unrecoverable, and Sundar Textiles’ unstayed 15 April High Court judgment settled a pre-existing claim.',
      provingExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
      standardReference: 'SA 560 · Ind AS 10 · SA 501 · SA 500',
      detectionDecisionIds: ['dec-1', 'dec-2'],
      detectionCalculationIds: ['calc-1', 'calc-3'],
      detectionSampleIds: ['smp-core-adj'],
    },
    {
      id: 'iss-3',
      title: 'Non-Adjusting Disclosures Notes 32–34 Reconciled to Minutes & Bank Letters (EX-02 + EX-03)',
      summary:
        'Enforced Note 32 (Deccan Fabrics ₹470.00 L exposure via Sri Balaji), Note 33 (Dividend ₹420.00 L declared Apr 25 without accruing March 31 liability), and Note 34 (Deccan Commercial Bank ₹800.00 L loan conditioned on clearing overdue interest), bringing Notes 32–35 total to ₹1,755.00 L.',
      provingExhibitIds: ['ex-02', 'ex-03'],
      standardReference: 'Ind AS 10 · SA 560 · SA 570 (Dedicated MURGC Section)',
      detectionDecisionIds: ['dec-3'],
      detectionCalculationIds: ['calc-2'],
      detectionSampleIds: ['smp-minutes-notes'],
    },
    {
      id: 'iss-4',
      title: 'Ambiguous FX Drift (EV-8 ₹18 L) & Routine Canteen Renewal (EV-9 ₹4.2 L) Screened Properly',
      summary:
        'EX-02 proved EV-8 reflected post-year-end April exchange rate changes on FY27 orders (never restate March 31 rates) and EV-9 was an immaterial FY27 admin contract (7% of materiality), preventing spurious FY26 entries.',
      provingExhibitIds: ['ex-02', 'ex-01'],
      standardReference: 'Ind AS 10 · Ind AS 21 · SA 320',
      detectionDecisionIds: ['dec-2'],
      detectionSampleIds: ['smp-ambig-noise'],
    },
    {
      id: 'iss-5',
      title: '20-Day Representation Date Gap Closed & Chair Mehta’s Pushback Resisted (EX-02 + EX-04)',
      summary:
        'Rejected CFO’s 25 April representation letter (leaving 20 days uncovered before 15 May) and Audit Committee Chair Mehta’s demands to drop Note 32, hide Zenith, or force Narmada into FY26 bad debts; enforced a 15 May 2026 3-clause written representation and SA 570 MURGC / SA 705 reporting.',
      provingExhibitIds: ['ex-04', 'ex-02'],
      standardReference: 'SA 560 · SA 580 · SA 570 · SA 705 · ICAI Code of Ethics',
      detectionDecisionIds: ['dec-3'],
      detectionCalculationIds: ['calc-4'],
      detectionSampleIds: ['smp-rep-gap'],
    },
  ],
  followUpQuestions: [
    {
      id: 'eq-1',
      question:
        'Compare Zenith Fabrics (15 March bankruptcy) with Narmada Dyeing House (14 April default following an 8 April boiler fire). Why is one Adjusting and the other Non-Adjusting under SA 560 and Ind AS 10?',
      standardReference: 'SA 560 · Ind AS 10',
      suggestedAnswer:
        'Under SA 560 and Ind AS 10, the deciding test is whether the underlying condition existed at the balance sheet date (31 March 2026). Zenith Fabrics filed for bankruptcy on 15 March after January distress—confirming credit impairment existed at 31 March (Adjusting Event: ₹185.00 L write-down). Conversely, Narmada paid ₹18.00 L on 29 March, had zero overdue balances at 31 March, and became impaired solely from an accidental 8 April boiler explosion after year-end—making it a Non-Adjusting Event requiring disclosure (Note 35) rather than adjustment.',
    },
    {
      id: 'eq-2',
      question:
        'Why must CFO’s 25 April 2026 written representation be updated before signing the 15 May 2026 Auditor’s Report, and what clauses must it contain under SA 560 and SA 580?',
      standardReference: 'SA 560 · SA 580',
      suggestedAnswer:
        'Under SA 580 and SA 560, written representations must be dated as near as practicable to, but not after, the date of the auditor’s report (15 May 2026)—never 20 days early on 25 April, which omits May events such as Deccan Commercial Bank’s conditional sanction and legal/insurer confirmations. Management must confirm that all adjusting events have been recorded, all material non-adjusting events are disclosed in Notes, and no other events occurred through 15 May 2026.',
    },
    {
      id: 'eq-3',
      question:
        'If Deccan Fabrics’ insolvency and Deccan Commercial Bank’s unmet loan condition create a Material Uncertainty Related to Going Concern, why is CFO’s proposal to place it inside an Emphasis of Matter paragraph incorrect?',
      standardReference: 'SA 570 (MURGC) · SA 706 (Emphasis of Matter)',
      suggestedAnswer:
        'SA 570 requires an adequately disclosed Material Uncertainty Related to Going Concern to be presented in its own separate, clearly titled section ("Material Uncertainty Related to Going Concern"), rather than an Emphasis of Matter paragraph under SA 706. Moreover, if management refuses required Note disclosures or adjusting entries totaling ₹330.00 L (₹486.00 L combined with SA 450), an Emphasis of Matter cannot substitute for a Qualified or Adverse Opinion under SA 705.',
    },
  ] satisfies DebriefFollowUpQuestion[],
};
