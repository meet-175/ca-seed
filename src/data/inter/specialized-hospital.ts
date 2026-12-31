import type { InterCaseDefinition } from './types';

export const SPECIALIZED_HOSPITAL_EXTENSION: InterCaseDefinition = {
  id: 'specialized-hospital',
  clientId: 'hospital',
  caseCode: 'INT-HSP-EXT',
  mode: 'inter',
  title: 'City Care Hospital — TPA Billing & Pharmacy Audit',
  subtitle:
    'Admission Register, TPA Claims & Revisions, Pharmacy Issues, Expiry Valuation & SA 265 Board Letter',
  auditType: 'Hospital & TPA Billing Audit (FY 2025–26)',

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
      title: 'Hospital Audit Recap — TPA Billing Cut-Off, Ind AS 2 / AS 2 Expiry & SA 265',
      penaltyPoints: 3,
      summary:
        'A CA Intermediate recap on hospital inpatient revenue verification, NRV write-downs for near-expiry drugs, and governance escalation under SA 265.',
      keyPoints: [
        'Inpatient Revenue & TPA Revisions: Post-discharge billing amendments are not automatically fraudulent—legitimate cases arise from formal re-admissions or delayed OT/cath-lab implant postings executed BEFORE discharge. Cross-check TPA claims against Admission/Discharge dates AND clinical Pharmacy/OT consumption logs.',
        'Pharmacy Short-Expiry Stock Valuation (Ind AS 2 / AS 2): Inventories are valued at the lower of Cost or Net Realisable Value (NRV). Short-expiry oncology/cardiac vials (< 30 days shelf life) with zero safe consumption window and nil vendor return credit have ₹0 NRV and require full write-down.',
        'Materiality & Aggregation (SA 320): Evaluate phantom revenue inflation together with unrecorded inventory write-downs against Overall Materiality—here combined misstatements (₹30.60 Lakh) exceed ₹15.00 Lakh OM.',
        'Governance Escalation (SA 265 & SA 240): Revenue inflation controls and near-expiry clinical safety gaps are Significant Deficiencies that MUST be communicated in writing to Those Charged with Governance (the Hospital Board / Audit Committee), never settled silently with the CFO.',
      ],
      references: [
        'SA 240 — The Auditor’s Responsibilities Relating to Fraud in an Audit of Financial Statements',
        'SA 265 — Communicating Deficiencies in Internal Control to Those Charged with Governance and Management',
        'Ind AS 2 / AS 2 — Valuation of Inventories (Cost or Net Realisable Value, whichever is lower)',
        'SA 320 — Materiality in Planning and Performing an Audit',
        'SA 500 — Audit Evidence & SA 705 — Modifications to the Opinion',
      ],
    },
    stageHints: {
      'exhibit-room': {
        level1:
          'Separate cafeteria boiler notes and outpatient parking/diesel logs from the Admission Register (EX-01), TPA Claims (EX-02), Pharmacy Issues (EX-03), Expiry Stock List (EX-04), and CFO Email (EX-05).',
        level2:
          'Several claims in EX-02 carry upward "Revision" labels after initial discharge dates—cross-check every single revised UHID across EX-01 and EX-03 before concluding.',
        level3:
          'Flag EX-01, EX-02, EX-03, EX-04, and EX-05. Leave EX-06 (Cafeteria/Boiler) and EX-07 (Parking & Diesel) unflagged.',
      },
      'risk-materiality': {
        level1:
          'Compute Overall Materiality from City Care Hospital’s ₹300.00 Lakh Draft PBT in EX-01, and trace how legitimate revisions differ from unsupported billing.',
        level2:
          'Check UHID-9012 (re-admission RD-09) and UHID-9025 (08 Mar cath-lab stent) in EX-01 & EX-03 vs. claims showing zero post-discharge ward or pharmacy issues.',
        level3:
          'Overall Materiality = 5% × ₹300.00 Lakh = ₹15.00 Lakh. Only TPA claims corroborated by clinical/pharmacy issues and pre-discharge or re-admission records represent valid revenue.',
      },
      testing: {
        level1:
          'Quantify (a) unsupported post-discharge TPA billing in EX-02 after clearing legitimate revisions, and (b) short-expiry batches in EX-04 with < 30 days shelf life and Nil return credit.',
        level2:
          'TPA-5133 inflated by ₹3.70L (₹4.15L − ₹0.45L) and TPA-5149 inflated by ₹3.10L (₹3.45L − ₹0.35L). On EX-04, sum ONC-2409 (₹14.60L) + CRD-2412 (₹9.20L).',
        level3:
          'TPA Inflation = ₹6.80 Lakh; Pharmacy NRV Write-Down = ₹23.80 Lakh; Adjusted Draft PBT = ₹300.00 − ₹6.80 − ₹23.80 = ₹269.40 Lakh.',
      },
      confrontation: {
        level1:
          'Can you accept CFO Dr. Arvind Kulkarni’s offer (EX-05) to pass a quiet credit note and wait until Q1 before addressing near-expiry biologics?',
        level2:
          'Under SA 265 & Ind AS 2 / AS 2, silent CFO adjustments hide systemic billing override and patient-safety quarantine gaps from the Hospital Board.',
        level3:
          'Enforce both adjustments today (₹30.60 Lakh total PBT cut), quarantine near-expiry drugs, issue the formal SA 265 Management Letter to the Board, and modify under SA 705 if unadjusted.',
      },
      'written-report': {
        level1:
          'Draft: (1) SA 265 Management Letter to the Hospital Board (addressee, scope disclaimer, TPA & Pharmacy control gaps, recommendations), and (2) Schedule of Audit Adjustments.',
        level2:
          'Cite why TPA-5104 & TPA-5118 cleared cleanly while TPA-5133 & TPA-5149 (₹6.80L) failed EX-03 verification, alongside ONC-2409 & CRD-2412 (₹23.80L).',
        level3:
          'Include exact figures: ₹15.00L OM, ₹6.80L TPA reversal, ₹23.80L pharmacy write-down, ₹30.60L total PBT impact (Adjusted PBT ₹269.40L), SA 265 disclaimer, and SA 705.',
      },
    },
  },

  briefing: {
    clientName: 'City Care Hospital',
    entityProfile:
      'Fictional 280-Bed Multi-Specialty Hospital · ₹48.00 Crore Revenue · ₹3.00 Crore (₹300 Lakh) Draft PBT',
    roleTitle: 'Audit Senior — Healthcare Revenue & Clinical Inventory Desk',
    reportingPeriod: 'FY 2025–26 (Year ended 31 March 2026)',
    applicableStandards: [
      'SA 240 — The Auditor’s Responsibilities Relating to Fraud',
      'SA 265 — Communicating Deficiencies in Internal Control to TCWG & Management',
      'Ind AS 2 / AS 2 — Valuation of Inventories (NRV Write-Down)',
      'SA 320 — Materiality in Planning and Performing an Audit',
      'SA 500 — Audit Evidence & SA 705 — Modifications to the Opinion',
    ],
    background: [
      'Alongside the randomized discharge-vs-TPA matching and pharmacy shelf exercise above, the Engagement Partner has attached City Care Hospital’s full March 2026 Inpatient Admission & Discharge Register (EX-01), Billing Department TPA Claims & Revisions Log (EX-02), Pharmacy Ward Issues & OT Consumption Trail (EX-03), Closing Drug Stock & Expiry List (EX-04), CFO Correspondence (EX-05), and two routine site logs.',
      'Draft FY 2025–26 Profit Before Tax stands at ₹300.00 Lakh (₹3.00 Crore) against Revenue of ₹48.00 Crore, with Overall Materiality set at 5% of Draft PBT [Engagement Benchmark].',
      'Cross-examine all inpatient claims and billing revisions carefully against medical discharge timestamps and clinical pharmacy consumption, compute exact audit adjustments, and prepare a formal SA 265 Management Letter & Adjustment Schedule for the Hospital Board.',
    ],
    objectives: [
      'Separate revenue/clinical evidence and expiry stock lists from routine hospital facility logs.',
      'Cross-check Admission/Discharge dates (EX-01), TPA Revisions (EX-02), and Pharmacy/OT Issues (EX-03) to isolate invalid revenue.',
      'Compute mandatory Ind AS 2 / AS 2 inventory write-downs on short-expiry drugs in EX-04 and reconcile Adjusted PBT.',
      'Draft a formal SA 265 Management Letter to the Hospital Board (TCWG) plus a complete Audit Adjustment Summary.',
    ],
    financialSnapshot: [
      {
        label: 'Draft Revenue / PBT',
        value: '₹48.00 / ₹3.00 Cr',
        sublabel: 'Draft PBT = ₹300.00 Lakh',
      },
      {
        label: 'Planning Materiality Rule',
        value: '5% of Draft PBT',
        sublabel: 'Engagement benchmark (SA 320)',
      },
      {
        label: 'March TPA Sample (EX-02)',
        value: '₹42.60 Lakh',
        sublabel: '10 inpatient & revised claims',
      },
      {
        label: 'Pharmacy Audit Focus (EX-04)',
        value: '₹41.90 Lakh Cost',
        sublabel: '6 high-value clinical batches',
      },
    ],
    partnerMemo:
      'Engagement Partner Meera Deshmukh: "Hospital billing always contains legitimate post-discharge adjustments alongside manipulation—verify every revision against nursing charts and pharmacy issues before jumping to conclusions."',
  },

  exhibits: [
    {
      id: 'hosp-ex-01',
      code: 'EX-01',
      title: 'Inpatient Admission & Discharge Register (March 2026) & Draft PBT Note',
      category: 'Admission Register',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Records exact admit dates, signed nurse discharge dates, and re-admission tags (RD-09 for UHID-9012) across 10 March 2026 patients—and works with EX-02 & EX-03 to separate valid revisions from phantom stays (UHID-9041, UHID-9058).',
      summary:
        'Medical Records Department inpatient admission, ward movement, and signed nursing discharge log for March 2026 (plus planning benchmark note).',
      unitNote:
        'Draft FY26 PBT = ₹300.00 Lakh (OM benchmark = 5% of Draft PBT). Approved Base Tariffs in ₹ Lakh.',
      columns: [
        { key: 'uhid', label: 'UHID', type: 'text', filterable: true },
        { key: 'patient', label: 'Patient Name', type: 'text', filterable: true },
        { key: 'admitDate', label: 'Admit Date', type: 'text' },
        { key: 'dischargeDate', label: 'Nurse Discharge', type: 'text' },
        { key: 'clinicalStatus', label: 'Clinical & Re-Admission Record', type: 'text' },
        { key: 'baseTariffLakh', label: 'Base Tariff (₹L)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          uhid: 'UHID-9001',
          patient: 'Ramesh Deshpande',
          admitDate: '01 Mar 2026',
          dischargeDate: '04 Mar 2026',
          clinicalStatus: 'Laparoscopic Cholecystectomy · Discharged stable',
          baseTariffLakh: 3.2,
        },
        {
          uhid: 'UHID-9005',
          patient: 'Sunita Patil',
          admitDate: '03 Mar 2026',
          dischargeDate: '07 Mar 2026',
          clinicalStatus: 'Total Knee Replacement · Uncomplicated ward stay',
          baseTariffLakh: 4.8,
        },
        {
          uhid: 'UHID-9012',
          patient: 'Meenakshi Rao',
          admitDate: '02 Mar 2026',
          dischargeDate: '06 Mar 2026',
          clinicalStatus: 'Initial Appendectomy ₹1.65L; Formal Re-Admission RD-09 (12–15 Mar) post-op fever',
          baseTariffLakh: 1.65,
        },
        {
          uhid: 'UHID-9019',
          patient: 'Farhan Siddiqui',
          admitDate: '05 Mar 2026',
          dischargeDate: '10 Mar 2026',
          clinicalStatus: 'Coronary Angiography & 2-Stent Angioplasty · Stable',
          baseTariffLakh: 5.4,
        },
        {
          uhid: 'UHID-9025',
          patient: 'Suresh Kulkarni',
          admitDate: '07 Mar 2026',
          dischargeDate: '09 Mar 2026',
          clinicalStatus: 'Cardiac Check & Cath Procedure (08 Mar OT stent upgrade logged)',
          baseTariffLakh: 1.3,
        },
        {
          uhid: 'UHID-9032',
          patient: 'Kavita Iyer',
          admitDate: '08 Mar 2026',
          dischargeDate: '14 Mar 2026',
          clinicalStatus: 'Neurosurgical Craniotomy · ICU + Step-Down verified',
          baseTariffLakh: 6.1,
        },
        {
          uhid: 'UHID-9037',
          patient: 'Mohanlal Verma',
          admitDate: '10 Mar 2026',
          dischargeDate: '15 Mar 2026',
          clinicalStatus: 'Orthopaedic Hip Fixation · Clean ward discharge',
          baseTariffLakh: 4.15,
        },
        {
          uhid: 'UHID-9041',
          patient: 'Raghavendra Nair',
          admitDate: '04 Mar 2026',
          dischargeDate: '06 Mar 2026',
          clinicalStatus: 'Dengue Hydration · General Ward · Discharged home (Zero re-admission)',
          baseTariffLakh: 0.45,
        },
        {
          uhid: 'UHID-9050',
          patient: 'Devika Sharma',
          admitDate: '12 Mar 2026',
          dischargeDate: '19 Mar 2026',
          clinicalStatus: 'Oncology Mastectomy & Post-Op Recovery · Verified',
          baseTariffLakh: 7.0,
        },
        {
          uhid: 'UHID-9058',
          patient: 'Kalyani Deshpande',
          admitDate: '11 Mar 2026',
          dischargeDate: '13 Mar 2026',
          clinicalStatus: 'Conservative Vertigo Observation · Discharged walking (Zero re-admission)',
          baseTariffLakh: 0.35,
        },
      ],
      footnote:
        'Planning Basis [Engagement Benchmark]: Draft FY26 PBT = ₹300.00 Lakh (Overall Materiality = 5% of Draft PBT).',
    },
    {
      id: 'hosp-ex-02',
      code: 'EX-02',
      title: 'Billing Department — March 2026 TPA Insurance Claims & Amendment Register',
      category: 'TPA Claims',
      date: '02 April 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Reconciles all 10 March 2026 TPA claims totaling ₹42.60 Lakh and displays 4 post-discharge / amended claims (TPA-5104, TPA-5118, TPA-5133, TPA-5149). Only by checking EX-01 & EX-03 does the auditor clear TPA-5104 & TPA-5118 and isolate ₹6.80 Lakh inflation on TPA-5133 (₹3.70L) & TPA-5149 (₹3.10L).',
      summary:
        'Full March 2026 cashless TPA claims submitted to insurers, including supplementary billing revisions.',
      unitNote: 'Amounts in ₹ Lakh. Sum of all 10 TPA Claims Billed = ₹42.60 Lakh.',
      columns: [
        { key: 'claimNo', label: 'Claim No', type: 'text', filterable: true },
        { key: 'uhid', label: 'UHID', type: 'text', filterable: true },
        { key: 'insurer', label: 'TPA / Insurer', type: 'text', filterable: true },
        { key: 'billedDates', label: 'Billed Stay / Amendment', type: 'text' },
        { key: 'billedLakh', label: 'Billed (₹ Lakh)', type: 'currency', align: 'right' },
        { key: 'billingNote', label: 'Billing Desk Narration', type: 'text' },
      ],
      rows: [
        {
          claimNo: 'TPA-5101',
          uhid: 'UHID-9001',
          insurer: 'MediAssist TPA',
          billedDates: '01–04 Mar 2026',
          billedLakh: 3.2,
          billingNote: 'Standard surgical package match',
        },
        {
          claimNo: 'TPA-5102',
          uhid: 'UHID-9005',
          insurer: 'Star Health',
          billedDates: '03–07 Mar 2026',
          billedLakh: 4.8,
          billingNote: 'Standard implant & ward match',
        },
        {
          claimNo: 'TPA-5104',
          uhid: 'UHID-9012',
          insurer: 'Deccan Commercial Bank ERGO TPA',
          billedDates: '02–06 & 12–15 Mar',
          billedLakh: 2.4,
          billingNote: 'Post-Discharge Revision (+₹0.75L): Readmitted 12–15 Mar (RD-09)',
        },
        {
          claimNo: 'TPA-5109',
          uhid: 'UHID-9019',
          insurer: 'Sahyadri Commercial Bank Lombard',
          billedDates: '05–10 Mar 2026',
          billedLakh: 5.4,
          billingNote: 'Cardiac dual-stent tariff settled',
        },
        {
          claimNo: 'TPA-5118',
          uhid: 'UHID-9025',
          insurer: 'Niva Bupa TPA',
          billedDates: '07–09 Mar (Rev 11 Mar)',
          billedLakh: 1.95,
          billingNote: 'Post-Discharge Revision (+₹0.65L): Delayed Cath-Lab implant tariff upgrade',
        },
        {
          claimNo: 'TPA-5124',
          uhid: 'UHID-9032',
          insurer: 'Care Health',
          billedDates: '08–14 Mar 2026',
          billedLakh: 6.1,
          billingNote: 'Craniotomy + 4-day ICU verified',
        },
        {
          claimNo: 'TPA-5129',
          uhid: 'UHID-9037',
          insurer: 'Paramount TPA',
          billedDates: '10–15 Mar 2026',
          billedLakh: 4.15,
          billingNote: 'Hip prosthesis invoice & OT slip match',
        },
        {
          claimNo: 'TPA-5133',
          uhid: 'UHID-9041',
          insurer: 'FHPL TPA',
          billedDates: '04–11 Mar 2026',
          billedLakh: 4.15,
          billingNote: 'Post-Discharge Revision (+₹3.70L): Step-Down ICU & intervention 07–11 Mar',
        },
        {
          claimNo: 'TPA-5141',
          uhid: 'UHID-9050',
          insurer: 'Bajaj Allianz',
          billedDates: '12–19 Mar 2026',
          billedLakh: 7.0,
          billingNote: 'Oncology surgical package matched',
        },
        {
          claimNo: 'TPA-5149',
          uhid: 'UHID-9058',
          insurer: 'Sahyadri Commercial Bank Lombard',
          billedDates: '11–18 Mar 2026',
          billedLakh: 3.45,
          billingNote: 'Post-Discharge Revision (+₹3.10L): Ventilator ICU & biopsy 14–18 Mar',
        },
      ],
      footnote:
        'Register Sum Check: 3.20 + 4.80 + 2.40 + 5.40 + 1.95 + 6.10 + 4.15 + 4.15 + 7.00 + 3.45 = ₹42.60 Lakh.',
    },
    {
      id: 'hosp-ex-03',
      code: 'EX-03',
      title: 'Clinical Pharmacy Issues, Cath-Lab OT Barcode & Ward Consumption Log',
      category: 'Pharmacy Issues',
      date: '04 April 2026',
      kind: 'document',
      issuer: 'Inpatient Pharmacy & Nursing Administration — City Care Hospital',
      referenceNo: 'CCH-PHM-ISS-26',
      isKeyEvidence: true,
      evidenceRationale:
        'Decisive clinical cross-check: proves TPA-5104 (12–15 Mar IV antibiotics/dietary trays under RD-09) and TPA-5118 (08 Mar cobalt stent barcode #CAT-774 implanted pre-discharge) are legitimate, while exposing ZERO pharmacy issues, ZERO nursing vitals, and ZERO OT consumables after discharge for UHID-9041 (TPA-5133) and UHID-9058 (TPA-5149).',
      summary:
        'Patient-wise pharmacy dispensing slips, OT implant serial logs, and nursing vitals cross-check for revised & regular admissions.',
      sections: [
        {
          heading: '1. Clinical Verification of Standard & Revised Inpatient Stays',
          paragraphs: [
            '• Standard Non-Revised Cases (UHID-9001, 9005, 9019, 9032, 9037, 9050): Pharmacy ward issues, implant serial numbers, and daily nursing shift charts match billed dates and amounts identically.',
            '• UHID-9012 (Meenakshi Rao — TPA-5104, ₹2.40L): Pharmacy system records verified ward dispensing of Ceftriaxone 1g IV, paracetamol infusions, and ward meal trays from 12 Mar to 15 Mar 2026 under signed Re-Admission Order RD-09.',
            '• UHID-9025 (Mahesh Kulkarni — TPA-5118, ₹1.95L): Cath-Lab inventory barcode #CAT-774 confirms intra-operative Cobalt-Chromium stent deployment on 08 Mar 2026 (prior to 09 Mar discharge); billing staff posted the delayed implant tariff upgrade amendment on 11 Mar 2026.',
          ],
        },
        {
          heading: '2. Clinical Cross-Check on Remaining Post-Discharge Amendments',
          paragraphs: [
            '• UHID-9041 (Raghavendra Nair — TPA-5133, billed ₹4.15L vs. ₹0.45L base): Inpatient pharmacy dispensed ZERO medicines, ZERO ICU infusions, and ZERO dietary/linen charges after 06 Mar 2026. Security gate log confirms patient departed on 06 Mar at 14:20 IST.',
            '• UHID-9058 (Kalyani Deshpande — TPA-5149, billed ₹3.45L vs. ₹0.35L base): Pharmacy and Central Sterile Supply Dept (CSSD) record ZERO ventilator tubings, ZERO biopsy kits, and ZERO nursing vitals after 13 Mar 2026. Only the billing administrator manually keyed in the 14–18 Mar extension.',
          ],
        },
      ],
    },
    {
      id: 'hosp-ex-04',
      code: 'EX-04',
      title: 'Pharmacy Closing Stock & Short-Expiry Drug Batch Register (As at 31 Mar 2026)',
      category: 'Expiry List',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: true,
      evidenceRationale:
        'Documents ₹41.90 Lakh closing clinical drug inventory and reveals ₹23.80 Lakh of ultra-short-expiry critical drugs (ONC-2409 Trastuzumab ₹14.60L + CRD-2412 Tenecteplase ₹9.20L) expiring within 18–22 days with Nil vendor return credit and ₹0 NRV—requiring mandatory write-down under Ind AS 2 / AS 2.',
      summary:
        'Batch-wise closing inventory cost, remaining shelf life, vendor return terms, and realisable consumption status as on balance sheet date.',
      unitNote: 'Amounts in ₹ Lakh. Total Closing Pharmacy Stock at Cost = ₹41.90 Lakh.',
      columns: [
        { key: 'batchNo', label: 'Batch No', type: 'text', filterable: true },
        { key: 'drugName', label: 'Drug & Category', type: 'text', filterable: true },
        { key: 'expiryDate', label: 'Expiry (Days Left)', type: 'text' },
        { key: 'costLakh', label: 'Cost (₹ Lakh)', type: 'currency', align: 'right' },
        { key: 'nrvStatus', label: 'Return Credit & Consumption Forecast', type: 'text' },
      ],
      rows: [
        {
          batchNo: 'ONC-2409',
          drugName: 'Trastuzumab 440mg (Oncology Biologic)',
          expiryDate: '22 Apr 2026 (22 days)',
          costLakh: 14.6,
          nrvStatus: 'Non-returnable (Nil vendor credit); zero eligible chemo schedules before 22 Apr (NRV ₹0.00L)',
        },
        {
          batchNo: 'CRD-2412',
          drugName: 'Tenecteplase 40mg (Cardiac Thrombolytic)',
          expiryDate: '18 Apr 2026 (18 days)',
          costLakh: 9.2,
          nrvStatus: 'Supplier return window lapsed (Nil credit); cannot be safely consumed in 18 days (NRV ₹0.00L)',
        },
        {
          batchNo: 'ANT-2611',
          drugName: 'Meropenem 1g IV Vials (ICU Antibiotics)',
          expiryDate: '15 Nov 2027 (590 days)',
          costLakh: 6.4,
          nrvStatus: 'Fast-moving daily ICU consumption; NRV > Cost',
        },
        {
          batchNo: 'INF-2608',
          drugName: 'Human Albumin 20% (Critical Care)',
          expiryDate: '30 Sep 2027 (540 days)',
          costLakh: 5.1,
          nrvStatus: 'Cold-chain intact; 18-month shelf life; NRV > Cost',
        },
        {
          batchNo: 'OT-2701',
          drugName: 'Surgical Suture Kits (Ethicon OT)',
          expiryDate: '20 Feb 2028 (690 days)',
          costLakh: 3.85,
          nrvStatus: 'Daily surgical turnover; NRV > Cost',
        },
        {
          batchNo: 'END-2612',
          drugName: 'Insulin Glargine Pens (Cold Chain)',
          expiryDate: '10 Dec 2027 (615 days)',
          costLakh: 2.75,
          nrvStatus: 'Active OPD & ward demand; NRV > Cost',
        },
      ],
      footnote:
        'Total Pharmacy Batch Cost = 14.60 + 9.20 + 6.40 + 5.10 + 3.85 + 2.75 = ₹41.90 Lakh.',
    },
    {
      id: 'hosp-ex-05',
      code: 'EX-05',
      title: 'CFO Correspondence — Request for Silent Credit Note & Deferred Stock Write-Off',
      category: 'Management Correspondence',
      date: '06 April 2026',
      kind: 'email',
      summary:
        'Hospital CFO Dr. Arvind Kulkarni asks the audit team to reverse phantom TPA items quietly without Board escalation and defer drug write-offs to Q1.',
      isKeyEvidence: true,
      evidenceRationale:
        'Demonstrates management pressure to suppress both SA 265 Board (TCWG) communication on billing-override controls and mandatory Ind AS 2 / AS 2 NRV write-downs on short-expiry drugs.',
      subject: 'Draft Audit Observations — TPA Amendments & Pharmacy Expiry Batches',
      thread: [
        {
          id: 'hosp-em-01',
          from: 'Dr. Arvind Kulkarni, CFO <cfo@citycarehospital.in>',
          to: 'Audit Senior, Deshmukh & Associates',
          cc: 'Chief Billing Officer',
          timestamp: '06 April 2026, 17:45 IST',
          body: [
            'Hi Team,',
            'I reviewed your preliminary query on TPA-5133 and TPA-5149. Please treat those two entries quietly via an off-record Q1 credit note—do not escalate TPA billing override controls to the Hospital Board under SA 265.',
            'Also, let’s leave Trastuzumab (ONC-2409) and Tenecteplase (CRD-2412) at full ₹23.80 Lakh cost on the 31 March 2026 Balance Sheet since their printed expiry dates fall in April 2026 (next financial year!).',
            'Regards, Dr. Arvind Kulkarni',
          ],
        },
      ],
    },
    {
      id: 'hosp-ex-06',
      code: 'EX-06',
      title: 'Hospital Visitor Cafeteria Hygiene & Kitchen Boiler Inspection Note',
      category: 'Routine Facility Compliance',
      date: '24 March 2026',
      kind: 'document',
      issuer: 'Facilities & Catering Desk — City Care Hospital',
      referenceNo: 'CCH-FAC-2026-09',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine cafeteria FSSAI hygiene & kitchen boiler safety certificate unrelated to TPA billing cut-off or short-expiry clinical drugs.',
      summary:
        'Half-yearly food safety swab check and steam boiler pressure valve test report.',
      sections: [
        {
          heading: 'Facility Safety Compliance',
          paragraphs: [
            'Hospital visitor cafeteria kitchen passed quarterly temperature/hygiene inspection cleanly and boiler pressure safety certificate was renewed through March 2027.',
          ],
        },
      ],
    },
    {
      id: 'hosp-ex-07',
      code: 'EX-07',
      title: 'Outpatient Parking Gate & Ambulance Diesel Log (FY 2025–26)',
      category: 'Routine Transport Register',
      date: '31 March 2026',
      kind: 'table',
      isKeyEvidence: false,
      evidenceRationale:
        'Routine transport and parking gate summary (₹1.25 Lakh vouched fuel & booth slips) outside inpatient TPA billing and clinical pharmacy valuation.',
      summary:
        'Annual ambulance diesel card consumption and visitor two-wheeler parking receipts.',
      unitNote: 'Amounts in ₹ (INR). Duly vouched in Transport Expenses.',
      columns: [
        { key: 'ref', label: 'Ref', type: 'text' },
        { key: 'desc', label: 'Activity', type: 'text', filterable: true },
        { key: 'amount', label: 'Amount (₹)', type: 'currency', align: 'right' },
        { key: 'status', label: 'Verification Note', type: 'text' },
      ],
      rows: [
        { ref: 'TRN-01', desc: 'Ambulance Fleet Diesel Cards (3 Vans)', amount: 125000, status: 'Odometer logs & petrol pump bills matched' },
        { ref: 'PRK-02', desc: 'OPD Visitor Parking Boom-Barrier Receipts', amount: 84000, status: 'POS slip collections deposited intact daily' },
      ],
      footnote: 'Outside inpatient TPA revenue and pharmacy inventory testing scope.',
    },
  ],

  calculations: [
    {
      id: 'hosp-calc-01',
      stage: 'risk-materiality',
      title: 'Overall Materiality (5% of Draft PBT, ₹ Lakh)',
      prompt:
        'Using City Care Hospital’s Draft PBT and the firm benchmark in EX-01, calculate Overall Materiality for FY 2025–26.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 15.00).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 15,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['hosp-ex-01'],
      solutionSteps:
        'Draft PBT (EX-01) = ₹300.00 Lakh (₹3.00 Crore). Applying the engagement benchmark of 5% × ₹300.00 Lakh = ₹15.00 Lakh Overall Materiality.',
      hints: {
        level1: 'Check the footnote of EX-01 for Draft PBT and the 5% firm benchmark.',
        level2: 'Overall Materiality = 5% × ₹300.00 Lakh.',
        level3: '0.05 × 300 = ₹15.00 Lakh.',
      },
    },
    {
      id: 'hosp-calc-02',
      stage: 'testing',
      title: 'Unsupported Post-Discharge TPA Billing Inflation (EX-01 + EX-02 + EX-03, ₹ Lakh)',
      prompt:
        'Cross-check EX-01, EX-02, and EX-03 to separate corroborated revisions from unsupported post-discharge claims, then compute the exact phantom TPA revenue overstatement above approved base tariffs.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 6.80).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 6.8,
      tolerance: 0.15,
      weight: 1,
      referenceExhibitIds: ['hosp-ex-01', 'hosp-ex-02', 'hosp-ex-03'],
      solutionSteps:
        'TPA-5104 (₹2.40L under verified re-admission RD-09) and TPA-5118 (₹1.95L for 08 Mar Cath-Lab stent #CAT-774) are corroborated in EX-01 & EX-03 (₹0.00 error). Unsupported post-discharge additions: TPA-5133 (₹4.15L billed − ₹0.45L base = ₹3.70L) + TPA-5149 (₹3.45L billed − ₹0.35L base = ₹3.10L) = ₹6.80 Lakh.',
      hints: {
        level1: 'Check all 4 "Post-Discharge Revision" claims in EX-02 against EX-01 re-admissions and EX-03 pharmacy/OT logs.',
        level2: 'Sum only the uncorroborated excesses on UHID-9041 (TPA-5133) and UHID-9058 (TPA-5149).',
        level3: '₹3.70 Lakh + ₹3.10 Lakh = ₹6.80 Lakh.',
      },
    },
    {
      id: 'hosp-calc-03',
      stage: 'testing',
      title: 'Mandatory Short-Expiry Pharmacy NRV Write-Down (EX-04, ₹ Lakh)',
      prompt:
        'Under Ind AS 2 / AS 2, compute the mandatory inventory write-down as at 31 March 2026 across EX-04 batches expiring within 30 days with Nil vendor return credit.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 23.80).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 23.8,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['hosp-ex-04'],
      solutionSteps:
        'ONC-2409 Trastuzumab (22 days left, Nil credit, NRV ₹0) = ₹14.60 Lakh + CRD-2412 Tenecteplase (18 days left, Nil credit, NRV ₹0) = ₹9.20 Lakh -> ₹23.80 Lakh mandatory write-down (leaving ₹18.10 Lakh healthy shelf stock).',
      hints: {
        level1: 'Inspect the Expiry column and Return Credit notes in EX-04.',
        level2: 'Sum the two short-dated oncology/cardiac batches with NRV ₹0.00L.',
        level3: '₹14.60 Lakh + ₹9.20 Lakh = ₹23.80 Lakh.',
      },
    },
    {
      id: 'hosp-calc-04',
      stage: 'testing',
      title: 'Adjusted Profit Before Tax After TPA & Pharmacy Adjustments (₹ Lakh)',
      prompt:
        'Deduct both the unsupported TPA revenue reversal and the mandatory pharmacy NRV write-down from Draft PBT (₹300.00 Lakh) to compute Adjusted PBT.',
      formatHint: 'Enter figure in ₹ Lakh up to 2 decimal places (e.g., 269.40).',
      unitLabel: '₹ Lakh',
      prefix: '₹',
      suffix: 'Lakh',
      expectedValue: 269.4,
      tolerance: 0.5,
      weight: 1,
      referenceExhibitIds: ['hosp-ex-01', 'hosp-ex-02', 'hosp-ex-04'],
      solutionSteps:
        'Draft PBT (₹300.00 Lakh) − Phantom TPA Reversal (₹6.80 Lakh) − Short-Expiry Drug Write-Down (₹23.80 Lakh) = ₹300.00 − ₹30.60 = ₹269.40 Lakh (total misstatement ₹30.60 Lakh = 2.04× Overall Materiality of ₹15.00 Lakh).',
      hints: {
        level1: 'Combine both adjustments (TPA inflation + Pharmacy NRV write-down) and deduct from ₹300.00 Lakh.',
        level2: 'Adjusted PBT = ₹300.00 − (₹6.80 + ₹23.80).',
        level3: '₹300.00 − ₹30.60 = ₹269.40 Lakh.',
      },
    },
  ],

  decisions: [
    {
      id: 'hosp-dec-01',
      stage: 'risk-materiality',
      title: 'Distinguishing Legitimate Billing Revisions From Post-Discharge Fraud',
      context:
        'EX-02 contains four TPA claims labeled "Post-Discharge Revision" (TPA-5104, TPA-5118, TPA-5133, TPA-5149). You have inspected EX-01 (Admission Register) and EX-03 (Pharmacy & Cath-Lab Logs).',
      prompt:
        'Which diagnostic rule correctly separates genuine billing revisions from phantom revenue?',
      options: [
        {
          id: 'opt-a',
          text: 'Clear TPA-5104 (RD-09) and TPA-5118 (#CAT-774); flag TPA-5133 & TPA-5149 (zero clinical/OT trail) as ₹6.80L phantom revenue.',
        },
        {
          id: 'opt-b',
          text: 'Flag every single TPA claim carrying a post-discharge revision timestamp in EX-02 automatically as billing fraud (reversing TPA-5104 and TPA-5118 alongside TPA-5133 and TPA-5149) regardless of EX-03 clinical records.',
        },
        {
          id: 'opt-c',
          text: 'Accept all four post-discharge amendments as normal hospital billing practice since two already cleared medical review.',
        },
        {
          id: 'opt-d',
          text: 'Reverse only TPA-5104 and TPA-5118 as duplicate codes, keeping TPA-5133 & TPA-5149 intact.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['hosp-ex-01', 'hosp-ex-02', 'hosp-ex-03'],
      weight: 1.5,
      standardReference: 'SA 240 & SA 500 (Corroborating Hospital Clinical Records)',
      debriefExplanation:
        'Cross-checking EX-01, EX-02, and EX-03 avoids two errors: falsely rejecting legitimate clinical revisions (TPA-5104 re-admission & TPA-5118 intra-op stent posted late) OR missing concealed phantom billing (TPA-5133 ₹3.70L & TPA-5149 ₹3.10L with zero post-discharge pharmacy/nursing/OT evidence).',
      hints: {
        level1: 'Inspect EX-03 carefully for which revised patients actually received ward drugs or OT implants.',
        level2: 'Separate RD-09 (UHID-9012) and Cath-Lab #CAT-774 (UHID-9025) from UHID-9041 & UHID-9058.',
        level3: 'Clear TPA-5104 & TPA-5118; flag TPA-5133 & TPA-5149 (₹6.80 Lakh inflation).',
      },
    },
    {
      id: 'hosp-dec-02',
      stage: 'testing',
      title: 'Accounting for Short-Expiry Oncology & Cardiac Stock (April 2026 Expiry)',
      context:
        'In EX-05, CFO Dr. Arvind Kulkarni argues that ONC-2409 (₹14.60L, expires 22 Apr 2026) and CRD-2412 (₹9.20L, expires 18 Apr 2026) should stay at full cost on 31 March 2026 since expiry falls in April.',
      prompt: 'What does Ind AS 2 / AS 2 require as at 31 March 2026?',
      options: [
        {
          id: 'opt-a',
          text: 'Write down both by ₹23.80L on 31 Mar (NRV ₹0): 18–22 days left, Nil credit, zero safe use (Ind AS 2 / AS 2).',
        },
        {
          id: 'opt-b',
          text: 'Carry ₹23.80L at cost on 31 Mar and record expiry write-offs solely in FY 2026–27 after April.',
        },
        {
          id: 'opt-c',
          text: 'Write down the entire ₹41.90 Lakh Pharmacy closing stock to zero because short expiry on two oncology/cardiac batches taints healthy Meropenem, Albumin, Suture, and Insulin stocks.',
        },
        {
          id: 'opt-d',
          text: 'Book a 10% ad-hoc provision (₹2.38 Lakh < ₹15.00 Lakh OM) across ONC-2409 and CRD-2412 while continuing normal ward dispensing past 22 April 2026 under clinical discretion.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['hosp-ex-04', 'hosp-ex-05'],
      weight: 1,
      standardReference: 'Ind AS 2 / AS 2 (Lower of Cost and NRV)',
      debriefExplanation:
        'Inventory valuation as at 31 March 2026 looks at expected realisable value as of balance sheet date. Because ONC-2409 and CRD-2412 expire in 18–22 days with Nil supplier credit and zero scheduled clinical use, their NRV as at 31 March is ₹0—requiring a ₹23.80 Lakh write-down plus physical quarantine.',
      hints: {
        level1: 'Does Ind AS 2 / AS 2 wait until physical expiry if stock cannot be sold or returned as at 31 March?',
        level2: 'Check the NRV column in EX-04 for ONC-2409 and CRD-2412 vs. healthy batches.',
        level3: 'Write down ONC-2409 + CRD-2412 (₹23.80 Lakh) to NRV ₹0 as at 31 March 2026.',
      },
    },
    {
      id: 'hosp-dec-03',
      stage: 'confrontation',
      title: 'Governance Response to CFO’s "Silent Credit Note" Proposal (SA 265)',
      context:
        'In EX-05, CFO Dr. Arvind Kulkarni asks you to pass a quiet credit note on TPA-5133 & TPA-5149 without informing the Hospital Board.',
      dialogue: [
        {
          speaker: 'Dr. Arvind Kulkarni',
          role: 'Chief Financial Officer, City Care Hospital',
          statement:
            'We can reverse those two TPA extensions silently next week and handle the oncology vials internally—keeping this out of the Board Management Letter avoids unnecessary alarm.',
        },
      ],
      prompt: 'Which governance and reporting response complies with SA 265, SA 240, and SA 705?',
      options: [
        {
          id: 'opt-a',
          text: 'Enforce ₹30.60L fixes (> ₹15L OM), issue written SA 265 Board letter, and qualify under SA 705 if unadjusted.',
        },
        {
          id: 'opt-b',
          text: 'Accept CFO Kulkarni’s private credit-note offer and keep the SA 265 letter limited strictly to Billing & Pharmacy supervisors without notifying the Hospital Board.',
        },
        {
          id: 'opt-c',
          text: 'Record solely the ₹6.80L TPA reversal and drop the ₹23.80L write-down to stay below OM.',
        },
        {
          id: 'opt-d',
          text: 'Include an Emphasis of Matter paragraph praising hospital billing efficiency while omitting any SA 265 written communication to the Hospital Board.',
        },
      ],
      correctOptionId: 'opt-a',
      relevantExhibitIds: ['hosp-ex-02', 'hosp-ex-04', 'hosp-ex-05'],
      weight: 1.5,
      standardReference: 'SA 265 (Written Communication to TCWG), SA 240 & SA 705',
      debriefExplanation:
        'Manual billing overrides past nursing discharge dates and failure to quarantine/write down near-expiry critical biologics constitute Significant Deficiencies (plus SA 240 revenue fraud indicators). SA 265 mandates written communication to TCWG (Hospital Board), and refusal to book ₹30.60 Lakh (> ₹15.00L OM) triggers SA 705 modification.',
      hints: {
        level1: 'Compare the combined ₹30.60 Lakh misstatement against ₹15.00 Lakh OM.',
        level2: 'Can significant internal control breakdowns be hidden from the Hospital Board via a CFO promise?',
        level3: 'Enforce ₹30.60L adjustments, issue formal SA 265 Board letter, and apply SA 705 if unadjusted.',
      },
    },
  ],

  testingWorkbook: {
    samplePrompt:
      'Cross-verify March 2026 TPA claims (EX-02) against Admission/Discharge logs (EX-01) and Clinical Pharmacy/OT records (EX-03), plus Expiry Stock (EX-04), then document structured findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'hosp-smp-01',
        referenceCode: 'TPA-5104',
        area: 'TPA Revision Check',
        description: 'UHID-9012 Meenakshi Rao — Post-Discharge Stay Check (12–15 Mar)',
        recordedAmountLabel: '₹2.40 Lakh (+₹0.75L)',
        vouchingResult:
          'VERIFIED CLEAN: EX-01 logs formal Re-Admission RD-09 (12–15 Mar) and EX-03 proves ward Ceftriaxone IV & dietary issues during 12–15 Mar.',
        linkedExhibitId: 'hosp-ex-03',
        hasException: false,
      },
      {
        id: 'hosp-smp-02',
        referenceCode: 'TPA-5118',
        area: 'TPA Revision Check',
        description: 'UHID-9025 Suresh Kulkarni — Cath-Lab Revision Check',
        recordedAmountLabel: '₹1.95 Lakh (+₹0.65L)',
        vouchingResult:
          'VERIFIED CLEAN: EX-03 confirms stent barcode #CAT-774 implanted on 08 Mar (pre-discharge); 11 Mar billing entry was a legitimate delayed tariff posting.',
        linkedExhibitId: 'hosp-ex-03',
        hasException: false,
      },
      {
        id: 'hosp-smp-03',
        referenceCode: 'TPA-5133',
        area: 'TPA Revision Check',
        description: 'UHID-9041 Raghavendra Nair — Post-Discharge Stay Check (07–11 Mar)',
        recordedAmountLabel: '₹4.15 Lakh (+₹3.70L)',
        vouchingResult:
          'EXCEPTION: EX-01 confirms discharge on 06 Mar (no re-admission); EX-03 proves ZERO pharmacy/OT/vitals post-06 Mar and turnstile exit at 14:20 IST (₹3.70L inflation).',
        linkedExhibitId: 'hosp-ex-03',
        hasException: true,
      },
      {
        id: 'hosp-smp-04',
        referenceCode: 'TPA-5149',
        area: 'TPA Revision Check',
        description: 'UHID-9058 Kalyani Deshpande — Post-Discharge Stay Check (14–18 Mar)',
        recordedAmountLabel: '₹3.45 Lakh (+₹3.10L)',
        vouchingResult:
          'EXCEPTION: EX-01 confirms discharge on 13 Mar (no re-admission); EX-03 confirms ZERO ventilator tubings, biopsy kits, or vitals post-13 Mar (₹3.10L inflation).',
        linkedExhibitId: 'hosp-ex-03',
        hasException: true,
      },
      {
        id: 'hosp-smp-05',
        referenceCode: 'ONC / CRD',
        area: 'Pharmacy Expiry Valuation',
        description: 'ONC-2409 Trastuzumab & CRD-2412 Tenecteplase Expiry & NRV Check',
        recordedAmountLabel: '₹23.80 Lakh Cost',
        vouchingResult:
          'EXCEPTION: EX-04 shows 18–22 days remaining, Nil supplier credit, and ₹0.00L consumption forecast -> ₹23.80 Lakh Ind AS 2 / AS 2 NRV write-down mandatory.',
        linkedExhibitId: 'hosp-ex-04',
        hasException: true,
      },
    ],
    findingSlots: [
      {
        id: 'hosp-fnd-01',
        title: 'Finding 1 — TPA Billing Override & Legitimate Revision Differentiation',
        prompt:
          'Document how cross-checking EX-01, EX-02, and EX-03 separated clean revisions from phantom post-discharge billing.',
        conditionPlaceholder: 'Compare TPA-5104/5118 evidence vs TPA-5133/5149 zero clinical trail...',
        criteriaPlaceholder: 'Cite revenue cut-off / SA 240 occurrence & SA 265 IT billing locks...',
        effectPlaceholder: 'Quantify ₹6.80 Lakh TPA revenue/debtors reversal & ERP discharge-lock fix...',
        modelCondition:
          'TPA-5104 (RD-09) and TPA-5118 (08 Mar #CAT-774) tie cleanly to EX-01/03, whereas TPA-5133 (₹3.70L) and TPA-5149 (₹3.10L) added post-discharge ICU/ventilator charges with zero pharmacy or nursing evidence.',
        modelCriteria:
          'Revenue requires occurrence of clinical service before billing; lack of system lock blocking claims past nurse discharge is a Significant Deficiency under SA 265.',
        modelEffect:
          'Reverse ₹6.80 Lakh TPA Revenue & Trade Receivables (valid March sample ₹42.60L -> ₹35.80L) and implement automated billing lock at medical discharge.',
      },
      {
        id: 'hosp-fnd-02',
        title: 'Finding 2 — Short-Expiry Clinical Inventory & Governance Escalation',
        prompt:
          'Document the Ind AS 2 / AS 2 pharmacy expiry finding and total impact on FY 2025–26 Draft PBT.',
        conditionPlaceholder: 'List ONC-2409 (₹14.60L) & CRD-2412 (₹9.20L) expiry & Nil credit...',
        criteriaPlaceholder: 'Cite Ind AS 2 / AS 2 NRV rule & SA 265 Board escalation...',
        effectPlaceholder: 'Quantify ₹23.80L write-down, ₹269.40L Adjusted PBT & SA 705...',
        modelCondition:
          'ONC-2409 (₹14.60L, 22 days) and CRD-2412 (₹9.20L, 18 days) expire in April with Nil return credit; CFO requested silent adjustments & deferred write-off (EX-05).',
        modelCriteria:
          'Ind AS 2 / AS 2 requires writing down unsaleable/short-expiry stock to ₹0 NRV at 31 March; SA 265 mandates written reporting to the Hospital Board.',
        modelEffect:
          'Book ₹23.80 Lakh inventory write-down (Total PBT adjustment ₹30.60 Lakh > ₹15.00L OM -> Adjusted PBT ₹269.40L); quarantine stock; issue SA 265 Board letter / SA 705 if unadjusted.',
      },
    ],
  },

  writtenQuestions: [
    {
      id: 'hosp-wq-01',
      title: 'SA 265 Management Letter to Hospital Board & Audit Adjustment Schedule',
      prompt:
        'Draft a concise formal SA 265 Management Letter to the Board of Directors (TCWG) of City Care Hospital together with a Schedule of Required Audit Adjustments for FY 2025–26: (1) include the SA 265 scope disclaimer; (2) explain the TPA billing control failure—showing how you separated legitimate revisions (TPA-5104, TPA-5118) from unsupported post-discharge claims (TPA-5133, TPA-5149); (3) explain the short-expiry oncology/cardiac inventory & clinical safety risk; and (4) quantify every adjustment (Adjusted PBT) and state the SA 705 consequence if unadjusted.',
      guidanceNote:
        'Address the Hospital Board (TCWG), include SA 265 disclaimer, cite ₹15.00L OM, ₹6.80L TPA reversal, ₹23.80L Pharmacy write-down, ₹30.60L total impact (Adjusted PBT ₹269.40L), physical drug quarantine, and SA 705.',
      recommendedWords: '220–320 words',
      modelAnswer: [
        'SA 265 MANAGEMENT LETTER & AUDIT ADJUSTMENT SCHEDULE — CITY CARE HOSPITAL (FY 2025–26)',
        'To: The Board of Directors / Audit Committee (TCWG) & Management, City Care Hospital',
        '1. Purpose & Scope Disclaimer (SA 265):',
        'Our audit of the FY 2025–26 financial statements (Overall Materiality: ₹15.00 Lakh) considered internal controls solely to design audit procedures—not to express an opinion on internal control effectiveness.',
        '2. Significant Deficiencies & Control Remediation:',
        '• Deficiency A — Absence of Discharge-Date Billing Lock in TPA Module: While TPA-5104 (formal re-admission RD-09) and TPA-5118 (08 Mar OT stent #CAT-774) were validated by EX-01 & EX-03, manual overrides permitted billing ₹6.80 Lakh of unsupported post-discharge ICU/ventilator charges on TPA-5133 (₹3.70L) and TPA-5149 (₹3.10L) with zero pharmacy/vitals trails. Potential Effect: Revenue/receivables fraud and TPA blacklisting. Action: Enforce system-level billing freeze upon nursing discharge except via formal re-admission or pre-discharge OT barcode match.',
        '• Deficiency B — Weak FEFO Shelf Monitoring & Expiry Quarantine: ONC-2409 Trastuzumab (₹14.60L) and CRD-2412 Tenecteplase (₹9.20L) sit within 18–22 days of expiry with Nil vendor return credit. Potential Effect: Asset overstatement and severe clinical patient-safety liability. Action: Immediately quarantine stock and automate 90-day FEFO purchase alerts.',
        '3. Required Audit Adjustments & Reporting Impact (Ind AS 2 / AS 2 & SA 705):',
        'Reverse ₹6.80 Lakh Revenue/Debtors + record ₹23.80 Lakh Inventory NRV write-down = ₹30.60 Lakh total PBT reduction (> ₹15.00 Lakh OM), revising Draft PBT from ₹300.00 Lakh to ₹269.40 Lakh. Refusal to adjust triggers a Qualified/Adverse Opinion under SA 705.',
      ],
      keyTerms: [
        { term: 'Board', aliases: ['TCWG', 'SA 265', 'effectiveness'] },
        { term: '6.80', aliases: ['TPA-5133', 'TPA-5149', '3.70', '3.10'] },
        { term: '23.80', aliases: ['ONC-2409', 'CRD-2412', 'Ind AS 2', 'AS 2'] },
        { term: '269.40', aliases: ['30.60', '300.00'] },
        { term: 'quarantine', aliases: ['lock', 'SA 705'] },
      ],
      rubric: [
        {
          id: 'hosp-r1',
          criterion: 'Board (TCWG) Addressee & SA 265 Scope Disclaimer',
          detail:
            'Addresses the Hospital Board directly (rejecting CFO silent adjustment) and includes the mandatory SA 265 disclaimer on internal control effectiveness.',
          maxPoints: 6,
        },
        {
          id: 'hosp-r2',
          criterion: 'TPA Control Gap & Corroborated vs. Phantom Revision Split',
          detail:
            'Shows TPA-5104 & TPA-5118 cleared cleanly while TPA-5133 & TPA-5149 inflated revenue by ₹6.80 Lakh without pharmacy/vitals proof, plus billing-lock remediation.',
          maxPoints: 7,
        },
        {
          id: 'hosp-r3',
          criterion: 'Short-Expiry Pharmacy Write-Down (₹23.80 Lakh) & Quarantine Control',
          detail:
            'Applies Ind AS 2 / AS 2 NRV rule to ONC-2409 (₹14.60L) & CRD-2412 (₹9.20L) = ₹23.80 Lakh and recommends immediate FEFO quarantine.',
          maxPoints: 6,
        },
        {
          id: 'hosp-r4',
          criterion: 'Reconciled Adjustment Schedule (₹269.40L) & SA 705 Consequence',
          detail:
            'Reconciles ₹30.60 Lakh total cut (> ₹15.00L OM) from ₹300.00L to ₹269.40L Adjusted PBT and states SA 705 opinion impact if unadjusted.',
          maxPoints: 6,
        },
      ],
      hints: {
        level1:
          'Combine a Board-level SA 265 Management Letter (with disclaimer & controls) with the exact rupee Adjustment Schedule.',
        level2:
          'Show why TPA-5104/5118 were kept clean while TPA-5133/5149 (₹6.80L) and EX-04 expiry drugs (₹23.80L) adjust Draft PBT to ₹269.40L.',
        level3:
          'Quote ₹15.00L OM, ₹6.80L TPA cut, ₹23.80L Pharmacy NRV write-down, ₹269.40L Adjusted PBT, FEFO quarantine, and SA 705.',
      },
    },
  ],

  debriefIssues: [
    {
      id: 'hosp-iss-01',
      title: 'Cross-Exhibit Twist — Separating Legitimate Revisions From Phantom TPA Claims (EX-01 + EX-02 + EX-03)',
      summary:
        'Cross-checked EX-01 (Admission Register), EX-02 (TPA Revisions), and EX-03 (Pharmacy/Cath-Lab Logs) to clear genuine revisions TPA-5104 (re-admission RD-09) and TPA-5118 (08 Mar #CAT-774 stent) while exposing ₹6.80 Lakh phantom post-discharge billing on TPA-5133 (₹3.70L) and TPA-5149 (₹3.10L).',
      provingExhibitIds: ['hosp-ex-01', 'hosp-ex-02', 'hosp-ex-03'],
      standardReference: 'SA 240 & SA 500 (Corroborating Hospital Clinical Records)',
      detectionCalculationIds: ['hosp-calc-02'],
      detectionDecisionIds: ['hosp-dec-01'],
      detectionRequiredExhibitIds: ['hosp-ex-01', 'hosp-ex-02', 'hosp-ex-03'],
    },
    {
      id: 'hosp-iss-02',
      title: 'Short-Expiry Oncology & Cardiac Stock NRV Write-Down (₹23.80 Lakh) & Adjusted PBT (₹269.40 Lakh)',
      summary:
        'Rejected CFO’s argument to defer April-expiring drugs and enforced ₹23.80 Lakh NRV write-down on ONC-2409 (₹14.60L) & CRD-2412 (₹9.20L), bringing total PBT cut to ₹30.60 Lakh (> ₹15.00L OM) and Adjusted PBT to ₹269.40 Lakh.',
      provingExhibitIds: ['hosp-ex-04', 'hosp-ex-05'],
      standardReference: 'Ind AS 2 / AS 2 (Valuation of Inventories) & SA 320',
      detectionCalculationIds: ['hosp-calc-01', 'hosp-calc-03', 'hosp-calc-04'],
      detectionDecisionIds: ['hosp-dec-02'],
    },
    {
      id: 'hosp-iss-03',
      title: 'SA 265 Management Letter Escalation to Hospital Board (TCWG) & SA 705',
      summary:
        'Refused CFO Kulkarni’s silent credit-note request, issued written SA 265 communication to the Hospital Board detailing billing-lock and FEFO quarantine gaps, and flagged SA 705 modification if adjustments are refused.',
      provingExhibitIds: ['hosp-ex-05'],
      standardReference: 'SA 265 (Written Communication to TCWG) & SA 705',
      detectionDecisionIds: ['hosp-dec-03'],
    },
  ],

  followUpQuestions: [
    {
      id: 'hosp-fu-01',
      question:
        'Why should a hospital auditor cross-verify post-discharge TPA billing revisions against clinical Pharmacy Issues and OT Implant logs before labeling all amendments fraudulent?',
      standardReference: 'SA 500 & SA 240 (Hospital Audit Procedures)',
      suggestedAnswer:
        'Hospitals legitimately generate post-discharge claim amendments for formal re-admissions (like UHID-9012 RD-09) or delayed Cath-Lab/OT implant billing where surgery occurred pre-discharge (like UHID-9025 #CAT-774 on 08 Mar). Pharmacy dispensing logs, nursing vitals, and OT serial barcodes distinguish genuine clinical revisions from phantom billing added after turnstile exit.',
    },
    {
      id: 'hosp-fu-02',
      question:
        'Management argues that drugs expiring on 18–22 April 2026 belong to next financial year and should remain at full ₹23.80 Lakh cost on 31 March 2026. Evaluate under Ind AS 2 / AS 2.',
      standardReference: 'Ind AS 2 / AS 2 (Cost vs. Net Realisable Value)',
      suggestedAnswer:
        'Under Ind AS 2 / AS 2, inventory at 31 March must be stated at the lower of Cost or Net Realisable Value (NRV). Where short-dated oncology/cardiac drugs have only 18–22 days left, Nil vendor return credit, and zero projected clinical demand before expiry, expected NRV as at 31 March 2026 is ₹0—requiring immediate write-down of ₹23.80 Lakh.',
    },
    {
      id: 'hosp-fu-03',
      question:
        'Why is passing a quiet credit note with the Hospital CFO insufficient when post-discharge TPA billing manipulation and unquarantined near-expiry drugs are discovered?',
      standardReference: 'SA 265 (Communicating Deficiencies in Internal Control to TCWG)',
      suggestedAnswer:
        'A credit note reverses only the sampled rupees without fixing the underlying system bypass (lack of billing freeze after medical discharge) or patient-safety stock risks. SA 265 mandates timely written communication of Significant Deficiencies directly to Those Charged with Governance (the Hospital Board), accompanied by the mandatory SA 265 scope disclaimer.',
    },
  ],
};
