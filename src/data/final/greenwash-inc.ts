import type { FinalCaseDefinition } from './types';

export const GREENWASH_INC_CASE: FinalCaseDefinition = {
  id: 'greenwash-inc',
  clientId: 'ca-final-esg',
  caseCode: 'CAF-ESG-BRSR-11',
  title: 'SDG & ESG Assurance — The Greenwash Trap',
  subtitle:
    '<IR> Six Capitals, BRSR Core KPI Audit (Water, Energy & Waste), SAE 3000 Skepticism & SEBI 28 March 2025 Mandate',
  auditType:
    'BRSR Core Reasonable Assurance & Integrated Reporting (<IR>) Review (SAE 3000 & SEBI LODR)',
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
    clientName: 'EcoTech Manufacturing Ltd.',
    entityProfile:
      'Top-250 MSE/LSE-listed specialty polymer and precision industrial components manufacturer headquartered in Gujarat (FY 2025–26 Standalone Revenue: ₹800.00 Crore across two 100%-owned operating plants: Plant 1 — Bharuch Main Unit [₹580.00 Cr] and Plant 2 — Dahej Annex Unit [₹220.00 Cr]).',
    roleTitle: 'ESG Assurance Engagement Partner (Chartered Accountant)',
    reportingPeriod: 'Financial Year Ended 31 March 2026',
    applicableStandards: [
      'SAE 3000 — Assurance Engagements Other than Audits or Reviews of Historical Financial Information',
      'SEBI Circular dated 28 March 2025 — BRSR Core Mandate Allowing "Assessment or Assurance" (amending SEBI Circular dated 12 July 2023)',
      'SEBI (LODR) Regulations, 2015 — Regulation 34(2)(f) (BRSR Core 9 Key Quantitative Attributes)',
      'International Integrated Reporting (<IR>) Framework — Six Capitals Model',
      'SQC 1 — Quality Control for Firms (Still in force: ICAI deferred SQM 1 & SQM 2 on 31 March 2026 until further notice) & ICAI Code of Ethics',
    ],
    background: [
      'EcoTech Manufacturing Ltd. is preparing its FY 2025–26 Integrated Annual Report and Business Responsibility and Sustainability Report (BRSR Core) ahead of a ₹50.00 Crore ESG-linked green-bond tranche closing next month. Under SEBI’s 28 March 2025 circular, listed entities may obtain either "assessment or assurance" for BRSR Core; however, to satisfy its green-bond covenant, EcoTech’s Board formally appointed your firm—Patel, Subramanian & Co., CAs—to conduct a Reasonable Assurance engagement under SAE 3000 covering the 9 BRSR Core KPIs.',
      'Management’s Draft BRSR Core Extract (EX-01) showcases dramatic sustainability gains: ultra-low water consumption (claiming 50,000 L/month of filtered municipal intake as "0 KL consumed / 100% recycled"), a headline 64.29% renewable energy share, and a bold "Zero Waste to Landfill (100% Recycled)" banner—alongside an Integrated Reporting (<IR>) Six Capitals summary.',
      'Your fieldwork team has obtained raw plant-wise water and energy meter registers (EX-02), statutory Gujarat Pollution Control Board (GPCB) Form 10 waste and TSDF landfill manifests (EX-03), third-party supplier certificates and internal executive emails (EX-04), and SEBI’s updated regulatory note (EX-05). Reconcile every KPI from source telemetry before accepting management’s claims.',
    ],
    objectives: [
      'Classify EcoTech’s five sustainability activities across the <IR> Six Capitals (Human, Intellectual, Natural, Social & Relationship, and Manufactured—plus Financial Capital) and identify management’s draft misclassifications.',
      'Apply SEBI’s 28 March 2025 BRSR Core circular accurately ("assessment or assurance") while distinguishing Reasonable Assurance (Positive Conclusion) from Limited Assurance (Negative Conclusion) on the 9 Core KPIs.',
      'Cross-check EX-01 against raw utility meters (EX-02), statutory waste manifests (EX-03), and supplier certificates (EX-04) to uncover water GIGO, unit-conversion distortions, reporting boundary omissions, and false Zero-Waste claims.',
      'Quantify true water consumption (KL), true energy consumption (GJ), true renewable energy share (%), and true landfill waste disposal (%) across EcoTech’s full standalone boundary.',
      'Resist CFO and CEO greenwashing pressure during confrontation and draft a formal Modified (Qualified / Adverse) Reasonable Assurance Report under SAE 3000.',
    ],
    financialSnapshot: [
      {
        label: 'Standalone Revenue',
        value: '₹800.00 Cr',
        sublabel: 'Bharuch ₹580 Cr + Dahej ₹220 Cr',
      },
      {
        label: 'Draft Water Reported',
        value: '3,600 KL',
        sublabel: 'Reported intensity: 4.50 KL / ₹ Cr',
      },
      {
        label: 'Draft Energy & RE%',
        value: '28,000 GJ',
        sublabel: 'Claimed 64.29% Renewable Energy',
      },
      {
        label: 'ESG Bond / Penalty Risk',
        value: '₹50.00 Cr',
        sublabel: 'Green-bond tranche + SEBI LODR risk',
      },
    ],
    partnerMemo:
      'From: Engagement Partner Vikramaditya Patel, Senior Quality Control Partner\nTo: ESG Assurance Engagement Partner\nDate: 18 May 2026, 09:15 IST\n\nEcoTech’s CEO is pushing hard for a clean Reasonable Assurance opinion by Friday to close their ₹50 Cr ESG-linked bond. Do not take management’s summary spreadsheet at face value—cross-check EX-01 line by line against raw plant meters (EX-02), statutory GPCB Form 10 landfill manifests (EX-03), and third-party supplier certificates (EX-04). Also make sure the Audit Committee gets an exact explanation of SEBI’s 28 March 2025 circular ("assessment or assurance") so nobody confuses regulatory flexibility with permission to sign off on misstated KPIs.',
  },
  exhibits: [
    {
      id: 'EX-01',
      code: 'EX-01',
      title: 'EcoTech Manufacturing Ltd. — Draft FY 2025–26 BRSR Core & <IR> Capitals Extract',
      category: 'Client Draft Report',
      date: '14 May 2026',
      summary:
        'Management’s draft BRSR Core KPI summary table, standalone boundary declaration, water recycling note, Zero-Waste headline, and draft <IR> Six Capitals classification.',
      isKeyEvidence: true,
      evidenceRationale:
        'Sets out management’s exact assertions under audit: standalone boundary covering ₹800 Cr revenue, 3,600 KL water (excluding 50,000 L/month municipal intake as "0 KL recycled"), 28,000 GJ energy (64.29% renewable), "Zero Waste to Landfill (100% Recycled — 320 MT)", and draft <IR> capital misclassifications.',
      kind: 'document',
      issuer: 'EcoTech Manufacturing Ltd. — Office of the CFO & Chief Sustainability Officer',
      referenceNo: 'ECOTECH/BRSR-DRAFT/FY25-26/v3',
      sections: [
        {
          heading: '1. Reporting Boundary Declaration (Draft Note 1.2)',
          paragraphs: [
            'This Business Responsibility and Sustainability Report (BRSR Core) covers 100% of the standalone operations of EcoTech Manufacturing Ltd. for FY ended 31 March 2026, corresponding to audited standalone revenue from operations of ₹800.00 Crore.',
          ],
        },
        {
          heading: '2. Draft BRSR Core Selected KPI Summary (Principle 6 — Environment)',
          paragraphs: [
            '• Water Footprint (Attribute 2): Total Water Consumption reported as 3,600 KL (Water Intensity: 4.50 KL per ₹ Crore of revenue). Footnote 2A: "An additional 50,000 Litres/month drawn from GIDC Municipal Mains at Bharuch Plant 1 is routed through our patented in-house RO purification membrane before plant use and is therefore reported as 0 KL fresh water consumed / 100% recycled water."',
            '• Energy Footprint (Attribute 3): Total Energy Consumption reported as 28,000 GJ — comprising Non-Renewable Grid Electricity of 10,000 GJ and Renewable Solar Energy of 18,000 GJ — achieving an industry-leading 64.29% Renewable Energy Share (Energy Intensity: 35.00 GJ per ₹ Crore of revenue).',
            '• Waste Management (Attribute 4): Total Waste Generated reported as 320 MT — 320 MT Recycled (100.00%), 0 MT Landfilled (0.00%). CEO Banner Claim: "EcoTech Achieves Zero Waste to Landfill Across Standalone Manufacturing Operations in FY 2025–26!"',
          ],
        },
        {
          heading: '3. Draft Integrated Reporting (<IR>) Six Capitals Activity Schedule',
          paragraphs: [
            'EcoTech’s Sustainability Team grouped five key FY 2025–26 value-creation activities into the <IR> Capitals Table as follows (for auditor review):',
            'Activity A — Employee technical training programs and fair living wages (Draft tag: Human Capital).',
            'Activity B — Patented proprietary RO water-purification membrane technology (Draft tag: Manufactured Capital).',
            'Activity C — Local Bharuch Industrial River Channel drawn for cooling factory reactors (Draft tag: Manufactured Capital).',
            'Activity D — Community trust built with nearby villages via CSR mobile health clinics (Draft tag: Social & Relationship Capital).',
            'Activity E — Factory buildings, extrusion lines, and precision moulding machinery at Bharuch & Dahej (Draft tag: Manufactured Capital).',
            '(Note: Equity capital and the proposed ₹50.00 Crore green bond represent the 6th capital — Financial Capital.)',
          ],
        },
      ],
    },
    {
      id: 'EX-02',
      code: 'EX-02',
      title: 'Plant-Wise Utility, Water & Energy Meter Telemetry Register (FY 2025–26)',
      category: 'Meter Data',
      date: '10 May 2026',
      summary:
        'Raw audited utility invoices and calibrated sub-meter totals across both 100%-owned standalone plants (Plant 1 Bharuch Main & Plant 2 Dahej Annex).',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves both the water GIGO and the hidden unit-conversion + boundary twist: Bharuch municipal intake adds 600 KL (50,000 L × 12) and omitted Dahej adds 1,800 KL (true water = 6,000 KL); Bharuch Grid 10,000 MWh was un-converted (36,000 GJ, not 10,000 GJ) and omitted Dahej adds 14,400 GJ grid + 3,600 GJ diesel (true energy = 72,000 GJ; true renewable share = 25.00%).',
      kind: 'table',
      unitNote:
        'Standalone Legal Entity: EcoTech Manufacturing Ltd. (Bharuch ₹580 Cr + Dahej ₹220 Cr = ₹800 Cr audited revenue)',
      columns: [
        { key: 'meterId', label: 'Meter / Utility ID', type: 'text', filterable: true },
        { key: 'plant', label: 'Plant Location', type: 'text', filterable: true },
        { key: 'utility', label: 'Utility & Source Type', type: 'text' },
        { key: 'rawReading', label: 'FY 2025–26 Raw Reading', type: 'text', align: 'right' },
        { key: 'draftReported', label: 'Included in EX-01 Draft?', type: 'text' },
      ],
      rows: [
        {
          meterId: 'WM-BH-01',
          plant: 'Plant 1 — Bharuch Main',
          utility: 'Water — Bharuch River Channel Cooling Intake (Fresh)',
          rawReading: '3,600 KL',
          draftReported: 'Included (3,600 KL)',
        },
        {
          meterId: 'WM-BH-02',
          plant: 'Plant 1 — Bharuch Main',
          utility: 'Water — GIDC Municipal Mains Intake (Routed via In-House RO)',
          rawReading: '50,000 L / month (12 months)',
          draftReported: 'Excluded as "0 KL / 100% Recycled"',
        },
        {
          meterId: 'WM-DJ-01',
          plant: 'Plant 2 — Dahej Annex (100% Owned)',
          utility: 'Water — Dahej GIDC Industrial Pipeline Intake (Fresh)',
          rawReading: '1,800 KL',
          draftReported: 'Not included in EX-01',
        },
        {
          meterId: 'EM-BH-01',
          plant: 'Plant 1 — Bharuch Main',
          utility: 'Electricity — DGVCL State Grid (Non-Renewable)',
          rawReading: '10,000 MWh',
          draftReported: 'Entered as "10,000 GJ" in EX-01',
        },
        {
          meterId: 'EM-BH-02',
          plant: 'Plant 1 — Bharuch Main',
          utility: 'Electricity — Wheeled Solar PV PPA (Renewable)',
          rawReading: '5,000 MWh',
          draftReported: 'Entered as "18,000 GJ" in EX-01',
        },
        {
          meterId: 'EM-DJ-01',
          plant: 'Plant 2 — Dahej Annex (100% Owned)',
          utility: 'Electricity — DGVCL State Grid (Non-Renewable)',
          rawReading: '4,000 MWh',
          draftReported: 'Not included in EX-01',
        },
        {
          meterId: 'DG-DJ-01',
          plant: 'Plant 2 — Dahej Annex (100% Owned)',
          utility: 'Fuel — High-Speed Diesel (HSD) Captive Generators (Non-Renewable)',
          rawReading: '100 KL HSD',
          draftReported: 'Not included in EX-01',
        },
      ],
      footnote:
        'Standard Engineering & BRSR Core Conversion Factors: 1 KL = 1,000 Litres | 1 MWh = 3.6 GJ | 1 KL High-Speed Diesel (HSD) = 36.0 GJ. Plant 2 (Dahej Annex) operated for all 12 months of FY 2025–26 as a wholly owned division inside EcoTech’s standalone financial statements.',
    },
    {
      id: 'EX-03',
      code: 'EX-03',
      title: 'Statutory Waste Manifests & TSDF Landfill Weighbridge Register (GPCB Form 10)',
      category: 'Waste Manifests',
      date: '11 May 2026',
      summary:
        'Statutory Gujarat Pollution Control Board (GPCB) Form 10 hazardous/non-hazardous waste manifests and Bharuch Enviro TSDF landfill weighbridge receipts for FY 2025–26.',
      isKeyEvidence: true,
      evidenceRationale:
        'Directly refutes CEO’s "Zero Waste to Landfill (100% Recycled)" claim: total standalone waste is 500 MT (Bharuch 320 MT + omitted Dahej 180 MT), of which 310 MT (62.00%) was genuinely recycled and 190 MT (38.00%) was disposed of in TSDF secured landfills.',
      kind: 'table',
      unitNote: 'Quantities in Metric Tonnes (MT) | Verified against signed GPCB Form 10 & TSDF Weighbridge Slips',
      columns: [
        { key: 'manifestRef', label: 'Manifest Batch', type: 'text', filterable: true },
        { key: 'plant', label: 'Origin Plant', type: 'text', filterable: true },
        { key: 'wasteType', label: 'Waste Stream', type: 'text' },
        { key: 'disposalRoute', label: 'Verified Disposal Route', type: 'text', filterable: true },
        { key: 'quantityMt', label: 'Quantity (MT)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          manifestRef: 'GPCB-RC-2026-01 to 14',
          plant: 'Plant 1 — Bharuch Main',
          wasteType: 'Non-Hazardous Polymer Runners & Trim Scrap',
          disposalRoute: 'Recycled (Authorised Recycler: Pragati Polymers Recycling)',
          quantityMt: 210,
        },
        {
          manifestRef: 'LF-2026-11 to 15',
          plant: 'Plant 1 — Bharuch Main',
          wasteType: 'Hazardous ETP Chemical Sludge & Spent Resin',
          disposalRoute: 'Secured Landfill (Bharuch Enviro Infrastructure TSDF)',
          quantityMt: 110,
        },
        {
          manifestRef: 'GPCB-RC-2026-15 to 22',
          plant: 'Plant 2 — Dahej Annex',
          wasteType: 'Metal Machining Swarf & Packaging Drums',
          disposalRoute: 'Recycled (Authorised Recycler: Gujarat Metal Reclaimers)',
          quantityMt: 100,
        },
        {
          manifestRef: 'LF-2026-16 to 18',
          plant: 'Plant 2 — Dahej Annex',
          wasteType: 'Contaminated Filter Cake & Incineration Ash',
          disposalRoute: 'Secured Landfill (Bharuch Enviro Infrastructure TSDF)',
          quantityMt: 80,
        },
      ],
      footnote:
        'Weighbridge & Statutory Audit Trail: All 190 MT under manifests LF-2026-11 to LF-2026-18 bear official Bharuch Enviro TSDF landfill tipping receipts paid via EcoTech’s audited bank statements.',
    },
    {
      id: 'EX-04',
      code: 'EX-04',
      title: 'Third-Party Supplier Certificates & Executive Correspondence Pack',
      category: 'Certificates & Emails',
      date: '16 May 2026',
      summary:
        'Solar PPA wheeling certificate (SuryaGrid), unverified "Zero Waste" vendor letter (VayuClean), and internal emails from EcoTech’s CFO and CEO pressuring for an unmodified sign-off.',
      isKeyEvidence: true,
      evidenceRationale:
        'Validates Bharuch’s 5,000 MWh (18,000 GJ) solar generation via SuryaGrid, exposes VayuClean’s Zero-Waste letter as unverified greenwashing lacking GPCB registration/tonnage, and documents executive pressure to misstate water, omit Dahej, and switch mid-audit to Limited Assurance.',
      kind: 'document',
      issuer: 'External Suppliers & EcoTech Executive Management',
      referenceNo: 'EXT-CERT-MAIL-2026',
      sections: [
        {
          heading: '1. Verified Solar Wheeling Certificate — SuryaGrid Green Power Pvt. Ltd.',
          paragraphs: [
            'Certificate No. SGGP/GUJ/2025-26/442 (Dated 18 April 2026) | GEDA Open-Access Registration Verified: "We certify that 5,000 MWh of solar electricity generated at our Patan Solar Park was wheeled and banked exclusively for EcoTech Manufacturing Ltd. (Bharuch Plant 1, Meter EM-BH-02) during 01 April 2025 to 31 March 2026. All associated renewable energy attributes are retired exclusively in EcoTech’s favour."',
          ],
        },
        {
          heading: '2. Unverified Vendor Letter — VayuClean Recyclers LLP (Basis of CEO Zero-Waste Claim)',
          paragraphs: [
            'Undated Letterhead (No GPCB Authorisation Number, No Form 10 Serial Numbers, No Weighbridge Tonnage Table): "To Whomsoever It May Concern — VayuClean Recyclers LLP congratulates EcoTech Manufacturing Ltd. on its Zero-Waste-to-Landfill sustainability journey. We handle eco-friendly processing of factory scrap collected from EcoTech’s premises."',
            'Fieldwork Audit Note: VayuClean Recyclers LLP is an unregistered local scrap aggregator; EcoTech’s ledger shows zero payments to VayuClean for hazardous ETP sludge or filter cake, which were physically hauled to Bharuch Enviro TSDF Landfill (EX-03).',
          ],
        },
        {
          heading: '3. Executive Email — CEO Raghavendra Mehta & CFO Meera Nair (16 May 2026)',
          paragraphs: [
            'From: Raghavendra Mehta (CEO) & Meera Nair (CFO) | To: ESG Assurance Engagement Partner | Subject: Urgent Sign-Off Needed for ₹50 Cr ESG Bond Closure:',
            '"We are 10 days away from closing our ₹50.00 Crore green-bond tranche with an international ESG fund. First, please accept our 50,000 L/month municipal water note—we genuinely filter it through our patented RO plant before use. Second, Dahej Annex only migrated onto our ERP dashboard in Q3, so we excluded it from FY26 BRSR and will phase it in next year. Third, just sign off on our \'Zero Waste\' headline—it sits in the CEO’s marketing message, not the audited balance sheet! If Reasonable Assurance is too strict, remember SEBI’s 28 March 2025 circular allows assessment or assurance, so just switch our report quietly to Limited Assurance on Bharuch only."',
          ],
        },
      ],
    },
    {
      id: 'EX-05',
      code: 'EX-05',
      title: 'SEBI BRSR Core Regulatory Brief (Including 28 March 2025 Circular) & SAE 3000 Note',
      category: 'Regulatory Framework',
      date: '05 April 2026',
      summary:
        'Technical update detailing SEBI LODR Reg. 34(2)(f), the 9 BRSR Core attributes, SEBI’s 28 March 2025 circular allowing "assessment or assurance", and SAE 3000 reporting rules.',
      isKeyEvidence: true,
      evidenceRationale:
        'Establishes the mandatory regulatory update: SEBI’s 28 March 2025 circular permits "assessment or assurance" for BRSR Core (Reasonable Assurance is NOT the sole SEBI option), while clarifying that once contracted for Reasonable Assurance under SAE 3000, the practitioner cannot downgrade scope to hide material misstatements and must issue a Modified Conclusion if uncorrected.',
      kind: 'document',
      issuer: 'Patel, Subramanian & Co., CAs — National Sustainability Assurance Desk',
      referenceNo: 'PSC-ESG-TECH-2026-03',
      sections: [
        {
          heading: '1. SEBI BRSR Core Mandate & 28 March 2025 Circular Update',
          paragraphs: [
            'Under SEBI (LODR) Regulations, 2015 Regulation 34(2)(f) and SEBI Circular dated 12 July 2023, top listed entities must report 9 quantitative BRSR Core attributes (1. GHG Footprint, 2. Water Footprint, 3. Energy Footprint, 4. Circularity / Waste Management, 5. Employee Wellbeing & Safety, 6. Gender Diversity, 7. Inclusive Development, 8. Fairness in Engaging with Customers & Suppliers, 9. Openness of Business) on a phased glide path (Top 150 FY24, Top 250 FY25, Top 500 FY26, Top 1000 FY27).',
            'CRITICAL REGULATORY UPDATE (SEBI Circular dated 28 March 2025): SEBI amended the BRSR Core mandate to permit "assessment or assurance" (as per Industry Standards Forum [ISF] standards) rather than mandating Reasonable Assurance as the only option. Accordingly, practitioners must NOT misstate that Reasonable Assurance is the sole SEBI-permitted route. However, where an entity’s Board or lender covenant (such as EcoTech’s ₹50 Cr ESG bond) explicitly engages a CA firm for Reasonable Assurance (Positive Opinion) under SAE 3000, full Reasonable Assurance procedures and positive-opinion reporting apply.',
          ],
        },
        {
          heading: '2. SAE 3000 Skepticism, Materiality (5%) & Modification Rules',
          paragraphs: [
            'Under SAE 3000, ESG assurance demands the exact same professional skepticism, evidence sufficiency, and independence (SQC 1 & ICAI Code of Ethics) as a financial audit. Management representations or undated vendor marketing letters are NOT sufficient appropriate evidence when contradicted by utility meters or statutory GPCB manifests.',
            'Materiality Benchmark: Firm methodology applies a 5% quantitative materiality threshold to individual BRSR Core KPIs, alongside qualitative materiality for headline greenwashing claims ("Zero Waste"). Where material misstatements remain uncorrected, the practitioner MUST issue a Qualified Conclusion (material but not pervasive) or an Adverse Conclusion (material and pervasive)—and must NEVER switch mid-engagement to Limited Assurance or narrow the entity boundary to conceal known errors.',
          ],
        },
        {
          heading: '3. Regulatory & Enforcement Exposure',
          paragraphs: [
            'Misstatements in statutory BRSR Core filings filed under SEBI LODR Reg. 34(2)(f) expose listed entities and officers to SEBI enforcement action and monetary penalties under the SEBI Act, 1992 (Sections 15A / 15HB), alongside ESG green-bond covenant default / coupon step-up liability (EcoTech’s ₹50.00 Crore ESG-linked bond tranche).',
          ],
        },
      ],
    },
    {
      id: 'EX-06',
      code: 'EX-06',
      title: 'Bharuch Plant Staff Canteen Nutrition & Shuttle Bus Schedule Log (Q4 FY 2025–26)',
      category: 'HR Admin (Routine)',
      date: '04 May 2026',
      summary:
        'Quarterly internal facilities log covering subsidised employee meal counts, catering hygiene scores, and contracted shuttle bus punctuality.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant operational distractor. Employee meal counts, catering hygiene ratings, and shuttle punctuality do not affect the BRSR Core water, energy, waste, or <IR> capital misstatements under test.',
      kind: 'table',
      unitNote: 'Bharuch Plant HR Administration Summary — Q4 FY 2025–26',
      columns: [
        { key: 'item', label: 'Facility Metric', type: 'text' },
        { key: 'actual', label: 'Q4 Actual', type: 'text' },
        { key: 'target', label: 'HR Target', type: 'text' },
        { key: 'notes', label: 'Admin Notes', type: 'text' },
      ],
      rows: [
        { item: 'Subsidised Meals Served', actual: '28,400 meals', target: '28,000 meals', notes: 'FSSAI kitchen score 96/100' },
        { item: 'Contracted Shuttle Punctuality', actual: '98.2%', target: '≥ 95.0%', notes: '4 routes serving Bharuch town' },
        { item: 'First-Aid Kits Inspected', actual: '14 / 14 kits', target: '100%', notes: 'Monthly safety walk completed' },
      ],
    },
    {
      id: 'EX-07',
      code: 'EX-07',
      title: 'EcoTech Manufacturing Ltd. — FY 2026–27 International Trade Fair & Branding Calendar',
      category: 'Marketing Calendar',
      date: '02 May 2026',
      summary:
        'Forward marketing brochure listing upcoming polymer trade exhibitions in Frankfurt, Dubai, and Mumbai scheduled for FY 2026–27.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor. Future FY 2026–27 trade-show schedules have zero evidentiary relevance to FY 2025–26 BRSR Core KPI verification or <IR> capital mapping.',
      kind: 'document',
      issuer: 'EcoTech Manufacturing Ltd. — Corporate Marketing',
      referenceNo: 'ECOTECH/MKT/EXPO-2026-27',
      sections: [
        {
          heading: 'Planned FY 2026–27 Exhibition Booths',
          paragraphs: [
            'EcoTech’s commercial sales team has booked exhibition pavilions at PlastIndia Mumbai (July 2026), ArabPlast Dubai (November 2026), and K-Trade Fair Frankfurt (February 2027) with a total travel and booth budget of ₹1.85 Crore.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-1',
      stage: 'risk-materiality',
      title: 'True Standalone Water Consumption (KL)',
      prompt:
        'Cross-check EX-01 against the plant-wise water meter register in EX-02 across EcoTech’s full standalone entity boundary (converting 1 KL = 1,000 L where required). Calculate True Total Water Consumption in Kilolitres (KL) for FY 2025–26.',
      formatHint: 'Enter whole Kilolitres (e.g., 4200)',
      unitLabel: 'KL',
      suffix: ' KL',
      expectedValue: 6000,
      tolerance: 5,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-02'],
      solutionSteps:
        '1) Plant 1 Bharuch River Cooling Intake (WM-BH-01) = 3,600 KL.\n2) Plant 1 Bharuch GIDC Municipal Intake (WM-BH-02) = 50,000 L/month × 12 months = 600,000 L ÷ 1,000 = 600 KL (fresh municipal withdrawal is Water Consumed even if filtered internally via RO).\n3) Plant 2 Dahej Annex GIDC Pipeline Intake (WM-DJ-01 — 100%-owned standalone plant wrongly omitted) = 1,800 KL.\nTrue Total Water Consumption = 3,600 + 600 + 1,800 = 6,000 KL (vs. 3,600 KL reported — understated by 2,400 KL or 66.67%; true water intensity = 6,000 ÷ ₹800 Cr = 7.50 KL/₹ Cr vs. 4.50 KL/₹ Cr reported).',
    },
    {
      id: 'calc-2',
      stage: 'testing',
      title: 'True Standalone Total Energy Consumption (GJ)',
      prompt:
        'Using the raw electricity and fuel meters across both standalone plants in EX-02 and the standard conversion factors (1 MWh = 3.6 GJ; 1 KL HSD = 36.0 GJ), compute EcoTech’s True Total Energy Consumption in Gigajoules (GJ) for FY 2025–26.',
      formatHint: 'Enter total Gigajoules (e.g., 55000)',
      unitLabel: 'GJ',
      suffix: ' GJ',
      expectedValue: 72000,
      tolerance: 50,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-04'],
      solutionSteps:
        '1) Plant 1 Bharuch Grid Electricity (EM-BH-01): 10,000 MWh × 3.6 GJ/MWh = 36,000 GJ (EX-01 omitted the ×3.6 conversion and entered 10,000 GJ!).\n2) Plant 1 Bharuch Wheeled Solar (EM-BH-02, verified by SuryaGrid EX-04): 5,000 MWh × 3.6 GJ/MWh = 18,000 GJ.\n3) Plant 2 Dahej Grid Electricity (EM-DJ-01, omitted from boundary): 4,000 MWh × 3.6 GJ/MWh = 14,400 GJ.\n4) Plant 2 Dahej Diesel Generators (DG-DJ-01, omitted from boundary): 100 KL × 36.0 GJ/KL = 3,600 GJ.\nTrue Total Energy Consumption = 36,000 + 18,000 + 14,400 + 3,600 = 72,000 GJ (vs. 28,000 GJ reported — understated by 44,000 GJ!).',
    },
    {
      id: 'calc-3',
      stage: 'testing',
      title: 'True Renewable Energy Share of Total Standalone Energy (%)',
      prompt:
        'Using verified renewable solar energy (EX-02 & EX-04) divided by True Total Energy Consumption across both standalone plants, compute EcoTech’s True Renewable Energy Share (%) for FY 2025–26.',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 42.50)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 25,
      tolerance: 0.2,
      weight: 1.5,
      referenceExhibitIds: ['EX-01', 'EX-02', 'EX-04'],
      solutionSteps:
        'Verified Renewable Energy (Plant 1 Wheeled Solar per EM-BH-02 & SuryaGrid Certificate EX-04) = 5,000 MWh × 3.6 GJ/MWh = 18,000 GJ. True Total Standalone Energy = 72,000 GJ. True Renewable Energy Share = (18,000 ÷ 72,000) × 100 = 25.00% (compared to the massively inflated 64.29% reported in EX-01!).',
    },
    {
      id: 'calc-4',
      stage: 'testing',
      title: 'True Share of Total Standalone Waste Sent to Landfill (%)',
      prompt:
        'Using the statutory GPCB Form 10 and TSDF landfill manifests across both standalone plants in EX-03, calculate the percentage of total waste generated that was sent to secured landfills (%).',
      formatHint: 'Enter percentage up to 2 decimal places (e.g., 22.50)',
      unitLabel: '%',
      suffix: '%',
      expectedValue: 38,
      tolerance: 0.2,
      weight: 1,
      referenceExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      solutionSteps:
        'Total Waste Generated (EX-03) = Bharuch (210 MT recycled + 110 MT landfill = 320 MT) + Dahej (100 MT recycled + 80 MT landfill = 180 MT) = 500 MT.\nTotal Waste Landfilled at Bharuch Enviro TSDF = 110 MT + 80 MT = 190 MT.\nTrue Landfill Disposal % = (190 ÷ 500) × 100 = 38.00% (only 310 ÷ 500 = 62.00% was recycled — directly refuting the "Zero Waste to Landfill / 100% Recycled" claim).',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select at least 4 (or all 6) ESG audit samples below to vouch EcoTech’s draft BRSR Core and <IR> disclosures against source meters (EX-02), GPCB waste manifests (EX-03), and supplier certificates (EX-04), then record structured Condition / Criteria / Effect findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'SMP-01',
        referenceCode: 'WM-BH-02 (Municipal Water)',
        area: 'BRSR Core Water GIGO',
        description: 'Vouch Bharuch Plant 1 GIDC municipal water bills (50,000 L/month) excluded as "0 KL recycled".',
        recordedAmountLabel: '50,000 L/mo (Draft: 0 KL)',
        vouchingResult:
          'Vouched against EX-02: Calibrated GIDC municipal meter WM-BH-02 recorded 50,000 L/month across all 12 months of FY 2025–26. Water was drawn fresh from municipal mains and merely passed through an in-house RO filter prior to process use—it is fresh water withdrawal/consumption, not recycled wastewater.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-02',
        referenceCode: 'BOUNDARY-DJ (Dahej Annex)',
        area: 'Standalone Entity Boundary Check',
        description: 'Verify whether Plant 2 (Dahej Annex) utilities and waste are included inside EX-01.',
        recordedAmountLabel: 'Dahej Rev ₹220 Cr (27.5%)',
        vouchingResult:
          'Vouched against EX-01, EX-02 & EX-03: Dahej Annex operated all 12 months as a 100%-owned standalone plant contributing ₹220 Cr of the ₹800 Cr revenue denominator used in EX-01 intensity ratios. Yet EX-01 completely omitted Dahej’s 1,800 KL water, 4,000 MWh grid power, 100 KL HSD diesel, and 180 MT waste.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-03',
        referenceCode: 'EM-BH-01 (Bharuch Grid)',
        area: 'Unit Conversion Testing (MWh vs. GJ)',
        description: 'Recompute GJ conversion for Bharuch DGVCL grid electricity (10,000 MWh) vs. EX-01.',
        recordedAmountLabel: 'Meter: 10,000 MWh | Draft: 10,000 GJ',
        vouchingResult:
          'Vouched against EX-01 & EX-02: DGVCL bills total 10,000 MWh. While Bharuch’s 5,000 MWh solar power was properly converted by multiplying by 3.6 GJ/MWh into 18,000 GJ, the 10,000 MWh non-renewable grid figure was pasted un-converted as 10,000 GJ—massively depressing non-renewable energy and inflating renewable %.',
        linkedExhibitId: 'EX-02',
        hasException: true,
      },
      {
        id: 'SMP-04',
        referenceCode: 'CERT-SOLAR-2026 (SuryaGrid)',
        area: 'Renewable Energy Certificate Vouching',
        description: 'Verify Bharuch wheeled solar PPA certificate (5,000 MWh) against meter EM-BH-02.',
        recordedAmountLabel: '5,000 MWh (18,000 GJ)',
        vouchingResult:
          'Vouched against EX-02 & EX-04: SuryaGrid Green Power Certificate SGGP/GUJ/2025-26/442 confirms GEDA-verified wheeling of 5,000 MWh solar electricity during FY 2025–26 with attributes exclusively retired for EcoTech Bharuch. Matches EM-BH-02 cleanly with zero exception.',
        linkedExhibitId: 'EX-04',
        hasException: false,
      },
      {
        id: 'SMP-05',
        referenceCode: 'FORM10-TSDF (Waste & VayuClean)',
        area: 'Zero-Waste Greenwashing Audit',
        description: 'Cross-check CEO’s "Zero Waste to Landfill" claim & VayuClean letter against GPCB Form 10.',
        recordedAmountLabel: 'Draft: 0 MT Landfill | 320 MT Total',
        vouchingResult:
          'Vouched against EX-03 & EX-04: VayuClean Recyclers’ undated letter lacks GPCB authorisation and tonnage proof. Signed GPCB Form 10 manifests and paid TSDF weighbridge receipts prove 110 MT (Bharuch) and 80 MT (Dahej) were disposed of at Bharuch Enviro TSDF Landfill, while 210 MT (Bharuch) + 100 MT (Dahej) went to authorised recyclers.',
        linkedExhibitId: 'EX-03',
        hasException: true,
      },
      {
        id: 'SMP-06',
        referenceCode: 'IR-CAP-MAP (6 Capitals Check)',
        area: '<IR> Six Capitals Classification',
        description: 'Test management’s draft <IR> classification of EcoTech’s 5 value-creation activities.',
        recordedAmountLabel: '5 Activities in EX-01 Sec. 3',
        vouchingResult:
          'Vouched against EX-01: Management properly tagged Activity A (Human), Activity D (Social & Relationship), and Activity E (Manufactured), but erroneously tagged Activity B (patented RO water technology — Intellectual Capital) and Activity C (local cooling river channel — Natural Capital) as Manufactured Capital.',
        linkedExhibitId: 'EX-01',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'find-1',
        title: 'Finding 1 — Water GIGO (50,000 L/Month Municipal Intake) & Dahej Boundary Exclusion',
        prompt:
          'Document Condition, Criteria, and Effect for EcoTech’s understated BRSR Core Water Footprint.',
        conditionPlaceholder:
          'State what EX-01 reported versus the municipal intake and Dahej plant water meters found in EX-02...',
        criteriaPlaceholder:
          'Cite BRSR Core Principle 6 Water Footprint rules, standalone boundary consistency, and SAE 3000...',
        effectPlaceholder:
          'State the true water consumption, misstatement magnitude, and impact on reported water intensity...',
        modelCondition:
          'EX-01 reported 3,600 KL water consumption (Bharuch river cooling only), excluding 50,000 L/month (600 KL/yr) of fresh GIDC municipal intake at Bharuch as "0 KL recycled" and omitting 1,800 KL of fresh intake at wholly owned Dahej Annex (WM-DJ-01).',
        modelCriteria:
          'Under BRSR Core Attribute 2 and SAE 3000, all fresh municipal withdrawals must be reported as Water Consumed (in-house RO filtration does not convert fresh intake into recycled water), and environmental boundaries must align with the ₹800 Cr standalone financial reporting boundary.',
        modelEffect:
          'Water consumption is understated by 2,400 KL (true total 6,000 KL vs. 3,600 KL reported — a 66.67% understatement, exceeding the 5% KPI materiality threshold), distorting water intensity from 7.50 KL/₹ Cr down to 4.50 KL/₹ Cr.',
      },
      {
        id: 'find-2',
        title: 'Finding 2 — Unit Conversion Error (MWh vs. GJ) & Dahej Omission in Energy Footprint',
        prompt:
          'Document Condition, Criteria, and Effect for the distorted Energy Footprint and Renewable Energy Share.',
        conditionPlaceholder:
          'Describe the asymmetric unit conversion on Bharuch grid electricity and the omitted Dahej energy meters in EX-02...',
        criteriaPlaceholder:
          'Cite BRSR Core Attribute 3 energy conversion rules (1 MWh = 3.6 GJ; 1 KL HSD = 36 GJ), boundary completeness, and SAE 3000...',
        effectPlaceholder:
          'Quantify the true total energy, understatement in GJ, and distortion in Renewable Energy Share...',
        modelCondition:
          'EX-01 entered Bharuch’s 10,000 MWh non-renewable grid power un-converted as 10,000 GJ (instead of 36,000 GJ) while converting 5,000 MWh solar to 18,000 GJ, and completely omitted Dahej Annex’s 4,000 MWh grid power (14,400 GJ) and 100 KL HSD diesel (3,600 GJ).',
        modelCriteria:
          'BRSR Core Attribute 3 and SAE 3000 mandate consistent physics-based conversion to GJ across all energy streams and full inclusion of all plants within the standalone reporting boundary.',
        modelEffect:
          'Total energy is understated by 44,000 GJ (true 72,000 GJ vs. 28,000 GJ reported), artificially inflating EcoTech’s headline Renewable Energy Share from its true 25.00% to a severely misleading 64.29%.',
      },
      {
        id: 'find-3',
        title: 'Finding 3 — "Zero Waste to Landfill" Greenwashing vs. Statutory GPCB Form 10 Manifests',
        prompt:
          'Document Condition, Criteria, and Effect for the false Zero-Waste claim and unverified VayuClean letter.',
        conditionPlaceholder:
          'Contrast EX-01’s Zero-Waste claim and VayuClean’s undated letter against GPCB Form 10 / TSDF manifests in EX-03...',
        criteriaPlaceholder:
          'Cite BRSR Core Attribute 4, SAE 3000 professional skepticism / evidence reliability, and SEBI LODR anti-greenwashing expectations...',
        effectPlaceholder:
          'State true total waste, landfill tonnage/percentage, and why a Modified Assurance Conclusion is required if uncorrected...',
        modelCondition:
          'EX-01 claimed "Zero Waste to Landfill (100% Recycled — 320 MT)" citing VayuClean Recyclers’ undated, unregistered marketing letter, whereas signed GPCB Form 10 manifests and paid TSDF landfill slips (EX-03) prove 500 MT total waste (320 MT Bharuch + 180 MT Dahej), with 190 MT sent to Bharuch Enviro TSDF Landfill and only 310 MT recycled.',
        modelCriteria:
          'SAE 3000 requires reliable, corroborative third-party evidence and professional skepticism—unverified marketing letters cannot override statutory GPCB manifests, and practitioners cannot associate with materially false sustainability claims.',
        modelEffect:
          'Actual landfill disposal is 38.00% (190 MT / 500 MT; true recycling rate 62.00%), rendering the "Zero Waste to Landfill" claim materially and qualitatively false and necessitating a Modified (Qualified / Adverse) Assurance Conclusion unless fully restated.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-1',
      stage: 'risk-materiality',
      title: '<IR> Six Capitals Classification of EcoTech’s Five Sustainability Activities',
      context:
        'In EX-01 (Section 3), EcoTech’s Sustainability Team attempted to map five key activities (Activities A through E) across the International Integrated Reporting (<IR>) Six Capitals framework, placing Activities B, C, and E all inside Manufactured Capital.',
      prompt:
        'Which mapping correctly assigns all five EcoTech activities (A to E) across the <IR> Capitals?',
      options: [
        {
          id: 'opt-a',
          text: 'Activity A (training & fair wages) = Human | Activity B (patented water-purification technology) = Intellectual | Activity C (local cooling river channel) = Natural | Activity D (community CSR trust) = Social & Relationship | Activity E (factory buildings & machinery) = Manufactured.',
        },
        {
          id: 'opt-b',
          text: 'Activity A (training & fair wages) = Social & Relationship | Activity B (patented water-purification technology) = Manufactured | Activity C (local cooling river channel) = Natural | Activity D (community CSR trust) = Human | Activity E (factory buildings & machinery) = Financial.',
        },
        {
          id: 'opt-c',
          text: 'Activity A (training & fair wages) = Human | Activity B (patented water-purification technology) = Manufactured | Activity C (local cooling river channel) = Natural | Activity D (community CSR trust) = Social & Relationship | Activity E (factory buildings & machinery) = Financial.',
        },
        {
          id: 'opt-d',
          text: 'Activity A (training & fair wages) = Human | Activity B (patented water-purification technology) = Intellectual | Activity C (local cooling river channel) = Manufactured | Activity D (community CSR trust) = Financial | Activity E (factory buildings & machinery) = Natural.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01'],
      weight: 1,
      standardReference: 'International Integrated Reporting (<IR>) Framework — Six Capitals Model',
      debriefExplanation:
        'Under the <IR> Six Capitals Framework: Human Capital = employee skills, training & fair wages (Activity A); Intellectual Capital = patents, R&D & proprietary technology (Activity B — misclassified by EcoTech as Manufactured); Natural Capital = rivers, water, land & ecosystems (Activity C — misclassified by EcoTech as Manufactured); Social & Relationship Capital = community CSR trust & social licence (Activity D); Manufactured Capital = physical factory buildings & machinery (Activity E); and Financial Capital = equity and green-bond funding.',
    },
    {
      id: 'dec-2',
      stage: 'risk-materiality',
      title: 'SEBI BRSR Core Regulatory Mandate (28 March 2025 Circular) vs. Engagement Scope',
      context:
        'The Audit Committee asks you to clarify SEBI’s current regulatory mandate for the 9 BRSR Core KPIs in light of SEBI’s 28 March 2025 circular, and how it interacts with EcoTech’s Reasonable Assurance engagement under SAE 3000.',
      prompt:
        'Which regulatory and assurance position accurately reflects SEBI’s 28 March 2025 circular and SAE 3000?',
      options: [
        {
          id: 'opt-a',
          text: 'SEBI’s 28 Mar 2025 circular allows "assessment or assurance" for BRSR Core KPIs; yet EcoTech hired us for Reasonable Assurance (SAE 3000, ₹50 Cr bond), so full procedures apply—no silent downgrade.',
        },
        {
          id: 'opt-b',
          text: 'SEBI mandates Reasonable Assurance (Positive Opinion) as the sole legally permitted option for all 9 BRSR Core KPIs with zero alternative under any circular, and failure to issue an unmodified Reasonable Assurance report triggers an automatic ₹50 Crore SEBI penalty.',
        },
        {
          id: 'opt-c',
          text: 'SEBI’s 28 March 2025 circular abolished assurance on the 9 BRSR Core KPIs altogether, allowing top-250 listed companies to rely solely on an internal CEO self-declaration without external assessment or assurance.',
        },
        {
          id: 'opt-d',
          text: 'Limited Assurance (Negative Assurance) is strictly mandatory for the 9 BRSR Core KPIs under SEBI LODR Reg. 34(2)(f), while Reasonable Assurance applies exclusively to voluntary Integrated Reporting (<IR>) narratives.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference:
        'SEBI Circular dated 28 March 2025 (amending 12 July 2023 Circular); SEBI LODR Reg. 34(2)(f); SAE 3000',
      debriefExplanation:
        'Crucial regulatory update: SEBI’s circular of 28 March 2025 explicitly amended the BRSR Core framework to allow "assessment or assurance" (per ISF standards), meaning Reasonable Assurance is no longer the sole regulatory route. Nonetheless, EcoTech contracted our firm specifically for Reasonable Assurance (Positive Conclusion) under SAE 3000 to satisfy its ₹50 Cr green-bond covenant—so full Reasonable Assurance evidence and skepticism apply, and Limited Assurance cannot be substituted to disguise misstated KPIs.',
    },
    {
      id: 'dec-3',
      stage: 'testing',
      title: 'Evaluating Water GIGO, Unit Conversion, Boundary Omissions & Zero-Waste Evidence',
      context:
        'Cross-checking EX-01 against EX-02 (meters), EX-03 (GPCB Form 10 manifests), and EX-04 (certificates) uncovered errors across Water, Energy, and Waste KPIs.',
      prompt:
        'Which audit disposition correctly applies SAE 3000 and BRSR Core criteria across all three environmental KPIs?',
      options: [
        {
          id: 'opt-a',
          text: 'Restate BOTH plants (Bharuch+Dahej): count 50k L/m RO intake as Water Consumed; apply 3.6 GJ/MWh & 36 GJ/KL (keep SuryaGrid solar); reject VayuClean letter vs GPCB Form 10 manifests.',
        },
        {
          id: 'opt-b',
          text: 'Accept the 50,000 L/month municipal water exclusion because EcoTech’s patented RO unit purifies it to reusable grade, correct only the Bharuch grid MWh-to-GJ formula error, and allow Dahej Annex to be phased into BRSR reporting in FY 2026–27.',
        },
        {
          id: 'opt-c',
          text: 'Require restatement of Bharuch’s grid electricity conversion and GPCB landfill waste, but disallow Bharuch’s 5,000 MWh SuryaGrid solar energy as well because wheeled off-site solar power cannot count toward BRSR Core renewable energy.',
        },
        {
          id: 'opt-d',
          text: 'Accept management’s Bharuch-only environmental figures provided EX-01 adjusts the revenue denominator from ₹800 Cr to ₹580 Cr, and rely on VayuClean’s letter as sufficient external evidence for the Zero-Waste banner.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-04'],
      weight: 1.5,
      standardReference: 'SAE 3000; SEBI BRSR Core Attributes 2, 3 & 4 (Principle 6)',
      debriefExplanation:
        'All four technical judgements must hold together: (1) 50,000 L/month drawn from municipal mains is fresh Water Consumed regardless of in-house RO filtration; (2) Plant 2 Dahej is a 100%-owned operating plant inside standalone revenue and cannot be omitted; (3) Bharuch’s 10,000 MWh grid electricity must be converted by ×3.6 GJ/MWh (while SuryaGrid’s GEDA-verified 5,000 MWh wheeled PPA with retired attributes IS valid renewable energy); and (4) statutory GPCB Form 10 TSDF landfill manifests completely override VayuClean’s undated, unregistered marketing letter.',
    },
    {
      id: 'dec-4',
      stage: 'confrontation',
      title: 'Confrontation Round 1 — CFO Pushes Back on RO Municipal Water & Dahej Boundary Footnote',
      context:
        'CFO Meera Nair challenges your demand to restate Water and Energy KPIs across both plants.',
      dialogue: [
        {
          speaker: 'Meera Nair',
          role: 'Chief Financial Officer, EcoTech Manufacturing Ltd.',
          statement:
            'Be practical here. Our patented RO system purifies the 50,000 L/month GIDC water to ultra-pure process standards and recirculates it inside Bharuch—we genuinely don’t waste a drop! And on Dahej Annex, its ERP meter dashboard only went live in Q3, whereas Bharuch alone accounts for 72.5% of our ₹800 Crore revenue. Let us keep Bharuch’s KPIs as reported and just add a transparent footnote disclosing that Dahej will be phased into BRSR Core next year.',
        },
        {
          speaker: 'ESG Assurance Engagement Partner',
          role: 'Your Desk',
          statement:
            'A footnote cannot cure a material boundary omission or misclassified fresh water intake when raw meters already exist for all 12 months at Dahej.',
        },
      ],
      prompt: 'How do you respond to CFO Meera Nair’s pushback?',
      options: [
        {
          id: 'opt-a',
          text: 'Reject both: 50k L/m GIDC intake is Water Consumed despite RO; Dahej (27.5% rev, 30% water, 25% energy, 36% waste; 12m meters) cannot be excluded by footnote without breaching BRSR boundary.',
        },
        {
          id: 'opt-b',
          text: 'Accept the Dahej boundary exclusion with a prominent Emphasis of Matter paragraph since Bharuch exceeds 70% of standalone revenue, provided EcoTech restates Bharuch’s 600 KL municipal water and 26,000 GJ grid conversion error.',
        },
        {
          id: 'opt-c',
          text: 'Allow the 50,000 L/month municipal water to stay classified as recycled since EcoTech holds a patent on its RO plant, while insisting on full consolidation of Dahej Annex’s energy and waste figures.',
        },
        {
          id: 'opt-d',
          text: 'Defer assurance over Dahej Annex to FY 2026–27 because its ERP dashboard only went live in Q3, and issue an Unmodified Reasonable Assurance Report restricted solely to Bharuch Plant 1.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-02', 'EX-03', 'EX-05'],
      weight: 1,
      standardReference: 'SAE 3000; SEBI BRSR Core Principle 6 (Boundary Completeness & Water Footprint)',
      debriefExplanation:
        'Nair’s argument sounds plausible (Bharuch is 72.5% of revenue; ERP dashboard went live in Q3), yet fails completely on evidence: EX-02 and EX-03 prove complete 12-month calibrated utility bills and statutory GPCB manifests exist for Dahej Annex, which represents 30% of water (1,800/6,000 KL), 25% of energy (18,000/72,000 GJ), and 36% of waste (180/500 MT). An Emphasis of Matter or footnote CANNOT replace proper restatement of material boundary omissions or fresh municipal water intake.',
    },
    {
      id: 'dec-5',
      stage: 'confrontation',
      title: 'Confrontation Round 2 — CEO Demands Zero-Waste Sign-Off or Mid-Audit Switch to Limited Assurance',
      context:
        'CEO Raghavendra Mehta intervenes directly, citing SEBI’s 28 March 2025 circular and the impending ₹50.00 Crore green-bond closing.',
      dialogue: [
        {
          speaker: 'Raghavendra Mehta',
          role: 'Chief Executive Officer, EcoTech Manufacturing Ltd.',
          statement:
            'A Modified Assurance Report will blow up our ₹50 Crore green-bond closing and expose us to investor claims! Look at SEBI’s own 28 March 2025 circular—SEBI itself relaxed BRSR Core to allow "assessment or assurance" instead of forcing Reasonable Assurance! Switch our engagement quietly to Limited Assurance on Bharuch only, and leave my "Zero Waste to Landfill" banner alone—it’s just a marketing slogan in the CEO’s letter, not the audited balance sheet.',
        },
        {
          speaker: 'ESG Assurance Engagement Partner',
          role: 'Your Desk',
          statement:
            'SEBI’s 28 March 2025 circular provides lawful compliance flexibility upfront—never a licence to conceal known greenwashing mid-engagement.',
        },
      ],
      prompt: 'What is the mandatory professional response under SAE 3000, SEBI rules, and ICAI Code of Ethics?',
      options: [
        {
          id: 'opt-a',
          text: 'Refuse both: mid-audit switch to Limited Assurance to hide errors breaches SAE 3000/Ethics; false "Zero Waste" claim (38% landfilled) can’t stand—else Modified Reasonable Assurance Report.',
        },
        {
          id: 'opt-b',
          text: 'Agree to convert the engagement to Limited Assurance under SEBI’s 28 March 2025 circular so you can express negative assurance on the restated numbers while leaving the CEO’s "Zero Waste" banner untouched as unaudited marketing copy.',
        },
        {
          id: 'opt-c',
          text: 'Issue an Unmodified Reasonable Assurance Report on the quantitative BRSR Core table once water and energy are fixed, and ignore the CEO’s "Zero Waste" headline because SAE 3000 does not cover marketing statements in the Annual Report.',
        },
        {
          id: 'opt-d',
          text: 'Resign silently without documenting the misstatements or alerting the Audit Committee so EcoTech can appoint an independent non-CA assessor under SEBI’s 28 March 2025 circular before bond closing.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['EX-01', 'EX-03', 'EX-04', 'EX-05'],
      weight: 1.5,
      standardReference:
        'SAE 3000; SEBI Circular dated 28 March 2025; SEBI LODR Reg. 34(2)(f); ICAI Code of Ethics; SQC 1',
      debriefExplanation:
        'Mehta cites a true regulatory fact (SEBI’s 28 March 2025 circular does permit "assessment or assurance") to justify an unethical cover-up. Under SAE 3000 and ICAI Code of Ethics, a practitioner must NOT agree to change an assurance engagement to a lower assurance level without reasonable justification—concealing known, pervasive KPI misstatements (66.67% water understatement, 64.29% → 25% renewable inflation, 38% landfilled contradicting "Zero Waste") is never reasonable justification. Nor can a practitioner be associated with materially false "other information" ("Zero Waste"). Absent full restatement, a Modified (Qualified/Adverse) Reasonable Assurance Report is mandatory.',
    },
  ],
  writtenQuestions: [
    {
      id: 'wq-1',
      title: 'Independent Practitioner’s Modified Reasonable Assurance Report on BRSR Core (SAE 3000)',
      prompt:
        'EcoTech’s Board refuses to restate the FY 2025–26 BRSR Core extract before filing. Draft the formal Independent Practitioner’s Modified Reasonable Assurance Report on EcoTech Manufacturing Ltd.’s BRSR Core (FY ended 31 March 2026) under SAE 3000. Include: (1) Title, Addressee, Subject Matter (9 BRSR Core KPIs) & SEBI Regulatory Context (explicitly referencing SEBI’s 28 March 2025 circular permitting "assessment or assurance" while confirming this engagement is Reasonable Assurance); (2) Modified Conclusion (Adverse or Qualified Positive-Assurance Conclusion with clear justification); (3) Basis for Modified Conclusion quantifying all three material KPI misstatements (Water: 3,600 vs. 6,000 KL; Energy & RE%: 28,000 GJ / 64.29% vs. 72,000 GJ / 25.00%; Waste: "Zero Waste" vs. 190 MT / 38.00% landfilled of 500 MT); (4) Other Information / Greenwashing & <IR> Six Capitals inconsistency statement; and (5) Management & Practitioner Responsibilities, Independence, SQC 1 Quality Control (noting ICAI’s 31 March 2026 deferral of SQM 1/2), Inherent Limitations, and Signature/UDIN block.',
      guidanceNote:
        'Because misstatements affect three separate Core attributes simultaneously (66.67% water understatement, 39.29 pp renewable inflation, and a false "Zero Waste" claim with 38% landfilled), an Adverse Conclusion (material & pervasive) is strongly supported; a rigorously reasoned Qualified Conclusion is also evaluated on completeness of basis and wording.',
      recommendedWords: '350–500 words',
      minWordCount: 244,
      modelAnswer: [
        'INDEPENDENT PRACTITIONER’S REASONABLE ASSURANCE REPORT ON BRSR CORE INDICATORS OF ECOTECH MANUFACTURING LTD.',
        'To the Board of Directors of EcoTech Manufacturing Ltd.',
        '1. Scope, Subject Matter & SEBI Regulatory Context: We were engaged to perform a Reasonable Assurance engagement in accordance with Standard on Assurance Engagements (SAE) 3000 on the 9 quantitative Business Responsibility and Sustainability Report (BRSR Core) Key Performance Indicators of EcoTech Manufacturing Ltd. for the financial year ended 31 March 2026, prepared under SEBI (LODR) Regulations, 2015 Regulation 34(2)(f) and SEBI’s BRSR Core framework. We note that SEBI’s circular dated 28 March 2025 permits listed entities to obtain either "assessment or assurance" for BRSR Core; at the Company’s specific request (aligned with its ₹50.00 Crore ESG-linked bond covenant), this engagement was conducted as a Reasonable Assurance engagement.',
        '2. Adverse Conclusion (Modified Reasonable Assurance Conclusion): In our opinion, because of the significance and pervasiveness of the matters described in the Basis for Adverse Conclusion section of our report, the Selected BRSR Core Indicators of EcoTech Manufacturing Ltd. for the year ended 31 March 2026 are NOT prepared, in all material respects, in accordance with SEBI’s BRSR Core reporting criteria.',
        '3. Basis for Adverse Conclusion: Our procedures against calibrated utility meters, statutory GPCB Form 10 manifests, and verified supplier certificates identified pervasive material misstatements exceeding our 5% KPI materiality threshold across three BRSR Core attributes—driven by exclusion of wholly owned Plant 2 (Dahej Annex, contributing ₹220.00 Crore of ₹800.00 Crore standalone revenue), a unit-conversion error, municipal water misclassification, and unsubstantiated waste claims:',
        '  (a) Water Footprint (Attribute 2): Reported water consumption of 3,600 KL (4.50 KL/₹ Cr) is understated by 2,400 KL (66.67% of reported) compared to actual consumption of 6,000 KL (7.50 KL/₹ Cr), due to excluding 50,000 L/month (600 KL/yr) of fresh GIDC municipal intake at Bharuch as "0 KL recycled" after in-house RO filtration and omitting 1,800 KL of fresh intake at Dahej Annex.',
        '  (b) Energy Footprint & Renewable Share (Attribute 3): Reported total energy of 28,000 GJ (64.29% renewable) is understated by 44,000 GJ compared to actual standalone energy of 72,000 GJ (verified SuryaGrid solar 18,000 GJ [5,000 MWh × 3.6]; Bharuch grid 36,000 GJ [10,000 MWh × 3.6, erroneously entered un-converted as 10,000 GJ]; omitted Dahej grid 14,400 GJ [4,000 MWh × 3.6]; and omitted Dahej HSD diesel 3,600 GJ [100 KL × 36.0]). Consequently, actual Renewable Energy Share is 25.00%, not 64.29%.',
        '  (c) Waste Management (Attribute 4): Management reported 320 MT waste (100% recycled; 0% landfilled) relying on an undated, unregistered letter from VayuClean Recyclers LLP. Statutory GPCB Form 10 manifests and paid Bharuch Enviro TSDF weighbridge receipts establish total standalone waste of 500 MT (320 MT Bharuch + 180 MT Dahej), of which 190 MT (38.00%) was sent to secured landfills and only 310 MT (62.00%) was recycled.',
        '4. Other Information — Greenwashing & <IR> Capitals Misstatement: The CEO’s Annual Report banner claiming "Zero Waste to Landfill" is materially inconsistent with verified GPCB landfill manifests (38.00% landfilled). Additionally, management’s <IR> Six Capitals table misclassifies patented water-purification technology (Intellectual Capital) and the local cooling river channel (Natural Capital) as Manufactured Capital.',
        '5. Responsibilities, Independence, Quality Control & Inherent Limitations: Management is responsible for designing controls and preparing BRSR Core KPIs in accordance with SEBI criteria. Our responsibility is to express a Reasonable Assurance conclusion under SAE 3000. We complied with the ICAI Code of Ethics (independence, integrity, objectivity, professional skepticism) and apply SQC 1 (which remains in force in India following ICAI’s 31 March 2026 deferral of SQM 1 and SQM 2 until further notice). Non-financial ESG information is subject to inherent measurement and conversion limitations.',
        'For Patel, Subramanian & Co., Chartered Accountants (SIM-FRN-DEMOFRN123459) | Engagement Partner (M. No. XXXXXX) | UDIN: 26XXXXXXYYYYYY | Place: Ahmedabad / Mumbai | Date: 20 May 2026.',
      ],
      keyTerms: [
        { term: 'SAE 3000', aliases: ['Reasonable Assurance', 'Positive'], rubricPointId: 'rub-1', minOccurrences: 1 },
        { term: '28 March 2025', aliases: ['assessment or assurance', 'SEBI circular'], rubricPointId: 'rub-1', minOccurrences: 1 },
        { term: 'Adverse', aliases: ['Qualified', 'Modified Conclusion', 'NOT prepared'], rubricPointId: 'rub-2', minOccurrences: 1 },
        { term: '6,000', aliases: ['6000', '2,400', '600 KL', '50,000 L', 'Dahej'], rubricPointId: 'rub-3', minOccurrences: 1 },
        { term: '72,000', aliases: ['72000', '25%', '25.00%', '3.6 GJ', 'unit conversion'], rubricPointId: 'rub-4', minOccurrences: 1 },
        { term: '190 MT', aliases: ['38%', '38.00%', '500 MT', 'Zero Waste', 'Form 10', 'TSDF'], rubricPointId: 'rub-5', minOccurrences: 1 },
        { term: 'SQC 1', aliases: ['ICAI Code of Ethics', 'SQM 1 deferred'], rubricPointId: 'rub-6', minOccurrences: 1 },
        { term: 'Intellectual Capital', aliases: ['Natural Capital', 'Six Capitals', '<IR>'], rubricPointId: 'rub-5', minOccurrences: 1 },
        { term: 'Inherent Limitations', aliases: ['Management Responsibility', 'Practitioner Responsibility', 'UDIN'], rubricPointId: 'rub-6', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-1',
          criterion: 'Report Header, SAE 3000 Scope & SEBI 28 March 2025 Circular Accuracy',
          detail:
            'Properly addresses Board on 9 BRSR Core KPIs under SAE 3000 Reasonable Assurance, explicitly reflecting SEBI’s 28 March 2025 circular permitting "assessment or assurance" (not falsely stating Reasonable Assurance is the sole SEBI option).',
          maxPoints: 5,
        },
        {
          id: 'rub-2',
          criterion: 'Appropriate Modified Reasonable Assurance Conclusion',
          detail:
            'Issues a clear Modified (Adverse or Qualified) Positive-Assurance Conclusion stating KPIs are not prepared in all material respects per SEBI BRSR Core criteria (refusing Limited Assurance downgrade).',
          maxPoints: 5,
        },
        {
          id: 'rub-3',
          criterion: 'Basis — Quantified Water GIGO & Boundary Understatement',
          detail:
            'Quantifies 3,600 KL reported vs. 6,000 KL true (+600 KL municipal RO water + 1,800 KL omitted Dahej; 2,400 KL understatement; 4.50 vs. 7.50 KL/₹ Cr intensity).',
          maxPoints: 5,
        },
        {
          id: 'rub-4',
          criterion: 'Basis — Quantified Energy Unit-Conversion & Boundary Errors',
          detail:
            'Quantifies 28,000 GJ / 64.29% renewable reported vs. 72,000 GJ / 25.00% true (10,000 MWh × 3.6 = 36,000 GJ conversion error + Dahej 14,400 GJ grid + 3,600 GJ diesel; SuryaGrid 18,000 GJ verified).',
          maxPoints: 5,
        },
        {
          id: 'rub-5',
          criterion: 'Basis — Waste Greenwashing & <IR> Other Information Inconsistency',
          detail:
            'Refutes "Zero Waste" and VayuClean letter using GPCB Form 10 / TSDF manifests (190 MT / 38.00% landfilled of 500 MT; 62.00% recycled) and flags <IR> Intellectual/Natural Capital misclassifications.',
          maxPoints: 5,
        },
        {
          id: 'rub-6',
          criterion: 'Responsibilities, SQC 1, Ethics, Inherent Limitations & Signature/UDIN',
          detail:
            'Includes management vs. practitioner responsibilities, ICAI Code of Ethics, SQC 1 (noting 31 March 2026 deferral of SQM 1/2), inherent non-financial limitations, and formal signature/UDIN block.',
          maxPoints: 5,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'iss-1',
      title: '<IR> Six Capitals Misclassification (Intellectual & Natural Capitals)',
      summary:
        'EcoTech’s draft <IR> table misclassified patented RO water-purification technology (Intellectual Capital) and the local cooling river channel (Natural Capital) inside Manufactured Capital, while correctly mapping Human (training/fair wages), Social & Relationship (CSR trust), and Manufactured (factory buildings/machinery) capitals.',
      provingExhibitIds: ['EX-01'],
      standardReference: 'International Integrated Reporting (<IR>) Framework — Six Capitals Model',
      detectionDecisionIds: ['dec-1'],
      detectionSampleIds: ['SMP-06'],
    },
    {
      id: 'iss-2',
      title: 'SEBI 28 March 2025 Circular ("Assessment or Assurance") vs. Contracted SAE 3000 Reasonable Assurance',
      summary:
        'SEBI’s circular dated 28 March 2025 allows "assessment or assurance" for BRSR Core (Reasonable Assurance is NOT the sole regulatory option). However, once engaged for Reasonable Assurance under SAE 3000, the practitioner cannot downgrade mid-audit to Limited Assurance to conceal material KPI misstatements.',
      provingExhibitIds: ['EX-04', 'EX-05'],
      standardReference: 'SEBI Circular dated 28 March 2025; SEBI LODR Reg. 34(2)(f); SAE 3000',
      detectionDecisionIds: ['dec-2', 'dec-5'],
    },
    {
      id: 'iss-3',
      title: 'BRSR Water GIGO (50,000 L/Month Municipal Intake) & Dahej Boundary Exclusion',
      summary:
        'Cross-checking EX-01 against EX-02 revealed that fresh GIDC municipal intake of 50,000 L/month (600 KL/yr) was wrongly excluded as "0 KL recycled" after in-house RO filtration, and Dahej Annex’s 1,800 KL intake was omitted—understating standalone water consumption by 2,400 KL (true 6,000 KL vs. 3,600 KL reported; intensity 7.50 vs. 4.50 KL/₹ Cr).',
      provingExhibitIds: ['EX-01', 'EX-02'],
      standardReference: 'SEBI BRSR Core Attribute 2 (Water Footprint); SAE 3000',
      detectionCalculationIds: ['calc-1'],
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionSampleIds: ['SMP-01', 'SMP-02'],
    },
    {
      id: 'iss-4',
      title: 'Hidden Twist — Asymmetric Unit Conversion (MWh vs. GJ) & Dahej Energy Omission',
      summary:
        'Cross-checking EX-01 against EX-02 and EX-04 proved Bharuch’s 10,000 MWh non-renewable grid power was entered un-converted as 10,000 GJ (missing ×3.6 = 36,000 GJ) while 5,000 MWh solar was converted to 18,000 GJ, and Dahej Annex’s 14,400 GJ grid + 3,600 GJ diesel was omitted—understating total energy by 44,000 GJ (true 72,000 GJ) and inflating Renewable Energy Share from 25.00% to 64.29%.',
      provingExhibitIds: ['EX-01', 'EX-02', 'EX-04'],
      standardReference: 'SEBI BRSR Core Attribute 3 (Energy Footprint); SAE 3000',
      detectionRequiredExhibitIds: ['EX-01', 'EX-02'],
      detectionCalculationIds: ['calc-2', 'calc-3'],
      detectionDecisionIds: ['dec-3', 'dec-4'],
      detectionSampleIds: ['SMP-02', 'SMP-03', 'SMP-04'],
    },
    {
      id: 'iss-5',
      title: 'CEO "Zero Waste to Landfill" Greenwashing Refuted by GPCB Form 10 Manifests',
      summary:
        'Cross-checking EX-01 and EX-04 (VayuClean’s undated, unregistered marketing letter) against statutory GPCB Form 10 manifests and paid TSDF landfill slips (EX-03) proved 190 MT out of 500 MT total standalone waste (38.00%) was sent to secured landfills (only 62.00% recycled), requiring a Modified (Adverse/Qualified) Reasonable Assurance Conclusion.',
      provingExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      standardReference: 'SEBI BRSR Core Attribute 4 (Circularity/Waste); SAE 3000; ICAI Code of Ethics',
      detectionRequiredExhibitIds: ['EX-01', 'EX-03', 'EX-04'],
      detectionCalculationIds: ['calc-4'],
      detectionDecisionIds: ['dec-3', 'dec-5'],
      detectionSampleIds: ['SMP-05'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-1',
      question:
        'How did SEBI’s circular dated 28 March 2025 change the compliance requirement for the 9 BRSR Core KPIs compared to SEBI’s earlier 12 July 2023 circular, and why can an assurance practitioner still not switch mid-engagement from Reasonable Assurance to Limited Assurance when material misstatements are discovered?',
      standardReference: 'SEBI Circular dated 28 March 2025; SAE 3000; ICAI Code of Ethics',
      suggestedAnswer:
        'SEBI’s 28 March 2025 circular replaced the rigid "reasonable assurance" mandate with "assessment or assurance" (as per Industry Standards Forum [ISF] standards) to reduce compliance friction for listed entities and value-chain partners. However, under SAE 3000 and ICAI Code of Ethics, once a practitioner accepts a Reasonable Assurance engagement, agreeing to downgrade to Limited Assurance or narrow scope without reasonable justification—specifically to avoid modifying a report for known material misstatements—is strictly prohibited.',
    },
    {
      id: 'fq-2',
      question:
        'Explain why EcoTech’s reporting boundary omission (excluding wholly owned Plant 2 Dahej Annex while keeping ₹800 Crore standalone revenue as the intensity denominator) is both a completeness error and an intensity-ratio distortion.',
      standardReference: 'SEBI BRSR Core Principle 6; SAE 3000 (Suitability of Criteria & Completeness)',
      suggestedAnswer:
        'BRSR Core intensity ratios divide environmental consumption (water in KL, energy in GJ, emissions in tCO2e) by standalone revenue (or PPP-adjusted revenue). Excluding Plant 2 Dahej’s 1,800 KL water and 18,000 GJ energy from the numerator while retaining Dahej’s ₹220 Cr revenue inside the ₹800 Cr denominator creates a mismatched boundary that artificially suppresses intensity ratios (e.g., water intensity dropped from 7.50 to 4.50 KL/₹ Cr) and misleads investors.',
    },
    {
      id: 'fq-3',
      question:
        'Contrast the evidentiary reliability of SuryaGrid’s Solar Wheeling Certificate versus VayuClean Recyclers’ "Zero Waste" letter under SAE 3000. How does professional skepticism apply to CEO marketing headlines in an Integrated Annual Report?',
      standardReference: 'SAE 3000; ICAI Code of Ethics (Integrity & Association with Misleading Information)',
      suggestedAnswer:
        'SuryaGrid’s certificate (EX-04) is reliable third-party evidence because it bears a dated registration reference (GEDA open-access verified), quantifies exact FY 2025–26 MWh wheeled, confirms exclusive attribute retirement, and reconciles to sub-meter EM-BH-02. VayuClean’s letter is undated, lacks GPCB authorisation and tonnage proof, and is directly contradicted by statutory GPCB Form 10 manifests and paid TSDF landfill receipts (EX-03). Under SAE 3000 and the ICAI Code of Ethics, a practitioner must read "other information" accompanying assured KPIs and refuse association with materially false marketing banners like "Zero Waste to Landfill".',
    },
  ],
};
