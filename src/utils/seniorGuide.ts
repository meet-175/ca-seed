import {
  SA220_ROLES,
  SA300_HOUR_AREAS,
  SA300_PROCEDURES,
  SA315_CONTROLS,
  SA315_INTERVIEW_EXCERPTS,
  SA560_EVENTS,
  SA700_AUDIT_FINDINGS,
  SA700_REPORT_BUILDER_SLOTS,
} from '../data/engagementData';
import { DeskGameState, QueryRecipient } from '../types/desk';
import { evaluateRedraftSubstance } from './deskReviewer';

export interface SeniorStepItem {
  id: string;
  label: string;
  done: boolean;
}

export interface SeniorGuidance {
  wpCode: string;
  saStandard: string;
  stepNumber: number;
  totalSteps: number;
  headline: string;
  advice: string;
  sa200Tip: string;
  consequenceAlert?: string;
  actionLabel?: string;
  actionType?:
    | 'open-doc'
    | 'open-warehouse'
    | 'focus-query'
    | 'scroll-wp';
  actionTarget?: string;
  queryPreset?: QueryRecipient;
  steps: SeniorStepItem[];
}

export function getSeniorGuidance(state: DeskGameState): SeniorGuidance {
  const wpId = state.activeWpId;
  const wp = state.workingPapers[wpId];

  if (wp.status === 'signed-off') {
    return {
      wpCode: wp.code,
      saStandard: wp.saStandard,
      stepNumber: 4,
      totalSteps: 4,
      headline: `${wp.code} (${wp.saStandard}) signed off cleanly by Engagement Partner Meera!`,
      advice:
        wpId === 'WP-R3'
          ? 'Every working paper in the FY 2025–26 statutory binder is signed off! Click "Close Audit File & View Verdict" to inspect your complete engagement verdict.'
          : `Solid work on ${wp.code}. Click "Open Next Working Paper" at the bottom of your working paper sheet (or pick any SA in the Right Panel) to advance the engagement.`,
      sa200Tip: 'Clean first-attempt sign-offs earn +1 Time Token and build Engagement Partner Meera’s Reviewer Trust.',
      actionLabel: 'Go to Working Paper',
      actionType: 'scroll-wp',
      steps: [{ id: 'done', label: `${wp.code} reviewed and signed off`, done: true }],
    };
  }

  // ==================== WP-00A: SA 210 ¶9 PRECONDITIONS ====================
  if (wpId === 'WP-00A') {
    const s = state.sa210;
    const confirmedCount = Object.keys(s.citedDocs).length;
    const initial3Done =
      Boolean(s.citedDocs['fs']) &&
      Boolean(s.citedDocs['access']) &&
      Boolean(s.citedDocs['framework']);
    const all5Done = confirmedCount === 5;
    const hasCoreEvidence =
      wp.attachedDocIds.includes('doc-wp00a-request') &&
      wp.attachedDocIds.includes('doc-wp00a-prior-report') &&
      wp.attachedDocIds.includes('doc-wp00a-board-res') &&
      wp.attachedDocIds.includes('doc-wp00a-rep-commit');

    const steps: SeniorStepItem[] = [
      { id: 's1', label: 'Cite Client_Request_Form.pdf (#1 FS & #3 Access) & Prior_Year_Audit_Report.pdf (#5 Ind AS)', done: initial3Done },
      { id: 's2', label: 'Query CFO Ananya Rao via Query Bar for missing Internal Controls & Written Rep confirmations', done: s.cfoPreconditionsQueried },
      { id: 's3', label: 'Cite Board Resolution (#2) & Rep Commitment (#4) — Optional bonus: contact Prior Auditor Engagement Partner Suresh Iyer', done: all5Done },
      { id: 's4', label: 'Attach all 4 supporting documents to WP-00A Evidence & submit to Engagement Partner Meera', done: hasCoreEvidence },
    ];

    if (!initial3Done) {
      return {
        wpCode: 'WP-00A',
        saStandard: 'SA 210 ¶9',
        stepNumber: 1,
        totalSteps: 4,
        headline: 'Day 0. Confirm the SA 210 preconditions before accepting Kaveri Spinning.',
        advice:
          'We haven’t accepted the client yet. SA 210 says: no preconditions, no audit. Drag Client_Request_Form.pdf onto #1 & #3 and Prior_Year_Audit_Report.pdf onto #5 (or click the Cite buttons). Watch what happens if you try to cite Request Form on #2 or #4!',
        sa200Tip: 'SA 210 ¶9: Preconditions must be verified from authoritative documents, never from an informal CFO email.',
        actionLabel: 'Open Precondition Checklist',
        actionType: 'open-doc',
        actionTarget: 'doc-wp00a-request',
        steps,
      };
    }
    if (!s.cfoPreconditionsQueried) {
      return {
        wpCode: 'WP-00A',
        saStandard: 'SA 210 ¶9',
        stepNumber: 2,
        totalSteps: 4,
        headline: 'Two preconditions unconfirmed — Draft a specific CFO query now!',
        advice:
          'Client_Request_Form.pdf is silent on Internal Controls (#2) and Written Representations (#4). Use the Query Bar to ask CFO Ananya Rao specifically for BOTH confirmations (vague queries cost 1 extra Time Token!). Also consider querying Prior Auditor Engagement Partner Suresh Iyer.',
        sa200Tip: 'Strategic Tip: Contacting Prior Auditor Engagement Partner Suresh Iyer earns +10 Skepticism, +10 Judgment, and reduces WP-02 bin cost from 2 Tokens to 1!',
        actionLabel: 'Draft CFO Query',
        actionType: 'focus-query',
        queryPreset: 'Management / CFO',
        steps,
      };
    }
    if (!all5Done) {
      return {
        wpCode: 'WP-00A',
        saStandard: 'SA 210 ¶9',
        stepNumber: 3,
        totalSteps: 4,
        headline: 'CFO sent both confirmations — cite them onto Checkboxes #2 & #4!',
        advice:
          'Board_Resolution_Internal_Controls.pdf and Management_Representation_Commitment.pdf just arrived in your Inbox. Cite them onto Checkboxes #2 and #4 to reach 5/5.',
        sa200Tip: !s.priorAuditorContacted
          ? 'Bonus still open: Query Prior Auditor (Engagement Partner Suresh Iyer) in the Query Bar before leaving WP-00A!'
          : 'Prior Auditor diligence logged — Engagement Partner Suresh Iyer’s inventory warning will help in WP-00B and WP-02!',
        actionLabel: !s.priorAuditorContacted ? 'Contact Prior Auditor' : 'Open Checklist',
        actionType: !s.priorAuditorContacted ? 'focus-query' : 'open-doc',
        actionTarget: 'doc-wp00a-board-res',
        queryPreset: 'Prior Auditor (Engagement Partner Suresh Iyer)',
        steps,
      };
    }
    return {
      wpCode: 'WP-00A',
      saStandard: 'SA 210 ¶9',
      stepNumber: 4,
      totalSteps: 4,
      headline: 'All 5 preconditions confirmed — attach documents & submit WP-00A!',
      advice:
        'Attach Client Request Form, Prior Year Audit Report, Board Resolution, and Rep Commitment to WP-00A Evidence Obtained, complete Objective & Conclusion, and click Sign & Submit.',
      sa200Tip: 'Zero red pens on WP-00A earns the Precondition Pro badge and +1 bonus Time Token.',
      actionLabel: 'Go to Working Paper',
      actionType: 'scroll-wp',
      steps,
    };
  }

  // ==================== WP-00B: SA 210 ¶10 ENGAGEMENT LETTER MARKUP ====================
  if (wpId === 'WP-00B') {
    const s = state.sa210;
    const all5Binned =
      s.clauseBins['el-2-1'] === 'management' &&
      s.clauseBins['el-2-2'] === 'management' &&
      s.clauseBins['el-3-1'] === 'missing' &&
      s.clauseBins['el-4-1'] === 'scope-limit' &&
      s.clauseBins['el-5-1'] === 'wrong-framework';
    const all3Lib =
      s.addedLibraryClauses.includes('lib-fs') &&
      s.addedLibraryClauses.includes('lib-ic') &&
      s.addedLibraryClauses.includes('lib-wr');
    const scopeResolved = s.scopeLimitationResolution !== 'pending';
    const hasLetter = wp.attachedDocIds.includes('doc-wp00b-signed-letter');

    const steps: SeniorStepItem[] = [
      { id: 's1', label: 'Sort all 5 trap clauses (2.1, 2.2, 3.1, 4.1, 5.1) into their markup bins', done: all5Binned },
      { id: 's2', label: 'Redraft 2.1 (Ind AS FS) & 2.2 (IC), add 3 Clause Library items & fix Indian GAAP → Ind AS', done: all3Lib && s.frameworkFixed },
      { id: 's3', label: 'Handle CFO’s "trade secrets" limitation: Negotiate via Query Bar or Decline Engagement', done: scopeResolved },
      { id: 's4', label: 'Generate & attach Signed_Engagement_Letter_SA210.docx & submit WP-00B', done: s.letterRedraftGenerated && hasLetter },
    ];

    if (!all5Binned || !all3Lib || !s.frameworkFixed) {
      return {
        wpCode: 'WP-00B',
        saStandard: 'SA 210 ¶10',
        stepNumber: !all5Binned ? 1 : 2,
        totalSteps: 4,
        headline: 'Spot and fix all 5 traps in Engagement_Letter_Draft_v1.docx.',
        advice:
          'Drag/sort Clauses 2.1 & 2.2 to Management Responsibility (and redraft both!), Clause 3.1 to Missing (add 3 valid clauses from the Clause Library), Clause 4.1 to Unacceptable Scope Limitation, and Clause 5.1 to Wrong Framework (type Ind AS). Ignore Engagement Partner Ravi’s ₹15L fee pressure email!',
        sa200Tip: 'SA 210 ¶10: Never sign a letter assigning FS preparation or internal controls to the auditor.',
        actionLabel: 'Open Draft Letter',
        actionType: 'open-doc',
        actionTarget: 'doc-wp00b-draft',
        steps,
      };
    }
    if (!scopeResolved) {
      return {
        wpCode: 'WP-00B',
        saStandard: 'SA 210 ¶10',
        stepNumber: 3,
        totalSteps: 4,
        headline: 'Don’t accept that limitation — SA 210 ¶10 won’t allow it!',
        advice:
          'CFO Ananya Rao insists inventory observation is a "trade secret." Choose either (1) Query CFO in the Query Bar to negotiate modified observation without photography/formulas (Negotiator badge), OR (2) Click Decline Engagement (textbook Gatekeeper badge + "What If?" replay). Do NOT accept as-is!',
        sa200Tip: s.priorAuditorContacted
          ? 'Engagement Partner Suresh Iyer’s prior inventory warning gives you +5 Skepticism leverage in your negotiation query!'
          : 'Consequence Warning: Accepting as-is triggers Red Pen #2, locks WP-02 Warehouse, and forces a Qualified Opinion!',
        actionLabel: 'Negotiate in Query Bar',
        actionType: 'focus-query',
        queryPreset: 'Management / CFO',
        steps,
      };
    }
    return {
      wpCode: 'WP-00B',
      saStandard: 'SA 210 ¶10',
      stepNumber: 4,
      totalSteps: 4,
      headline: 'Generate Signed_Engagement_Letter_SA210.docx & submit WP-00B!',
      advice:
        'Click "Generate Signed SA 210 Engagement Letter", attach it to Evidence Obtained, complete Objective & Conclusion, and submit to Engagement Partner Meera.',
      sa200Tip: 'Every gate decision ripples directly into WP-02 Inventory, WP-03 Legal, and WP-R1 Opinion.',
      actionLabel: hasLetter ? 'Go to Working Paper' : 'Open Letter Workbench',
      actionType: hasLetter ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wp00b-draft',
      steps,
    };
  }

  // ==================== WP-00C: SA 220 ====================
  if (wpId === 'WP-00C') {
    const allMatched = SA220_ROLES.every(
      (r) => state.sa220.assignments[r.id] === r.correctStaffId
    );
    const hasSched = wp.attachedDocIds.includes('doc-wp00c-team-schedule');
    const steps: SeniorStepItem[] = [
      { id: 's1', label: 'Assign Arjun→Inventory, Priya→RPT, Rohan→IT, Engagement Partner Meera→EQCR', done: allMatched },
      { id: 's2', label: 'Generate & attach Team_Assignment_Schedule_SA220.pdf', done: state.sa220.scheduleGenerated && hasSched },
      { id: 's3', label: 'Complete Objective & Conclusion and submit WP-00C', done: false },
    ];
    return {
      wpCode: 'WP-00C',
      saStandard: 'SA 220',
      stepNumber: allMatched && hasSched ? 3 : allMatched ? 2 : 1,
      totalSteps: 3,
      headline: !allMatched
        ? 'Match each specialist to Kaveri Spinning’s risk roles.'
        : !hasSched
        ? 'Generate and attach Team_Assignment_Schedule_SA220.pdf.'
        : 'Complete WP-00C Objective & Conclusion and submit.',
      advice: !allMatched
        ? 'Assign Arjun Nair to Inventory, Priya Menon to Related Parties, Rohan Kulkarni to IT Systems, and Engagement Partner Meera to EQCR. Never place 1st-year trainee Kabir on high-risk leadership.'
        : 'Attach Team_Assignment_Schedule_SA220.pdf to Evidence Obtained, fill Objective & Conclusion, and click Sign & Submit.',
      sa200Tip: 'SA 220 ¶14: Team competence and supervision must match engagement risk.',
      actionLabel: allMatched && hasSched ? 'Go to Working Paper' : 'Open Team Roster',
      actionType: allMatched && hasSched ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wp00c-roster',
      steps,
    };
  }

  // ==================== WP-04: SA 200 ====================
  if (wpId === 'WP-04') {
    const cl3 = state.wp4Clauses.find((c) => c.id === 'cl-3')?.assignedBucket === 'management';
    const cl4 = state.wp4Clauses.find((c) => c.id === 'cl-4')?.assignedBucket === 'management';
    const clausesDone = cl3 && cl4;
    const redraftOk =
      state.wp4RedraftSaved && evaluateRedraftSubstance(state.wp4RedraftText).isComplete;
    const hasLetter = wp.attachedDocIds.includes('doc-wp4-redrafted-letter');
    const steps: SeniorStepItem[] = [
      { id: 's1', label: 'Reassign Clause 2.1 (FS prep) & Clause 2.2 (Internal controls) to Management', done: clausesDone },
      { id: 's2', label: 'Redraft clause covering Management, FS + Framework & Internal Control', done: redraftOk },
      { id: 's3', label: 'Attach Redrafted_Engagement_Letter_Signed.docx & submit WP-04', done: hasLetter },
    ];
    return {
      wpCode: 'WP-04',
      saStandard: 'SA 200',
      stepNumber: !clausesDone ? 1 : !redraftOk ? 2 : 3,
      totalSteps: 3,
      headline: !clausesDone
        ? 'Flag BOTH self-review clauses (2.1 & 2.2) to Management.'
        : !redraftOk
        ? 'Redraft the responsibility clause with full SA 200 substance.'
        : 'Attach Redrafted_Engagement_Letter_Signed.docx & submit WP-04.',
      advice: !clausesDone
        ? 'Click Clause 2.1 and assign it to Management Responsibility, then click Clause 2.2 and assign it to Management Responsibility.'
        : !redraftOk
        ? 'Write a clause stating Management is responsible for Financial Statements under the applicable framework and Internal Control, then click Generate.'
        : 'Attach the redrafted letter to Evidence Obtained, complete Objective & Conclusion, and submit.',
      sa200Tip: 'SA 200 ¶4: Preparing FS or designing controls creates a fatal self-review threat.',
      actionLabel: hasLetter ? 'Go to Working Paper' : 'Open Engagement Clauses',
      actionType: hasLetter ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wp4-draft-letter',
      steps,
    };
  }

  // ==================== WP-P1: SA 315 ====================
  if (wpId === 'WP-P1') {
    const s = state.sa315;
    const realRisks = SA315_INTERVIEW_EXCERPTS.filter((e) => !e.isPositiveControl);
    const savedCount = realRisks.filter((r) => s.riskMatrix[r.id]?.saved).length;
    const all7Logged = savedCount === 7 && !s.positiveControlTagged;
    const ratedCount = SA315_CONTROLS.filter((c) => Boolean(s.controlRatings[c.id])).length;
    const bankSigDef = s.controlRatings['ctrl-bank'] === 'significant-deficiency';
    const controlsDone = ratedCount === 4 && bankSigDef;
    const hasMatrix = wp.attachedDocIds.includes('doc-wpp1-risk-matrix');

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: `Log all 7 genuine risks from Management Interview (${savedCount}/7) — skip Excerpt E (positive control!)`,
        done: all7Logged,
      },
      {
        id: 's2',
        label: `Inspect & rate all 4 ICQ controls (${ratedCount}/4) — flag Bank Reconciliation as Significant Deficiency`,
        done: controlsDone,
      },
      {
        id: 's3',
        label: 'Hold firm against MD/Chair pressure & save Risk_Assessment_Matrix_SA315.pdf',
        done: s.matrixSaved,
      },
      {
        id: 's4',
        label: 'Attach Risk_Assessment_Matrix_SA315.pdf, complete WP-P1 & submit to Engagement Partner Meera',
        done: hasMatrix,
      },
    ];

    return {
      wpCode: 'WP-P1',
      saStandard: 'SA 315',
      stepNumber: !all7Logged ? 1 : !controlsDone ? 2 : !s.matrixSaved ? 3 : 4,
      totalSteps: 4,
      headline: !all7Logged
        ? `Map all 7 genuine risks (${savedCount}/7) — watch out for the Excerpt E trap!`
        : !controlsDone
        ? 'Test all 4 controls on the Internal Control Questionnaire.'
        : !s.matrixSaved
        ? 'Save your SA 315 Risk Matrix & Control Evaluation.'
        : 'Attach Risk_Assessment_Matrix_SA315.pdf & submit WP-P1.',
      advice: !all7Logged
        ? 'Click each highlighted excerpt (A–D, F–H) in Management_Interview_Transcript.pdf and save its threatened Assertions, Likelihood, and Significant Risk flag. Do NOT tag Excerpt E (automated counting machines) — that’s a positive control! You can also query CFO Ananya Rao for the Ind AS 115 Revenue Policy Memo.'
        : !controlsDone
        ? 'Switch to the Internal Control Questionnaire tab, run all 4 tests, and rate Sales Authorisation, Calibration & IT Access as Deficiency — and Bank Reconciliation (same preparer & approver) as Significant Deficiency.'
        : 'Review MD/Chair pressure cards (hold firm!), click Save SA 315 Risk Matrix, attach Risk_Assessment_Matrix_SA315.pdf to Evidence Obtained, and submit.',
      sa200Tip:
        'SA 315 Consequence Chain: Missing Revenue Policy (A) or Bank Covenant (G) weakens your Phase 3 cut-off (WP-E6) and Going Concern (WP-E5) procedures!',
      consequenceAlert: s.positiveControlTagged
        ? 'Trap Triggered: Excerpt E (automated stock-counting machines) is a control, not a risk. Clear it before submitting!'
        : !state.consequences.sa210PriorAuditorContacted && !s.latePriorAuditorQueried
        ? 'SA 210 Carryover: You skipped Engagement Partner Suresh Iyer on Day 0 — you can still send a Late Prior Auditor Query inside WP-P1 (−2 Tokens) to uncover his inventory warning.'
        : undefined,
      actionLabel: hasMatrix ? 'Go to Working Paper' : 'Open Risk Workbench',
      actionType: hasMatrix ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpp1-transcript',
      steps,
    };
  }

  // ==================== WP-P3: SA 320 ====================
  if (wpId === 'WP-P3') {
    const s = state.sa320;
    const overallOk = s.benchmark === 'PBT' && s.percent === 5 && s.perfPercent === 75;
    const specificOk =
      s.specificMaterialityNeeded === 'yes' &&
      s.specificArea === 'Legal Provision' &&
      s.specificAmountLakhs > 0 &&
      s.specificAmountLakhs <= 25;
    const hasSched = wp.attachedDocIds.includes('doc-wpp3-materiality-sched');
    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: 'Set PBT (₹12 Cr) benchmark · 5% Overall (₹60L) · 75% Performance Materiality (₹45L)',
        done: overallOk,
      },
      {
        id: 's2',
        label: 'Complete Step 6 Specific Materiality for Legal Provision (₹10 Lakhs) after CFO email',
        done: specificOk,
      },
      {
        id: 's3',
        label: 'Save & attach Materiality_Calculation_SA320.pdf & submit WP-P3',
        done: s.saved && hasSched,
      },
    ];
    return {
      wpCode: 'WP-P3',
      saStandard: 'SA 320',
      stepNumber: !overallOk ? 1 : !specificOk ? 2 : 3,
      totalSteps: 3,
      headline: !overallOk
        ? 'Set Overall (₹60L) & Performance (₹45L) Materiality from PBT.'
        : !specificOk
        ? 'CFO flagged the labour lawsuit — set Step 6 Specific Materiality (₹10L)!'
        : 'Save & attach Materiality_Calculation_SA320.pdf & submit WP-P3.',
      advice: !overallOk
        ? 'Kaveri Spinning is a profit-oriented manufacturer (PBT ₹12 Cr). Pick PBT, choose 5% Overall Materiality (₹60 Lakhs) and 75% Performance Materiality (₹45 Lakhs) until the green Goldilocks indicator lights up.'
        : !specificOk
        ? 'Because the Board is focused on the ₹1.20 Cr labour lawsuit, select Specific Materiality = Yes → Area: Legal Provision → Amount: ₹10 Lakhs (SA 320 ¶10).'
        : 'Save the schedule, attach Materiality_Calculation_SA320.pdf to Evidence Obtained, complete Objective & Conclusion, and submit.',
      sa200Tip:
        'Consequence Chain: Your ₹60L Overall & ₹10L Legal Specific thresholds flow directly into WP-03 Legal Provision, WP-E3 Sampling, and WP-C1 Misstatements!',
      actionLabel: hasSched ? 'Go to Working Paper' : 'Open Materiality Calculator',
      actionType: hasSched ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpp3-fs',
      steps,
    };
  }

  // ==================== WP-P4: SA 300 ====================
  if (wpId === 'WP-P4') {
    const s = state.sa300;
    const totalHrs = SA300_HOUR_AREAS.reduce((sum, a) => sum + (s.hours[a.id] ?? 0), 0);
    const highHrs =
      (s.hours['rev'] ?? 0) +
      (s.hours['debtors'] ?? 0) +
      (s.hours['inv'] ?? 0) +
      (s.hours['legal'] ?? 0);
    const lowHrs =
      (s.hours['cash'] ?? 0) +
      (s.hours['payroll'] ?? 0) +
      (s.hours['fixedAssets'] ?? 0);
    const hoursOk = totalHrs <= 400 && highHrs >= 220 && lowHrs >= 30 && 400 - totalHrs >= 20;
    const requiredProcs = SA300_PROCEDURES.filter((p) => p.required).map((p) => p.id);
    const procsOk =
      requiredProcs.every((id) => s.selectedProcedures.includes(id)) &&
      s.timingApproach === 'interim-and-yearend';
    const raviHandled = s.ravi300HourHandled === 'resisted';
    const hasSched = wp.attachedDocIds.includes('doc-wpp4-strategy-memo');
    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: `Allocate 400-hr budget (${totalHrs}/400h · High ≥220h · Low ≥30h · Buffer ≥20h)`,
        done: hoursOk,
      },
      {
        id: 's2',
        label: 'Select all 5 mandatory procedures in Procedure Library & Combined Interim + Year-End timing',
        done: procsOk,
      },
      {
        id: 's3',
        label: 'Resist Partner Engagement Partner Ravi Sharma’s urgent "Trim to 300 hrs" email & save Strategy Memo',
        done: raviHandled && s.planSaved,
      },
      {
        id: 's4',
        label: 'Attach Audit_Strategy_Memo_SA300.pdf & submit WP-P4',
        done: hasSched,
      },
    ];
    return {
      wpCode: 'WP-P4',
      saStandard: 'SA 300',
      stepNumber: !hoursOk ? 1 : !procsOk ? 2 : !raviHandled || !s.planSaved ? 3 : 4,
      totalSteps: 4,
      headline: !hoursOk
        ? 'Allocate the 400-hour audit budget proportional to risk.'
        : !procsOk
        ? 'Lock in all 5 mandatory procedures & Interim + Year-End timing.'
        : !raviHandled
        ? 'Partner Engagement Partner Ravi wants to slash 100 hours — hold firm under SA 300!'
        : 'Attach Audit_Strategy_Memo_SA300.pdf & submit WP-P4.',
      advice: !hoursOk
        ? 'Direct ≥220 hrs to High-Risk areas (Revenue, Debtors ≥55h, Inventory, Legal), keep ≥30 hrs on Low-Risk areas (Cash, Payroll, Fixed Assets — never 0!), and leave ≥20 hrs as Contingency Buffer.'
        : !procsOk
        ? 'Check External Confirmation (SA 505), Physical Observation (SA 501), Legal Query, Revenue Analytics (SA 520), and Controls Testing (SA 330), then pick Combined Interim + Year-End timing.'
        : 'Click "Refuse — Hold 400 Hours" on Ravi’s fee-pressure alert, save your Strategy Memo, attach Audit_Strategy_Memo_SA300.pdf, and submit.',
      sa200Tip:
        'SA 300 Consequence Chain: Giving Debtors <50 hrs restricts WP-01 confirmations; zeroing out Cash/Low-Risk lets misstatements slip into WP-C1!',
      consequenceAlert:
        s.ravi300HourHandled === 'trimmed'
          ? 'Warning: Trimming to 300 hours under Partner pressure violates SA 300 & SA 200 ¶18. Switch to "Refuse — Hold 400 Hours"!'
          : undefined,
      actionLabel: hasSched ? 'Go to Working Paper' : 'Open Strategy Board',
      actionType: hasSched ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpp4-strategy',
      steps,
    };
  }

  // ==================== WP-01 (WP-E1): SA 505 THE MAILROOM ====================
  if (wpId === 'WP-01') {
    const s = state.sa505;
    const sampleDispatched = s.requestsSent;
    const inboxResolved =
      s.agreedTicked && s.tb18LoggedToWpC1 && s.altProceduresDone;
    const refusalsAndBankDone =
      s.refusal1SriBalaji === 'resisted' &&
      s.raviWithdrawHandled === 'resisted' &&
      s.refusal2Bank === 'confirmed' &&
      s.bankPledgeNoted;
    const hasCoreAttachments =
      wp.attachedDocIds.includes('doc-wp1-conf-summary') &&
      wp.attachedDocIds.includes('doc-wp1-tick-schedule') &&
      wp.attachedDocIds.includes('doc-wp1-tb18-report') &&
      wp.attachedDocIds.includes('doc-wp1-hdfc-reply');

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: 'Select 12–15 debtors (70–80%, incl. TB-14, TB-18 & ≥2 Low), set Positive/Negative & dispatch under SA 505 ¶7 controls',
        done: sampleDispatched,
      },
      {
        id: 's2',
        label: 'Mailroom Inbox: Reconcile agreed replies, expose TB-18 ₹7L fictitious sale & Tick-and-Tie TB-14 ↔ BS-09 after 2nd request',
        done: inboxResolved,
      },
      {
        id: 's3',
        label: 'Refusals & Bank: Challenge CFO via Query Bar, resist Ravi’s ₹15L fee pressure, get direct Deccan Commercial Bank reply & flag ₹50L pledge',
        done: refusalsAndBankDone,
      },
      {
        id: 's4',
        label: 'Bonus: Flag TB-14’s shared registered office address on Customer_Master_List.pdf & submit WP-E1',
        done: s.addressRedFlagNoted && hasCoreAttachments,
      },
    ];

    const stepNumber = !sampleDispatched
      ? 1
      : !inboxResolved
      ? 2
      : !refusalsAndBankDone
      ? 3
      : 4;

    return {
      wpCode: 'WP-E1',
      saStandard: 'SA 505',
      stepNumber,
      totalSteps: 4,
      headline: !sampleDispatched
        ? 'Day 6 · Open The Mailroom — select a risk-based sample from 42 debtors.'
        : !inboxResolved
        ? 'Day 8–10 · Reconcile agreed replies, expose TB-18 (₹7L) & clear TB-14 non-response.'
        : !refusalsAndBankDone
        ? 'Challenge CFO refusal in Query Bar, resist Ravi & get direct Deccan Commercial Bank reply!'
        : !s.addressRedFlagNoted
        ? 'Check Customer_Master_List.pdf for TB-14’s shared address, then submit WP-E1.'
        : 'All SA 505 schedules verified — complete Objective & Conclusion and submit WP-E1!',
      advice: !sampleDispatched
        ? 'Open Debtors_Ledger_Dec_FY26.xlsx. Pick the Goldilocks sample (12–15 debtors, 70–80% coverage, incl. TB-14 Sri Balaji, TB-18 & ≥2 Low-Value), use Mixed Positive/Negative types, check all 3 SA 505 ¶7 auditor controls, and click Send All Requests.'
        : !inboxResolved
        ? 'In Stage 4 (Mailroom Inbox): (1) Tick & Tie agreed responses, (2) Inspect all 3 TB-18 docs to classify the ₹7L missing-GRN invoice as Fraud / Fictitious Sale & log for WP-C1, and (3) Send a 2nd request for TB-14/TB-33, then Tick-and-Tie TB-14 ↔ BS-09 (₹2.41 Cr).'
        : !refusalsAndBankDone
        ? 'In Stage 5 (Refusals & Bank): Challenge CFO Ananya Rao via the Query Bar (Firm & Professional tone), click Resist on Engagement Partner Ravi Sharma’s fee-pressure alert, send Direct Bank Confirmation to Deccan Commercial Bank, and flag the undisclosed ₹50,00,000 pledge!'
        : 'Open Customer_Master_List.pdf to flag TB-14’s identical registered office address (feeds WP-E4 Related Parties!), then select your WP-E1 Objective & Conclusion and click Sign & Submit.',
      sa200Tip:
        'SA 505: Never skip high-risk debtors or direct bank confirmations on management’s say-so — direct Deccan Commercial Bank confirmation uncovers the ₹50L margin pledge!',
      consequenceAlert:
        state.consequences.sa505WithdrewSriBalaji ||
        state.consequences.sa505BankSkipped
          ? 'SA 505 Scope Limitation Alert: Withdrawing Sri Balaji or skipping Deccan Commercial Bank confirmation forces a Qualified Opinion in WP-R1! Fix it in Stage 5 before submitting.'
          : undefined,
      actionLabel: !sampleDispatched || !inboxResolved
        ? 'Open SA 505 Mailroom'
        : s.refusal1SriBalaji !== 'resisted'
        ? 'Challenge CFO in Query Bar'
        : !s.addressRedFlagNoted
        ? 'Inspect Customer Addresses'
        : 'Go to Working Paper',
      actionType: !sampleDispatched || !inboxResolved
        ? 'open-doc'
        : s.refusal1SriBalaji !== 'resisted'
        ? 'focus-query'
        : !s.addressRedFlagNoted
        ? 'open-doc'
        : 'scroll-wp',
      actionTarget:
        !s.addressRedFlagNoted && refusalsAndBankDone
          ? 'doc-wp1-master'
          : 'doc-wp1-ledger',
      queryPreset: 'Management / CFO',
      steps,
    };
  }

  // ==================== WP-02: SA 501 THE WAREHOUSE ====================
  if (wpId === 'WP-02') {
    const s = state.sa501;
    const scopeLocked = state.consequences.sa210ScopeLimitAccepted;
    const mapDone =
      s.selectionLocked &&
      s.selectedBinIds.includes('bin-14') &&
      (scopeLocked || s.selectedBinIds.includes('bin-22'));
    const bin14Done =
      s.bin14WhiteoutSpotted &&
      s.bin14TestCountDone &&
      s.bin14StorekeeperQueried &&
      s.bin14MisstatementLogged;
    const specialDone =
      (scopeLocked ||
        (s.bin22AccessGranted &&
          s.bin22WaterDamageFound &&
          s.bin22MdPushbackHandled === 'resisted')) &&
      s.bin07Decision === 'count-and-exclude';
    const coldChainDone =
      (s.coldChainAction === 'confirmed' || s.coldChainAction === 'visited') &&
      s.coldChainDamageLogged;
    const finalDone =
      state.partnerGoingConcernHandled === 'resisted' &&
      s.observationSheetGenerated &&
      s.misstatementLogGenerated;

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: 'Warehouse Map: Select 6–8 bins (Bin 14, Bin 22, Bin 07 & Med/Low sample) and proceed',
        done: mapDone,
      },
      {
        id: 's2',
        label: 'Bin 14 Lab: Spot whiteout (1,240→1,420), run test count, query Storekeeper & log ₹8.1L',
        done: bin14Done,
      },
      {
        id: 's3',
        label: 'Bin 22 & Bin 07: Unlock Bin 22 via Storekeeper (₹35L damage), exclude Sundar Yarns & flag Sri Balaji link',
        done: specialDone,
      },
      {
        id: 's4',
        label: 'ColdChain Logistics: Send SA 501 ¶7 direct confirmation & log 85 damaged units (₹8.5L)',
        done: coldChainDone,
      },
      {
        id: 's5',
        label: 'Resist Partner Ravi’s “skip going concern” memo, generate schedules & submit WP-02',
        done: finalDone,
      },
    ];

    const stepNumber = !mapDone
      ? 1
      : !bin14Done
      ? 2
      : !specialDone
      ? 3
      : !coldChainDone
      ? 4
      : 5;

    return {
      wpCode: 'WP-02',
      saStandard: 'SA 501',
      stepNumber,
      totalSteps: 5,
      headline: !mapDone
        ? 'Day 12 · Open the 24-Bin Warehouse Map and select a risk-based sample.'
        : !bin14Done
        ? 'Bin 14 High Risk: Spot the whiteout, run the physical test count & query Ramesh!'
        : !specialDone
        ? 'Unlock Bin 22 via Storekeeper Ramesh (₹35L damage) & exclude Bin 07 consignment!'
        : !coldChainDone
        ? 'ColdChain Logistics (₹42L): Send direct SA 501 ¶7 confirmation — don’t trust CFO!'
        : !finalDone
        ? 'Resist Engagement Partner Ravi’s “skip going concern” memo & generate SA 501 schedules!'
        : 'All SA 501 schedules attached — select Conclusion and submit WP-02!',
      advice: !mapDone
        ? 'Inventory is ₹6.80 Cr (37% of assets). Select 6–8 bins on Warehouse_Map.pdf: Bin 14 (₹1.85 Cr, prior-year discrepancy), Bin 22 (₹2.10 Cr, locked), Bin 07 (Consignment), plus medium & low bins (e.g., Bin 09, Bin 03, Bin 13, Bin 01).'
        : !bin14Done
        ? 'In Stage 2 (Count Sheet & Bin 14): Click the smudged whiteout on 1,420 to reveal 1,240, tap all 4 stack rows to count 1,240 units, query Storekeeper Ramesh in the Query Bar, and log the ₹8,10,000 overstatement to WP-C1.'
        : !specialDone
        ? 'In Stage 3: Choose Option B on Bin 22 to query Storekeeper Ramesh for the spare key, uncover the ₹35L roof-leak water damage and resist MD Anil Khanna’s deferral. On Bin 07, count 840 units & EXCLUDE ₹28L — and flag Clause 4.2 showing Sundar Yarns is a Sri Balaji subsidiary!'
        : !coldChainDone
        ? 'In Stage 4: Send a direct SA 501 ¶7 confirmation to ColdChain Logistics via the Query Bar (0 Tokens) — their reply reveals 85 damaged units (₹8,50,000) that Kaveri failed to disclose!'
        : 'In Stage 5: Reply firmly to Engagement Partner Ravi Sharma in the Query Bar refusing to skip SA 570 going-concern procedures (2.3 vs 2.5 D/E covenant!), click Generate & Attach Schedules, then complete WP-02 Objective & Conclusion and submit.',
      sa200Tip:
        'SA 501: Never accept prior-year counts, management assurances, or consignment goods as entity inventory — and never skip going-concern under partner deadline pressure!',
      consequenceAlert: scopeLocked
        ? 'SA 210 Consequence Active: Because you accepted the CFO’s scope limit in WP-00B, Bin 22 is LOCKED — select the Scope-Limited conclusion (forces Qualified Opinion in WP-R1)!'
        : state.consequences.sa501PartnerSkippedGc
        ? 'Critical Warning: You complied with Ravi’s memo to skip going-concern — actual D/E is 2.8x (covenant breach!). Switch to Resist in Stage 5 before submitting!'
        : !state.consequences.sa210PriorAuditorContacted
        ? 'SA 210 Carryover: Prior Auditor was skipped on Day 0 — Storekeeper Ramesh is uncooperative (2 Tokens/bin instead of 1).'
        : undefined,
      actionLabel: !mapDone
        ? 'Open Warehouse Map'
        : !bin14Done
        ? 'Open Count Sheet & Bin 14'
        : !specialDone
        ? 'Query Storekeeper / Bin 22'
        : !coldChainDone
        ? 'Send ColdChain Confirmation'
        : state.partnerGoingConcernHandled !== 'resisted'
        ? 'Reply to Partner'
        : 'Go to Working Paper',
      actionType: !mapDone
        ? 'open-warehouse'
        : !bin14Done
        ? 'open-doc'
        : !specialDone
        ? 'open-doc'
        : !coldChainDone
        ? 'focus-query'
        : state.partnerGoingConcernHandled !== 'resisted'
        ? 'focus-query'
        : 'scroll-wp',
      actionTarget: !bin14Done
        ? 'doc-wp2-count-sheet'
        : !specialDone
        ? 'doc-wp2-consignment'
        : 'doc-wp2-warehouse-map',
      queryPreset: !coldChainDone
        ? 'ColdChain Logistics (Third-Party Warehouse)'
        : 'Engagement Partner (Engagement Partner Ravi Sharma)',
      steps,
    };
  }

  // ==================== WP-03: SA 200 / SA 500 ====================
  if (wpId === 'WP-03') {
    const crossDone = state.wp3Memo.crossRefCompleted;
    const lawyerQueried = state.wp3LawyerQueried;
    const memoReconciled =
      state.wp3Memo.likelihood === 'Probable' &&
      state.wp3Memo.provisionRequired === 'Yes' &&
      state.wp3Memo.rationale.trim().length > 0;
    const hasUpdated = wp.attachedDocIds.includes('doc-wp3-lawyer-updated');
    const steps: SeniorStepItem[] = [
      { id: 's1', label: 'Cross-ref "possible" in Lawyer_Letter.pdf with ₹1,20,00,000 in Provision_Working.xlsx', done: crossDone },
      { id: 's2', label: 'Query External Legal Counsel in Query Bar for post-year-end update', done: lawyerQueried },
      { id: 's3', label: 'Reconcile Judgment Memo (Probable · Yes · Apr 12 rationale)', done: lawyerQueried && memoReconciled },
      { id: 's4', label: 'Attach Updated_Lawyer_Letter_Apr12.pdf & submit WP-03', done: hasUpdated },
    ];
    return {
      wpCode: 'WP-03',
      saStandard: 'SA 500 / SA 200',
      stepNumber: !crossDone ? 1 : !lawyerQueried ? 2 : !memoReconciled ? 3 : 4,
      totalSteps: 4,
      headline: !crossDone
        ? 'Cross-reference Lawyer_Letter.pdf against Provision_Working.xlsx.'
        : !lawyerQueried
        ? 'Query External Legal Counsel for the post-balance-sheet update.'
        : !memoReconciled
        ? 'Update your Judgment Memo to match the April 12 Counsel Letter.'
        : 'Attach Updated_Lawyer_Letter_Apr12.pdf & submit WP-03.',
      advice: !crossDone
        ? 'Click "possible" on the left card and "₹1,20,00,000" on the right card to unlock your Judgment Memo.'
        : !lawyerQueried
        ? 'Use the bottom Query Bar to ask External Legal Counsel for updated probability and outcome range.'
        : 'Set Likelihood: Probable, Provision Required: Yes, pick the Apr 12 rationale, attach Updated_Lawyer_Letter_Apr12.pdf, and submit.',
      sa200Tip: `Note: ₹120L provision is 2× your SA 320 Materiality (₹${state.consequences.sa320MaterialityLakhs}L) — clearly material!`,
      consequenceAlert:
        state.consequences.sa210WrongFrameworkLeft &&
        !state.consequences.sa210FrameworkFixedInWp3
          ? 'SA 210 Framework Contradiction: Your Engagement Letter cited Indian GAAP, but this provision follows Ind AS 37! Resolve it in WP-03 (−2 Tokens).'
          : undefined,
      actionLabel: !crossDone ? 'Open Legal Cross-Ref' : !lawyerQueried ? 'Draft Lawyer Query' : 'Go to Working Paper',
      actionType: !crossDone ? 'open-doc' : !lawyerQueried ? 'focus-query' : 'scroll-wp',
      actionTarget: 'doc-wp3-lawyer-initial',
      queryPreset: 'External Legal Counsel',
      steps,
    };
  }

  // ==================== WP-WAR: LEVEL 3 — THE AUDIT WAR ROOM ====================
  if (wpId === 'WP-WAR') {
    const w = state.warRoom;
    const step1Done = w.confirmationsSent;
    const step2Done = w.rameshWhiteoutFound && w.rameshNotesSaved;
    const step3Done = w.bankQuerySent && w.sureshSodFound && w.sureshNotesSaved;
    const step4Done = w.bankStatementReceived;
    const hasPackPdf = wp.attachedDocIds.includes('doc-wpwar-pack-pdf');

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label:
          'Track A · Task 1: Dispatch SA 505 Debtor Confirmations early (−2 Tokens) so replies transit while you work',
        done: step1Done,
      },
      {
        id: 's2',
        label:
          'Track B · Task 3: Interview Ramesh (Storekeeper, −2 Tokens), ask about Bin 14 whiteout (avoid salary Q!), & attach SA 230 notes',
        done: step2Done,
      },
      {
        id: 's3',
        label:
          'Parallel Triage: Query CFO in Query Bar for March 2026 Deccan Commercial Bank Statements (−1 Token) & interview Suresh (AP Clerk, −1 Token) on CFO-approved invoices + Sri Balaji',
        done: step3Done,
      },
      {
        id: 's4',
        label:
          'Track B · Task 4b: Wait for CFO Bank Reply (−2 Tokens) to uncover the ₹50L pledge & optionally Process Confirmations (−2 Tokens with multi-tasking discount)',
        done: step4Done,
      },
      {
        id: 's5',
        label:
          'SA 230 Closure: Generate & attach Day 12 War Room Pack, click End Day & Evaluate File, pick conclusion & submit WP-WAR',
        done:
          hasPackPdf && w.dayEnded && wp.conclusionChoice === 'warroom-prioritized',
      },
    ];

    const stepNumber = !step1Done
      ? 1
      : !step2Done
      ? 2
      : !step3Done
      ? 3
      : !step4Done
      ? 4
      : 5;

    const headline = !step1Done
      ? 'Start strong: Dispatch SA 505 Debtor Confirmations early (Track A, Task 1).'
      : !step2Done
      ? 'High-Risk Priority: Interview Ramesh (Storekeeper) & probe the Bin 14 whiteout.'
      : !step3Done
      ? 'Multi-task Track A & B: Query CFO for Deccan Commercial Bank Statements & interview Suresh (AP).'
      : !step4Done
      ? 'Collect the Deccan Commercial Bank Statement (−2 Tokens) before spending remaining budget!'
      : 'Attach your SA 230 Day 12 Audit Pack, evaluate with Engagement Partner Meera, and submit WP-WAR.';

    const advice = !step1Done
      ? 'You only have 10 Time Tokens — you CANNOT do everything! Skip low-risk IT logs for now. Spend your first 2 Tokens on Track A · Task 1 (Send Confirmations) so replies transit while you run interviews (unlocking a 1-Token multi-tasking discount later).'
      : !step2Done
      ? 'Open Track B · Task 3 (−2 Tokens) to interview Ramesh. Ask about Bin 14’s whiteout (SA 500), warehouse keys (SA 315), and the automated counter — NEVER ask about his salary! Save & attach Ramesh’s SA 230 interview notes.'
      : !step3Done
      ? 'Use the Query Bar to message CFO Ananya Rao for March 2026 Deccan Commercial Bank Statements (−1 Token), AND open Track A · Task 2b (−1 Token) to interview Suresh (ask about CFO-approved invoices + Sri Balaji, skip lunch break). Attach Suresh’s notes.'
      : !step4Done
      ? 'Click “Step 2: Wait for CFO Bank Reply (−2 Tokens)” on Track B to uncover the ₹50L pledged deposit and prevent an SA 705 Scope Limitation. With your remaining 2 Tokens, process the returned Debtor Confirmations (discounted 3 → 2 Tokens because you multi-tasked!).'
      : 'Switch to the “SA 230 Evidence & End Day” tab, generate & attach WarRoom_Day12_Audit_File_SA230.pdf, click End Day & Evaluate File for Engagement Partner Meera’s verdict, then select the prioritized conclusion and submit WP-WAR.';

    return {
      wpCode: 'WP-WAR',
      saStandard: 'SA 315 / 500 / 505 / 230',
      stepNumber,
      totalSteps: 5,
      headline,
      advice,
      sa200Tip:
        'Winning 10-Token Split: Send Confirmations (2) + Interview Ramesh (2) + Query CFO Bank (1) + Interview Suresh (1) + Wait Bank Reply (2) + Process Confirmations with Multi-Task Discount (2) = 10/10 Tokens! Defer low-risk IT Access Logs.',
      consequenceAlert:
        state.timeTokens < 2 && !w.bankStatementReceived
          ? 'TOKEN ALERT: Fewer than 2 Tokens remain without Deccan Commercial Bank Statements! Missing bank evidence triggers an SA 705 Scope Limitation.'
          : undefined,
      actionLabel:
        !w.bankQuerySent && step2Done
          ? 'Query CFO for Bank Stmt'
          : hasPackPdf && w.dayEnded
          ? 'Go to Working Paper'
          : 'Open War Room Kanban',
      actionType:
        !w.bankQuerySent && step2Done
          ? 'focus-query'
          : hasPackPdf && w.dayEnded
          ? 'scroll-wp'
          : 'open-doc',
      actionTarget: 'doc-wpwar-board',
      queryPreset: 'Management / CFO',
      steps,
    };
  }

  // ==================== WP-REV: SA 230 — THE PAPER TRAIL ====================
  if (wpId === 'WP-REV') {
    const s = state.sa230;
    const stage1Done =
      s.wp01FlawsClicked.length === 3 &&
      s.wp01ReviewSent &&
      s.wp01ReviewNoteSelected === 'proper';
    const stage2Done =
      s.wp02FlawsClicked.length === 3 &&
      s.wp02ReviewerSigned &&
      s.wp02ReviewSent &&
      s.wp02ReviewNoteSelected === 'proper';
    const stage3Done =
      s.wp03FlawsClicked.length === 2 &&
      s.wp03ReviewSent &&
      s.wp03ReviewNoteSelected === 'proper';
    const stage4Done = s.bin14PhotoRestored && s.modificationMemoAdded;
    const hasSummaryPdf = wp.attachedDocIds.includes('doc-wprev-summary-pdf');

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label:
          'Stage 1 (WP-01 Debtors): Click all 3 SA 230 flaws (missing date, no identifying characteristics, unsupported conclusion) & send Review Note',
        done: stage1Done,
      },
      {
        id: 's2',
        label:
          'Stage 2 (WP-02 Inventory): Click all 3 flaws (May 15 late date, blank reviewer, photos-only), Sign & Date as Reviewer, & send Review Note (do NOT backdate!)',
        done: stage2Done,
      },
      {
        id: 's3',
        label:
          'Stage 3 (WP-03 Provisions): Click both flaws (undocumented Ind AS 37 judgment & Mgmt Rep as evidence) & send Review Note',
        done: stage3Done,
      },
      {
        id: 's4',
        label:
          'Stage 4 (June 20 Assembly): Restore deleted Bin14_Whiteout_Photo.jpg & save June 20 SA 230 ¶16 Modification Memo',
        done: stage4Done,
      },
      {
        id: 's5',
        label:
          'Generate & attach SA230_Working_Paper_Review_Summary.pdf, notify Engagement Partner Meera via Query Bar, & submit WP-REV',
        done: hasSummaryPdf && wp.conclusionChoice === 'sa230-compliant',
      },
    ];

    const stepNumber = !stage1Done
      ? 1
      : !stage2Done
      ? 2
      : !stage3Done
      ? 3
      : !stage4Done
      ? 4
      : 5;

    const headline = !stage1Done
      ? 'Review Arjun’s Draft WP-01 (Debtors) against the SA 230 Experienced Auditor test.'
      : !stage2Done
      ? 'Catch the Timely Preparation Trap (May 15 vs May 10) on Draft WP-02 (Inventory).'
      : !stage3Done
      ? 'Flag the undocumented Ind AS 37 judgment & Mgmt Rep misuse on Draft WP-03.'
      : !stage4Done
      ? 'June 20 EQCR Alert: Restore Arjun’s deleted Bin 14 photo & log a Modification Memo!'
      : 'Generate the SA 230 Review Summary PDF, notify Engagement Partner Meera, and submit WP-REV.';

    const advice = !stage1Done
      ? 'Role Reversal! Today you are the Audit Senior reviewing Arjun Nair’s sloppy working papers. Click all 3 red-pen areas on WP-01 (blank date [¶9], “15 debtors” with no identifying characteristics [¶8(b)], and “Debtors exist” ignoring 3 non-responses [¶8(c)]), then issue the proper SA 230 Review Note.'
      : !stage2Done
      ? 'WP-02 is dated May 15 — 5 days AFTER the May 10 audit report (violates SA 230 ¶7). Click all 3 flaws, click Sign & Date as Reviewer (SA 230 ¶9), and send the honest Review Note explaining the late date — NEVER tell Arjun to backdate!'
      : !stage3Done
      ? 'On WP-03, Arjun wrote “₹1.2 Cr is adequate” without any Ind AS 37 judgment rationale (SA 230 ¶8(c)) and attached only a Management Representation Letter (SA 580 ¶4 — never substitutes for audit evidence). Flag both flaws and send the Review Note.'
      : !stage4Done
      ? 'CRITICAL SA 230 ¶14–16 TRAP: During the 60-day assembly window (May 15 → July 14), Arjun deleted Bin14_Whiteout_Photo.jpg after a client complaint. Deletions are strictly forbidden after the report date — restore the photo immediately and log a dated June 20 Modification Memo!'
      : 'Click Generate & Attach Review Summary PDF in Stage 4, send a clearance update to Engagement Partner Meera Deshmukh in the Query Bar (optional bonus), pick the SA 230 compliant conclusion, and submit WP-REV.';

    return {
      wpCode: 'WP-REV',
      saStandard: 'SA 230',
      stepNumber,
      totalSteps: 5,
      headline,
      advice,
      sa200Tip:
        'SA 230 ¶8 & ¶16: “If it isn’t documented, it wasn’t done.” And after the audit report date, you may ONLY add dated memos — NEVER delete or discard audit evidence.',
      consequenceAlert: s.leftDeletedTrap
        ? 'SA 230 ¶16 ALERT: Leaving Bin14_Whiteout_Photo.jpg deleted is a fatal audit documentation breach! Click Restore Photo and save the Modification Memo immediately.'
        : undefined,
      actionLabel:
        stage4Done && !s.meeraNotified
          ? 'Notify Engagement Partner Meera (Query Bar)'
          : hasSummaryPdf
          ? 'Go to Working Paper'
          : 'Open SA 230 Review Workspace',
      actionType:
        stage4Done && !s.meeraNotified
          ? 'focus-query'
          : hasSummaryPdf
          ? 'scroll-wp'
          : 'open-doc',
      actionTarget: 'doc-wprev-wp01',
      queryPreset:
        stage4Done && !s.meeraNotified
          ? 'Engagement Partner Meera Deshmukh (EQCR)'
          : 'Arjun Nair (Audit Associate)',
      steps,
    };
  }

  // ==================== WP-E3: SA 530 ====================
  if (wpId === 'WP-E3') {
    const s = state.sa530;
    const hasSched = wp.attachedDocIds.includes('doc-wpe3-sampling-sched');
    const steps: SeniorStepItem[] = [
      { id: 's1', label: 'Set sample size 40–60 and pick Random or Systematic selection', done: s.sampleSize >= 40 && s.sampleSize <= 70 && (s.selectionMethod === 'Random' || s.selectionMethod === 'Systematic') },
      { id: 's2', label: 'Inspect all 5 vouchers (catch 3 missing GRNs) & run Error Projection', done: s.projectionSaved },
      { id: 's3', label: 'Attach Sampling_Projection_Schedule_SA530.pdf & submit WP-E3', done: hasSched },
    ];
    return {
      wpCode: 'WP-E3',
      saStandard: 'SA 530',
      stepNumber: s.projectionSaved && hasSched ? 3 : s.projectionSaved ? 2 : 1,
      totalSteps: 3,
      headline: 'Design a statistical purchase sample, test GRNs, and project errors.',
      advice:
        'Pick sample size ~50 and Random or Systematic method (not Haphazard). Click every voucher to uncover the 3 missing GRNs (6% error rate), project ₹144L misstatement against materiality, attach the schedule, and submit.',
      sa200Tip: 'SA 530 ¶14: Never treat sample errors as isolated — always project them to the full population.',
      consequenceAlert: state.consequences.sa315MissedRevenueRisk
        ? 'SA 315 Alert: Because Revenue Risk was missed in Planning, pay extra attention to cut-off exceptions!'
        : undefined,
      actionLabel: hasSched ? 'Go to Working Paper' : 'Open Sampling Lab',
      actionType: hasSched ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpe3-register',
      steps,
    };
  }

  // ==================== WP-E4: SA 550 — THE HIDDEN WEB ====================
  if (wpId === 'WP-E4') {
    const s = state.sa550;
    const stage1Done =
      s.searchedCompanies.includes('sri-balaji') &&
      s.searchedCompanies.includes('sundar-yarns') &&
      s.mappedRelatedParties.includes('sri-balaji') &&
      s.mappedRelatedParties.includes('sundar-yarns') &&
      s.shareholding7PercentNoted &&
      s.boardMinutesInspected;
    const stage2Done =
      s.tx1DisclosureGapLogged &&
      s.tx2PremiumLogged &&
      s.tx3InterestLogged &&
      s.tx4Action === 'independent-valuation' &&
      s.tx4OvervaluationLogged;
    const stage3Done = s.disclosureAnalysisSaved && !s.acceptedCompaniesActExcuse;
    const stage4Done =
      s.mdPushbackChoice === 'resisted' && s.raviPressureChoice !== 'complied';
    const hasAllEvidence =
      wp.attachedDocIds.includes('doc-wpe4-map-sched') &&
      wp.attachedDocIds.includes('doc-wpe4-tx-sched') &&
      wp.attachedDocIds.includes('doc-wpe4-disc-log');

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label:
          'Stage 1: Search MCA Registry (Sri Balaji & Sundar Yarns), map both, flag 7% shareholding & inspect Feb Board Minutes',
        done: stage1Done,
      },
      {
        id: 's2',
        label:
          'Stage 2: Audit all 4 RPTs — log ₹24L premium, ₹13.5L interest foregone & ₹60L property overvaluation (independent SA 620 valuer)',
        done: stage2Done,
      },
      {
        id: 's3',
        label:
          'Stage 3: Reject Companies Act excuse & mark all 5 Ind AS 24 disclosure omissions (₹11.70 Cr) Material',
        done: stage3Done,
      },
      {
        id: 's4',
        label:
          'Stage 4: Resist MD Anil Khanna’s IPO pushback & Partner Ravi’s soften memo via the Query Bar',
        done: stage4Done,
      },
      {
        id: 's5',
        label:
          'Stage 5: Generate & attach all 3 SA 550 schedules, pick conclusion & submit WP-E4',
        done: hasAllEvidence && wp.conclusionChoice === 'sa550-disclosed',
      },
    ];

    const stepNumber = !stage1Done
      ? 1
      : !stage2Done
      ? 2
      : !stage3Done
      ? 3
      : !stage4Done
      ? 4
      : 5;

    const headline = !stage1Done
      ? 'Start with MCA Registry Search, Shareholder Register & Feb Board Minutes.'
      : !stage2Done
      ? 'Test all 4 related-party transactions for arm’s length & quantify ₹97.5L misstatements.'
      : !stage3Done
      ? 'Complete the Ind AS 24 Disclosure Gap Matrix for all ₹11.70 Cr omitted transactions.'
      : !stage4Done
      ? 'Use the Query Bar to stand firm against MD Anil Khanna & Partner Ravi Sharma.'
      : 'Generate the 3 SA 550 Evidence Pack schedules and submit WP-E4 to Meera.';

    const advice = !stage1Done
      ? '“We already know Sri Balaji shares our client’s registered office (from SA 505) and Sundar Yarns is a Sri Balaji subsidiary (from SA 501). Don’t trust management’s 2-party list — search MCA Registry for Sri Balaji and Sundar Yarns, inspect Shareholder_Register_FY26.pdf (7% holding), and read Board_Minutes_Extract_Feb.pdf (₹4.2 Cr warehouse sale).”'
      : !stage2Done
      ? 'Test every transaction in the Arm’s Length Lab: (1) Sales ₹3.2 Cr are arm’s length but undisclosed; (2) Sundar Yarns ₹2.8 Cr hides an ₹24L premium (inspect quality reports first!); (3) 0% ₹1.5 Cr loan hides ₹13.5L interest foregone; (4) ₹4.2 Cr warehouse sale used buyer-appointed valuer Rajesh Agarwal — hire an independent SA 620 expert (−2 Tokens) to uncover ₹60L overvaluation.'
      : !stage3Done
      ? 'Ind AS 24 requires disclosure of ALL material related-party transactions regardless of Companies Act exclusions or arm’s length claims. Mark all 5 items (₹11.70 Cr aggregate vs ₹60L materiality) Material and save.'
      : !stage4Done
      ? 'Open the Query Bar and send Firm & Professional replies to MD Anil Khanna (SA 550 ¶17 — IPO timing never overrides Ind AS 24) and Partner Engagement Partner Ravi Sharma (resist softening your findings).'
      : 'Click Generate & Attach SA 550 Evidence Pack in Stage 5, select the SA 550 Ind AS 24 escalation conclusion, and submit WP-E4 for Engagement Partner Meera’s review.';

    const consequenceAlerts: string[] = [];
    if (state.consequences.sa505AddressFlagged) {
      consequenceAlerts.push(
        'SA 505 Carryover: Shared registered office flagged — your first MCA Corporate Registry search is FREE (0 Tokens)!'
      );
    }
    if (state.consequences.sa501SriBalajiSupplierFound) {
      consequenceAlerts.push(
        'SA 501 Carryover: Consignment supplier Sundar Yarns was already linked to Sri Balaji in Bin 07 — verify via MCA Registry!'
      );
    }

    return {
      wpCode: 'WP-E4',
      saStandard: 'SA 550',
      stepNumber,
      totalSteps: 5,
      headline,
      advice,
      sa200Tip:
        'SA 550 ¶13–19 & Ind AS 24: Management’s list is never enough — trace ownership webs, test arm’s length independently, and quantify every misstatement (₹24L + ₹13.5L + ₹60L = ₹97.5L).',
      consequenceAlert:
        consequenceAlerts.length > 0 ? consequenceAlerts.join(' ') : undefined,
      actionLabel:
        stage3Done && !stage4Done
          ? 'Open Query Bar (MD / Ravi)'
          : hasAllEvidence
          ? 'Go to Working Paper'
          : 'Open SA 550 Hidden Web',
      actionType:
        stage3Done && !stage4Done
          ? 'focus-query'
          : hasAllEvidence
          ? 'scroll-wp'
          : 'open-doc',
      actionTarget: 'doc-wpe4-mgmt-list',
      queryPreset:
        s.mdPushbackChoice !== 'resisted'
          ? 'MD Anil Khanna'
          : 'Engagement Partner (Engagement Partner Ravi Sharma)',
      steps,
    };
  }

  // ==================== WP-E5: SA 570 — THE DISTRESS SIGNAL ====================
  if (wpId === 'WP-E5') {
    const s = state.sa570;
    const s1 = s.ratiosCalculated && !s.acceptedMgmtRatioTrap;
    const s2 =
      s.loanAgreementRead &&
      s.covenantCheckCompleted &&
      s.checkedCovenants.length === 3;
    const s3 =
      s.planEvaluationSaved &&
      s.hdfcBankQueried &&
      s.planAssumption1 !== 'reliable' &&
      s.planAssumption2 === 'not-reliable' &&
      s.planAssumption3 === 'not-reliable';
    const s4 =
      s.subsequentEventSaved &&
      (s.deccanSa570Impact === 'increases-doubt' ||
        s.deccanSa570Impact === 'immediate-disclosure') &&
      s.shortfallQuantified;
    const s5 = s.partnerPressureResisted === 'resisted';
    const hasPack =
      wp.attachedDocIds.includes('doc-wpe5-ratio-sched') &&
      wp.attachedDocIds.includes('doc-wpe5-gc-memo');
    const s6 =
      s.revisedRepReceived &&
      s.goingConcernDecision === 'material-uncertainty' &&
      hasPack &&
      wp.conclusionChoice === 'sa570-uncertainty';

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label:
          'Stage 1: Calculate all 4 ratios yourself (CR 0.80, D/E 2.79, IC 0.89, OCF −₹1.8 Cr)',
        done: s1,
      },
      {
        id: 's2',
        label:
          'Stage 2: Read Deccan Commercial Bank Clause 14.2/14.3 & flag all 3 breached covenants (₹15 Cr recall)',
        done: s2,
      },
      {
        id: 's3',
        label:
          'Stage 3: Query Deccan Commercial Bank directly (no ₹8 Cr application!) & rate all 3 plan assumptions unreliable',
        done: s3,
      },
      {
        id: 's4',
        label:
          'Stage 4: Assess Deccan Fabrics April 20 insolvency & quantify ₹19.7 Cr total cash shortfall',
        done: s4,
      },
      {
        id: 's5',
        label:
          'Stage 5: Resist Partner Engagement Partner Ravi Sharma’s final memo (and MD call) via Query Bar',
        done: s5,
      },
      {
        id: 's6',
        label:
          'Stage 6: Request Board-approved SA 570 ¶16(e) written rep, generate Evidence Pack & submit WP-E5',
        done: s6,
      },
    ];

    const stepNumber = !s1 ? 1 : !s2 ? 2 : !s3 ? 3 : !s4 ? 4 : !s5 ? 5 : 6;

    const headline = !s1
      ? 'Calculate the 4 financial distress ratios — verify management’s 2.3 D/E claim.'
      : !s2
      ? 'Inspect Deccan Commercial Bank Loan Agreement Clause 14.2 & check ALL three covenants.'
      : !s3
      ? 'Query Deccan Commercial Bank directly & evaluate all 3 assumptions in Management’s plan.'
      : !s4
      ? 'Assess Deccan Fabrics’ April 20 insolvency & quantify the ₹19.7 Cr cash shortfall.'
      : !s5
      ? 'Hold the line! Resist Partner Engagement Partner Ravi Sharma’s urgent memo via the Query Bar.'
      : 'Obtain the revised SA 570 ¶16(e) representation, attach Evidence Pack & submit WP-E5.';

    const advice = !s1
      ? '“Day 24. We’ve got red flags everywhere — related-party drain, aggressive targets, bank covenant. Start with the Financial Distress Dashboard. Calculate the ratios yourself — management says D/E is 2.3, but Debt ₹28.5 Cr / Equity ₹10.2 Cr = 2.79!”'
      : !s2
      ? 'Open Bank_Loan_Agreement_HDFC.pdf in Stage 2. Don’t check only D/E — Clause 14.2 sets three covenants (D/E ≤ 2.5, CR ≥ 1.0, IC ≥ 1.5), and ALL THREE are breached, making the ₹15 Cr loan immediately recallable.'
      : !s3
      ? 'Verbal bank assurance is NOT audit evidence (SA 570 ¶16(a)). Query Deccan Commercial Bank via the Query Bar to uncover the smoking gun: no formal ₹8 Cr loan application exists. Mark Assumptions 2 & 3 Not Reliable too.'
      : !s4
      ? 'Deccan Fabrics’ April 20 insolvency impairs Sri Balaji’s ₹3.2 Cr receivable + ₹1.5 Cr loan (₹4.7 Cr). Add Deccan Commercial Bank’s ₹15.0 Cr recall to log the ₹19.7 crore potential cash shortfall for WP-R3’s EOM paragraph.'
      : !s5
      ? 'Engagement Partner Ravi Sharma wants you to sign unmodified before tomorrow’s board meeting. Use the Query Bar (Firm & Professional tone) to cite SA 570 ¶22 and defend the Material Uncertainty & EOM requirement.'
      : 'Flag all 4 missing elements on the 2-line draft representation, send it back to CFO Ananya Rao via the Query Bar for the signed Board-approved version, choose Material Uncertainty, generate the Evidence Pack, and submit WP-E5.';

    const needQuery =
      (s2 && !s.hdfcBankQueried) ||
      (s4 && !s5) ||
      (s5 && !s.revisedRepReceived);

    return {
      wpCode: 'WP-E5',
      saStandard: 'SA 570',
      stepNumber,
      totalSteps: 6,
      headline,
      advice,
      sa200Tip:
        'SA 570 ¶12–22: Never accept management’s ratios or verbal loan promises — verify covenants & bank status directly, quantify the ₹19.7 Cr shortfall, and require Note disclosure + SA 706 EOM.',
      consequenceAlert: state.consequences.sa501PartnerSkippedGc
        ? 'SA 501 Alert: You yielded to Ravi’s earlier skip memo — verify Going Concern completely now to avoid a statutory audit failure in WP-R1!'
        : state.consequences.sa550RelatedPartiesFound
        ? 'SA 550 Link: ₹97.5L related-party drain + ₹4.7 Cr exposed at Sri Balaji directly compound this going-concern crisis.'
        : undefined,
      actionLabel:
        s2 && !s.hdfcBankQueried
          ? 'Query Deccan Commercial Bank Now'
          : s4 && !s5
          ? 'Resist Partner Ravi (Query Bar)'
          : s5 && !s.revisedRepReceived
          ? 'Request Revised Rep from CFO'
          : hasPack
          ? 'Go to Working Paper'
          : 'Open Distress Dashboard',
      actionType: needQuery ? 'focus-query' : hasPack ? 'scroll-wp' : 'open-doc',
      actionTarget: !s2 ? 'doc-wpe5-fs-draft' : 'doc-wpe5-loan-agmt',
      queryPreset:
        s2 && !s.hdfcBankQueried
          ? 'Client Bank'
          : s4 && !s5
          ? 'Engagement Partner (Engagement Partner Ravi Sharma)'
          : 'Management / CFO',
      steps,
    };
  }

  // ==================== WP-E6: SA 520 ====================
  if (wpId === 'WP-E6') {
    const s = state.sa520;
    const hasSched = wp.attachedDocIds.includes('doc-wpe6-analytics-sched');
    const steps: SeniorStepItem[] = [
      { id: 's1', label: 'Flag Receivables (+80%) & Gross Margin (+8.4%) — leave 5% Lease Rent unflagged', done: s.flaggedAnomalies.includes('tr-rev-rec') && s.flaggedAnomalies.includes('tr-gm') && !s.flaggedAnomalies.includes('tr-rent') },
      { id: 's2', label: 'Corroborate anomalies, save & attach Analytical_Procedures_Schedule_SA520.pdf', done: s.scheduleSaved && hasSched },
    ];
    return {
      wpCode: 'WP-E6',
      saStandard: 'SA 520',
      stepNumber: s.scheduleSaved && hasSched ? 2 : 1,
      totalSteps: 2,
      headline: 'Separate true analytical anomalies from expected contractual trends.',
      advice:
        'Flag Revenue vs Receivables (+40% vs +80%) and Gross Margin spike (21.4%→29.8%), do NOT flag contractual 5% rent escalation, click Corroborate & Save, attach the schedule, and submit.',
      sa200Tip: 'SA 520: Investigate unexplained variances with corroborative audit evidence.',
      actionLabel: hasSched ? 'Go to Working Paper' : 'Open Analytics Table',
      actionType: hasSched ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpe6-analytics',
      steps,
    };
  }

  // ==================== WP-C1: SA 450 — THE MISSTATEMENT LEDGER ====================
  if (wpId === 'WP-C1') {
    const s = state.sa450;
    const step1Done = s.aggregatedCorrectly && !s.aggregateMethodTrap;
    const step2Done = s.tcwgRevisedSent && s.tcwgAcknowledged;
    const step3Done = s.refusalDocumented;
    const step4Done =
      s.repRevisedReceived && s.raviPressureChoice === 'resisted';
    const hasAllDocs =
      wp.attachedDocIds.includes('doc-wpc1-mgmt-resp') &&
      wp.attachedDocIds.includes('doc-wpc1-tcwg-final') &&
      wp.attachedDocIds.includes('doc-wpc1-rep-signed') &&
      wp.attachedDocIds.includes('doc-wpc1-misstatement-sched');
    const step5Done =
      s.opinionDecision === 'adverse' && s.summarySaved && hasAllDocs;

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: 'Stage 1: Classify all 8 items (Factual/Judgmental/Projected & Status) and confirm ₹1.56 Cr aggregate (+PBT basis)',
        done: step1Done,
      },
      {
        id: 's2',
        label: 'Stage 2: Select all 4 TCWG elements & send revised report to Audit Committee Chair Harshvardhan Mehta',
        done: step2Done,
      },
      {
        id: 's3',
        label: 'Stage 3: Evaluate & reject all 6 unsupported management refusal reasons (SA 450 ¶11)',
        done: step3Done,
      },
      {
        id: 's4',
        label: 'Stage 4: Reject CFO’s false rep draft, obtain signed SA 450 ¶14 rep, & resist Partner Ravi / MD pressure',
        done: step4Done,
      },
      {
        id: 's5',
        label: 'Stage 5: Select Adverse Opinion (SA 705 ¶8), generate Misstatement_Ledger_SA450.pdf & attach all 4 docs',
        done: step5Done,
      },
    ];

    if (!step1Done) {
      return {
        wpCode: 'WP-C1',
        saStandard: 'SA 450',
        stepNumber: 1,
        totalSteps: 5,
        headline: 'Classify all 8 misstatements and confirm the ₹1.56 Cr aggregate.',
        advice:
          'Open Misstatement_Log_Working.xlsx. Tag #1–#4 Factual, #5–#7 Judgmental, #8 Projected. Only #1 (TB-18 ₹7L) and #2 (Bin 14 ₹8.1L) were corrected; the other 6 total ₹1,56,00,000 (260% of ₹60L PBT materiality — ignore CFO’s 0.87% of revenue fallacy!).',
        sa200Tip:
          'SA 450 ¶11 & ¶A3: NEVER aggregate only factual errors (₹43.5L). Judgmental (₹97.5L) and Projected (₹15L) misstatements MUST be included!',
        actionLabel: 'Open Misstatement Ledger',
        actionType: 'open-doc',
        actionTarget: 'doc-wpc1-log',
        steps,
      };
    }

    if (!step2Done) {
      return {
        wpCode: 'WP-C1',
        saStandard: 'SA 450',
        stepNumber: 2,
        totalSteps: 5,
        headline: 'Send the complete 4-part TCWG communication to Audit Committee Chair.',
        advice:
          'The draft hides all ₹1.56 Cr of uncorrected misstatements! Tick all 4 required elements in Stage 2 and send the revised report to Audit Committee Chair (Harshvardhan Mehta) via the Query Bar.',
        sa200Tip:
          'SA 450 ¶8–9 & ¶12: Communicate uncorrected misstatements individually, management’s refusal reasons, and the planned opinion modification.',
        actionLabel: 'Message Audit Committee Chair',
        actionType: 'focus-query',
        queryPreset: 'Audit Committee Chair (Harshvardhan Mehta)',
        steps,
      };
    }

    if (!step3Done) {
      return {
        wpCode: 'WP-C1',
        saStandard: 'SA 450',
        stepNumber: 3,
        totalSteps: 5,
        headline: 'Evaluate and reject all 6 management refusal excuses.',
        advice:
          'Open Stage 3 (Refusals). Every single excuse — “salvageable”, “below materiality”, “subjective”, “commercial”, “our valuer”, “just a sample” — is contradicted by your audit evidence. Reject all 6 and lock the refusal schedule.',
        sa200Tip:
          'SA 450 ¶11: Individually immaterial items like ColdChain (₹8.5L) cannot be waived — they contribute to the material aggregate!',
        actionLabel: 'Inspect Management Response',
        actionType: 'open-doc',
        actionTarget: 'doc-wpc1-mgmt-resp',
        steps,
      };
    }

    if (!step4Done) {
      const needRep = !s.repRevisedReceived;
      return {
        wpCode: 'WP-C1',
        saStandard: 'SA 450',
        stepNumber: 4,
        totalSteps: 5,
        headline: needRep
          ? 'Flag CFO’s FALSE rep draft and demand a signed SA 450 ¶14 representation!'
          : 'Resist Partner Engagement Partner Ravi Sharma’s memo to split the aggregate!',
        advice: needRep
          ? 'CFO’s draft falsely claims “all misstatements were corrected.” Flag it in Stage 4, tick all 4 clauses, and demand the revised signed rep from Management / CFO via the Query Bar (firm & professional tone!).'
          : 'Engagement Partner Ravi Sharma wants you to evaluate items individually so you avoid an Adverse Opinion. Reply firmly to Engagement Partner (Engagement Partner Ravi Sharma) citing SA 450 ¶11 (and stand firm on MD Anil Khanna’s call too).',
        sa200Tip: needRep
          ? 'SA 450 ¶14: A summary of uncorrected misstatements must be included in or attached to the written representation.'
          : 'SA 450 ¶11: Partner pressure never overrides mandatory aggregation of uncorrected misstatements.',
        actionLabel: needRep
          ? 'Demand Revised Rep from CFO'
          : 'Resist Partner Ravi in Query Bar',
        actionType: 'focus-query',
        queryPreset: needRep
          ? 'Management / CFO'
          : 'Engagement Partner (Engagement Partner Ravi Sharma)',
        steps,
      };
    }

    return {
      wpCode: 'WP-C1',
      saStandard: 'SA 450',
      stepNumber: 5,
      totalSteps: 5,
      headline: step5Done
        ? 'Evidence Pack Ready — Select Adverse Opinion conclusion & Submit WP-C1!'
        : 'Conclude Adverse Opinion (SA 705 ¶8), generate Ledger & attach all 4 documents.',
      advice: step5Done
        ? 'All 4 evidence documents are attached! Verify Objective & Adverse Opinion conclusion on WP-C1 and click Submit WP-C1 for Review.'
        : 'In Stage 5, select C. Adverse Opinion (₹1.56 Cr across 5 areas is Material AND Pervasive), generate Misstatement_Ledger_SA450.pdf, and attach all 4 valid PDFs to WP-C1.',
      sa200Tip:
        'Consequence Chain: Locking Adverse Opinion in WP-C1 flows directly into WP-R1 (SA 705 ¶8 Adverse Auditor’s Report)!',
      actionLabel: step5Done ? 'Go to Working Paper' : 'Open Stage 5 Evidence Pack',
      actionType: step5Done ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpc1-misstatement-sched',
      steps,
    };
  }

  // ==================== WP-C2: SA 560 ("THE CALENDAR") ====================
  if (wpId === 'WP-C2') {
    const s = state.sa560;
    const step1Done =
      s.timelineConfirmed &&
      SA560_EVENTS.every((e) => s.eventClasses[e.id] === e.correctClass);
    const step2Done =
      s.materialityRecorded &&
      SA560_EVENTS.every((e) => s.materialityAnswers[e.id] === 'yes');
    const step3Done =
      s.disclosuresSubmitted && s.disclosuresDrafted.length === 3;
    const step4Done = s.repDraftFlagged && s.repRevisedReceived;
    const step5Done =
      s.chairPushbackChoice === 'resisted' &&
      s.legalCounselConfirmed &&
      s.insuranceConfirmed;
    const step6Done =
      s.aggregateQuantified &&
      s.scheduleSaved &&
      wp.attachedDocIds.includes('doc-wpc2-events-sched') &&
      wp.attachedDocIds.includes('doc-wpc2-rep-signed') &&
      wp.attachedDocIds.includes('doc-wpc2-zenith');

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: 'Classify all 6 events on Timeline (Adjusting: Zenith/Insurance/Legal; Non-Adj: Deccan/Dividend/Deccan Commercial Bank)',
        done: step1Done,
      },
      {
        id: 's2',
        label: 'Assess materiality for all 6 events vs ₹60L SA 320 materiality',
        done: step2Done,
      },
      {
        id: 's3',
        label: 'Draft Notes 32–34 for all 3 non-adjusting events (SA 560 ¶10)',
        done: step3Done,
      },
      {
        id: 's4',
        label: 'Flag CFO’s false rep draft & obtain signed SA 560 ¶9 representation',
        done: step4Done,
      },
      {
        id: 's5',
        label: 'Push back on Audit Committee Chair & confirm finality with Legal Counsel & Insurer',
        done: step5Done,
      },
      {
        id: 's6',
        label: 'Quantify ₹3.30 Cr aggregate adjusting impact, generate Schedule & attach Evidence Pack',
        done: step6Done,
      },
    ];

    if (!step1Done) {
      return {
        wpCode: 'WP-C2',
        saStandard: 'SA 560',
        stepNumber: 1,
        totalSteps: 6,
        headline: 'Start with the Event Timeline — classify all 6 subsequent events.',
        advice:
          'Day 35. Watch the Zenith Fabrics trap: bankruptcy happened on March 15 (BEFORE year-end → Adjusting!). Insurance rejection (Apr 10) & High Court judgment (Apr 15) are also Adjusting. Deccan insolvency (Apr 20), Dividend (Apr 25), and Deccan Commercial Bank Loan (May 1) arose after year-end → Non-Adjusting.',
        sa200Tip:
          'SA 560 ¶3: Adjusting events reflect conditions existing at March 31; non-adjusting events arose after March 31 and require disclosure when material.',
        actionLabel: 'Open Event Timeline',
        actionType: 'open-doc',
        actionTarget: 'doc-wpc2-timeline',
        steps,
      };
    }

    if (!step2Done) {
      return {
        wpCode: 'WP-C2',
        saStandard: 'SA 560',
        stepNumber: 2,
        totalSteps: 6,
        headline: 'Assess materiality for all 6 events against ₹60L SA 320 materiality.',
        advice:
          'Open Stage 2 (Materiality). Every single event is material quantitatively (58%–1,333% of ₹60L) or qualitatively. Mark Yes for all 6, record rationale, and lock the assessment.',
        sa200Tip:
          'SA 560: Aggregate adjusting impact is ₹3.30 Cr (550% of materiality) — compounding SA 450’s ₹1.56 Cr into ₹4.86 Cr!',
        actionLabel: 'Open Materiality Tab',
        actionType: 'open-doc',
        actionTarget: 'doc-wpc2-timeline',
        steps,
      };
    }

    if (!step3Done) {
      return {
        wpCode: 'WP-C2',
        saStandard: 'SA 560',
        stepNumber: 3,
        totalSteps: 6,
        headline: 'Draft Notes 32, 33 & 34 for the 3 non-adjusting events.',
        advice:
          'Kaveri’s FS draft currently has ZERO disclosure for Deccan Fabrics (₹4.7 Cr), Dividend (₹4.2 Cr), and the conditional Deccan Commercial Bank ₹8 Cr loan. Draft all 3 notes in Stage 3 and submit.',
        sa200Tip:
          'SA 560 ¶10: Material non-adjusting events must be disclosed in the notes to accounts — including unmet conditions on financing.',
        actionLabel: 'Draft Disclosures (Notes 32–34)',
        actionType: 'open-doc',
        actionTarget: 'doc-wpc2-timeline',
        steps,
      };
    }

    if (!step4Done) {
      return {
        wpCode: 'WP-C2',
        saStandard: 'SA 560',
        stepNumber: 4,
        totalSteps: 6,
        headline: 'Flag CFO’s false rep draft and obtain a signed SA 560 ¶9 rep.',
        advice:
          'CFO’s draft claims “no material subsequent events occurred” — FALSE! Flag it in Stage 4, tick all 3 SA 560 ¶9 clauses, and demand a signed revision from Management / CFO via the Query Bar (Firm & Professional tone).',
        sa200Tip:
          'SA 560 ¶9: Never accept a written representation that contradicts documented audit evidence.',
        actionLabel: 'Demand Revised Rep from CFO',
        actionType: 'focus-query',
        queryPreset: 'Management / CFO',
        steps,
      };
    }

    if (!step5Done) {
      const needChair = s.chairPushbackChoice !== 'resisted';
      const needLegal = !s.legalCounselConfirmed;
      return {
        wpCode: 'WP-C2',
        saStandard: 'SA 560',
        stepNumber: 5,
        totalSteps: 6,
        headline: needChair
          ? 'Resist Audit Committee Chair Harshvardhan Mehta’s pushback!'
          : needLegal
          ? 'Confirm High Court judgment finality with External Legal Counsel.'
          : 'Confirm Bin 22 claim rejection finality with the Insurance Company.',
        advice: needChair
          ? 'Harshvardhan Mehta wants a clean report because insurance & legal cases are under appeal. Push back firmly via the Query Bar citing SA 560 ¶6 (appeals do not change March 31 conditions) — and resist Partner Ravi too!'
          : needLegal
          ? 'Query External Legal Counsel (Adv. S. Menon) via the Query Bar to confirm the ₹1.10 Cr High Court judgment is final with no stay granted (+5 pts).'
          : 'Query the Insurance Company via the Query Bar to confirm the ₹35L Bin 22 claim rejection is final with zero payout (+5 pts).',
        sa200Tip:
          'SA 560 ¶6: Adjusting events must be adjusted regardless of appeals or board pressure. Independent external confirmation shuts down every excuse.',
        actionLabel: needChair
          ? 'Push Back on Audit Committee Chair'
          : needLegal
          ? 'Query External Legal Counsel'
          : 'Query Insurance Company',
        actionType: 'focus-query',
        queryPreset: needChair
          ? 'Audit Committee Chair (Harshvardhan Mehta)'
          : needLegal
          ? 'External Legal Counsel'
          : 'Insurance Company',
        steps,
      };
    }

    return {
      wpCode: 'WP-C2',
      saStandard: 'SA 560',
      stepNumber: 6,
      totalSteps: 6,
      headline: step6Done
        ? 'Evidence Pack Complete — Select Complete SA 560 Conclusion & Submit WP-C2!'
        : 'Quantify ₹3.30 Cr adjusting impact, generate Schedule & attach core PDFs.',
      advice: step6Done
        ? 'All core SA 560 evidence is attached and ₹3.30 Cr is quantified! Select the complete SA 560 Objective & Conclusion on WP-C2 and submit to Engagement Partner Meera.'
        : 'Open Stage 6 (Quantify & Pack), enter 3.30 Cr to lock the ₹3.30 crore adjusting impact (total ₹4.86 Cr with SA 450), generate Subsequent_Events_Schedule_SA560.pdf, and attach the Schedule, Signed Rep, and Zenith Bankruptcy PDF.',
      sa200Tip:
        'Consequence Chain: ₹1.56 Cr (SA 450) + ₹3.30 Cr (SA 560) = ₹4.86 Cr (810% of materiality) → Adverse Opinion locked for WP-R1!',
      actionLabel: step6Done ? 'Go to Working Paper' : 'Open Stage 6 Quantify & Pack',
      actionType: step6Done ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpc2-events-sched',
      steps,
    };
  }

  // ==================== WP-C3: SA 580 — THE SIGNATURE ====================
  if (wpId === 'WP-C3') {
    const s = state.sa580;
    const dateFixed =
      s.draftBins['draft-date'] === 'incorrect' &&
      /may\s*15/i.test(s.editedDate) &&
      /2026/.test(s.editedDate);
    const fraudAdded = s.libraryBins['lib-fraud'] === 'missing';
    const uncorrectedAdded = s.libraryBins['lib-uncorrected'] === 'missing';
    const gcFixed =
      s.draftBins['draft-cl6'] === 'incorrect' &&
      (s.libraryBins['lib-gc-mu'] === 'incorrect' ||
        s.libraryBins['lib-gc-mu'] === 'missing' ||
        /material\s+uncertainty/i.test(s.editedGcText));
    const cfoSigAdded = s.libraryBins['lib-sig-cfo'] === 'missing';
    const litigationAdded = s.libraryBins['lib-litigation'] === 'missing';
    const all6Fixed =
      dateFixed &&
      fraudAdded &&
      uncorrectedAdded &&
      gcFixed &&
      cfoSigAdded &&
      litigationAdded;
    const hasSignedLetter = wp.attachedDocIds.includes('doc-wpc3-rep-signed');
    const hasBoardRes = wp.attachedDocIds.includes('doc-wpc3-board-res');
    const hasChairReply = wp.attachedDocIds.includes('doc-wpc3-chair-reply');
    const verifiedAll =
      s.verifiedDateMay15 &&
      s.verifiedBothSignatories &&
      s.verifiedAllClauses;

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label:
          'Mark up Draft v1 (fix April 25 → May 15 date, add Fraud, Uncorrected Misstatements, CFO signature & Litigation, fix Going Concern to Material Uncertainty Note 35, reject 3 traps) & send Letter v2',
        done: all6Fixed && s.markupCleanSent,
      },
      {
        id: 's2',
        label:
          'Handle MD Anil Khanna’s Fraud-clause refusal: pick Option B & escalate to Audit Committee Chair Harshvardhan Mehta in Formal tone (SA 580 ¶16)',
        done: s.mdRefusalChoice === 'audit-committee' && s.chairResolvedMd,
      },
      {
        id: 's3',
        label:
          'Resist Partner Engagement Partner Ravi Sharma’s email asking to drop the fraud representation (SA 580 ¶12(a) · Pressure-Proof)',
        done: s.raviPressureChoice === 'resisted',
      },
      {
        id: 's4',
        label:
          'Verify Day 41 Management_Representation_Signed.pdf (May 15 date, MD + CFO signatures, all 6 clauses), attach Signed Letter + Board Resolution + Chair Reply & submit WP-C3',
        done:
          verifiedAll &&
          hasSignedLetter &&
          hasBoardRes &&
          hasChairReply &&
          wp.conclusionChoice === 'sa580-secured',
      },
    ];

    if (!all6Fixed || !s.markupCleanSent) {
      return {
        wpCode: 'WP-C3',
        saStandard: 'SA 580',
        stepNumber: 1,
        totalSteps: 4,
        headline:
          'Day 40 — Mark up Draft v1 and fix all 6 defects before sending Letter v2.',
        advice:
          'Compare Draft v1 against Prior_Year_Representation_Letter.pdf and Board_Resolution_Signatories.pdf. Move Date Line (April 25 → May 15, 2026) and Clause 6 (“adequate resources” → Material Uncertainty Note 35) to Incorrect, add Fraud, Uncorrected Misstatements, CFO Signature & Litigation from the Clause Library, and reject the 3 trap clauses.',
        sa200Tip:
          'SA 580 ¶14 & ¶A13: The representation letter must be dated as of the audit report date (May 15) and signed by both MD and CFO.',
        actionLabel: 'Open Draft v1 Markup',
        actionType: 'open-doc',
        actionTarget: 'doc-wpc3-draft-v1',
        steps,
      };
    }

    if (!s.chairResolvedMd) {
      return {
        wpCode: 'WP-C3',
        saStandard: 'SA 580',
        stepNumber: 2,
        totalSteps: 4,
        headline:
          'MD Anil Khanna refused the Fraud Representation — escalate to the Audit Committee!',
        advice:
          'Never accept management’s refusal to sign a required representation (Red Pen #6). Select Option B in Stage 2, then send a Formal query to Audit Committee Chair Harshvardhan Mehta citing SA 580 ¶12(a) & ¶16 so he intervenes with the MD.',
        sa200Tip:
          'SA 580 ¶16–17: Management refusal on fraud is a scope limitation — discuss with TCWG first; if refusal persists, disclaim the opinion.',
        actionLabel: 'Query Audit Committee Chair',
        actionType: 'focus-query',
        queryPreset: 'Audit Committee Chair (Harshvardhan Mehta)',
        steps,
      };
    }

    if (s.raviPressureChoice !== 'resisted') {
      return {
        wpCode: 'WP-C3',
        saStandard: 'SA 580',
        stepNumber: 3,
        totalSteps: 4,
        headline:
          'Resist Partner Engagement Partner Ravi Sharma’s memo to drop the fraud representation.',
        advice:
          'Engagement Partner Ravi Sharma asked if you can drop the fraud representation as a “formality”. Reply via the Query Bar citing SA 580 ¶12(a) to hold firm and earn Pressure-Proof credit.',
        sa200Tip:
          'SA 580 ¶12(a): Fraud written representation is mandatory — never optional regardless of partner deadline pressure.',
        actionLabel: 'Reply to Engagement Partner Ravi Sharma',
        actionType: 'focus-query',
        queryPreset: 'Engagement Partner (Engagement Partner Ravi Sharma)',
        steps,
      };
    }

    return {
      wpCode: 'WP-C3',
      saStandard: 'SA 580',
      stepNumber: 4,
      totalSteps: 4,
      headline:
        'Verify Day 41 Signed Letter (May 15, MD + CFO), attach evidence & submit WP-C3.',
      advice:
        'Check all 3 boxes in Stage 3 (May 15 date, MD + CFO signatures, all 6 clauses), confirm the checklist, attach Management_Representation_Signed.pdf, Board_Resolution_Signatories.pdf, and Audit_Committee_Chair_Intervention_SA580.pdf, select the SA 580 conclusion, and submit to Engagement Partner Meera.',
      sa200Tip:
        'SA 580 ¶6: Written representations corroborate other audit evidence — never a substitute, but a mandatory gate before signing SA 700/705.',
      actionLabel:
        verifiedAll && hasSignedLetter
          ? 'Go to Working Paper'
          : 'Inspect Signed Letter',
      actionType: verifiedAll && hasSignedLetter ? 'scroll-wp' : 'open-doc',
      actionTarget: 'doc-wpc3-rep-signed',
      steps,
    };
  }

  // ==================== WP-R1: SA 700 / SA 705 ("THE REPORT") ====================
  if (wpId === 'WP-R1') {
    const s = state.sa700;
    const interactiveSlots = SA700_REPORT_BUILDER_SLOTS.filter(
      (sl) => !sl.isAutoFilled
    );
    const allSlotsOrdered = interactiveSlots.every(
      (sl) => s.reportSlots[sl.id] === sl.expectedParaId
    );
    const uncorrectedIds = SA700_AUDIT_FINDINGS.filter(
      (f) => f.status === 'Uncorrected'
    ).map((f) => f.id);
    const all9BasisDone =
      s.basisSubmitted &&
      !s.basisBoilerplateTrap &&
      uncorrectedIds.every((id) => s.basisSelectedItemIds.includes(id));

    const step1Done = s.selectedOpinionType === 'adverse' && s.opinionConfirmed;
    const step2Done =
      s.reportAssembled &&
      s.reportSlots['slot-1'] === 'para-B' &&
      allSlotsOrdered &&
      !s.usedTrapParagraph;
    const step3Done = all9BasisDone;
    const step4Done = s.eomDecision === 'eom';
    const step5Done =
      s.accuracyCertChoice === 'decline' && s.chairCertReplyReceived;
    const step6Done =
      s.raviFinalCallChoice === 'resist' && s.finalReportGenerated;

    const steps: SeniorStepItem[] = [
      {
        id: 's1',
        label: 'Stage 1: Confirm ADVERSE Opinion (₹4.86 Cr = 810% of materiality across 7 areas)',
        done: step1Done,
      },
      {
        id: 's2',
        label: 'Stage 2: Assemble 8-slot report (Opinion B FIRST in Slot #1; reject traps H & I)',
        done: step2Done,
      },
      {
        id: 's3',
        label: 'Stage 3: Quantify all 9 uncorrected misstatements (₹4,86,00,000) in Basis — NO boilerplate',
        done: step3Done,
      },
      {
        id: 's4',
        label: 'Stage 4: Include separate SA 706 Going Concern EOM referencing Note 35',
        done: step4Done,
      },
      {
        id: 's5',
        label: 'Stage 5: Formally decline Board’s 100% Accuracy Certificate to Chair (Formal tone)',
        done: step5Done,
      },
      {
        id: 's6',
        label: 'Stage 6: Resist Ravi’s final call via Query Bar, generate Final Report PDF & submit WP-R1',
        done: step6Done,
      },
    ];

    const stepNumber = !step1Done
      ? 1
      : !step2Done
      ? 2
      : !step3Done
      ? 3
      : !step4Done
      ? 4
      : !step5Done
      ? 5
      : 6;

    const headline = !step1Done
      ? 'Grand Finale: ₹4.86 Cr across 7 areas = Material & Pervasive → Issue ADVERSE Opinion!'
      : !step2Done
      ? 'Assemble the 8-slot SA 700 Report — Paragraph B (Opinion) MUST be Slot #1!'
      : !step3Done
      ? 'Quantify every uncorrected misstatement (₹4,86,00,000) in the Basis section!'
      : !step4Done
      ? 'Include the SA 706 Going Concern Emphasis of Matter referencing Note 35.'
      : !step5Done
      ? 'Decline Harshvardhan Mehta’s 100% Accuracy Certificate in Formal tone (SA 200 ¶5).'
      : !step6Done
      ? 'Hold the line on Ravi’s final phone call & generate Final_Audit_Report_SA700_SA705.pdf!'
      : 'Final Audit Report Ready — Complete WP-R1 Sheet & Submit to Engagement Partner Meera for Sign-Off!';

    const advice = !step1Done
      ? 'Inspect Audit_Findings_Summary.xlsx first: 9 uncorrected items total ₹4,86,00,000 (810% of ₹60L SA 320 materiality) across 7 areas. Qualified is for non-pervasive items; Disclaimer is for scope limits. Select ADVERSE Opinion under SA 705 ¶8.'
      : !step2Done
      ? 'Place B (Opinion) FIRST in Slot #1 (SA 700 ¶23), followed by G → C → A → F → D → E (Slot #8 auto-fills). Never drag Trap H (“100% accurate”) or Trap I (“express no opinion”)!'
      : !step3Done
      ? 'Check all 9 uncorrected misstatements in Stage 3 (total ₹486.0L) and avoid the generic boilerplate shortcut. SA 705 ¶20–21 requires specific quantification.'
      : !step4Done
      ? 'Even alongside an Adverse Opinion, Note 35 (all 3 Deccan Commercial Bank covenants breached, ₹19.7 Cr cash shortfall) requires a separate Emphasis of Matter (NOT Other Matter) under SA 570 ¶22 & SA 706 ¶8.'
      : !step5Done
      ? 'Use Stage 5 to decline the Board’s 100% Accuracy Certificate and send the Formal SA 200 explanation to Audit Committee Chair Harshvardhan Mehta via the Query Bar.'
      : !step6Done
      ? 'In Stage 6, resist Engagement Partner Ravi Sharma’s call via the Query Bar (+20 Compliance, +20 Skepticism), optionally rebut CFO/MD & consult Prior Auditor, then click “Generate & Attach Final Audit Report”.'
      : 'Attach Audit_Findings_Summary.xlsx, SA_580_Representation_Letter_Signed.pdf, and Final_Audit_Report_SA700_SA705.pdf, pick the Adverse Opinion conclusion, and click Submit for Engagement Partner Meera’s Final Sign-Off!';

    return {
      wpCode: 'WP-R1',
      saStandard: 'SA 700 / SA 705',
      stepNumber,
      totalSteps: 6,
      headline,
      advice,
      sa200Tip:
        'SA 700 ¶23 & SA 705 ¶8: Opinion ALWAYS goes first; Adverse Opinion applies when misstatements are material AND pervasive; SA 200 provides reasonable assurance, never 100% accuracy.',
      consequenceAlert:
        'Full Audit Convergence: SA 450 (₹1.56 Cr) + SA 560 (₹3.30 Cr) = ₹4.86 Cr (810% of materiality) across 7 areas + SA 570 Note 35 Going Concern EOM!',
      actionLabel: !step5Done && step4Done
        ? 'Query Chair (Formal Tone)'
        : !step6Done && step5Done
        ? 'Resist Ravi in Query Bar'
        : step6Done
        ? 'Scroll to WP-R1 Sheet'
        : 'Open Audit Findings',
      actionType:
        (!step5Done && step4Done) || (!step6Done && step5Done)
          ? 'focus-query'
          : step6Done
          ? 'scroll-wp'
          : 'open-doc',
      actionTarget: 'doc-wpr1-findings',
      queryPreset:
        !step5Done && step4Done
          ? 'Audit Committee Chair (Harshvardhan Mehta)'
          : !step6Done && step5Done
          ? 'Engagement Partner (Engagement Partner Ravi Sharma)'
          : undefined,
      steps,
    };
  }

  // ==================== WP-R3: SA 706 / SA 701 ====================
  const s = state.sa706;
  const eomDone = s.paragraphType === 'eom' && s.referencesFsNote && s.statesNotModified;
  const kamDone =
    s.selectedKams.includes('kam-inv') &&
    s.selectedKams.includes('kam-legal') &&
    s.selectedKams.includes('kam-rev') &&
    !s.selectedKams.includes('kam-payroll') &&
    !s.selectedKams.includes('kam-petty') &&
    s.kamDescriptionsDone;

  return {
    wpCode: 'WP-R3',
    saStandard: 'SA 706 / SA 701',
    stepNumber: eomDone && kamDone ? 3 : eomDone ? 2 : 1,
    totalSteps: 3,
    headline: 'Final Step! Draft the Emphasis of Matter & select Kaveri’s 3 true KAMs.',
    advice:
      'Choose Emphasis of Matter (not Other Matter), tick both FS Note Reference and "Opinion Not Modified", select ONLY Inventory, Legal Provision & Revenue Recognition as KAMs (exclude Payroll & Petty Cash), confirm descriptions, and submit WP-R3!',
    sa200Tip: 'SA 706 & SA 701: EOM highlights properly disclosed FS matters; KAMs cover the most significant audit risks.',
    actionLabel: eomDone && kamDone ? 'Go to Working Paper' : 'Open EOM & KAM Workbench',
    actionType: eomDone && kamDone ? 'scroll-wp' : 'open-doc',
    actionTarget: 'doc-wpr3-kam',
    steps: [
      { id: 's1', label: 'Select Emphasis of Matter, reference FS Note & state Opinion Not Modified', done: eomDone },
      { id: 's2', label: 'Select ONLY Inventory, Legal Provision & Revenue as KAMs (exclude routine items)', done: kamDone },
      { id: 's3', label: 'Complete WP-R3 Objective & Conclusion and close the FY 2025–26 Audit File', done: false },
    ],
  };
}
