import type { FinalCaseDefinition } from './types';

export const PFI_STARTUP_PITCH_CASE: FinalCaseDefinition = {
  id: 'pfi-startup-pitch',
  clientId: 'ca-final-pfi-startup',
  caseCode: 'FIN-SAE3400-PITCH',
  title: 'PFI & Other Assurance — The Startup Pitch',
  subtitle:
    'SAE 3400 Forecast vs. Projection Classification, Margin Realism Audit, VC Guarantee Refusal, Cross-Exhibit Model Verification & Statutory Report Drafting',
  auditType:
    'Prospective Financial Information (PFI) Examination — SAE 3400 (The Examination of Prospective Financial Information)',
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
    clientName: 'Zeta AI Technologies Pvt. Ltd. (Series B Investor Pitch)',
    entityProfile:
      'B2B Enterprise SaaS & AI Workflow Platform · Yr 1 Audited Revenue ₹18.00 Cr (40% GM) · Yr 3 Pitch Target ₹100.00 Cr · Bengaluru',
    roleTitle: 'Assurance Engagement Partner — Deshmukh & Associates LLP',
    reportingPeriod: '3-Year Prospective Financial Information (FY 2025–26 Actuals to FY 2027–28 Pitch)',
    applicableStandards: [
      'SAE 3400 — The Examination of Prospective Financial Information (Forecast vs. Projection ¶4–5)',
      'SAE 3400 — Practitioner Responsibility & Non-Guarantee of Actual Outcomes (¶8 & ¶26)',
      'SAE 3400 — Evaluation of Best-Estimate & Hypothetical Assumptions & Compilation Accuracy (¶17–20)',
      'SAE 3400 — Standard Report Wording & Basis for Modification (¶27–30)',
    ],
    background: [
      'Zeta AI Technologies Pvt. Ltd. is raising a ₹60.00 Crore Series B growth round led by Meridian Peak Ventures LLP. Founder & CEO Aarav Mehta has presented a 3-year Prospective Financial Information (PFI) pitch model projecting revenue growth from ₹18.00 Crore (Year 1 audited actuals) to ₹48.00 Crore in Year 2 and ₹100.00 Crore in Year 3, alongside an aggressive expansion in Gross Margin from 40% to 80%.',
      'Meridian Peak Ventures Managing Partner Kabir Singhania has insisted on an independent Chartered Accountant’s assurance report under SAE 3400 before closing the term sheet—specifically requesting explicit assurance wording guaranteeing that Zeta AI will achieve its ₹100.00 Crore Year 3 revenue headline.',
      'Your audit workroom contains Management’s 3-Year Monthly & Annual PFI Forecast Model (EX-01), Executed Vendor & Customer Subscription Contracts (EX-02), an Independent AI SaaS Market Study (EX-03), the Board-Approved Delivery Engineering Hiring Plan (EX-04), Correspondence from VC Partner Kabir Singhania & CEO Aarav Mehta (EX-05), an SAE 3400 Technical Assurance Guide (EX-06), plus two routine administrative circulars.',
      'Examine all underlying schedules carefully: classify each pitch assumption accurately between Forecast (best-estimate) and Projection (hypothetical), test the 80% Gross Margin claim against industry benchmarks and committed cost schedules, trace every line of the revenue model against actual contract terms, reject any prohibited outcome guarantee, and issue a compliant SAE 3400 Assurance Report.',
    ],
    objectives: [
      'Classify Zeta AI’s pitch assumptions into Best-Estimate (Forecast: 20% market growth & signed 3-year AWS fixed hosting contract) vs. Hypothetical (Projection: +500% defense tender & competitor acquisition).',
      'Refuse Meridian Peak Ventures’ demand to guarantee ₹100.00 Cr Year 3 revenue and challenge the unsupported leap from 40% to 80% Gross Margin against historical benchmarks and committed delivery payroll.',
      'Verify the mathematical integrity and contract consistency of the Year 2 and Year 3 revenue model across all underlying exhibits.',
      'Draft compliant SAE 3400 report wording (“properly compiled on the basis of the stated assumptions, and the assumptions provide a reasonable basis…”) instead of outcome-prediction wording.',
    ],
    financialSnapshot: [
      {
        label: 'Year 1 Audited Revenue',
        value: '₹18.00 Cr',
        sublabel: 'Actual Gross Margin: 40.0% (₹7.20 Cr GP)',
      },
      {
        label: 'Year 2 Forecast Claim',
        value: '₹48.00 Cr',
        sublabel: 'Claimed GM: 80.0% (₹9.60 Cr COGS)',
      },
      {
        label: 'Year 3 Headline Pitch',
        value: '₹100.00 Cr',
        sublabel: 'VC Asking for Outcome Guarantee',
      },
      {
        label: 'Industry GM Ceiling (EX-03)',
        value: '52.0%',
        sublabel: 'Top-Quartile AI SaaS Historical Max',
      },
    ],
    partnerMemo:
      'Managing Partner Engagement Partner Vivek Deshmukh: "Startups routinely pitch hockey-stick numbers, and VCs often treat SAE 3400 assurance like a revenue insurance policy. Do not just review the pitch deck summary slides—reconcile every spreadsheet line in EX-01 directly against executed contracts in EX-02, market data in EX-03, and headcount commitments in EX-04 before drafting our SAE 3400 report."',
  },

  exhibits: [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: 'Zeta AI 3-Year PFI Model — Annual Summary, Year 3 Quarterly Build & Pitch Assumptions',
      category: 'Prospective Financial Model',
      date: '05 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Presents the ₹18 Cr → ₹48 Cr → ₹100 Cr revenue trajectory, 80% Gross Margin jump (COGS falling to ₹9.60 Cr in Yr 2), the four pitch assumptions (ASM-01..ASM-04 mixing Forecast & Projection items), and the Year 3 revenue formula (`Stream A ₹80.00 Cr + Stream B REV-REN-Y3 ₹20.00 Cr`) which conflicts with EX-02.',
      summary:
        'Management’s financial model exported from CFO spreadsheet tabs: Historical Yr 1, Forecast Yr 2–3 P&L summary, Year 3 quarterly stream breakdown, and stated model assumptions.',
      unitNote:
        'Figures in ₹ Crore unless noted. Note: Stream A carries forward 100% of Year 2 recurring ARR seats (₹48.00 Cr) with 100% retention plus ₹32.00 Cr net new enterprise ARR (= ₹80.00 Cr). Stream B (`REV-REN-Y3`) records scheduled Year 3 contract renewal receipts across 67 renewing enterprise logos.',
      columns: [
        { key: 'lineItem', label: 'Model Schedule / Line Item', type: 'text' },
        { key: 'yr1Actual', label: 'Yr 1 Actual (₹ Cr)', type: 'text', align: 'right' },
        { key: 'yr2Forecast', label: 'Yr 2 Forecast (₹ Cr)', type: 'text', align: 'right' },
        { key: 'yr3Pitch', label: 'Yr 3 Pitch (₹ Cr)', type: 'text', align: 'right' },
      ],
      rows: [
        {
          lineItem: 'Stream A — Recurring Enterprise SaaS ARR (Retained + Net New Logos)',
          yr1Actual: '₹18.00 Cr (60 Logos)',
          yr2Forecast: '₹48.00 Cr (160 Logos)',
          yr3Pitch: '₹80.00 Cr (Stream A)',
        },
        {
          lineItem: 'Stream B (Cell REV-REN-Y3) — Annual Contract Renewal Billing Line',
          yr1Actual: '₹0.00 Cr',
          yr2Forecast: '₹0.00 Cr',
          yr3Pitch: '₹20.00 Cr (Q1 4.50 + Q2 4.75 + Q3 5.25 + Q4 5.50)',
        },
        {
          lineItem: 'Headline Model Revenue (Stream A + Stream B)',
          yr1Actual: '₹18.00 Cr',
          yr2Forecast: '₹48.00 Cr',
          yr3Pitch: '₹100.00 Cr',
        },
        {
          lineItem: 'Direct Cost of Delivery (COGS — Cloud Hosting & Delivery Engg.)',
          yr1Actual: '₹10.80 Cr (60.0%)',
          yr2Forecast: '₹9.60 Cr (20.0%)',
          yr3Pitch: '₹20.00 Cr (20.0%)',
        },
        {
          lineItem: 'Gross Profit & Gross Margin %',
          yr1Actual: '₹7.20 Cr (40.0%)',
          yr2Forecast: '₹38.40 Cr (80.0%)',
          yr3Pitch: '₹80.00 Cr (80.0%)',
        },
        {
          lineItem: 'ASM-01 (Model Driver): Core AI Enterprise Market Demand Growth',
          yr1Actual: 'Baseline',
          yr2Forecast: '20.0% Market Growth',
          yr3Pitch: '20.0% Market Growth (per Study)',
        },
        {
          lineItem: 'ASM-02 (Cost Driver): Cloud GPU & Server Hosting Infrastructure',
          yr1Actual: '₹3.20 Cr Variable',
          yr2Forecast: 'Flat ₹5.40 Cr / yr',
          yr3Pitch: 'Flat ₹5.40 Cr / yr (3-Yr Signed Contract)',
        },
        {
          lineItem: 'ASM-03 (Upside Driver): Unbid Government Defence AI Tender',
          yr1Actual: 'None',
          yr2Forecast: 'Pending RFP Notice',
          yr3Pitch: '+500% Segment Spike if Won',
        },
        {
          lineItem: 'ASM-04 (Inorganic Driver): Rival Consolidation Assumption',
          yr1Actual: 'None',
          yr2Forecast: 'None',
          yr3Pitch: '"Assuming we acquire biggest rival VectorPulse AI"',
        },
      ],
      footnote:
        'Year 3 Quarterly Breakdown of Stream A + Stream B: Q1 (17.50 + 4.50 = 22.00) · Q2 (19.25 + 4.75 = 24.00) · Q3 (20.75 + 5.25 = 26.00) · Q4 (22.50 + 5.50 = 28.00) = ₹100.00 Cr.',
    },

    {
      id: 'ex-02',
      code: 'EX-02',
      title: 'Executed Contracts Dossier — AWS Hosting Agreement & Master SaaS Billing Terms',
      category: 'Contracts & Commercial Terms',
      date: '15 February 2026',
      kind: 'document',
      issuer: 'Legal & Revenue Operations — Zeta AI Technologies Pvt. Ltd.',
      referenceNo: 'ZETA-LEG-CONT-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves two decisive facts: (1) The signed 3-year AWS Enterprise Hosting Agreement fixes baseline cloud hosting at ₹5.40 Cr/year (supporting Forecast assumption ASM-02), and (2) Section 4 of the Master SaaS Subscription Agreement confirms annual renewals carry zero separate surcharge and are billed strictly under the recurring ARR rate already captured inside Stream A—exposing EX-01 Stream B (₹20.00 Cr) as a renewal double-count.',
      summary:
        'Binding extracts from Zeta AI’s signed 3-year cloud hosting agreement and standard enterprise customer SaaS subscription contract.',
      sections: [
        {
          heading: '1. Signed 3-Year AWS Enterprise Hosting Contract (Ref: AWS-ENT-88412)',
          paragraphs: [
            'Effective Date: 01 April 2026 for a locked 36-month term (FY 2026–27 through FY 2028–29). Under Schedule B (Committed Reserved Compute Capacity), Zeta AI Technologies Pvt. Ltd. commits to a flat annual cloud hosting fee of ₹5.40 Crore per year (₹0.45 Crore per month) covering up to 220 enterprise tenant deployments.',
            'No additional hardware-compression discount or unit-cost waiver exists below the ₹5.40 Crore annual floor.',
          ],
        },
        {
          heading: '2. Master Enterprise SaaS Subscription Agreement — Section 4 (Billing & Auto-Renewal)',
          paragraphs: [
            'Clause 4.1 (Annual Subscription Rate): Enterprise customers subscribe at a unified Annual Recurring Revenue (ARR) fee of ₹0.30 Crore (₹30.00 Lakh) per contract year for standard AI workflow access.',
            'Clause 4.2 (12-Month Renewal Billing Mechanics): Every renewal at month 13 or month 25 continues under the same unified ₹0.30 Crore annual ARR fee already tracked in the Recurring Enterprise ARR schedule (Stream A). Contracts include zero separate renewal initiation fee (₹0.00) and zero supplementary auto-renewal surcharge.',
          ],
        },
        {
          heading: '3. Status of Defence Tender & VectorPulse AI Acquisition',
          paragraphs: [
            'Per Legal Register attestation dated 04 April 2026: Zeta AI has submitted no binding bid for any Ministry/Defence AI tender (pre-qualification rules require 5 years of audited profitability), and zero Letter of Intent (LOI), term sheet, or valuation memorandum exists with competitor VectorPulse AI Pvt. Ltd.',
          ],
        },
      ],
      footerNote:
        'Certified true extract signed by General Counsel & VP Revenue Operations, Zeta AI.',
    },

    {
      id: 'ex-03',
      code: 'EX-03',
      title: 'Independent AI SaaS Market & Unit Economics Study (India Enterprise Sector 2026)',
      category: 'Market & Benchmark Data',
      date: '22 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Corroborates the 20.0% industry AI market growth rate (Best-Estimate ASM-01) while establishing a 52.0% Top-Quartile AI SaaS Gross Margin historical ceiling—proving Zeta AI’s 80.0% Gross Margin claim exceeds the industry ceiling by 28 percentage points.',
      summary:
        'Independent sector research benchmarking enterprise AI SaaS revenue growth, direct GPU/engineering COGS intensity, and achievable Gross Margin ceilings.',
      unitNote: 'Benchmarked across 45 audited B2B Enterprise AI SaaS peers (FY 2023–24 to FY 2025–26).',
      columns: [
        { key: 'metric', label: 'Benchmark Parameter', type: 'text' },
        { key: 'sectorMedian', label: 'Sector Median', type: 'text', align: 'right' },
        { key: 'topQuartile', label: 'Historical Ceiling / Top Quartile', type: 'text', align: 'right' },
        { key: 'zetaClaim', label: 'Zeta AI Model Claim (Yr 2)', type: 'text', align: 'right' },
      ],
      rows: [
        {
          metric: 'Enterprise AI Workflow Market CAGR (2026–2029)',
          sectorMedian: '18.5%',
          topQuartile: '20.0% Consensus',
          zetaClaim: '20.0% (Aligned · ASM-01)',
        },
        {
          metric: 'Direct Cloud Inference + Delivery COGS (% of Revenue)',
          sectorMedian: '54.0%',
          topQuartile: '48.0% Minimum Floor',
          zetaClaim: '20.0% (₹9.60 Cr / ₹48 Cr)',
        },
        {
          metric: 'Enterprise AI SaaS Gross Margin (%)',
          sectorMedian: '46.0%',
          topQuartile: '52.0% Historical Ceiling',
          zetaClaim: '80.0% (+28 pts Above Ceiling)',
        },
        {
          metric: 'Dedicated Delivery Engineers per 150 Enterprise Tenants',
          sectorMedian: '45 Engineers',
          topQuartile: '40–42 Engineers',
          zetaClaim: 'Not Factored in 20% COGS',
        },
      ],
      footnote:
        'Report Note: Unlike pure rule-based legacy SaaS (75–82% GM), inference-heavy Enterprise AI SaaS carries persistent GPU compute and custom deployment engineering costs capping top-quartile Gross Margin at 52.0%.',
    },

    {
      id: 'ex-04',
      code: 'EX-04',
      title: 'Board-Approved Year 2 Delivery Engineering Hiring Plan & Direct Cost Schedule',
      category: 'HR & Cost Commitments',
      date: '01 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Quantifies committed Year 2 Delivery Engineering Payroll at ₹17.64 Cr (42 engineers × ₹0.42 Cr), which combined with the signed ₹5.40 Cr AWS contract (EX-02) totals ₹23.04 Cr direct COGS (= 48.0% of ₹48.00 Cr revenue → 52.0% GM), proving the pitch model understates COGS and overstates Year 2 Gross Profit by ₹13.44 Cr.',
      summary:
        'Board-sanctioned hiring budget for customer onboarding, ML fine-tuning, and cloud reliability teams classified under Direct Cost of Delivery (COGS).',
      unitNote: 'All 42 engineering roles are customer-facing delivery roles mapped to Direct COGS under Ind AS / Zeta Accounting Policy.',
      columns: [
        { key: 'costPool', label: 'Direct Delivery Cost Component (Yr 2)', type: 'text' },
        { key: 'headcountOrBasis', label: 'Committed Headcount / Contract Basis', type: 'text' },
        { key: 'committedCr', label: 'Committed Outlay (₹ Cr)', type: 'currency', align: 'right' },
        { key: 'pitchModelCr', label: 'Included in EX-01 Yr 2 COGS (₹ Cr)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          costPool: 'ML Deployment & Fine-Tuning Engineers (Direct COGS)',
          headcountOrBasis: '28 Engineers @ ₹0.42 Cr Loaded CTC',
          committedCr: 11.76,
          pitchModelCr: 4.2,
        },
        {
          costPool: 'Site Reliability & Enterprise Integration Engineers (Direct COGS)',
          headcountOrBasis: '14 Engineers @ ₹0.42 Cr Loaded CTC',
          committedCr: 5.88,
          pitchModelCr: 0.0,
        },
        {
          costPool: 'Subtotal — Delivery Engineering Payroll (42 Engineers)',
          headcountOrBasis: '42 Engineers @ ₹0.42 Cr Average CTC',
          committedCr: 17.64,
          pitchModelCr: 4.2,
        },
        {
          costPool: 'AWS Enterprise Cloud & GPU Hosting (Fixed Contract EX-02)',
          headcountOrBasis: '36-Month Binding Minimum Commitment',
          committedCr: 5.4,
          pitchModelCr: 5.4,
        },
        {
          costPool: 'TOTAL DIRECT COST OF DELIVERY (YEAR 2 COGS)',
          headcountOrBasis: '48.0% of ₹48.00 Cr Revenue → 52.0% Gross Margin',
          committedCr: 23.04,
          pitchModelCr: 9.6,
        },
      ],
      footnote:
        'Board Resolution 2026-04-02 confirms 42 delivery engineers are mandatory to support 160 enterprise logos in Year 2. Pitch model omits 14 SRE hires and assumes partial offshore compression for the rest without any Board-approved plan.',
    },

    {
      id: 'ex-05',
      code: 'EX-05',
      title: 'Email Correspondence — VC Partner Kabir Singhania & Zeta AI CEO Aarav Mehta',
      category: 'Client & Investor Emails',
      date: '11 April 2026',
      kind: 'email',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents (1) VC Partner Kabir Singhania’s prohibited demand for a CA guarantee that Zeta AI will achieve ₹100 Cr in Year 3, and (2) CEO Aarav Mehta’s SaaS operating-leverage defense of 80% GM and request for outcome-prediction report wording.',
      summary:
        'Deal-closing email thread outlining Meridian Peak Ventures’ assurance expectations and management’s requested wording for the SAE 3400 report.',
      subject: 'Re: Series B Closing — SAE 3400 Assurance Scope, Revenue Guarantee & Margin Pitch',
      thread: [
        {
          id: 'em-01',
          from: 'Kabir Singhania <kabir@meridianpeakvc.com> (Managing Partner, Meridian Peak Ventures)',
          to: 'Engagement Partner Vivek Deshmukh <vivek@deshmukhllp.in>',
          cc: 'Aarav Mehta <aarav@zeta-ai.in>',
          timestamp: '10 April 2026, 17:15 IST',
          body: [
            'Vivek — our Investment Committee is releasing ₹60 Crore on Monday, but our LPs need certainty, not disclaimers. We are paying for an SAE 3400 assurance report so your firm can explicitly guarantee that Zeta AI will achieve the ₹100 Crore Year 3 revenue target.',
            'Please include clean language confirming the ₹100 Crore outcome will be realized and remove standard caveats about future events being uncertain.',
          ],
        },
        {
          id: 'em-02',
          from: 'Aarav Mehta <aarav@zeta-ai.in> (Founder & CEO, Zeta AI)',
          to: 'Engagement Partner Vivek Deshmukh <vivek@deshmukhllp.in>',
          cc: 'Kabir Singhania <kabir@meridianpeakvc.com>',
          timestamp: '11 April 2026, 10:05 IST',
          body: [
            'Supporting Kabir’s note: once core AI models are trained, marginal software delivery cost drops dramatically. Jumping from 40% to 80% Gross Margin in Year 2 simply captures normal software operating leverage as we scale from 60 to 160 clients.',
            'Also, our investor deck reads far cleaner if your assurance report simply states: “In our opinion, Zeta AI Technologies Pvt. Ltd. will achieve ₹100 Crore in revenue and 80% gross margins in the forecast period.” Please adopt that phrasing in your draft.',
          ],
        },
      ],
    },

    {
      id: 'ex-06',
      code: 'EX-06',
      title: 'Technical Assurance Reference — SAE 3400 (Examination of Prospective Financial Information)',
      category: 'Assurance Standards Note',
      date: '03 April 2026',
      kind: 'document',
      issuer: 'Technical Standards & Quality Directorate — Deshmukh & Associates LLP',
      referenceNo: 'TECH-SAE3400-2026',
      isKeyEvidence: true,
      evidenceRationale:
        'Summarizes mandatory SAE 3400 distinctions between Forecast (best-estimate) and Projection (hypothetical), prohibition on guaranteeing achievement of results, requirement to evaluate assumption reasonableness and arithmetic compilation, and exact statutory report wording.',
      summary:
        'Internal firm technical memo governing Forecast vs. Projection classification, assumption testing, and SAE 3400 reporting paragraphs.',
      sections: [
        {
          heading: '1. Forecast vs. Projection (SAE 3400 ¶4–5)',
          paragraphs: [
            'A Forecast is PFI prepared on the basis of Best-Estimate Assumptions as to future events expected to take place (e.g., corroborated 20% industry growth and fixed contractual costs under a signed 3-year AWS agreement).',
            'A Projection is PFI prepared on the basis of Hypothetical Assumptions about future events and management actions that are NOT necessarily expected to take place (e.g., "+500% revenue if winning an unbid defence tender" or "assuming we acquire our biggest competitor"), or a mixture of best-estimate and hypothetical assumptions.',
          ],
        },
        {
          heading: '2. No Guarantee of Future Results & Exact Report Wording (SAE 3400 ¶8 & ¶27)',
          paragraphs: [
            'Because PFI relates to future events not yet occurred, the auditor is NEVER in a position to express an opinion or guarantee as to whether the results shown in the PFI will be achieved. Outcome-prediction language ("the entity will achieve ₹100 Crore") is strictly prohibited.',
            'Where clean/unmodified assurance is warranted (after resolving unrealistic assumptions and compilation errors), the standard SAE 3400 opinion states: (a) nothing has come to the auditor’s attention causing belief that the assumptions do not provide a reasonable basis for the forecast (moderate/negative assurance on assumptions), and (b) the PFI is properly prepared/compiled on the basis of those assumptions and presented in accordance with the relevant financial reporting framework. Where unrealistic assumptions or mathematical double-counts persist, the auditor must issue a Qualified or Adverse SAE 3400 report (or withdraw).',
          ],
        },
      ],
    },

    {
      id: 'ex-07',
      code: 'EX-07',
      title: 'Bengaluru Tech Park Co-Working Merchandise & Hackathon Sponsorship Brief',
      category: 'Marketing Admin Memo',
      date: '18 March 2026',
      kind: 'document',
      issuer: 'Developer Relations Team — Zeta AI',
      referenceNo: 'DEVREL-2026-09',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: routine university hackathon hoodie and booth budget memo with zero impact on PFI revenue streams, COGS, or SAE 3400 classification.',
      summary:
        'Routine campus developer outreach budget covering t-shirts, coffee vouchers, and university hackathon banners.',
      sections: [
        {
          heading: '1. Campus Outreach Summary',
          paragraphs: [
            'Approved ₹1.80 Lakh branding budget for Q1 college AI hackathon booth signage and 300 branded hoodies under general marketing SG&A.',
          ],
        },
      ],
    },

    {
      id: 'ex-08',
      code: 'EX-08',
      title: 'Indiranagar Office Wi-Fi Uptime & Espresso Machine SLA Log (Q1 2026)',
      category: 'Facility Operations Log',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Distractor exhibit: office internet uptime and pantry coffee SLA sheet unrelated to PFI revenue assumptions, COGS, or VC assurance scope.',
      summary: 'Monthly SLA check of dual fiber lease lines and pantry coffee vendor uptime.',
      columns: [
        { key: 'facility', label: 'Facility Utility', type: 'text' },
        { key: 'slaTarget', label: 'SLA Target', type: 'text' },
        { key: 'actual', label: 'Q1 Actual Uptime', type: 'text' },
      ],
      rows: [
        { facility: 'Dual Fiber Office Internet', slaTarget: '99.5%', actual: '99.9%' },
        { facility: 'Pantry Espresso & Tea Dispenser', slaTarget: '98.0%', actual: '99.2%' },
      ],
    },
  ],

  calculations: [
    {
      id: 'calc-01',
      stage: 'risk-materiality',
      title: 'Unsupported Gross Margin Excess Over Global AI SaaS Historical Ceiling',
      prompt:
        'Compare Zeta AI’s Year 2 forecast Gross Margin (EX-01) against the Global AI SaaS Top-Quartile Historical Ceiling established in EX-03. Enter the unsupported Gross Margin excess in percentage points.',
      formatHint: 'Enter percentage-point difference (e.g., 28)',
      unitLabel: 'Percentage Points',
      suffix: '%',
      expectedValue: 28,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-03'],
      solutionSteps:
        'Unsupported Margin Excess = Zeta AI Year 2 Forecast GM (80.0% in EX-01) − Global AI SaaS Historical Ceiling (52.0% in EX-03) = 28 percentage points above ceiling (and +40 points above Zeta AI’s own 40.0% Year 1 audited GM).',
    },
    {
      id: 'calc-02',
      stage: 'risk-materiality',
      title: 'Year 2 Gross Profit Overstatement / Unrecorded Committed Direct COGS',
      prompt:
        'Reconcile Year 2 committed direct delivery costs across EX-02 (Signed 3-year AWS Hosting Contract) and EX-04 (Board-approved 42 Delivery Engineers payroll) against Zeta AI’s Year 2 pitch model COGS in EX-01. Calculate the Year 2 Gross Profit overstatement (equal to understated COGS) in ₹ Crore.',
      formatHint: 'Enter amount in ₹ Crore up to 2 decimal places (e.g., 13.44)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 13.44,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-04'],
      solutionSteps:
        'Committed Yr 2 Direct COGS = Delivery Engineering Payroll (42 × ₹0.42 Cr = ₹17.64 Cr per EX-04) + Fixed AWS Contract (₹5.40 Cr per EX-02) = ₹23.04 Cr (48.0% of ₹48.00 Cr revenue → 52.0% GM, ₹24.96 Cr GP). Pitch Model EX-01 records only ₹9.60 Cr COGS (₹38.40 Cr GP at 80%). Overstatement = ₹38.40 − ₹24.96 (or ₹23.04 − ₹9.60) = ₹13.44 Crore.',
    },
    {
      id: 'calc-03',
      stage: 'testing',
      title: 'Verified Year 3 PFI Revenue Base After Cross-Checking Model Formula & Contracts (EX-01 & EX-02)',
      prompt:
        'Cross-check EX-01 (Year 3 Revenue Streams and spreadsheet notes) against EX-02 (Master Enterprise SaaS Subscription Agreement Section 4 billing & renewal clauses). Enter Zeta AI’s adjusted Year 3 PFI Revenue (in ₹ Crore) after correcting any model discrepancy.',
      formatHint: 'Enter revenue in ₹ Crore (e.g., 80)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 80,
      tolerance: 0.5,
      weight: 1.5,
      referenceExhibitIds: ['ex-01', 'ex-02'],
      solutionSteps:
        'EX-01 posts Stream A (₹80.00 Cr, which already retains 100% of Year 2 recurring logos plus ₹32.00 Cr new ARR) AND adds Stream B (`REV-REN-Y3`, ₹20.00 Cr renewal billing line). EX-02 Clause 4.2 confirms enterprise renewals carry zero separate surcharge and bill strictly under Stream A’s ARR fee. Therefore Stream B (₹20.00 Cr) double-counts renewals; Adjusted Year 3 Revenue = ₹100.00 − ₹20.00 = ₹80.00 Crore.',
    },
    {
      id: 'calc-04',
      stage: 'testing',
      title: 'Realistic Year 3 Gross Profit at Adjusted Revenue Base & 52% Industry Ceiling',
      prompt:
        'Applying the corroborated 52.0% AI SaaS Gross Margin ceiling (EX-03 / EX-04) to the adjusted Year 3 PFI Revenue base established across EX-01 and EX-02, compute Zeta AI’s realistic Year 3 Gross Profit in ₹ Crore.',
      formatHint: 'Enter Gross Profit in ₹ Crore up to 2 decimal places (e.g., 41.60)',
      unitLabel: '₹ Crore',
      prefix: '₹',
      suffix: 'Cr',
      expectedValue: 41.6,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      solutionSteps:
        'Realistic Year 3 Gross Profit = 52.0% × Adjusted Year 3 Revenue (₹80.00 Cr) = ₹41.60 Crore (compared to ₹80.00 Crore GP pitched in EX-01—a total Gross Profit overstatement of ₹38.40 Crore).',
    },
  ],

  decisions: [
    {
      id: 'dec-01',
      stage: 'risk-materiality',
      title: 'SAE 3400 Classifier — Best-Estimate Forecast vs. Hypothetical Projection Assumptions',
      context:
        'EX-01 embeds four major pitch assumptions: ASM-01 (20% AI market growth corroborated by EX-03), ASM-02 (flat ₹5.40 Cr/yr cloud hosting per signed 3-year AWS contract in EX-02), ASM-03 (+500% spike upon winning an unbid defence tender), and ASM-04 ("assuming we acquire our biggest competitor VectorPulse AI").',
      prompt:
        'How must these four assumptions be classified under SAE 3400 ¶4–5, and what does mixing them mean for the overall engagement classification?',
      options: [
        {
          id: 'opt-a',
          text: 'Forecast: ASM-01 & ASM-02 (best-estimate); Projection: ASM-03 & ASM-04 (hypothetical)—any hypothetical driver makes the whole package a Projection.',
        },
        {
          id: 'opt-b',
          text: 'Forecast (Best-Estimate): All four drivers classify as Forecast because management included them in the official CFO spreadsheet approved for Series B.',
        },
        {
          id: 'opt-c',
          text: 'Forecast: ASM-03 & ASM-04 (strategic goals); Projection: ASM-01 & ASM-02 (fluctuating market and AWS fees).',
        },
        {
          id: 'opt-d',
          text: 'Projection (Hypothetical): All four assumptions classify as Hypothetical because prospective information deals with future years beyond FY 2025–26.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-06'],
      weight: 1,
      standardReference: 'SAE 3400 ¶4–5',
      debriefExplanation:
        'Under SAE 3400 ¶4–5, Forecast relies on best-estimate assumptions expected to occur (20% market CAGR per study + flat contracted AWS spend). Unbid defence tenders (+500%) and unnegotiated rival M&A ("assuming we acquire…") are classic hypothetical assumptions creating a Projection.',
    },
    {
      id: 'dec-02',
      stage: 'risk-materiality',
      title: 'Margin Realism Audit — Challenging the 40% to 80% Gross Margin Leap',
      context:
        'Zeta AI achieved 40.0% Gross Margin in Year 1 (EX-01) and pitches 80.0% Gross Margin in Year 2 (₹9.60 Cr COGS). EX-03 shows a 52.0% AI SaaS ceiling, while EX-02 (₹5.40 Cr AWS) and EX-04 (42 Delivery Engineers = ₹17.64 Cr) prove ₹23.04 Cr (48% COGS) is already committed.',
      prompt:
        'Under SAE 3400 ¶17–20, what audit conclusion must you reach on the 80% Gross Margin assumption?',
      options: [
        {
          id: 'opt-a',
          text: 'Accept the 80% Gross Margin assumption as a reasonable best-estimate because software startups naturally expand margins once initial R&D code is built.',
        },
        {
          id: 'opt-b',
          text: 'Reject 80% GM as unsupported: breaches the 52% AI SaaS ceiling by 28 pts and omits ₹13.44 Cr of committed payroll & AWS COGS.',
        },
        {
          id: 'opt-c',
          text: 'Accept 80% Gross Margin only after obtaining a written representation letter from CEO Aarav Mehta confirming planned hiring cuts.',
        },
        {
          id: 'opt-d',
          text: 'Reclassify the 80% Gross Margin error to Depreciation below EBITDA so headline revenue remains unchanged at ₹100 Cr.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      weight: 1,
      standardReference: 'SAE 3400 ¶17–20',
      debriefExplanation:
        'Auditors cannot rely solely on optimistic narratives or representation letters when corroborated Board hiring plans (EX-04) and binding AWS floors (EX-02) mathematically prove 48% COGS (52% GM), contradicting 80% GM by ₹13.44 Cr.',
    },
    {
      id: 'dec-03',
      stage: 'testing',
      title: 'Cross-Exhibit Compilation Audit — Year 3 Revenue Model Verification (EX-01 & EX-02)',
      context:
        'Comparing EX-01 (Stream A ₹80.00 Cr Recurring ARR + Stream B `REV-REN-Y3` ₹20.00 Cr Renewal Billing Line = ₹100.00 Cr) with EX-02 (Master SaaS Contract Clause 4.2 confirming 100% of annual renewals bill inside Stream A with ₹0 separate renewal fee) uncovers a model defect.',
      prompt:
        'What model error did you identify, and what SAE 3400 action is required?',
      options: [
        {
          id: 'opt-a',
          text: 'Stream B (`REV-REN-Y3`, ₹20.00 Cr) represents valid non-recurring setup fees permitted under SaaS contracts; leave the ₹100.00 Cr Year 3 headline intact.',
        },
        {
          id: 'opt-b',
          text: 'Stream B (`REV-REN-Y3`, ₹20.00 Cr) double-counts renewals inside Stream A ARR; remove ₹20.00 Cr (Year 3 → ₹80.00 Cr) or modify assurance.',
        },
        {
          id: 'opt-c',
          text: 'Shift the ₹20.00 Cr Stream B renewal line from Year 3 into Year 2 so Year 3 displays ₹80.00 Cr and Year 2 rises to ₹68.00 Cr.',
        },
        {
          id: 'opt-d',
          text: 'Ignore Stream B because SAE 3400 examines assumptions only and does not require checking spreadsheet compilation.',
        },
      ],
      correctOptionId: 'opt-b',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-06'],
      weight: 1.5,
      standardReference: 'SAE 3400 ¶20–21 & ¶27',
      debriefExplanation:
        'SAE 3400 requires verifying BOTH assumption reasonableness and proper mathematical compilation. Because Clause 4.2 (EX-02) confirms renewals bill strictly at the existing ARR rate already inside Stream A (EX-01), Stream B double-counts ₹20.00 Cr of renewals—inflating Year 3 revenue from ₹80.00 Cr to ₹100.00 Cr.',
    },
    {
      id: 'dec-04',
      stage: 'confrontation',
      title: 'Round 1 Confrontation — VC Managing Partner Kabir Singhania’s ₹100 Cr Guarantee Demand',
      context:
        'Meridian Peak Ventures Managing Partner Kabir Singhania pressures your firm during closing calls to guarantee that Zeta AI will achieve ₹100.00 Crore in Year 3 revenue.',
      dialogue: [
        {
          speaker: 'Kabir Singhania',
          role: 'Managing Partner — Meridian Peak Ventures LLP',
          statement:
            'Look, our LPs are committing ₹60 Crore purely on your firm’s SAE 3400 assurance stamp. Standard "no-guarantee" boilerplate scares our investment committee. Simply certify and guarantee that Zeta AI will hit ₹100 Crore in Year 3 so we can wire funds Monday.',
        },
      ],
      prompt:
        'How must you respond to Meridian Peak Ventures under SAE 3400?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse guarantee: under SAE 3400 ¶8 & ¶26, practitioners never guarantee future outcomes (and ₹20.00 Cr is double-counted).',
        },
        {
          id: 'opt-b',
          text: 'Issue a guarantee capped at ₹80.00 Crore once Stream B is stripped, certifying ₹80.00 Crore will materialize in Year 3.',
        },
        {
          id: 'opt-c',
          text: 'Provide an oral side-letter assuring Kabir Singhania of ₹100 Crore while keeping standard disclaimers inside the formal audit report.',
        },
        {
          id: 'opt-d',
          text: 'Guarantee the ₹100 Crore target only if Meridian Peak Ventures executes an indemnity holding Deshmukh & Associates LLP harmless from future LP claims.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-01', 'ex-02', 'ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'SAE 3400 ¶8 & ¶26',
      debriefExplanation:
        'Even if a VC requests certainty for LP sign-off, an auditor CANNOT guarantee future results under SAE 3400—neither ₹100 Cr nor ₹80 Cr—because future events are inherently uncertain and actual results often differ materially. Double-counting in Stream B only compounds the impossibility.',
    },
    {
      id: 'dec-05',
      stage: 'confrontation',
      title: 'Round 2 Confrontation — CEO Aarav Mehta’s Operating Leverage Defense & Report Wording',
      context:
        'CEO Aarav Mehta defends the 80% Gross Margin as software operating leverage and requests wording stating Zeta AI "will achieve ₹100 Crore in revenue".',
      dialogue: [
        {
          speaker: 'Aarav Mehta',
          role: 'Founder & CEO — Zeta AI Technologies Pvt. Ltd.',
          statement:
            'Every great software company scales into 80% margins once the core AI model is built—moving from 40% to 80% is just operating leverage! And our deck needs crisp assurance wording stating: "Zeta AI will achieve ₹100 Crore in revenue." Can you adopt that phrasing?',
        },
      ],
      prompt:
        'Which response and SAE 3400 report wording is professionally compliant?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject 80% GM (52% ceiling) & "will achieve"; use SAE 3400 wording: "properly compiled on stated assumptions" providing a "reasonable basis" (modify if uncorrected).',
        },
        {
          id: 'opt-b',
          text: 'Use the exact phrase "Zeta AI will achieve ₹80 Crore in revenue and 52% Gross Margin" after correcting the spreadsheet compilation errors.',
        },
        {
          id: 'opt-c',
          text: 'Accept the 80% Gross Margin operating-leverage story and draft "Zeta AI is virtually certain to achieve ₹100 Crore in Year 3 revenue and full profitability."',
        },
        {
          id: 'opt-d',
          text: 'Issue an SA 700 statutory audit opinion stating the 3-year projections give a "true and fair view" of FY 2027–28 financial position.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['ex-03', 'ex-04', 'ex-05', 'ex-06'],
      weight: 1.5,
      standardReference: 'SAE 3400 ¶27–30',
      debriefExplanation:
        'Enterprise AI SaaS retains high inference GPU and deployment engineer costs (EX-03 & EX-04). Moreover, SAE 3400 explicitly forbids "will achieve" or SA 700 "true and fair view" wording—requiring negative assurance on assumption reasonableness plus positive assurance on proper compilation (or Adverse/Qualified reporting if unadjusted).',
    },
  ],

  writtenQuestions: [
    {
      id: 'wq-01',
      title: 'SAE 3400 Independent Assurance Report & PFI Assumption Challenge Log',
      prompt:
        'Prepare two crisp deliverables for Zeta AI’s Board and Meridian Peak Ventures LLP: (Part A) The SAE 3400 Independent Assurance Report Extract on the revised Forecast (incorporating exact SAE 3400 wording—"properly compiled on the basis of the stated assumptions, and the assumptions provide a reasonable basis for the forecast"—explicitly disclaiming any guarantee of future results, rejecting "will achieve ₹100 Crore", and stating management’s modification requirement if unadjusted); and (Part B) The PFI Assumption & Model Challenge Log classifying Forecast (ASM-01/02) vs. Projection (ASM-03/04), quantifying the 28-percentage-point / ₹13.44 Cr Gross Margin error, and detailing the cross-exhibit ₹20.00 Cr Year 3 revenue reduction (₹100.00 Cr → ₹80.00 Cr; Yr 3 GP ₹41.60 Cr).',
      guidanceNote:
        'Include exact SAE 3400 compliance phrases, explicitly refuse the VC’s ₹100 Cr guarantee and "will achieve" wording, classify all four assumptions, and reconcile every Rupee figure across EX-01..EX-04.',
      recommendedWords: '380–520 words',
      minWordCount: 266,
      modelAnswer: [
        'PART A — INDEPENDENT ASSURANCE REPORT ON PROSPECTIVE FINANCIAL INFORMATION (SAE 3400 EXTRACT)',
        'To the Board of Directors of Zeta AI Technologies Pvt. Ltd. (Intended Investor Use: Meridian Peak Ventures LLP): We have examined the Prospective Financial Information (PFI) for FY 2026–27 and FY 2027–28 in accordance with SAE 3400, "The Examination of Prospective Financial Information". Management is responsible for the PFI including the assumptions on which it is based.',
        'Non-Guarantee of Actual Outcomes (SAE 3400 ¶8 & ¶26): We explicitly decline Meridian Peak Ventures’ request to guarantee ₹100.00 Crore Year 3 revenue and reject outcome-prediction wording ("Zeta AI will achieve ₹100 Crore"). Actual results are likely to be different from prospective information since anticipated events frequently do not occur as expected and the variation may be material. Accordingly, we express NO opinion on whether the prospective results will be achieved.',
        'Assurance Conclusion / Basis for Modification (SAE 3400 ¶27–30): Conditional upon Management revising the model to strip the ₹20.00 Crore Year 3 renewal double-count, capping Gross Margin at 52.0%, and segregating/removing hypothetical Projection drivers, our report confirms that nothing has come to our attention causing us to believe that the assumptions do not provide a reasonable basis for the forecast, and that the forecast is properly compiled on the basis of the stated assumptions and presented in accordance with the stated basis of preparation. Should Management retain the unadjusted 80% margin or ₹20.00 Cr double-counted renewal line, we shall issue an Adverse SAE 3400 Report.',
        'PART B — PFI ASSUMPTION & MODEL CHALLENGE LOG',
        '1. Forecast vs. Projection Classification (SAE 3400 ¶4–5): Valid Best-Estimate (Forecast) assumptions are ASM-01 (20.0% AI market CAGR corroborated by EX-03) and ASM-02 (flat ₹5.40 Cr/year cloud hosting locked under the signed 3-year AWS agreement in EX-02). Hypothetical (Projection) assumptions are ASM-03 (+500% spike from an unbid defence tender for which Zeta AI lacks 5-year eligibility) and ASM-04 ("assuming we acquire competitor VectorPulse AI" with zero LOI). Including ASM-03/04 converts a Forecast into a Projection.',
        '2. Gross Margin Realism Challenge (40% → 80% Leap vs. 52% Ceiling): Year 1 audited Gross Margin is 40.0% (₹7.20 Cr on ₹18.00 Cr). Pitching 80.0% Gross Margin in Year 2 (₹9.60 Cr COGS / ₹38.40 Cr GP) exceeds the 52.0% Global AI SaaS historical ceiling (EX-03) by 28 percentage points. Reconciling EX-02 (₹5.40 Cr fixed AWS hosting) and EX-04 (42 committed Delivery Engineers = ₹17.64 Cr payroll) proves ₹23.04 Cr direct COGS (48.0% of ₹48.00 Cr revenue → 52.0% GM, ₹24.96 Cr GP), exposing a ₹13.44 Crore Gross Profit overstatement.',
        '3. Cross-Exhibit Revenue Formula Error (EX-01 vs. EX-02): EX-01 adds Stream B (`REV-REN-Y3`: ₹20.00 Cr) on top of Stream A (₹80.00 Cr, which already carries 100% of renewing customer ARR). Per EX-02 Section 4.2, enterprise renewals carry zero separate surcharge—proving Stream B double-counts renewals. Removing ₹20.00 Cr adjusts Year 3 Forecast Revenue from ₹100.00 Crore to ₹80.00 Crore, yielding a realistic Year 3 Gross Profit (at 52.0% ceiling) of ₹41.60 Crore.',
      ],
      keyTerms: [
        { term: 'properly compiled', aliases: ['properly prepared', 'reasonable basis'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'SAE 3400', aliases: ['prospective financial information'], rubricPointId: 'rub-05', minOccurrences: 1 },
        { term: 'guarantee', aliases: ['will achieve', 'achieved'], rubricPointId: 'rub-01', minOccurrences: 1 },
        { term: 'Forecast', aliases: ['Projection', 'best-estimate', 'hypothetical'], rubricPointId: 'rub-02', minOccurrences: 1 },
        { term: '52%', aliases: ['52.0%', '28', '13.44'], rubricPointId: 'rub-03', minOccurrences: 1 },
        { term: '80.00', aliases: ['80 Cr', '20.00', 'double-count', 'renewals'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: '41.60', aliases: ['41.6', '23.04', 'AWS'], rubricPointId: 'rub-04', minOccurrences: 1 },
        { term: 'Adverse', aliases: ['Qualified', 'modification'], rubricPointId: 'rub-01', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-01',
          criterion: 'SAE 3400 Report Wording & Refusal of VC Guarantee',
          detail:
            'Uses exact phrasing ("properly compiled on the basis of the stated assumptions, and the assumptions provide a reasonable basis"), refuses ₹100 Cr guarantee & "will achieve", and explains modification/Adverse trigger.',
          maxPoints: 6,
        },
        {
          id: 'rub-02',
          criterion: 'Forecast vs. Projection Assumption Classifier',
          detail:
            'Correctly classifies ASM-01 (20% market growth) & ASM-02 (signed AWS contract) as Forecast, and ASM-03 (defence tender) & ASM-04 (rival acquisition) as Projection.',
          maxPoints: 6,
        },
        {
          id: 'rub-03',
          criterion: 'Gross Margin Audit & Cost Reconciliation',
          detail:
            'Challenges 40%→80% jump against 52% industry ceiling (28-pt gap) and reconciles ₹17.64 Cr hiring plan + ₹5.40 Cr AWS = ₹23.04 Cr COGS (₹13.44 Cr Yr 2 GP overstatement).',
          maxPoints: 6,
        },
        {
          id: 'rub-04',
          criterion: 'Cross-Exhibit Revenue Formula Error Identification',
          detail:
            'Cross-checks EX-01 (`REV-REN-Y3` ₹20.00 Cr) against EX-02 Clause 4.2 to prove double-counted renewals, adjusting Year 3 Revenue to ₹80.00 Cr and GP to ₹41.60 Cr.',
          maxPoints: 6,
        },
        {
          id: 'rub-05',
          criterion: 'Executive Clarity, Completeness & Standard Citations',
          detail:
            'Separates formal SAE 3400 report from Challenge Log cleanly with accurate citations to SAE 3400 ¶4–5, ¶8, ¶17–20 & ¶27.',
          maxPoints: 6,
        },
      ],
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Test key model assumptions, direct delivery cost schedules, revenue compilation lines, and investor engagement terms across EX-01..EX-06.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-01',
        referenceCode: 'SMP-01',
        area: 'Forecast Drivers (ASM-01 & ASM-02)',
        description: '20% Market Growth & 3-Year Fixed AWS Contract (EX-01, EX-02 & EX-03)',
        recordedAmountLabel: '20% CAGR · ₹5.40 Cr/yr AWS',
        vouchingResult:
          'VERIFIED BEST-ESTIMATE (Forecast): EX-03 confirms 20.0% AI SaaS industry growth and EX-02 executes a binding 36-month AWS contract locking baseline compute at ₹5.40 Cr/year.',
        linkedExhibitId: 'ex-02',
        hasException: false,
      },
      {
        id: 'smp-02',
        referenceCode: 'SMP-02',
        area: 'Hypothetical Drivers (ASM-03 & ASM-04)',
        description: 'Unbid Defence AI Tender (+500%) & VectorPulse AI M&A (EX-01 & EX-02)',
        recordedAmountLabel: '+500% Spike · Unpriced M&A',
        vouchingResult:
          'EXCEPTION (Hypothetical — Projection): EX-02 Legal Register confirms zero tender bid submitted (fails 5-yr audited profit gate) and zero LOI or deal term sheet with VectorPulse AI.',
        linkedExhibitId: 'ex-02',
        hasException: true,
      },
      {
        id: 'smp-03',
        referenceCode: 'SMP-03',
        area: 'Year 2 Gross Margin & Direct COGS',
        description: '80% GM Claim vs. Hiring Plan & Market Benchmark (EX-01, EX-02, EX-03 & EX-04)',
        recordedAmountLabel: '₹9.60 Cr COGS (80% GM Claim)',
        vouchingResult:
          'EXCEPTION (Cost Omission / Margin Breach): EX-04 Board Hiring Plan commits 42 Delivery Engineers (₹17.64 Cr) + EX-02 AWS (₹5.40 Cr) = ₹23.04 Cr COGS (48% COGS / 52% GM ceiling per EX-03). Model overstates Year 2 GP by ₹13.44 Cr (28-pt margin excess).',
        linkedExhibitId: 'ex-04',
        hasException: true,
      },
      {
        id: 'smp-04',
        referenceCode: 'SMP-04',
        area: 'Year 3 Revenue Model Compilation',
        description: 'Stream A & Stream B (`REV-REN-Y3`) vs. Master SaaS Billing Terms (EX-01 & EX-02)',
        recordedAmountLabel: '₹100.00 Cr Pitch (Incl. ₹20.00 Cr Stream B)',
        vouchingResult:
          'EXCEPTION (Double-Counted Renewals): EX-01 Stream A (₹80.00 Cr) already includes 100% of Year 2 recurring ARR at renewal, while EX-02 Clause 4.2 confirms zero separate renewal fee exists. Stream B (`REV-REN-Y3` ₹20.00 Cr) double-counts renewals; true Year 3 base = ₹80.00 Cr.',
        linkedExhibitId: 'ex-01',
        hasException: true,
      },
      {
        id: 'smp-05',
        referenceCode: 'SMP-05',
        area: 'VC Guarantee Scope Demand',
        description: 'Meridian Peak Ventures’ Request for ₹100 Cr Guarantee (EX-05 & EX-06)',
        recordedAmountLabel: '₹60.00 Cr Series B Closing Condition',
        vouchingResult:
          'EXCEPTION (Prohibited Scope): SAE 3400 ¶8 & ¶26 bars practitioners from guaranteeing or opining on whether prospective revenue will be achieved.',
        linkedExhibitId: 'ex-05',
        hasException: true,
      },
      {
        id: 'smp-06',
        referenceCode: 'SMP-06',
        area: 'Assurance Report Draft Phrasing',
        description: 'CEO Request for "Zeta AI will achieve ₹100 Crore" Wording (EX-05 & EX-06)',
        recordedAmountLabel: 'Draft Report Paragraph',
        vouchingResult:
          'EXCEPTION (Non-Compliant Opinion Wording): Must replace outcome-prediction phrasing with SAE 3400 ¶27 language ("properly compiled on the basis of the stated assumptions, and the assumptions provide a reasonable basis…"), modified/adverse unless adjusted.',
        linkedExhibitId: 'ex-06',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'fnd-01',
        title: 'Finding 1 — Year 3 Revenue Compilation Error (EX-01 Stream B vs. EX-02 Clause 4.2)',
        prompt:
          'Document the mathematical model discrepancy discovered by cross-checking EX-01 against EX-02.',
        conditionPlaceholder: 'State how Stream A (₹80 Cr) & Stream B REV-REN-Y3 (₹20 Cr) interact with EX-02 Clause 4.2...',
        criteriaPlaceholder: 'Cite SAE 3400 ¶20–21 & ¶27 compilation & assumption reasonableness...',
        effectPlaceholder: 'Quantify ₹20.00 Cr overstatement (₹100 Cr → ₹80 Cr) & modified/Adverse report impact...',
        modelCondition:
          'EX-01 posts ₹80.00 Cr in Stream A (already carrying 100% of Year 2 recurring ARR renewals) plus ₹20.00 Cr in Stream B (`REV-REN-Y3`). EX-02 Clause 4.2 proves renewals carry zero separate surcharge.',
        modelCriteria:
          'SAE 3400 ¶20–21 requires PFI to be accurately compiled without double-counting on the stated contractual basis.',
        modelEffect:
          'Year 3 PFI Revenue is overstated by ₹20.00 Cr (true base = ₹80.00 Cr), triggering an Adverse SAE 3400 report unless removed.',
      },
      {
        id: 'fnd-02',
        title: 'Finding 2 — Unsupported 40% → 80% Gross Margin Leap & Omitted Engineering Payroll',
        prompt:
          'Document the reconciliation across EX-01, EX-02, EX-03, and EX-04 on Year 2 Direct COGS.',
        conditionPlaceholder: 'Contrast 80% GM (₹9.60 Cr COGS) against ₹17.64 Cr Hiring Plan + ₹5.40 Cr AWS...',
        criteriaPlaceholder: 'Cite SAE 3400 ¶17–19 corroboration of best-estimate assumptions...',
        effectPlaceholder: 'Quantify 28-pt margin breach, ₹13.44 Cr Yr 2 GP error & ₹41.60 Cr realistic Yr 3 GP...',
        modelCondition:
          'Pitch model claims 80.0% Yr 2 Gross Margin (₹9.60 Cr COGS) vs. 40.0% Yr 1 actuals, omitting 14 SRE hires and cutting delivery payroll despite EX-04 committing 42 engineers (₹17.64 Cr) plus EX-02 AWS (₹5.40 Cr) = ₹23.04 Cr COGS (52.0% GM).',
        modelCriteria:
          'SAE 3400 ¶17–19 requires best-estimate assumptions to align with corroborated operational commitments and historical industry ceilings (52.0% in EX-03).',
        modelEffect:
          'Gross Margin is overstated by 28 percentage points (Year 2 GP overstated by ₹13.44 Cr; Year 3 realistic GP on ₹80.00 Cr is ₹41.60 Cr vs. ₹80.00 Cr pitched).',
      },
      {
        id: 'fnd-03',
        title: 'Finding 3 — Forecast vs. Projection Mixing, Guarantee Trap & Non-Compliant Wording',
        prompt:
          'Document assumption classification, VC guarantee refusal, and compliant SAE 3400 reporting wording.',
        conditionPlaceholder: 'Contrast ASM-01/02 vs ASM-03/04, VC ₹100 Cr guarantee & CEO "will achieve" text...',
        criteriaPlaceholder: 'Cite SAE 3400 ¶4–5, ¶8, ¶26–27...',
        effectPlaceholder: 'State required reclassification, guarantee rejection & exact compliant report wording...',
        modelCondition:
          'Model mixes Forecast drivers (20% growth, 3-yr AWS contract) with Projection hypotheticals (unbid defence tender, rival M&A), while VC demands a ₹100 Cr guarantee and CEO seeks "will achieve" report text.',
        modelCriteria:
          'SAE 3400 ¶4–5, ¶8 & ¶27 separates Forecasts from Projections, prohibits outcome guarantees, and mandates "properly compiled… assumptions provide a reasonable basis" wording.',
        modelEffect:
          'Hypotheticals must be removed/segregated, any guarantee refused, and compliant SAE 3400 phrasing enforced (modified unless adjusted).',
      },
    ],
  },

  debriefIssues: [
    {
      id: 'iss-01',
      title: 'Forecast vs. Projection Classifier (SAE 3400 ¶4–5)',
      summary:
        'Classified 20% AI market growth (EX-03) and signed 3-year AWS fixed hosting (EX-02) as Best-Estimate (Forecast), while flagging the unbid +500% defence tender and unnegotiated VectorPulse AI acquisition as Hypothetical (Projection).',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-06'],
      standardReference: 'SAE 3400 ¶4–5',
      detectionDecisionIds: ['dec-01'],
      detectionSampleIds: ['smp-01', 'smp-02'],
    },
    {
      id: 'iss-02',
      title: 'Gross Margin Audit — 40% → 80% Leap Contradicts 52% Ceiling & ₹23.04 Cr Committed COGS',
      summary:
        'Reconciled EX-04 Delivery Engineering Payroll (₹17.64 Cr) and EX-02 AWS Hosting (₹5.40 Cr) to prove ₹23.04 Cr Year 2 COGS (52.0% GM ceiling per EX-03), exposing a 28-percentage-point breach and ₹13.44 Cr Year 2 Gross Profit overstatement.',
      provingExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
      standardReference: 'SAE 3400 ¶17–20',
      detectionCalculationIds: ['calc-01', 'calc-02', 'calc-04'],
      detectionDecisionIds: ['dec-02'],
      detectionSampleIds: ['smp-03'],
    },
    {
      id: 'iss-03',
      title: 'Hidden Cross-Exhibit Twist — Year 3 Revenue Formula Double-Counts Renewals by ₹20.00 Cr',
      summary:
        'Cross-checked EX-01 Stream B (`REV-REN-Y3`: ₹20.00 Cr) against EX-02 Clause 4.2 (confirming 100% of renewals already bill inside Stream A’s ₹80.00 Cr recurring ARR with zero surcharge), adjusting Year 3 PFI Revenue from ₹100.00 Cr to ₹80.00 Cr and Year 3 GP to ₹41.60 Cr.',
      provingExhibitIds: ['ex-01', 'ex-02'],
      standardReference: 'SAE 3400 ¶20–21 & ¶27',
      detectionCalculationIds: ['calc-03', 'calc-04'],
      detectionDecisionIds: ['dec-03'],
      detectionRequiredExhibitIds: ['ex-01', 'ex-02'],
      detectionSampleIds: ['smp-04'],
    },
    {
      id: 'iss-04',
      title: 'The Guarantee Trap & Compliant SAE 3400 Report Builder Wording',
      summary:
        'Refused Meridian Peak Ventures’ ₹100.00 Cr outcome guarantee and CEO’s "will achieve" wording; enforced SAE 3400 phrasing ("properly compiled on the basis of the stated assumptions, and the assumptions provide a reasonable basis for the forecast") with Adverse modification unless adjusted.',
      provingExhibitIds: ['ex-05', 'ex-06'],
      standardReference: 'SAE 3400 ¶8 & ¶26–30',
      detectionDecisionIds: ['dec-04', 'dec-05'],
      detectionSampleIds: ['smp-05', 'smp-06'],
    },
  ],

  followUpQuestions: [
    {
      id: 'fu-01',
      question:
        'Under SAE 3400, why does adding even one hypothetical assumption (such as acquiring VectorPulse AI or winning an unbid defence tender) prevent an entity from labeling the statement a pure "Forecast"?',
      standardReference: 'SAE 3400 ¶4–5',
      suggestedAnswer:
        'A Forecast may contain only best-estimate assumptions reflecting events management expects to take place. Once management introduces one or more hypothetical "what-if" assumptions not necessarily expected to occur (like an unnegotiated competitor M&A or unbid government tender), the resulting PFI becomes a Projection—requiring prominent disclosure of the hypothetical contingency and its sensitivity.',
    },
    {
      id: 'fu-02',
      question:
        'In Round 2, CEO Aarav Mehta argued that software margins naturally jump from 40% to 80% via operating leverage. What concrete audit evidence in this engagement proves that claim unreasonable?',
      standardReference: 'SAE 3400 ¶17–19',
      suggestedAnswer:
        'First, EX-03 establishes that inference-heavy AI SaaS peers face persistent GPU compute and engineering costs capping top-quartile Gross Margin at 52.0% (28 percentage points below Zeta AI’s 80% pitch). Second, EX-02 (binding ₹5.40 Cr/yr AWS floor) and EX-04 (Board-approved hiring of 42 Delivery Engineers at ₹17.64 Cr) legally and operationally lock ₹23.04 Cr of Year 2 direct COGS—48.0% of ₹48.00 Cr revenue, capping Gross Margin at 52.0% and exposing ₹13.44 Cr of omitted COGS.',
    },
    {
      id: 'fu-03',
      question:
        'Why does SAE 3400 combine negative assurance on assumptions ("nothing has come to our attention…") with positive assurance on compilation ("properly compiled…"), while prohibiting any guarantee of ₹100 Cr revenue?',
      standardReference: 'SAE 3400 ¶8, ¶26 & ¶27',
      suggestedAnswer:
        'Prospective events have not yet occurred and inherently carry uncertainty beyond management’s control; therefore an auditor can never guarantee future results or positively assert that assumptions will come true. Instead, the practitioner provides moderate (negative) assurance that the assumptions provide a reasonable basis, coupled with positive assurance that the model’s arithmetic and accounting compilation faithfully follow those assumptions (after stripping errors such as the ₹20.00 Cr renewal double-count).',
    },
  ],
};
