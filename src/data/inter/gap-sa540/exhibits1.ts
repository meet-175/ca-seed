import type { CaseExhibit } from '../types';

export const GAP_SA540_EXHIBITS_BATCH_1: CaseExhibit[] = [
  {
    id: 'ex-01',
    code: 'EX-01',
    title: 'Management FY 2025–26 Warranty Provision Model & Sensitivity Schedule',
    category: 'Management Estimate Model',
    date: '2026-04-06',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 1 of the SA 540 twist: management calculates a flat 1.50% provision across ₹6,000.00 L eligible warranty sales (₹90.00 L booked), relying on an unverified "Zero-Defect Coating upgrade" despite sensitivity showing that 2.20%–2.50% rates yield ₹132.00 L–₹150.00 L.',
    summary:
      'Product-wise warranty provision working prepared by Konkan Switchgear’s Finance Controller applying a uniform 1.50% claim assumption for FY 2025–26.',
    unitNote:
      'Amounts in ₹ Lakhs. Standard 12-month warranty covers ₹6,000.00 L of FY 2025–26 turnover (out of ₹18,400.00 L total revenue).',
    columns: [
      { key: 'lineCode', label: 'Ref', type: 'text', align: 'left' },
      { key: 'productLine', label: 'Product Line (12-Month Warranty)', type: 'text', align: 'left' },
      { key: 'eligibleSalesLakhs', label: 'Eligible Sales (₹ L)', type: 'currency', align: 'right' },
      { key: 'mgmtRatePct', label: 'Mgmt Rate (%)', type: 'percent', align: 'right' },
      { key: 'bookedProvisionLakhs', label: 'Booked Prov. (₹ L)', type: 'currency', align: 'right' },
      { key: 'basisNote', label: 'Management Model Assumption', type: 'text', align: 'left' },
    ],
    rows: [
      {
        lineCode: 'WL-01',
        productLine: 'Industrial MCCB & Breaker Panels',
        eligibleSalesLakhs: 2800.0,
        mgmtRatePct: 1.5,
        bookedProvisionLakhs: 42.0,
        basisNote: 'Flat 1.50% policy rate applied; assumes Q3/Q4 epoxy coating eliminates arc wear.',
      },
      {
        lineCode: 'WL-02',
        productLine: 'Modular Switchgear Assemblies',
        eligibleSalesLakhs: 2000.0,
        mgmtRatePct: 1.5,
        bookedProvisionLakhs: 30.0,
        basisNote: 'Flat 1.50% policy rate applied; assumes prior-year copper tolerance issues resolved.',
      },
      {
        lineCode: 'WL-03',
        productLine: 'Residential Stabilizers & DB Boxes',
        eligibleSalesLakhs: 1200.0,
        mgmtRatePct: 1.5,
        bookedProvisionLakhs: 18.0,
        basisNote: 'Flat 1.50% policy rate applied; unchanged from prior 4 financial years.',
      },
    ],
    footnote:
      'Total Eligible Warranty Sales = ₹6,000.00 L | Management Booked Provision = ₹90.00 L (1.50%). Sensitivity check on ₹6,000.00 L sales: @ 2.20% = ₹132.00 L; @ 2.40% = ₹144.00 L; @ 2.50% = ₹150.00 L.',
  },
  {
    id: 'ex-02',
    code: 'EX-02',
    title: 'SA 540 Retrospective Review: Past 4-Year Estimates vs. Actual Outcomes',
    category: 'Retrospective Outcomes',
    date: '2026-04-08',
    kind: 'table',
    isKeyEvidence: true,
    evidenceRationale:
      'Proves Part 2 of the hidden twist: across ALL 4 prior years (FY 2021–22 to FY 2024–25), actual settled claims exceeded management’s 1.50% estimate every single year (2.10%, 2.20%, 2.30%, 2.40%; weighted average 2.26%; cumulative under-provision ₹136.80 L)—proving systematic one-directional management bias.',
    summary:
      'Cohort comparison compiled by the audit team matching Konkan Switchgear’s prior-year booked 1.50% warranty provisions against actual settled 12-month warranty claims.',
    unitNote:
      'Amounts in ₹ Lakhs. Each annual cohort reflects 12-month post-sale warranty claims fully settled against that year’s eligible turnover.',
    columns: [
      { key: 'cohortYear', label: 'Sales Cohort', type: 'text', align: 'left', filterable: true },
      { key: 'eligibleSalesLakhs', label: 'Eligible Sales (₹ L)', type: 'currency', align: 'right' },
      { key: 'priorBookedLakhs', label: 'Booked @ 1.50% (₹ L)', type: 'currency', align: 'right' },
      { key: 'actualClaimsLakhs', label: 'Actual Claims (₹ L)', type: 'currency', align: 'right' },
      { key: 'actualRatePct', label: 'Actual Rate (%)', type: 'percent', align: 'right' },
      { key: 'underProvisionLakhs', label: 'Shortfall vs Est. (₹ L)', type: 'currency', align: 'right' },
    ],
    rows: [
      {
        cohortYear: 'FY 2021–22',
        eligibleSalesLakhs: 4000.0,
        priorBookedLakhs: 60.0,
        actualClaimsLakhs: 84.0,
        actualRatePct: 2.1,
        underProvisionLakhs: 24.0,
      },
      {
        cohortYear: 'FY 2022–23',
        eligibleSalesLakhs: 4200.0,
        priorBookedLakhs: 63.0,
        actualClaimsLakhs: 92.4,
        actualRatePct: 2.2,
        underProvisionLakhs: 29.4,
      },
      {
        cohortYear: 'FY 2023–24',
        eligibleSalesLakhs: 4800.0,
        priorBookedLakhs: 72.0,
        actualClaimsLakhs: 110.4,
        actualRatePct: 2.3,
        underProvisionLakhs: 38.4,
      },
      {
        cohortYear: 'FY 2024–25',
        eligibleSalesLakhs: 5000.0,
        priorBookedLakhs: 75.0,
        actualClaimsLakhs: 120.0,
        actualRatePct: 2.4,
        underProvisionLakhs: 45.0,
      },
    ],
    footnote:
      '4-Year Cumulative Totals: Eligible Sales = ₹18,000.00 L | Total Prior Estimates (@ 1.50%) = ₹270.00 L | Total Actual Settled Claims = ₹406.80 L | 4-Year Cumulative Under-Provision = ₹136.80 L (4 of 4 years erred downward). Weighted-Average Actual Rate = 406.80 ÷ 18,000.00 = 2.26%.',
  },
  {
    id: 'ex-03',
    code: 'EX-03',
    title: 'Independent Engineering Valuer’s Warranty Reliability Note',
    category: 'Auditor’s Expert Note',
    date: '2026-04-14',
    kind: 'document',
    issuer: 'VastuTech Reliability Associates — Dr. Arvind Gokhale (Approved Engineering Valuer)',
    referenceNo: 'VTRA-KONKAN-FY26-03',
    isKeyEvidence: true,
    evidenceRationale:
      'Establishes the independent technical range under SA 540: 2.20% to 2.50% (₹132.00 L to ₹150.00 L; width ₹18.00 L < OM ₹32.00 L), with a 2.40% point estimate (₹144.00 L), and refutes management’s Zero-Defect Coating claim (only 15% of Q4 dispatches coated, zero 12-month endurance test).',
    summary:
      'Independent technical evaluation of Konkan Switchgear’s product failure rates, epoxy coating pilot coverage, and reasonable FY 2025–26 warranty claim range.',
    sections: [
      {
        heading: '1. Engineering Review of Claimed "Zero-Defect Coating Upgrade"',
        paragraphs: [
          'Factory production logs and Stores Issue Slips confirm that the revised epoxy arc-chute coating entered pilot assembly only on 02 March 2026. Only 15% of Q4 dispatches (roughly 2.25% of full-year FY 2025–26 sales) carry the new coating, and accelerated thermal ageing tests span just 6 weeks rather than a full 12-month industrial duty cycle.',
          'Meanwhile, the 97.75% balance of FY 2025–26 dispatches used the identical copper contact batch that drove FY 2024–25 claims up to 2.40%. Reducing the warranty assumption to 1.50% lacks engineering support.',
        ],
      },
      {
        heading: '2. Independent Reasonable Estimation Range (SA 540 Calibration)',
        paragraphs: [
          'Applying Weibull field-failure distributions over the 4-year actual trajectory (2.10% → 2.40%) alongside supplier defect logs yields a reasonable expected warranty claim range of 2.20% to 2.50% of ₹6,000.00 L eligible sales—translating to ₹132.00 Lakhs (lower bound) to ₹150.00 Lakhs (upper bound), with a calibrated point estimate of 2.40% (₹144.00 Lakhs).',
          'Note on Range Precision: The full width of this technical range (₹150.00 L − ₹132.00 L = ₹18.00 Lakhs) sits well below Overall Materiality (₹32.00 Lakhs), meaning every point inside ₹132.00 L–₹150.00 L is reasonable, whereas management’s ₹90.00 L falls ₹42.00 Lakhs outside the lowest acceptable boundary.',
        ],
      },
    ],
    footerNote:
      'Signed: Dr. Arvind Gokhale, Independent Engineering Valuer (SA 620 / SA 540 Technical Specialist engaged by the Statutory Auditor).',
  },
  {
    id: 'ex-04',
    code: 'EX-04',
    title: 'Post-Year-End Service Desk Claim Log & Subsequent Cut-Off Extract (Apr–May 2026)',
    category: 'Subsequent Events Evidence',
    date: '2026-05-16',
    kind: 'document',
    issuer: 'Customer Service & Spare Parts Control — Konkan Switchgear & Appliances Ltd.',
    referenceNo: 'KSAL-SRV-CUTOFF-04',
    isKeyEvidence: true,
    evidenceRationale:
      'Provides post-year-end corroboration up to 15 May 2026: early claims on FY 2025–26 warranty batches are running at an annualized 2.38%, validating EX-02 and EX-03 and disproving the 1.50% assumption.',
    summary:
      'Subsequent warranty claim settlements and approved field replacement tickets logged between 01 April and 15 May 2026 on FY 2025–26 sales cohorts.',
    sections: [
      {
        heading: '1. Subsequent Warranty Settlements Observed (01 April – 15 May 2026)',
        paragraphs: [
          'Inspecting warranty service tickets raised during the 45-day post-year-end window on FY 2025–26 dispatches shows ₹19.80 Lakhs already settled in field replacements plus ₹15.90 Lakhs of engineer-approved spare dispatches awaiting invoicing (totalling ₹35.70 Lakhs across the initial ₹1,500.00 Lakhs batch window).',
          'At ₹35.70 Lakhs incurred on ₹1,500.00 Lakhs of matured dispatches, the observed early claim run-rate stands at 2.38%—tracking squarely inside the valuer’s 2.20%–2.50% range (EX-03) and nearly 60% higher than management’s 1.50% booked rate.',
        ],
      },
      {
        heading: '2. Service Engineer Commentary on Breaker Coil Tickets',
        paragraphs: [
          'Regional service heads reported 112 contactor-arc replacement tickets across Maharashtra and Gujarat industrial buyers in April 2026 alone, confirming failure severity has not declined compared with FY 2024–25.',
        ],
      },
    ],
  },
];
