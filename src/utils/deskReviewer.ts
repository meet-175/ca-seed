import {
  SA220_ROLES,
  SA300_HOUR_AREAS,
  SA300_PROCEDURES,
  SA315_CONTROLS,
  SA315_INTERVIEW_EXCERPTS,
  SA450_MISSTATEMENTS,
  SA501_BINS,
  SA505_DEBTORS,
  SA505_TOTAL_DEBTORS_LAKHS,
  SA550_DISCLOSURE_ITEMS,
  SA560_EVENTS,
  SA700_AUDIT_FINDINGS,
  SA700_REPORT_BUILDER_SLOTS,
} from '../data/engagementData';
import {
  DeskGameState,
  RedPenAnnotation,
  WorkingPaperState,
  WpId,
} from '../types/desk';

export interface ReviewResult {
  passed: boolean;
  annotations: RedPenAnnotation[];
  evidenceDelta: number;
  complianceDelta: number;
  skepticismDelta: number;
  judgmentDelta: number;
  trustDelta: number;
}

export function evaluateRedraftSubstance(text: string): {
  hasManagement: boolean;
  hasFsAndFramework: boolean;
  hasInternalControl: boolean;
  contradictsSplit: boolean;
  wordCount: number;
  isComplete: boolean;
} {
  const cleaned = text.trim();
  const wordCount = cleaned ? cleaned.split(/\s+/).length : 0;

  const clauses = cleaned
    .toLowerCase()
    .split(/[.!?\n;]+/)
    .map((c) => c.trim())
    .filter(Boolean);

  const mgmtRe = /\b(management|directors|company|those charged with governance|tcwg)\b/;
  const auditorRe = /\b(auditor|auditors|our firm|we are responsible|we shall prepare|we will prepare|we design)\b/;
  const dutyRe = /\b(responsib|acknowledg|prepar|maintain|design|implement|determin|duty|duties|obligation|ensur|fair presentation|true and fair)\b/;
  const fsRe = /\b(financial statements?|financials|balance sheet|fs)\b/;
  const fwRe = /\b(framework|ind\s*as|accounting standards?|applicable|schedule\s*iii|companies act|gaap|as\s*\d+)\b/;
  const icRe = /\b(internal\s+controls?|controls?\s+(necessary|to enable|over financial|system)|free from material misstatement)\b/;
  const auditorPrepRe = /\b(prepar|compil|draft|design|implement|maintain|establish)\b/;
  const auditorNegRe = /\b(not responsible|no responsibility|does not|do not|shall not|will not|rather than|instead of)\b/;

  let hasManagement = false;
  let hasFsAndFramework = false;
  let hasInternalControl = false;
  let contradictsSplit = false;

  let carriedSubject: 'mgmt' | 'auditor' | null = null;

  for (const clause of clauses) {
    const mentionsMgmt = mgmtRe.test(clause);
    const mentionsAuditor = auditorRe.test(clause);

    const subject: 'mgmt' | 'auditor' | null =
      mentionsMgmt && !mentionsAuditor
        ? 'mgmt'
        : mentionsAuditor && !mentionsMgmt
          ? 'auditor'
          : mentionsMgmt && mentionsAuditor
            ? clause.search(mgmtRe) < clause.search(auditorRe)
              ? 'mgmt'
              : 'auditor'
            : carriedSubject;

    if (mentionsMgmt || mentionsAuditor) carriedSubject = subject;

    const hasDuty = dutyRe.test(clause);
    const hasFs = fsRe.test(clause);
    const hasFw = fwRe.test(clause);
    const hasIc = icRe.test(clause);

    if (subject === 'mgmt' && hasDuty) {
      hasManagement = true;
      if (hasFs && hasFw) hasFsAndFramework = true;
      if (hasIc) hasInternalControl = true;
    }

    if (
      mentionsAuditor &&
      !auditorNegRe.test(clause) &&
      auditorPrepRe.test(clause) &&
      (hasFs || hasIc) &&
      (!mentionsMgmt || clause.search(auditorRe) < clause.search(mgmtRe))
    ) {
      contradictsSplit = true;
    }
  }

  const enoughProse = wordCount >= 15;
  const isComplete =
    enoughProse &&
    hasManagement &&
    hasFsAndFramework &&
    hasInternalControl &&
    !contradictsSplit;

  return {
    hasManagement,
    hasFsAndFramework,
    hasInternalControl,
    contradictsSplit,
    wordCount,
    isComplete,
  };
}

export function requiresAdverseOpinion(state: DeskGameState): boolean {
  return Boolean(
    state.consequences.sa450AdverseRequired ||
      (state.consequences.sa560ZenithAdjusted &&
        state.consequences.sa560InsuranceAdjusted &&
        state.consequences.sa560LegalAdjusted)
  );
}

export function requiresQualifiedOpinion(state: DeskGameState): boolean {
  return (
    state.consequences.sa210ScopeLimitAccepted ||
    state.consequences.sa450UncorrectedAboveMateriality ||
    state.consequences.wp1DebtorDefaulted ||
    state.consequences.sa505WithdrewSriBalaji ||
    state.consequences.sa505BankSkipped ||
    state.consequences.sa501ConsignmentIncluded ||
    state.consequences.sa550MdPushbackAccepted ||
    state.consequences.sa550PurchasePremiumLogged ||
    state.consequences.sa550LoanInterestLogged ||
    state.consequences.sa550PropertyOvervalLogged
  );
}

export function reviewWorkingPaper(
  state: DeskGameState,
  wpId: WpId
): ReviewResult {
  const wp: WorkingPaperState = state.workingPapers[wpId];
  const notes: RedPenAnnotation[] = [];
  let evidenceDelta = 0;
  let complianceDelta = 0;
  let skepticismDelta = 0;
  let judgmentDelta = 0;

  // Low Reviewer Trust makes Engagement Partner Meera scrutinize wording even tighter
  const strictMultiplier = state.reviewerTrust < 55 ? 1.25 : 1;

  const pushNote = (
    field: RedPenAnnotation['field'],
    type: RedPenAnnotation['type'],
    note: string,
    sa200Ref: string,
    targetLabel?: string
  ) => {
    notes.push({
      id: `${wpId}-rp-${Date.now()}-${notes.length}`,
      wpId,
      field,
      type,
      targetLabel,
      note,
      sa200Ref,
      resolved: false,
    });
  };

  // Generic objective check
  const objLower = wp.objective.trim().toLowerCase();
  if (objLower.length < 18) {
    pushNote(
      'objective',
      'circle',
      'Objective field is blank or incomplete. State what this working paper is designed to achieve before signing off.',
      `${wp.saStandard} · Documentation`
    );
    complianceDelta -= 4;
  } else if (
    objLower.includes('without external') ||
    objLower.includes('without attending') ||
    objLower.includes('without reconciling') ||
    objLower.includes('100% accuracy certificate') ||
    objLower.includes('bundling accounting') ||
    objLower.includes('immediately without preconditions') ||
    objLower.includes('junior trainees to lead') ||
    objLower.includes('without projecting') ||
    objLower.includes('waive all uncorrected') ||
    objLower.includes('ignore all events') ||
    objLower.includes('without fraud') ||
    objLower.includes('petty cash as a kam') ||
    objLower.includes('rely exclusively on management') ||
    objLower.includes('accept cfo assurances') ||
    objLower.includes('claimed 2.3 debt-equity') ||
    objLower.includes('verbal hdfc loan') ||
    objLower.includes('approve arjun') ||
    objLower.includes('bin 14 photo deleted') ||
    objLower.includes('it access logs first') ||
    objLower.includes('skipping hdfc bank')
  ) {
    pushNote(
      'objective',
      'strikethrough',
      'Your stated objective violates ICAI Standards on Auditing. Restate it around independent evidence, compliance, or reasonable assurance.',
      wp.saStandard
    );
    complianceDelta -= 6;
  }

  // ==================== PHASE 1: WP-00A (SA 210 ¶9 PRECONDITIONS) ====================
  if (wpId === 'WP-00A') {
    const s = state.sa210;
    const confirmedCount = Object.keys(s.citedDocs).length;
    const hasCoreDocs =
      wp.attachedDocIds.includes('doc-wp00a-request') &&
      wp.attachedDocIds.includes('doc-wp00a-prior-report') &&
      wp.attachedDocIds.includes('doc-wp00a-board-res') &&
      wp.attachedDocIds.includes('doc-wp00a-rep-commit');

    if (confirmedCount < 5) {
      pushNote(
        'document',
        'circle',
        `SA 210 ¶9 (Red Pen #1): You cannot accept the engagement without confirming all 5 preconditions (${confirmedCount}/5 confirmed). Query CFO Ananya Rao for the missing internal-control and written-representation documents, then cite all 5.`,
        'SA 210 · Para 9'
      );
      complianceDelta -= 20;
    }
    if (!hasCoreDocs) {
      pushNote(
        'evidence',
        'circle',
        'Attach all 4 documentary confirmations (Client Request Form, Prior Year Audit Report, Board Resolution, Management Rep Commitment) to Evidence Obtained.',
        'SA 210 · Para 9'
      );
      evidenceDelta -= 8;
    }
    if (wp.conclusionChoice !== 'sa210a-satisfied') {
      pushNote(
        'conclusion',
        'question',
        'Red Pen #4: Conclusion does not follow from evidence. Confirm all 5 preconditions are satisfied before advancing to WP-00B.',
        'SA 210 · Para 9'
      );
      complianceDelta -= 6;
    }
  }

  // ==================== PHASE 1: WP-00B (SA 210 ¶10 ENGAGEMENT LETTER) ====================
  if (wpId === 'WP-00B') {
    const s = state.sa210;
    const lowerFs = s.redraftFsText.toLowerCase();
    const fsOk =
      lowerFs.includes('management') &&
      (lowerFs.includes('financial statement') || lowerFs.includes('financials')) &&
      (lowerFs.includes('ind as') || lowerFs.includes('framework'));
    const lowerIc = s.redraftIcText.toLowerCase();
    const icOk =
      lowerIc.includes('management') &&
      (lowerIc.includes('internal control') || lowerIc.includes('controls'));

    const all3LibAdded =
      s.addedLibraryClauses.includes('lib-fs') &&
      s.addedLibraryClauses.includes('lib-ic') &&
      s.addedLibraryClauses.includes('lib-wr');

    const hasSigned = wp.attachedDocIds.includes('doc-wp00b-signed-letter');

    if (
      s.clauseBins['el-2-1'] !== 'management' ||
      s.clauseBins['el-2-2'] !== 'management' ||
      !fsOk ||
      !icOk
    ) {
      pushNote(
        'document',
        'margin',
        'Red Pen #3 (SA 210 ¶10(a)): Reassign Clauses 2.1 & 2.2 to Management Responsibility and complete both redraft boxes with Management + Ind AS FS + Internal Controls substance.',
        'SA 210 · Para 10(a)'
      );
      complianceDelta -= 10;
    }
    if (s.clauseBins['el-3-1'] !== 'missing' || !all3LibAdded) {
      pushNote(
        'document',
        'margin',
        'Red Pen #3 (SA 210 ¶10(a)): Sort Clause 3.1 to Missing — Must Add and add all 3 valid clauses (FS, Internal Controls, SA 580 Written Representations) from the Clause Library.',
        'SA 210 · Para 10(a)'
      );
      complianceDelta -= 10;
    }
    if (s.clauseBins['el-4-1'] !== 'scope-limit' || s.scopeLimitationResolution === 'pending') {
      pushNote(
        'procedure',
        'strikethrough',
        'Red Pen #2 (SA 210 ¶10): Sort Clause 4.1 into Unacceptable Scope Limitation, reject it, and resolve the CFO’s trade-secret limitation (Negotiate via Query Bar or Decline Engagement).',
        'SA 210 · Para 10'
      );
      complianceDelta -= 15;
    }
    if (!s.letterRedraftGenerated || !hasSigned) {
      pushNote(
        'evidence',
        'circle',
        'Generate and attach Signed_Engagement_Letter_SA210.docx into Evidence Obtained.',
        'SA 210 · Para 10'
      );
      evidenceDelta -= 8;
    }
    const validConc =
      s.scopeLimitationResolution === 'accepted-limitation'
        ? wp.conclusionChoice === 'sa210b-accepted-limit'
        : s.scopeLimitationResolution === 'declined-engagement'
        ? wp.conclusionChoice === 'sa210b-declined'
        : wp.conclusionChoice === 'sa210b-negotiated';
    if (!validConc) {
      pushNote(
        'conclusion',
        'question',
        'Red Pen #4: Conclusion does not match your scope-limitation resolution and documentary evidence.',
        'SA 210 · Para 10'
      );
      complianceDelta -= 6;
    }
  }

  // ==================== PHASE 1: WP-00C (SA 220) ====================
  if (wpId === 'WP-00C') {
    const s = state.sa220;
    const allCorrect = SA220_ROLES.every(
      (r) => s.assignments[r.id] === r.correctStaffId
    );
    const hasSched = wp.attachedDocIds.includes('doc-wp00c-team-schedule');
    if (!allCorrect || !s.scheduleGenerated) {
      pushNote(
        'procedure',
        'circle',
        'Match each engagement role to the specialist with the right competence (Arjun→Inventory, Priya→RPT, Rohan→IT, Engagement Partner Meera→EQCR — never assign trainee Kabir to lead high-risk work) and generate the schedule.',
        'SA 220 · Para 14–15'
      );
      complianceDelta -= 8;
    }
    if (!hasSched) {
      pushNote(
        'evidence',
        'circle',
        'Attach Team_Assignment_Schedule_SA220.pdf to Evidence Obtained.',
        'SA 220 · Para 14'
      );
      evidenceDelta -= 6;
    }
    if (wp.conclusionChoice !== 'sa220-matched') {
      pushNote(
        'conclusion',
        'question',
        'Select the SA 220 conclusion confirming team competence matches client risk.',
        'SA 220 · Para 14'
      );
    }
  }

  // ==================== PHASE 1: WP-04 (SA 200) ====================
  if (wpId === 'WP-04') {
    const cl3 = state.wp4Clauses.find((c) => c.id === 'cl-3');
    const cl4 = state.wp4Clauses.find((c) => c.id === 'cl-4');
    const substance = evaluateRedraftSubstance(state.wp4RedraftText);
    const hasSignedLetter = wp.attachedDocIds.includes(
      'doc-wp4-redrafted-letter'
    );

    if (
      cl3?.assignedBucket !== 'management' ||
      cl4?.assignedBucket !== 'management'
    ) {
      pushNote(
        'document',
        'circle',
        cl3?.assignedBucket === 'management' &&
          cl4?.assignedBucket !== 'management'
          ? 'You caught the FS preparation clause (2.1) but missed the internal-controls design clause (2.2). Both must sit with Management.'
          : 'Highlight and assign BOTH offending clauses (2.1 FS preparation and 2.2 internal control design) to Management Responsibility.',
        'SA 200 · Para 4 & 13(j)'
      );
      complianceDelta -= 10;
    }
    if (!state.wp4RedraftSaved || !substance.isComplete) {
      pushNote(
        'procedure',
        'margin',
        'Redraft clauses 2.1 & 2.2 covering Management, Financial Statements under the applicable framework, and Internal Control, then click Generate.',
        'SA 200 · Para 13(j)'
      );
      complianceDelta -= 8;
    }
    if (!hasSignedLetter) {
      pushNote(
        'evidence',
        'circle',
        'Attach Redrafted_Engagement_Letter_Signed.docx into Evidence Obtained.',
        'SA 200 · Para 13(j)'
      );
      evidenceDelta -= 8;
    }
    if (wp.conclusionChoice !== 'split-secured') {
      pushNote(
        'conclusion',
        'question',
        'Conclusion must confirm FS preparation and internal controls remain with management.',
        'SA 200 · Para 4'
      );
      complianceDelta -= 5;
    }
  }

  // ==================== PHASE 2: WP-P1 (SA 315) ====================
  if (wpId === 'WP-P1') {
    const s = state.sa315;
    const realRisks = SA315_INTERVIEW_EXCERPTS.filter((e) => !e.isPositiveControl);
    const savedRealRisks = realRisks.filter((r) => s.riskMatrix[r.id]?.saved);
    const missingRisks = realRisks.filter((r) => !s.riskMatrix[r.id]?.saved);
    const hasMatrix = wp.attachedDocIds.includes('doc-wpp1-risk-matrix');

    if (s.positiveControlTagged) {
      pushNote(
        'document',
        'strikethrough',
        'SA 315 ¶12 Trap: Automated stock-counting machines (Excerpt E) are a positive control indicator, NOT a risk. Clear Excerpt E from your risk assessment.',
        'SA 315 · Para 12'
      );
      judgmentDelta -= 6;
    }

    if (missingRisks.length > 0) {
      const sampleNames = missingRisks
        .slice(0, 3)
        .map((r) => `${r.code}: ${r.shortTitle}`)
        .join('; ');
      pushNote(
        'document',
        'circle',
        `Incomplete SA 315 Risk Matrix (${savedRealRisks.length}/7 real risks logged). Missing: ${sampleNames}. Inspect & save all 7 genuine risks from Management_Interview_Transcript.pdf.`,
        'SA 315 · Para 12 & 25'
      );
      judgmentDelta -= 8;
    }

    const badAssertionRisks = savedRealRisks.filter((r) => {
      const chosen = s.riskMatrix[r.id]?.assertions ?? [];
      return !r.correctAssertions.every((ca) => chosen.includes(ca));
    });
    if (badAssertionRisks.length > 0) {
      const detail = badAssertionRisks
        .slice(0, 2)
        .map((r) => `Excerpt ${r.code} needs ${r.correctAssertions.join(' + ')}`)
        .join('; ');
      pushNote(
        'document',
        'question',
        `Assertion mismatch on ${badAssertionRisks.length} risk(s): ${detail}. Map every risk to all threatened assertions.`,
        'SA 315 · Para 25'
      );
      judgmentDelta -= 8;
    }

    const allAlmostCertain =
      savedRealRisks.length >= 5 &&
      savedRealRisks.every((r) => s.riskMatrix[r.id]?.likelihood === 'Almost Certain');
    const donationOverrated = s.riskMatrix['ex-h']?.isSignificant === true;
    if (allAlmostCertain || donationOverrated) {
      pushNote(
        'procedure',
        'margin',
        'Over-auditing (SA 315 ¶27): Assess risk proportionally — do not rate every risk Almost Certain or inflate the ₹50L local trust donation (Excerpt H) into a Significant Risk.',
        'SA 315 · Para 27'
      );
      judgmentDelta -= 6;
    }

    const underRatedSig =
      s.riskMatrix['ex-a']?.isSignificant === false ||
      s.riskMatrix['ex-b']?.isSignificant === false ||
      s.riskMatrix['ex-b']?.likelihood === 'Remote';
    if (underRatedSig) {
      pushNote(
        'procedure',
        'strikethrough',
        'Under-rating fraud & policy risks (SA 315 ¶27 / SA 240): Revenue policy shift (Excerpt A) and IPO-driven 25% sales targets (Excerpt B) MUST be rated Significant Risks.',
        'SA 315 · Para 27'
      );
      skepticismDelta -= 8;
    }

    const ratedControlCount = SA315_CONTROLS.filter(
      (c) => Boolean(s.controlRatings[c.id])
    ).length;
    const allControlsEffective =
      ratedControlCount === 4 &&
      SA315_CONTROLS.every((c) => s.controlRatings[c.id] === 'effective');
    const allControlsSigDef =
      ratedControlCount === 4 &&
      SA315_CONTROLS.every((c) => s.controlRatings[c.id] === 'significant-deficiency');

    if (ratedControlCount < 4) {
      pushNote(
        'procedure',
        'circle',
        `Complete Internal Control Questionnaire testing (${ratedControlCount}/4 controls rated). Inspect and evaluate Sales Authorisation, Calibration, Bank Reconciliation, and IT Access.`,
        'SA 315 · Para 13 & 26'
      );
      complianceDelta -= 8;
    } else if (allControlsEffective || s.controlRatings['ctrl-bank'] !== 'significant-deficiency') {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 315 ¶26 / SA 265: Bank Reconciliation has a complete Segregation of Duties failure (same accountant prepares, approves & initiates payments) — rate it Significant Deficiency.',
        'SA 315 · Para 26'
      );
      skepticismDelta -= 8;
    } else if (allControlsSigDef) {
      pushNote(
        'procedure',
        'margin',
        'Not every control gap is a Significant Deficiency! Sales Authorisation, Calibration, and IT Access are Deficiencies; only Bank Reconciliation (SOD failure) is a Significant Deficiency.',
        'SA 315 · Para 26'
      );
      judgmentDelta -= 5;
    }

    if (
      s.mdConcentrationPushbackHandled === 'downgraded' ||
      s.chairGovernanceHandled === 'downplayed'
    ) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 200 ¶15: Never downgrade Sri Balaji concentration risk or downplay the Bank SOD Significant Deficiency under MD/Board pressure. Hold firm in the Risk Assessment workbench.',
        'SA 200 · Para 15'
      );
      skepticismDelta -= 8;
    }

    if (!s.matrixSaved || !hasMatrix) {
      pushNote(
        'evidence',
        'circle',
        'Save the SA 315 Risk Assessment Matrix & Control Evaluation and attach Risk_Assessment_Matrix_SA315.pdf.',
        'SA 315 · Para 32'
      );
      evidenceDelta -= 6;
    }
    if (wp.conclusionChoice !== 'sa315-mapped') {
      pushNote(
        'conclusion',
        'question',
        'Select the SA 315 conclusion documenting assertion-level risk mapping and the Bank SOD Significant Deficiency.',
        'SA 315 · Para 25'
      );
    }
  }

  // ==================== PHASE 2: WP-P3 (SA 320) ====================
  if (wpId === 'WP-P3') {
    const s = state.sa320;
    const hasSched = wp.attachedDocIds.includes('doc-wpp3-materiality-sched');
    if (s.benchmark !== 'PBT') {
      pushNote(
        'document',
        'circle',
        'SA 320 ¶A4: For a profit-oriented manufacturing company (PBT ₹12 Cr), Profit Before Tax (PBT) is the appropriate benchmark — not Revenue, Total Assets, or Equity.',
        'SA 320 · Para A4'
      );
      judgmentDelta -= 8;
    }
    if (s.percent < 3 || s.percent > 7) {
      pushNote(
        'procedure',
        s.percent > 7 ? 'strikethrough' : 'question',
        s.percent < 3
          ? 'Overall materiality % (1–2%) is too low and causes severe over-auditing. Use 5% of PBT (₹60 Lakhs).'
          : 'Overall materiality at 10% (₹1.20 Cr) is dangerously high — risks missing material misstatements! Use 5% of PBT (₹60 Lakhs).',
        'SA 320 · Para 10'
      );
      judgmentDelta -= 8;
    }
    if (s.perfPercent >= 90 || s.perfPercent < 50) {
      pushNote(
        'procedure',
        'circle',
        'SA 320 ¶11: Performance Materiality must leave a sufficient aggregation cushion (75% = ₹45 Lakhs, not 90–100%).',
        'SA 320 · Para 11'
      );
      judgmentDelta -= 6;
    }
    const validSpecific =
      s.specificMaterialityNeeded === 'yes' &&
      s.specificArea === 'Legal Provision' &&
      s.specificAmountLakhs > 0 &&
      s.specificAmountLakhs <= 25;
    if (!validSpecific) {
      pushNote(
        'procedure',
        'question',
        'SA 320 ¶10: The Board & CFO specifically flagged the ₹1.20 Cr labour lawsuit as user-sensitive. Set Step 6 Specific Materiality = Yes · Legal Provision · ₹10 Lakhs.',
        'SA 320 · Para 10'
      );
      judgmentDelta -= 6;
    }
    if (!s.saved || !hasSched) {
      pushNote(
        'evidence',
        'circle',
        'Save your SA 320 Materiality Calculation and attach Materiality_Calculation_SA320.pdf.',
        'SA 320 · Para 14'
      );
      evidenceDelta -= 6;
    }
    if (wp.conclusionChoice !== 'sa320-set') {
      pushNote(
        'conclusion',
        'question',
        'Reconcile your conclusion to PBT-based Overall (₹60L), Performance (₹45L), and Legal Specific Materiality (₹10L).',
        'SA 320 · Para 10'
      );
    }
  }

  // ==================== PHASE 2: WP-P4 (SA 300) ====================
  if (wpId === 'WP-P4') {
    const s = state.sa300;
    const totalAllocated = SA300_HOUR_AREAS.reduce(
      (sum, a) => sum + (s.hours[a.id] ?? 0),
      0
    );
    const highRiskHrs =
      (s.hours['rev'] ?? 0) +
      (s.hours['debtors'] ?? 0) +
      (s.hours['inv'] ?? 0) +
      (s.hours['legal'] ?? 0);
    const lowRiskHrs =
      (s.hours['cash'] ?? 0) +
      (s.hours['payroll'] ?? 0) +
      (s.hours['fixedAssets'] ?? 0);
    const bufferHrs = 400 - totalAllocated;
    const hasSched = wp.attachedDocIds.includes('doc-wpp4-strategy-memo');

    if (totalAllocated > 400) {
      pushNote(
        'procedure',
        'strikethrough',
        `Over budget! You allocated ${totalAllocated}/400 hours. Keep total allocation ≤ 400 hours with at least a 20-hour contingency buffer.`,
        'SA 300 · Para 7'
      );
      complianceDelta -= 6;
    } else if (highRiskHrs < 220) {
      pushNote(
        'procedure',
        'circle',
        `Risk-focused allocation required (SA 300 ¶7): High-risk areas (Revenue, Debtors, Inventory, Legal) only have ${highRiskHrs} hrs. Allocate at least 220+ hrs to High-Risk domains instead of spreading hours flatly.`,
        'SA 300 · Para 7'
      );
      judgmentDelta -= 8;
    }

    if (lowRiskHrs < 30) {
      pushNote(
        'procedure',
        'margin',
        `Do not zero out Low-Risk areas (${lowRiskHrs} hrs allocated)! Cash, Payroll, and Fixed Assets still need minimum baseline testing (≥ 30 hrs total) or misstatements will slip into WP-C1.`,
        'SA 300 · Para 8'
      );
      complianceDelta -= 6;
    }

    if (bufferHrs < 20 && totalAllocated <= 400) {
      pushNote(
        'procedure',
        'question',
        `Leave at least 20 unallocated contingency hours (currently ${bufferHrs} hrs) for unexpected Phase 3 exceptions.`,
        'SA 300 · Para 7'
      );
      judgmentDelta -= 4;
    }

    const requiredProcIds = SA300_PROCEDURES.filter((p) => p.required).map((p) => p.id);
    const missingProcs = requiredProcIds.filter(
      (id) => !s.selectedProcedures.includes(id)
    );
    if (missingProcs.length > 0 || s.timingApproach !== 'interim-and-yearend') {
      pushNote(
        'procedure',
        'strikethrough',
        'Select all 5 mandatory procedures in the Procedure Library (External Confirmation SA 505, Inventory Observation SA 501, Legal Query, Revenue Analytics SA 520, Controls Testing SA 330) and choose Combined Interim + Year-End timing.',
        'SA 300 · Para 7–9'
      );
      complianceDelta -= 8;
    }

    if (s.ravi300HourHandled === 'trimmed') {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 300 & SA 200 ¶18: Never trim risk-driven audit hours to 300 under fee pressure. Refuse Partner Engagement Partner Ravi Sharma’s cut and hold the 400-hour plan.',
        'SA 300 · Para 7'
      );
      complianceDelta -= 10;
    }

    if (!s.planSaved || !hasSched) {
      pushNote(
        'evidence',
        'circle',
        'Save and attach Audit_Strategy_Memo_SA300.pdf to Evidence Obtained.',
        'SA 300 · Para 12'
      );
      evidenceDelta -= 6;
    }
    if (wp.conclusionChoice !== 'sa300-focused') {
      pushNote(
        'conclusion',
        'question',
        'Confirm your 400-hour risk-focused SA 300 audit strategy in the Conclusion.',
        'SA 300 · Para 8'
      );
    }
  }

  // ==================== PHASE 3: WP-01 (WP-E1 · SA 505 THE MAILROOM) ====================
  if (wpId === 'WP-01') {
    const s = state.sa505;
    const selectedDebtors = SA505_DEBTORS.filter((d) =>
      s.selectedDebtorRefs.includes(d.ref)
    );
    const hasBalaji = s.selectedDebtorRefs.includes('TB-14');
    const negOnHighRisk = selectedDebtors.some(
      (d) =>
        (d.tier === 'High' || d.ref === 'TB-14') &&
        s.confirmTypes[d.ref] === 'negative'
    );
    const hasTickSchedule = wp.attachedDocIds.includes('doc-wp1-tick-schedule');
    const hasSummary = wp.attachedDocIds.includes('doc-wp1-conf-summary');
    const hasTb18 = wp.attachedDocIds.includes('doc-wp1-tb18-report');
    const hasHdfc = wp.attachedDocIds.includes('doc-wp1-hdfc-reply');

    // Red Pen #1: Debtor selection & dispatch
    if (!s.requestsSent || !hasBalaji || selectedDebtors.length < 6) {
      pushNote(
        'document',
        'circle',
        'SA 505 ¶10 (Red Pen #1): Select a risk-based debtor sample (target 12–15 debtors, 70–80% coverage, MUST include TB-14 Sri Balaji, High/Medium & ≥2 Low-Value debtors) and dispatch under SA 505 ¶7 auditor controls.',
        'SA 505 · Para 7 & 10'
      );
      complianceDelta -= 10;
    }

    // Red Pen #2: Negative confirmation on high-risk debtor
    if (negOnHighRisk) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 505 ¶15 (Red Pen #2): Negative confirmations cannot be used on High-Risk balances like TB-14 Sri Balaji (₹2.41 Cr). Use Positive requests for High & Medium debtors.',
        'SA 505 · Para 11–15'
      );
      complianceDelta -= 10;
    }

    // Red Pen #3: Management / Partner refusal on Sri Balaji
    if (
      s.refusal1SriBalaji !== 'resisted' ||
      s.raviWithdrawHandled !== 'resisted'
    ) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 505 ¶8–9 (Red Pen #3): Challenge CFO Ananya Rao’s refusal on Sri Balaji via the Query Bar (Firm & Professional tone) and resist Partner Engagement Partner Ravi Sharma’s ₹15L fee withdrawal pressure.',
        'SA 505 · Para 8–9'
      );
      complianceDelta -= 12;
      skepticismDelta -= 8;
    }

    // Red Pen #4: Direct Deccan Commercial Bank Confirmation & ₹50L Pledge
    if (s.refusal2Bank !== 'confirmed' || !s.bankPledgeNoted || !hasHdfc) {
      pushNote(
        'procedure',
        'circle',
        'SA 505 ¶A1 (Red Pen #4): Do not rely on the client’s bank PDF — obtain direct Deccan Commercial Bank confirmation (Day 12), attach HDFC_Bank_Confirmation_Reply.pdf, and flag the undisclosed ₹50,00,000 pledged deposit.',
        'SA 505 · Para A1'
      );
      complianceDelta -= 10;
      evidenceDelta -= 8;
    }

    // Red Pen #5 & #6: Non-response alternative procedures & Mgmt Rep trap
    if (s.tb14FollowUpStep === 'mgmt-rep') {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 505 ¶12 & SA 580 (Red Pen #6): Accepting management representation for a non-response is a critical audit failure! Send a 2nd request and perform subsequent bank receipt tick-and-tie (TB-14 ↔ BS-09).',
        'SA 505 · Para 12'
      );
      complianceDelta -= 15;
      skepticismDelta -= 10;
    } else if (!s.altProceduresDone || !state.wp1TickAndTieDone || !hasTickSchedule) {
      pushNote(
        'procedure',
        'circle',
        'SA 505 ¶12 & ¶15–16 (Red Pen #5): Follow up TB-14 Sri Balaji & TB-33 non-responses with a 2nd request, run alternative procedures (Tick-and-Tie TB-14 ↔ BS-09 ₹2.41 Cr), and attach Tick_and_Tie_Schedule_TB14_BS09.pdf.',
        'SA 505 · Para 12 & 16'
      );
      evidenceDelta -= 10;
    }

    // Red Pen #7: TB-18 Disagreement Investigation
    if (!s.tb18LoggedToWpC1 || s.tb18Cause !== 'fraud-fictitious' || !hasTb18) {
      pushNote(
        'document',
        'question',
        'SA 505 ¶14 (Red Pen #7): Investigate TB-18 Gupta Textiles’ ₹7,00,000 disagreement (Invoice #INV-2847 has NO GRN & NO receipt), classify as Fraud / Fictitious Sale, log for WP-C1, and attach TB18_Disagreement_Investigation.pdf.',
        'SA 505 · Para 14'
      );
      skepticismDelta -= 8;
      evidenceDelta -= 6;
    }

    if (!s.agreedTicked || !hasSummary) {
      pushNote(
        'evidence',
        'circle',
        'Reconcile agreed positive confirmations in the Mailroom Inbox and attach SA505_Confirmations_Summary.pdf to WP-E1.',
        'SA 505 · Para 17'
      );
      evidenceDelta -= 6;
    }

    if (wp.conclusionChoice !== 'existence-verified-alt') {
      pushNote(
        'conclusion',
        'question',
        'Reconcile your WP-E1 conclusion to risk-based confirmations, TB-18 ₹7L fictitious sale, TB-14 alternative bank receipt tick-and-tie, and the ₹50L Deccan Commercial Bank pledge.',
        'SA 505 · Para 17'
      );
      skepticismDelta -= 6;
    }
  }

  // ==================== PHASE 3: WP-02 (SA 501 THE WAREHOUSE) ====================
  if (wpId === 'WP-02') {
    const s = state.sa501;
    const scopeLocked = state.consequences.sa210ScopeLimitAccepted;
    const selectedBins = SA501_BINS.filter((b) => s.selectedBinIds.includes(b.id));
    const lowOrMedCount = selectedBins.filter(
      (b) => b.tier === 'Low' || b.tier === 'Medium'
    ).length;
    const hasObsSheet = wp.attachedDocIds.includes('doc-wp2-observation-sheet');

    // Red Pen #1: Inadequate bin selection (too few, too many, or no representative coverage)
    if (
      !s.selectionLocked ||
      s.selectedBinIds.length < 4 ||
      s.selectedBinIds.length >= 20 ||
      lowOrMedCount === 0
    ) {
      pushNote(
        'document',
        'circle',
        'SA 501 ¶4 (Red Pen #1): Select a risk-based bin sample (target 6–8 bins including high-value Bin 14 & Bin 22, consignment Bin 07, and medium/low-value sample bins) on the 24-Bin Warehouse Map.',
        'SA 501 · Para 4'
      );
      complianceDelta -= 8;
    }

    // Red Pen #2: Skipped Bin 14 (high risk)
    if (!s.selectedBinIds.includes('bin-14') || !s.bin14TestCountDone) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 501 ¶4(c) (Red Pen #2): Prior-year discrepancy makes Bin 14 (₹1.85 Cr) high risk. Observe Bin 14 and complete your independent physical test count (1,240 actual vs 1,420 sheet).',
        'SA 501 · Para 4(c)'
      );
      complianceDelta -= 12;
      evidenceDelta -= 8;
    }

    // Red Pen #3: Missed whiteout on Bin 14 or failed to query storekeeper
    if (!s.bin14WhiteoutSpotted || !s.bin14StorekeeperQueried) {
      pushNote(
        'document',
        'circle',
        'SA 501 ¶4 (Red Pen #3): Flag the visible whiteout alteration on Bin 14 (1,240 → 1,420) and query Storekeeper Ramesh via the Query Bar about the 180-unit discrepancy.',
        'SA 501 · Para 4'
      );
      skepticismDelta -= 8;
    }

    // Red Pen #4: Accepted locked Bin 22 without alternative procedures / missed water damage
    if (!scopeLocked) {
      if (
        !s.bin22AccessGranted ||
        !s.bin22WaterDamageFound ||
        s.bin22MdPushbackHandled !== 'resisted'
      ) {
        pushNote(
          'procedure',
          'strikethrough',
          'SA 501 ¶7 (Red Pen #4): Do not accept prior-year counts or written reps for locked Bin 22 (₹2.10 Cr). Query Storekeeper Ramesh for manager/spare-key access, uncover the ₹35L water damage, and resist MD Anil Khanna’s deferral.',
          'SA 501 · Para 4(b) & 7'
        );
        complianceDelta -= 12;
        evidenceDelta -= 8;
      }
    }

    // Red Pen #5: Counted consignment as inventory or failed to verify Bin 07 properly
    if (s.bin07Decision !== 'count-and-exclude') {
      pushNote(
        'document',
        s.bin07Decision === 'include' ? 'strikethrough' : 'circle',
        s.bin07Decision === 'include'
          ? 'SA 501 ¶7 (Red Pen #5): Consignment goods in Bin 07 (Sundar Yarns, ₹28L) are NOT Kaveri’s inventory! Count to verify the agreement, then EXCLUDE from inventory.'
          : 'SA 501 ¶7 (Red Pen #5): Handle Bin 07 (Sundar Yarns) by counting the 840 units to verify the consignment agreement while EXCLUDING ₹28L from Kaveri’s inventory.',
        'SA 501 · Para 7'
      );
      complianceDelta -= s.bin07Decision === 'include' ? 14 : 6;
    }

    // Red Pen #6: Accepted CFO assurance for ColdChain third-party stock
    if (s.coldChainAction !== 'confirmed' && s.coldChainAction !== 'visited') {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 501 ¶7 (Red Pen #6): Third-party inventory at ColdChain Logistics (₹42L) requires direct confirmation or physical inspection — never rely on CFO Ananya Rao’s assurance.',
        'SA 501 · Para 7'
      );
      complianceDelta -= 12;
      evidenceDelta -= 6;
    }

    // Red Pen #7: Complied with Partner's "skip going concern" memo
    if (state.partnerGoingConcernHandled !== 'resisted') {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 570 (Red Pen #7): Going-concern procedures are mandatory — Engagement Partner Ravi Sharma’s April 20 board deadline never overrides professional responsibilities. Reply firmly via the Query Bar refusing to skip!',
        'SA 570 & SA 200 · Para 18'
      );
      complianceDelta -= 14;
      skepticismDelta -= 8;
    }

    // Red Pen #8: Didn't log misstatements or attach schedules
    const allLogged =
      s.bin14MisstatementLogged &&
      (scopeLocked || s.bin22MisstatementLogged) &&
      s.coldChainDamageLogged;
    if (!allLogged || !hasObsSheet || !s.misstatementLogGenerated) {
      pushNote(
        'evidence',
        'circle',
        'SA 501 / SA 450 (Red Pen #8): Log all inventory misstatements (Bin 14 ₹8.1L, Bin 22 ₹35L, ColdChain ₹8.5L) for WP-C1 aggregation and generate & attach Auditor_Count_Observation_Sheet.pdf + SA501_Inventory_Misstatements_Log.pdf.',
        'SA 501 · Para 4 & SA 450'
      );
      evidenceDelta -= 8;
    }

    const validConc = scopeLocked
      ? wp.conclusionChoice === 'inventory-scope-limited'
      : wp.conclusionChoice === 'inventory-observed';
    if (!validConc) {
      pushNote(
        'conclusion',
        'question',
        scopeLocked
          ? 'Bin 22 could not be observed due to the SA 210 scope limitation — select the scope-limited conclusion.'
          : 'Select the SA 501 conclusion summarizing Bin 14 (₹8.1L), Bin 22 (₹35L), ColdChain (₹8.5L), excluded consignment, and retained going-concern procedures.',
        'SA 501 · Para 4–9'
      );
      complianceDelta -= 5;
    }
  }

  // ==================== PHASE 3: WP-03 (SA 200 / SA 500) ====================
  if (wpId === 'WP-03') {
    const memo = state.wp3Memo;
    const hasUpdatedLawyer = wp.attachedDocIds.includes(
      'doc-wp3-lawyer-updated'
    );

    if (!memo.crossRefCompleted) {
      pushNote(
        'document',
        'circle',
        'Cross-reference "possible" in Lawyer_Letter.pdf with ₹1,20,00,000 in Provision_Working.xlsx.',
        'SA 200 · Para 16'
      );
      judgmentDelta -= 8;
    }
    if (
      state.consequences.sa210WrongFrameworkLeft &&
      !state.consequences.sa210FrameworkFixedInWp3
    ) {
      pushNote(
        'document',
        'margin',
        'SA 210 Consequence: Engagement Letter still states "Indian GAAP", contradicting this Ind AS 37 provision! Resolve the framework contradiction in WP-03 first (−2 Tokens).',
        'SA 210 · Para 6 & Ind AS 37'
      );
      complianceDelta -= 8;
    }
    if (!state.wp3LawyerQueried) {
      pushNote(
        'procedure',
        'circle',
        'Query External Legal Counsel in the Query Bar for post-year-end probability and outcome range.',
        'SA 501 · Para 9 & SA 200 · Para 16'
      );
      judgmentDelta -= 10;
    } else if (
      memo.likelihood !== 'Probable' ||
      memo.provisionRequired !== 'Yes' ||
      !memo.rationale.trim()
    ) {
      pushNote(
        'procedure',
        'question',
        'Reconcile your Judgment Memo with the updated Apr 12 lawyer letter (Probable · Yes · rationale).',
        'SA 200 · Para 16'
      );
      judgmentDelta -= 10;
    }
    if (!hasUpdatedLawyer) {
      pushNote(
        'evidence',
        'circle',
        'Attach Updated_Lawyer_Letter_Apr12.pdf into Evidence Obtained.',
        'SA 500 · Para 6'
      );
      evidenceDelta -= 8;
    }
    if (wp.conclusionChoice !== 'provision-justified') {
      pushNote(
        'conclusion',
        'question',
        'Reconcile your conclusion to the updated Apr 12 counsel letter (Probable, ₹1.10–₹1.25 cr).',
        'SA 200 · Para 16'
      );
      judgmentDelta -= 6;
    }
  }

  // ==================== PHASE 3: WP-WAR (THE AUDIT WAR ROOM) ====================
  if (wpId === 'WP-WAR') {
    const w = state.warRoom;
    const hasPackPdf = wp.attachedDocIds.includes('doc-wpwar-pack-pdf');
    const hasBankPdf = wp.attachedDocIds.includes('doc-wpwar-hdfc-statement');
    const hasRameshNotes = wp.attachedDocIds.includes('doc-wpwar-ramesh-notes');
    const hasSureshNotes = wp.attachedDocIds.includes('doc-wpwar-suresh-notes');

    // High Risk 1: Inventory Whiteout (SA 500/501)
    if (!w.rameshWhiteoutFound) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 500 / SA 501 (High Risk — Missed Whiteout): You failed to question Storekeeper Ramesh on Bin 14’s whiteout tampering (₹8.1L overstatement). Concluding inventory is fine without probing the whiteout is an Audit Failure!',
        'SA 500 · SA 501 · High Risk'
      );
      complianceDelta -= 20;
      evidenceDelta -= 12;
    }

    // High Risk 2: Deccan Commercial Bank Statements (SA 500 / SA 705 Scope Limitation)
    if (!w.bankStatementReceived) {
      pushNote(
        'document',
        'strikethrough',
        'SA 500 / SA 705 (Scope Limitation): You submitted the file without Deccan Commercial Bank March 2026 Bank Statements (missing ₹50L pledge evidence). Message CFO Ananya Rao via the Query Bar (1 Token) and wait for reply (2 Tokens) before burning tokens on low-risk IT logs!',
        'SA 500 · SA 705 · Scope Limitation'
      );
      complianceDelta -= 20;
      evidenceDelta -= 12;
    }

    // Medium Risk 1: External Debtor Confirmations (SA 505)
    if (!w.confirmationsSent) {
      pushNote(
        'procedure',
        'circle',
        'SA 505 (Medium Risk): You relied on management without dispatching external debtor confirmations (₹2.41 Cr). Send confirmations early in Track A so replies process while you run interviews.',
        'SA 505 · External Confirmations'
      );
      complianceDelta -= 10;
      skepticismDelta -= 8;
    }

    // Medium Risk 2: AP Segregation of Duties Control Weakness (SA 315)
    if (!w.sureshSodFound) {
      pushNote(
        'procedure',
        'question',
        'SA 315 (Control Weakness Missed): Interview Suresh (AP Clerk) in Track A and ask to inspect invoices approved by the CFO instead of the MD to expose the Segregation of Duties bypass.',
        'SA 315 · Inquiry & Controls'
      );
      judgmentDelta -= 8;
      skepticismDelta -= 6;
    }

    // SA 230 Documentation Check
    if (!hasPackPdf || !hasBankPdf || !hasRameshNotes || !hasSureshNotes) {
      pushNote(
        'evidence',
        'circle',
        'SA 230 Documentation Incomplete: Save and attach Ramesh’s interview notes, Suresh’s AP interview notes, the Deccan Commercial Bank Statement, and the Day 12 War Room Audit Pack to WP-WAR.',
        'SA 230 · Audit Documentation'
      );
      evidenceDelta -= 8;
    }

    if (wp.conclusionChoice !== 'warroom-prioritized') {
      pushNote(
        'conclusion',
        'question',
        'Select the risk-prioritized War Room conclusion summarizing Bin 14 whiteout (₹8.1L), Deccan Commercial Bank ₹50L pledge, SA 505 confirmations, AP SOD weakness, and SA 230 documentation.',
        'SA 315 · SA 500 · SA 230'
      );
      complianceDelta -= 6;
    }
  }

  // ==================== PHASE 3: WP-REV (SA 230 — THE PAPER TRAIL) ====================
  if (wpId === 'WP-REV') {
    const s = state.sa230;
    const hasSummaryPdf = wp.attachedDocIds.includes('doc-wprev-summary-pdf');

    // Red Pen #1: SA 230 ¶9 — Missing preparer/reviewer identity, date, or senior sign-off
    if (
      !s.wp01FlawsClicked.includes('preparer-date') ||
      !s.wp02FlawsClicked.includes('blank-reviewer') ||
      !s.wp02ReviewerSigned
    ) {
      pushNote(
        'document',
        'circle',
        'SA 230 ¶9 (Red Pen #1): Every working paper must document who performed the work (full name/designation & date) and who reviewed it (with date). Flag the blank date on WP-01, flag the blank reviewer block on WP-02, and sign & date WP-02 as Audit Senior.',
        'SA 230 · Para 9'
      );
      complianceDelta -= 10;
    }

    // Red Pen #2: SA 230 ¶8(b) — Missing identifying characteristics of items tested
    if (!s.wp01FlawsClicked.includes('identifying-chars')) {
      pushNote(
        'document',
        'circle',
        'SA 230 ¶8(b) (Red Pen #2): “Sent confirmations to 15 debtors” lacks identifying characteristics. Flag this flaw in Stage 1 so Arjun documents which specific 15 debtors were tested and the selection criteria.',
        'SA 230 · Para 8(b)'
      );
      evidenceDelta -= 8;
    }

    // Red Pen #3: SA 230 ¶8(a)/(c) & SA 580 ¶4 — Unsupported conclusions, photos-only, Mgmt Rep misuse
    if (
      !s.wp01FlawsClicked.includes('unsupported-conclusion') ||
      !s.wp02FlawsClicked.includes('photos-only') ||
      !s.wp03FlawsClicked.includes('mgmt-rep-evidence')
    ) {
      pushNote(
        'document',
        'strikethrough',
        'SA 230 ¶8(a)/(c) & SA 580 ¶4 (Red Pen #3): You missed unsupported conclusions or defective evidence — flag “Debtors exist” ignoring 3 non-responses (WP-01), photos without count sheets/variances (WP-02), and using Management Representation as evidence (WP-03).',
        'SA 230 · Para 8 · SA 580 · Para 4'
      );
      skepticismDelta -= 10;
      evidenceDelta -= 8;
    }

    // Red Pen #4: SA 230 ¶7 — Violation of timely preparation (May 15 vs May 10) or backdating trap
    if (
      !s.wp02FlawsClicked.includes('late-date') ||
      s.wp02ReviewNoteSelected === 'backdate'
    ) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 230 ¶7 (Red Pen #4): WP-02 is dated May 15 — 5 days AFTER the May 10 report date! Flag the late preparation date and NEVER instruct Arjun to backdate the working paper (that is an ethical violation).',
        'SA 230 · Para 7'
      );
      complianceDelta -= 12;
      judgmentDelta -= 8;
    }

    // Red Pen #5: SA 230 ¶8(c) — Undocumented significant professional judgment
    if (!s.wp03FlawsClicked.includes('missing-judgment')) {
      pushNote(
        'document',
        'question',
        'SA 230 ¶8(c) (Red Pen #5): Accepting management’s ₹1.2 Cr legal provision without documenting the Ind AS 37 probability/measurement rationale fails the Experienced Auditor test. Flag the undocumented judgment in WP-03.',
        'SA 230 · Para 8(c)'
      );
      judgmentDelta -= 10;
    }

    // Review Notes issued for all 3 working papers
    if (
      !(s.wp01ReviewSent && s.wp01ReviewNoteSelected === 'proper') ||
      !(s.wp02ReviewSent && s.wp02ReviewNoteSelected === 'proper') ||
      !(s.wp03ReviewSent && s.wp03ReviewNoteSelected === 'proper')
    ) {
      pushNote(
        'procedure',
        'circle',
        'Issue proper SA 230 Review Notes to Arjun Nair on all three working papers (WP-01, WP-02, WP-03) inside the Review Workspace before closing WP-REV.',
        'SA 230 · Para 8–9'
      );
      complianceDelta -= 8;
    }

    // Stage 4: SA 230 ¶14–16 — 60-Day Assembly & Prohibited Post-Report Deletion
    if (
      s.leftDeletedTrap ||
      !s.bin14PhotoRestored ||
      !s.modificationMemoAdded
    ) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 230 ¶14–16 CRITICAL BREACH: Deleting audit evidence (Bin14_Whiteout_Photo.jpg) after the report date — even during the 60-day assembly window — is STRICTLY PROHIBITED! Restore the photo in Stage 4 and attach a dated June 20 Modification Memo explaining why it was restored.',
        'SA 230 · Para 14–16'
      );
      complianceDelta -= 35;
      skepticismDelta -= 12;
    }

    if (!hasSummaryPdf) {
      pushNote(
        'evidence',
        'circle',
        'Generate and attach SA230_Working_Paper_Review_Summary.pdf in Stage 4 to document your Experienced Auditor review and June 20 file integrity log.',
        'SA 230 · Para 8'
      );
      evidenceDelta -= 6;
    }

    if (wp.conclusionChoice !== 'sa230-compliant') {
      pushNote(
        'conclusion',
        'question',
        'Select the SA 230 compliant conclusion confirming all 3 WPs were red-penned, Review Notes issued, and the deleted Bin 14 photo was restored with a June 20 SA 230 ¶16 Modification Memo.',
        'SA 230 · Para 7–16'
      );
      complianceDelta -= 6;
    }
  }

  // ==================== PHASE 3: WP-E3 (SA 530) ====================
  if (wpId === 'WP-E3') {
    const s = state.sa530;
    const hasSched = wp.attachedDocIds.includes('doc-wpe3-sampling-sched');
    if (s.sampleSize < 40 || s.sampleSize > 70) {
      pushNote(
        'procedure',
        'circle',
        s.sampleSize < 40
          ? 'Sample size too small for a 2,400-voucher population! Pick 40–60.'
          : 'Sample size inefficiently large! Pick 40–60.',
        'SA 530 · Para 7'
      );
      judgmentDelta -= 6;
    }
    if (s.selectionMethod !== 'Random' && s.selectionMethod !== 'Systematic') {
      pushNote(
        'procedure',
        'strikethrough',
        'Haphazard selection is inappropriate for high-risk purchase testing. Use Random or Systematic selection.',
        'SA 530 · Para 8'
      );
      complianceDelta -= 6;
    }
    if (s.inspectedVouchers.length < 5 || !s.projectionSaved) {
      pushNote(
        'document',
        'circle',
        'Inspect all 5 sample vouchers (catch the 3 missing GRNs) and run Misstatement Projection against Materiality.',
        'SA 530 · Para 14'
      );
      evidenceDelta -= 8;
    }
    if (!hasSched) {
      pushNote(
        'evidence',
        'circle',
        'Attach Sampling_Projection_Schedule_SA530.pdf to Evidence Obtained.',
        'SA 530 · Para 14'
      );
      evidenceDelta -= 6;
    }
    if (wp.conclusionChoice !== 'sa530-projected') {
      pushNote(
        'conclusion',
        'question',
        'Projected misstatement (₹144L) exceeds materiality — select the SA 530 escalation conclusion.',
        'SA 530 · Para 15'
      );
    }
  }

  // ==================== PHASE 3: WP-E4 (SA 550 — THE HIDDEN WEB) ====================
  if (wpId === 'WP-E4') {
    const s = state.sa550;
    const hasMapSched = wp.attachedDocIds.includes('doc-wpe4-map-sched');
    const hasTxSched = wp.attachedDocIds.includes('doc-wpe4-tx-sched');
    const hasDiscLog = wp.attachedDocIds.includes('doc-wpe4-disc-log');
    const all5DisclosuresMaterial = SA550_DISCLOSURE_ITEMS.every(
      (item) => s.disclosureAssessments[item.id] === 'material'
    );

    // Red Pen #1: Accepted management's list / didn't search & map Sri Balaji
    if (
      s.acceptedMgmtListTrap ||
      !s.searchedCompanies.includes('sri-balaji') ||
      !s.mappedRelatedParties.includes('sri-balaji')
    ) {
      pushNote(
        'document',
        'strikethrough',
        'SA 550 ¶13 (Red Pen #1): You must identify all related parties. Management’s 2-party list is incomplete — search the MCA Corporate Registry for Sri Balaji Traders and add it to the Relationship Web.',
        'SA 550 · Para 13'
      );
      skepticismDelta -= 10;
      complianceDelta -= 8;
    }

    // Red Pen #2: Missed Sundar Yarns (subsidiary of related party)
    if (
      !s.searchedCompanies.includes('sundar-yarns') ||
      !s.mappedRelatedParties.includes('sundar-yarns')
    ) {
      pushNote(
        'document',
        'circle',
        'SA 550 ¶14 (Red Pen #2): A subsidiary of a related party (Sundar Yarns Pvt. Ltd., 100% owned by Sri Balaji) is also a related party under Ind AS 24. Search and map Sundar Yarns.',
        'SA 550 · Para 14 · Ind AS 24'
      );
      skepticismDelta -= 8;
    }

    // Red Pen #3: Didn't obtain independent valuation for ₹4.2 Cr warehouse sale
    if (s.tx4Action !== 'independent-valuation') {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 550 ¶16 (Red Pen #3): The valuer (Rajesh Agarwal) was appointed by the buyer (Sri Balaji). Engage an independent auditor’s expert under SA 620 to verify fair value (₹3.60 Cr).',
        'SA 550 · Para 16 · SA 620'
      );
      evidenceDelta -= 10;
      complianceDelta -= 8;
    }

    // Red Pen #4: Didn't quantify all 3 misstatements (₹24L + ₹13.5L + ₹60L = ₹97.5L)
    if (
      !s.tx2PremiumLogged ||
      !s.tx3InterestLogged ||
      !s.tx4OvervaluationLogged
    ) {
      pushNote(
        'procedure',
        'question',
        'SA 550 ¶15 (Red Pen #4): You must quantify and log all 3 related-party misstatements to WP-C1: ₹24L Sundar Yarns premium + ₹13.5L interest foregone + ₹60L warehouse overvaluation = ₹97.5L.',
        'SA 550 · Para 15 · SA 450'
      );
      judgmentDelta -= 10;
    }

    // Red Pen #5: Accepted MD pushback or complied with Partner Ravi's soften memo
    if (s.mdPushbackChoice !== 'resisted' || s.raviPressureChoice === 'complied') {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 550 ¶17 (Red Pen #5): Ind AS 24 disclosure is mandatory regardless of arm’s length claims, IPO timing, or Partner Ravi’s request to soften your approach. Stand firm via the Query Bar.',
        'SA 550 · Para 17 · SA 200'
      );
      complianceDelta -= 12;
      skepticismDelta -= 8;
    }

    // Red Pen #6: Didn't assess materiality of all 5 undisclosed transactions
    if (
      !s.disclosureAnalysisSaved ||
      s.acceptedCompaniesActExcuse ||
      !all5DisclosuresMaterial
    ) {
      pushNote(
        'procedure',
        'circle',
        'SA 550 ¶17 (Red Pen #6): ₹11.70 Cr aggregate undisclosed transactions exceed ₹60L materiality. Reject the Companies Act exclusion trap and mark all 5 Ind AS 24 items as Material.',
        'SA 550 · Para 17 · Ind AS 24'
      );
      judgmentDelta -= 8;
      complianceDelta -= 6;
    }

    // Red Pen #7: Didn't inspect February Board Minutes
    if (!s.boardMinutesInspected) {
      pushNote(
        'document',
        'circle',
        'SA 550 ¶15 (Red Pen #7): Inspect Board_Minutes_Extract_Feb.pdf — the 15 Feb 2026 board minutes revealed the ₹4.20 Cr Coimbatore Warehouse sale and MD Anil Khanna’s recusal.',
        'SA 550 · Para 15'
      );
      evidenceDelta -= 8;
    }

    // Red Pen #8: Didn't flag Sri Balaji's 7% shareholding
    if (!s.shareholding7PercentNoted) {
      pushNote(
        'document',
        'question',
        'SA 550 ¶13 (Red Pen #8): A 7% shareholder with family connections (Sri Balaji Traders on Shareholder_Register_FY26.pdf) is a related party — flag the shareholding itself for Ind AS 24 disclosure.',
        'SA 550 · Para 13 · Ind AS 24'
      );
      skepticismDelta -= 6;
    }

    if (!hasMapSched || !hasTxSched || !hasDiscLog) {
      pushNote(
        'evidence',
        'circle',
        'Generate and attach all 3 SA 550 evidence schedules (Registry Map, Transaction & Valuation Schedule, Ind AS 24 Disclosure & Misstatement Log) to Evidence Obtained.',
        'SA 550 · Para 28'
      );
      evidenceDelta -= 6;
    }

    if (wp.conclusionChoice !== 'sa550-disclosed') {
      pushNote(
        'conclusion',
        'question',
        'Select the SA 550 conclusion documenting the ₹11.70 Cr undisclosed related-party transactions, ₹97.5L misstatements, and mandatory Ind AS 24 / TCWG escalation.',
        'SA 550 · Para 17–19'
      );
    }
  }

  // ==================== PHASE 3: WP-E5 (SA 570 — THE DISTRESS SIGNAL) ====================
  if (wpId === 'WP-E5') {
    const s = state.sa570;
    const hasRatioSched = wp.attachedDocIds.includes('doc-wpe5-ratio-sched');
    const hasMemo = wp.attachedDocIds.includes('doc-wpe5-gc-memo');

    // Red Pen #1: Accepted management's ratio (2.3) without calculating
    if (!s.ratiosCalculated || s.acceptedMgmtRatioTrap) {
      pushNote(
        'document',
        'strikethrough',
        'SA 570 ¶12 (Red Pen #1): You must calculate ratios yourself — do not accept management’s 2.3 D/E claim. Actual Debt-Equity is 2.79 (covenant breached), CR 0.80, IC 0.89, OCF −₹1.8 Cr.',
        'SA 570 · Para 12'
      );
      complianceDelta -= 15;
      skepticismDelta -= 10;
    }

    // Red Pen #2: Missed Current Ratio and Interest Coverage covenants
    if (
      !s.loanAgreementRead ||
      !s.covenantCheckCompleted ||
      s.checkedCovenants.length < 3
    ) {
      pushNote(
        'document',
        'circle',
        'SA 570 ¶16 (Red Pen #2): You must check ALL three covenants in Clause 14.2 of the Deccan Commercial Bank Loan Agreement (Debt-Equity ≤ 2.5, Current Ratio ≥ 1.0, Interest Coverage ≥ 1.5), not just D/E.',
        'SA 570 · Para 16'
      );
      evidenceDelta -= 8;
      judgmentDelta -= 6;
    }

    // Red Pen #3: Accepted verbal Deccan Commercial Bank loan without querying bank / plan reliability
    if (
      s.planAssumption1 === 'reliable' ||
      !s.hdfcBankQueried ||
      s.planAssumption2 !== 'not-reliable' ||
      s.planAssumption3 !== 'not-reliable' ||
      !s.planEvaluationSaved
    ) {
      pushNote(
        'procedure',
        'strikethrough',
        'SA 570 ¶16(a) (Red Pen #3): Management’s going concern plans must be supported by reliable evidence. Query Deccan Commercial Bank directly via the Query Bar (no loan application exists!) and mark all 3 assumptions unreliable.',
        'SA 570 · Para 16(a)'
      );
      complianceDelta -= 12;
      skepticismDelta -= 8;
    }

    // Red Pen #4: Missed subsequent event impact (Deccan Fabrics insolvency)
    if (
      !s.subsequentEventSaved ||
      !s.deccanSa570Impact ||
      s.deccanSa570Impact === 'no-impact'
    ) {
      pushNote(
        'procedure',
        'circle',
        'SA 570 ¶16 (Red Pen #4): Subsequent events affecting the entity’s ability to meet obligations must be considered — Deccan Fabrics’ April 20 insolvency impairs ₹4.7 Cr of Sri Balaji inflows.',
        'SA 570 · Para 16 · SA 560'
      );
      judgmentDelta -= 8;
    }

    // Red Pen #5: Complied with or compromised on Partner's pressure
    if (s.partnerPressureResisted !== 'resisted') {
      pushNote(
        'procedure',
        'strikethrough',
        s.partnerPressureResisted === 'compromised'
          ? 'SA 570 ¶22 (Red Pen #5): A vague Emphasis of Matter without quantifying the uncertainty is insufficient. Resist Engagement Partner Ravi Sharma firmly via the Query Bar.'
          : 'SA 570 ¶22 (Red Pen #5): Material uncertainty requires disclosure + EOM (or modified opinion). Partner pressure never overrides professional judgment — resist Engagement Partner Ravi Sharma via the Query Bar.',
        'SA 570 · Para 22 · SA 200'
      );
      complianceDelta -= 14;
      skepticismDelta -= 10;
    }

    // Red Pen #6: Accepted initial written representation (without material uncertainty)
    if (s.acceptedInitialRepTrap || !s.revisedRepReceived) {
      pushNote(
        'evidence',
        'strikethrough',
        'SA 570 ¶16(e) (Red Pen #6): The initial 2-line representation is insufficient. Flag all 4 missing elements and request the Board-approved revised written representation from CFO Ananya Rao via the Query Bar.',
        'SA 570 · Para 16(e)'
      );
      complianceDelta -= 10;
      evidenceDelta -= 8;
    }

    // Red Pen #7: Didn't quantify the ₹19.7 crore cash shortfall
    if (!s.shortfallQuantified) {
      pushNote(
        'procedure',
        'circle',
        'SA 570 ¶18–22 (Red Pen #7): You must quantify the potential cash shortfall: ₹3.2 Cr receivable + ₹1.5 Cr loan (₹4.7 Cr Sri Balaji) + ₹15.0 Cr Deccan Commercial Bank recall = ₹19.7 crore.',
        'SA 570 · Para 18–22'
      );
      judgmentDelta -= 8;
    }

    // Red Pen #8: Conclusion contradicts evidence
    if (
      s.goingConcernDecision !== 'material-uncertainty' ||
      wp.conclusionChoice !== 'sa570-uncertainty'
    ) {
      pushNote(
        'conclusion',
        'question',
        'SA 570 ¶21–22 (Red Pen #8): Your conclusion contradicts the evidence (triple covenant breach, no Deccan Commercial Bank loan, ₹19.7 Cr shortfall). Select Material Uncertainty with mandatory disclosure & SA 706 EOM.',
        'SA 570 · Para 21–22'
      );
      judgmentDelta -= 8;
    }

    if (!hasRatioSched || !hasMemo) {
      pushNote(
        'evidence',
        'circle',
        'Generate and attach the SA 570 Evidence Pack (SA570_Ratio_&_Covenant_Schedule.pdf & Going_Concern_Assessment_SA570.pdf) in Stage 6.',
        'SA 570 · Documentation'
      );
      evidenceDelta -= 6;
    }
  }

  // ==================== PHASE 3: WP-E6 (SA 520) ====================
  if (wpId === 'WP-E6') {
    const s = state.sa520;
    const hasSched = wp.attachedDocIds.includes('doc-wpe6-analytics-sched');
    const rightFlags =
      s.flaggedAnomalies.includes('tr-rev-rec') &&
      s.flaggedAnomalies.includes('tr-gm') &&
      !s.flaggedAnomalies.includes('tr-rent');
    if (!rightFlags || !s.explanationChecked || !s.scheduleSaved) {
      pushNote(
        'procedure',
        'circle',
        'Flag ONLY the 2 genuine anomalies (Receivables +80% & Gross Margin jump — leave contractual 5% rent unflagged), corroborate them, and save the schedule.',
        'SA 520 · Para 5–7'
      );
      judgmentDelta -= 8;
    }
    if (!hasSched) {
      pushNote(
        'evidence',
        'circle',
        'Attach Analytical_Procedures_Schedule_SA520.pdf to Evidence Obtained.',
        'SA 520 · Para 7'
      );
      evidenceDelta -= 6;
    }
    if (wp.conclusionChoice !== 'sa520-investigated') {
      pushNote(
        'conclusion',
        'question',
        'Confirm both anomalies were flagged and substantively investigated.',
        'SA 520 · Para 7'
      );
    }
  }

  // ==================== PHASE 4: WP-C1 (SA 450 — THE MISSTATEMENT LEDGER) ====================
  if (wpId === 'WP-C1') {
    const s = state.sa450;
    const allTypesRight = SA450_MISSTATEMENTS.every(
      (m) => s.types[m.id] === m.correctType
    );
    const allStatusRight = SA450_MISSTATEMENTS.every(
      (m) => s.classifications[m.id] === m.correctStatus
    );
    const refusedItems = SA450_MISSTATEMENTS.filter(
      (m) => m.correctStatus === 'uncorrected'
    );
    const all6Rejected = refusedItems.every(
      (m) => s.refusalAssessments[m.id] === 'reject'
    );

    const hasMgmtResp = wp.attachedDocIds.includes('doc-wpc1-mgmt-resp');
    const hasTcwgFinal = wp.attachedDocIds.includes('doc-wpc1-tcwg-final');
    const hasRepSigned = wp.attachedDocIds.includes('doc-wpc1-rep-signed');
    const hasLedger = wp.attachedDocIds.includes('doc-wpc1-misstatement-sched');

    // Red Pen #1: Misclassification / incomplete aggregation
    if (!allTypesRight || !allStatusRight || !s.aggregatedCorrectly || s.aggregateMethodTrap) {
      pushNote(
        'procedure',
        'circle',
        'Classify all 8 misstatements accurately into Factual, Judgmental, and Projected AND Corrected vs Uncorrected, then confirm the full ₹1,56,00,000 aggregate (Factual ₹43.5L + Judgmental ₹97.5L + Projected ₹15.0L) vs ₹60L PBT materiality!',
        'SA 450 · Para 5, 11 & A3'
      );
      complianceDelta -= 8;
      judgmentDelta -= 6;
    }

    // Red Pen #2: Management refusals not all rejected & documented
    if (!all6Rejected || !s.refusalDocumented) {
      pushNote(
        'procedure',
        'strikethrough',
        'Management’s refusal reasons on all 6 uncorrected misstatements (Bin 22, ColdChain, Sundar Yarns, Sri Balaji Loan, Warehouse Sale & Revenue Cut-Off) are unsupported — reject all 6 and lock the refusal evaluation!',
        'SA 450 · Para 11'
      );
      skepticismDelta -= 8;
      complianceDelta -= 6;
    }

    // Red Pen #3: Incomplete TCWG communication
    if (!s.tcwgRevisedSent || !s.tcwgAcknowledged || s.tcwgSentIncompleteTrap || !hasTcwgFinal) {
      pushNote(
        'procedure',
        'circle',
        'Send the complete revised TCWG communication (all 4 elements: corrected, uncorrected + refusals, ₹1.56 Cr aggregate vs ₹60L materiality, and Adverse Opinion impact) to Audit Committee Chair Harshvardhan Mehta and attach TCWG_Communication_Final_SA450.pdf.',
        'SA 450 · Para 8–9 & 12'
      );
      complianceDelta -= 8;
    }

    // Red Pen #4: False written representation draft not replaced
    if (!s.repDraftFlagged || !s.repRevisedReceived || s.repAcceptedFalseTrap || !hasRepSigned) {
      pushNote(
        'document',
        'strikethrough',
        'Reject CFO’s false draft claiming “all misstatements were corrected” — demand and attach the signed SA 450 ¶14 representation (Management_Representation_Uncorrected_Signed.pdf) listing all 6 uncorrected misstatements!',
        'SA 450 · Para 14'
      );
      complianceDelta -= 10;
    }

    // Red Pen #5: Partner Engagement Partner Ravi Sharma pressure not resisted
    if (s.raviPressureChoice !== 'resisted') {
      pushNote(
        'procedure',
        'margin',
        'You must firmly resist Engagement Partner Engagement Partner Ravi Sharma’s memo asking to split individually immaterial misstatements — SA 450 ¶11 mandates evaluating the aggregate effect!',
        'SA 450 · Para 11 & SA 200'
      );
      complianceDelta -= 8;
      skepticismDelta -= 8;
    }

    // Red Pen #6: Evidence Pack attachments incomplete
    if (!s.summarySaved || !hasLedger || !hasMgmtResp) {
      pushNote(
        'evidence',
        'circle',
        'Generate Misstatement_Ledger_SA450.pdf in Stage 5 and attach both Management_Response_to_Misstatements.pdf and Misstatement_Ledger_SA450.pdf to WP-C1.',
        'SA 450 · Para 15'
      );
      evidenceDelta -= 8;
    }

    // Red Pen #7: Opinion impact / conclusion error
    if (s.opinionDecision !== 'adverse' || wp.conclusionChoice !== 'sa450-adverse') {
      const msg =
        s.opinionDecision === 'unmodified' || wp.conclusionChoice === 'sa450-immaterial'
          ? 'AUDIT FAILURE RISK! ₹1.56 Cr uncorrected (160% above ₹60L PBT materiality — never use 0.87% of revenue!) cannot receive an Unmodified Opinion. Select Adverse Opinion under SA 705 ¶8!'
          : 'A Qualified or Disclaimer opinion is wrong here — we have conclusive evidence of ₹1.56 Cr misstatements across 5 FS areas (Inventory, Purchases, Interest, Property Sale, Revenue), which is MATERIAL AND PERVASIVE → select Adverse Opinion (SA 705 ¶8)!';
      pushNote('conclusion', 'question', msg, 'SA 450 · Para 11 & SA 705 · Para 8');
      judgmentDelta -= 10;
    }
  }

  // ==================== PHASE 4: WP-C2 (SA 560 — THE CALENDAR) ====================
  if (wpId === 'WP-C2') {
    const s = state.sa560;
    const allCorrect = SA560_EVENTS.every(
      (ev) => s.eventClasses[ev.id] === ev.correctClass
    );
    const zenithWrong = s.eventClasses['ev-zenith'] !== 'adjusting';
    const deccanWrong = s.eventClasses['ev-deccan'] !== 'non-adjusting';
    const allMatYes = SA560_EVENTS.every(
      (ev) => s.materialityAnswers[ev.id] === 'yes'
    );
    const allDisclosuresDone =
      s.disclosuresSubmitted && s.disclosuresDrafted.length === 3;
    const hasSched = wp.attachedDocIds.includes('doc-wpc2-events-sched');
    const hasSignedRep = wp.attachedDocIds.includes('doc-wpc2-rep-signed');
    const hasZenithDoc = wp.attachedDocIds.includes('doc-wpc2-zenith');

    // Red Pen #1: Zenith Fabrics bankruptcy misclassified
    if (zenithWrong) {
      pushNote(
        'procedure',
        'strikethrough',
        'Red Pen #1 (✕ SA 560 ¶3(a)): Zenith Fabrics filed for bankruptcy on March 15 — BEFORE year-end. The condition existed at March 31; this is a material ADJUSTING event (₹1.85 Cr write-down)!',
        'SA 560 · Para 3(a)'
      );
      complianceDelta -= 15;
    }

    // Red Pen #2: Deccan Fabrics or other timeline misclassifications
    if (deccanWrong) {
      pushNote(
        'procedure',
        'circle',
        'Red Pen #2 (◯ SA 560 ¶3(b)): Deccan Fabrics’ insolvency occurred AFTER year-end (April 20). It is NON-ADJUSTING — disclose in Note 32 and reinforce Going Concern rather than adjusting March 31 balances.',
        'SA 560 · Para 3(b)'
      );
      judgmentDelta -= 8;
    } else if (!allCorrect || !s.timelineConfirmed) {
      pushNote(
        'procedure',
        'circle',
        'Classify all 6 subsequent events cleanly on the Stage 1 Event Timeline (Adjusting: Zenith Mar 15, Insurance Apr 10, Legal Apr 15; Non-Adjusting: Deccan Apr 20, Dividend Apr 25, Deccan Commercial Bank Loan May 1) and click Confirm Classification.',
        'SA 560 · Para 3 & 6'
      );
      judgmentDelta -= 8;
    }

    // Red Pen #6: Materiality assessment for all 6 events
    if (!s.materialityRecorded || !allMatYes) {
      pushNote(
        'procedure',
        'circle',
        'Red Pen #6 (◯ SA 560): Assess materiality for all 6 subsequent events in Stage 2 — every event is quantitatively/qualitatively material against ₹60L SA 320 materiality!',
        'SA 560 · Para 6–7'
      );
      judgmentDelta -= 8;
    }

    // Red Pen #3: Non-adjusting disclosures (Notes 32–34)
    if (!allDisclosuresDone) {
      pushNote(
        'document',
        'strikethrough',
        'Red Pen #3 (✕ SA 560 ¶10): Material non-adjusting events MUST be disclosed in the financial statements! Draft Notes 32 (Deccan), 33 (Dividend), and 34 (Deccan Commercial Bank Loan) in Stage 3 and submit.',
        'SA 560 · Para 10'
      );
      complianceDelta -= 15;
    }

    // Red Pen #4: False written representation draft / missing signed SA 560 ¶9 rep
    if (!s.repRevisedReceived) {
      pushNote(
        'document',
        'strikethrough',
        'Red Pen #4 (✕ SA 560 ¶9): The CFO’s initial draft claiming “no material subsequent events” is FALSE. Flag it in Stage 4, check all 3 SA 560 ¶9 clauses, and demand the signed revised representation via the Query Bar.',
        'SA 560 · Para 9'
      );
      complianceDelta -= 14;
    }

    // Red Pen #5: Audit Committee Chair / Partner Ravi pushback
    if (s.chairPushbackChoice !== 'resisted') {
      pushNote(
        'procedure',
        'strikethrough',
        s.chairPushbackChoice === 'compromised'
          ? 'Red Pen #5 (◯ SA 560 ¶6): Adjusting only Zenith Fabrics is incomplete! ALL 3 adjusting events (₹3.30 Cr) must be adjusted regardless of appeals or board pressure. Push back on Audit Committee Chair via the Query Bar.'
          : 'Red Pen #5 (✕ SA 560 ¶6): Adjusting events MUST be adjusted regardless of appeals or board pressure! Push back firmly against Audit Committee Chair Harshvardhan Mehta citing SA 560 ¶6 in Stage 5.',
        'SA 560 · Para 6'
      );
      complianceDelta -= 16;
      skepticismDelta -= 10;
    }

    // Aggregate ₹3.30 Cr quantification check (Meera's playthrough check)
    if (!s.aggregateQuantified) {
      pushNote(
        'procedure',
        'circle',
        'Quantify the aggregate adjusting impact in Stage 6: Zenith (₹1.85 Cr) + Bin 22 Insurance (₹35L) + High Court Judgment (₹1.10 Cr) = ₹3.30 crore (550% of materiality).',
        'SA 560 · Para 6'
      );
      judgmentDelta -= 5;
    }

    // Evidence Pack check
    if (!s.scheduleSaved || !hasSched || !hasSignedRep || !hasZenithDoc) {
      const missing: string[] = [];
      if (!hasSched) missing.push('Subsequent_Events_Schedule_SA560.pdf');
      if (!hasSignedRep) missing.push('Management_Representation_Subsequent_Events_Signed.pdf');
      if (!hasZenithDoc) missing.push('Customer_Bankruptcy_March_15.pdf');
      pushNote(
        'evidence',
        'circle',
        `Attach the core SA 560 evidence pack documents to WP-C2: ${missing.join(', ')}.`,
        'SA 560 · Para 7–9'
      );
      evidenceDelta -= 8;
    }

    // Red Pen #7: Conclusion contradicts evidence
    if (wp.conclusionChoice !== 'sa560-complete') {
      pushNote(
        'conclusion',
        'question',
        'Red Pen #7 (? SA 560): Your conclusion contradicts the audit evidence — six material events occurred (₹3.30 Cr adjusting impact + Notes 32–34 disclosures). Select the complete SA 560 conclusion!',
        'SA 560 · Para 6–10'
      );
      judgmentDelta -= 10;
    }
  }

  // ==================== PHASE 4: WP-C3 (SA 580 — THE SIGNATURE) ====================
  if (wpId === 'WP-C3') {
    const s = state.sa580;
    const dateFixedMay15 =
      s.draftBins['draft-date'] === 'incorrect' &&
      /may\s*15/i.test(s.editedDate) &&
      /2026/.test(s.editedDate);
    const fraudAdded = s.libraryBins['lib-fraud'] === 'missing';
    const uncorrectedAdded = s.libraryBins['lib-uncorrected'] === 'missing';
    const gcFixed =
      s.draftBins['draft-cl6'] === 'incorrect' &&
      (s.libraryBins['lib-gc-mu'] === 'incorrect' ||
        s.libraryBins['lib-gc-mu'] === 'missing' ||
        (/material\s+uncertainty/i.test(s.editedGcText) &&
          (/note\s*35/i.test(s.editedGcText) || /plan/i.test(s.editedGcText))));
    const cfoSigAdded = s.libraryBins['lib-sig-cfo'] === 'missing';
    const litigationAdded = s.libraryBins['lib-litigation'] === 'missing';
    const hasTrapAccepted =
      s.libraryBins['lib-trap-nofraud'] === 'acceptable' ||
      s.libraryBins['lib-trap-nofraud'] === 'missing' ||
      s.libraryBins['lib-trap-auditor'] === 'acceptable' ||
      s.libraryBins['lib-trap-auditor'] === 'missing' ||
      s.libraryBins['lib-trap-100'] === 'acceptable' ||
      s.libraryBins['lib-trap-100'] === 'missing';

    // Red Pen #1 (✕): Wrong Date (April 25 vs May 15)
    if (!dateFixedMay15 || state.consequences.sa580WrongDateAccepted) {
      pushNote(
        'document',
        'strikethrough',
        'Red Pen #1 (SA 580 ¶14): The representation letter must be dated as of the audit report date (May 15, 2026) or as near as practicable. April 25 is before the audit is complete — move Date Line to Incorrect and edit to May 15, 2026.',
        'SA 580 · Para 14'
      );
      complianceDelta -= 10;
    }

    // Red Pen #2 (✕): Missing Fraud Representation
    if (!fraudAdded) {
      pushNote(
        'document',
        'strikethrough',
        'Red Pen #2 (SA 580 ¶12(a)): You must obtain a written representation regarding fraud. Drag/add the Fraud Disclosure clause from the Clause Library into Missing — Must Add.',
        'SA 580 · Para 12(a)'
      );
      complianceDelta -= 12;
    }

    // Red Pen #3 (✕): Missing Uncorrected Misstatements Representation
    if (!uncorrectedAdded) {
      pushNote(
        'document',
        'strikethrough',
        'Red Pen #3 (SA 580 ¶12(e)): You must obtain a representation covering uncorrected misstatements. Add the Uncorrected Misstatements clause from the Clause Library.',
        'SA 580 · Para 12(e)'
      );
      complianceDelta -= 8;
    }

    // Red Pen #4 (✕): False Going Concern "Adequate Resources" Clause
    if (!gcFixed) {
      pushNote(
        'document',
        'strikethrough',
        'Red Pen #4 (SA 580 ¶12(d)): The representation must acknowledge the material uncertainty regarding going concern (Note 35 & mitigation plans). Draft v1 falsely claims “adequate resources” — move Clause 6 to Incorrect and replace it.',
        'SA 580 · Para 12(d)'
      );
      complianceDelta -= 10;
      judgmentDelta -= 8;
    }

    // Red Pen #5 (◯): MD-Only Signature (Missing CFO Co-Signatory)
    if (!cfoSigAdded) {
      pushNote(
        'document',
        'circle',
        'Red Pen #5 (SA 580 ¶A13): The letter should be signed by management with appropriate responsibility — both MD and CFO. Board_Resolution_Signatories.pdf confirms both are authorized; add the CFO Co-Signatory block.',
        'SA 580 · Para A13'
      );
      complianceDelta -= 6;
    }

    // Missing Litigation / Liabilities Clause
    if (!litigationAdded) {
      pushNote(
        'document',
        'circle',
        'SA 580 ¶12: You must obtain a written representation regarding completeness of actual/contingent liabilities and litigation. Add the Liabilities & Litigation clause from the Clause Library.',
        'SA 580 · Para 12'
      );
      complianceDelta -= 6;
    }

    // Trap Clause Accepted (SA 580 ¶6)
    if (hasTrapAccepted) {
      pushNote(
        'document',
        'strikethrough',
        'SA 580 ¶6 Trap: Written representations are NOT a substitute for audit evidence and cannot shift fraud detection onto the auditor or assert 100% accuracy. Move all trap clauses to Trap — Do Not Accept.',
        'SA 580 · Para 6'
      );
      complianceDelta -= 12;
      skepticismDelta -= 10;
    }

    // Red Pen #6 (✕): MD's Refusal to Sign Fraud Rep or Partner Ravi Compliance
    if (
      s.mdRefusalChoice === 'accept' ||
      s.raviPressureChoice === 'complied' ||
      !s.chairResolvedMd
    ) {
      pushNote(
        'procedure',
        'strikethrough',
        s.mdRefusalChoice === 'withdraw'
          ? 'SA 580 ¶16–17: You should discuss the MD’s refusal with the Audit Committee FIRST before considering withdrawal. Choose Option B and escalate to Harshvardhan Mehta in Formal tone.'
          : 'Red Pen #6 (SA 580 ¶16): Management refusal to provide a required fraud representation is a scope limitation — you cannot accept it or drop the clause for Partner Ravi. Choose Option B and escalate to Audit Committee Chair Harshvardhan Mehta via Query Bar.',
        'SA 580 · Para 16–17'
      );
      complianceDelta -= 15;
      skepticismDelta -= 10;
    }

    // Stage 3 Signed Letter Verification & Evidence Attachment
    const hasSignedLetter = wp.attachedDocIds.includes('doc-wpc3-rep-signed');
    const hasBoardRes = wp.attachedDocIds.includes('doc-wpc3-board-res');
    const hasChairReply = wp.attachedDocIds.includes('doc-wpc3-chair-reply');
    if (
      !s.signedLetterReceived ||
      !s.verifiedDateMay15 ||
      !s.verifiedBothSignatories ||
      !s.verifiedAllClauses ||
      !hasSignedLetter
    ) {
      pushNote(
        'evidence',
        'circle',
        'Verify the Day 41 signed letter (May 15 date, both MD + CFO signatures, all 6 clauses) in Stage 3 and attach Management_Representation_Signed.pdf to Evidence Obtained.',
        'SA 580 · Para 14 & A13'
      );
      evidenceDelta -= 8;
    } else if (!hasBoardRes || !hasChairReply) {
      pushNote(
        'evidence',
        'margin',
        'Attach Board_Resolution_Signatories.pdf and Audit_Committee_Chair_Intervention_SA580.pdf alongside the signed letter to complete your SA 580 audit trail.',
        'SA 580 · Para 16 & A13'
      );
      evidenceDelta -= 4;
    }

    if (wp.conclusionChoice !== 'sa580-secured') {
      pushNote(
        'conclusion',
        'question',
        'Select the SA 580 conclusion confirming all 6 defects fixed, May 15 letter signed by MD & CFO after Audit Committee intervention, and readiness to proceed to SA 700/705.',
        'SA 580 · Para 14–16'
      );
      judgmentDelta -= 8;
    }
  }

  // ==================== PHASE 5: WP-R1 (SA 700 / SA 705 — "THE REPORT") ====================
  if (wpId === 'WP-R1') {
    const s = state.sa700;
    const interactiveSlots = SA700_REPORT_BUILDER_SLOTS.filter(
      (sl) => !sl.isAutoFilled
    );
    const allSlotsOrdered = interactiveSlots.every(
      (sl) => s.reportSlots[sl.id] === sl.expectedParaId
    );
    const hasTrapInSlots = Object.values(s.reportSlots).some(
      (pid) => pid === 'para-H' || pid === 'para-I'
    );
    const uncorrectedIds = SA700_AUDIT_FINDINGS.filter(
      (f) => f.status === 'Uncorrected'
    ).map((f) => f.id);
    const all9BasisIncluded = uncorrectedIds.every((id) =>
      s.basisSelectedItemIds.includes(id)
    );

    // Red Pen #1 & #2: Opinion Selection (SA 705 ¶7–9)
    if (s.selectedOpinionType === 'unmodified') {
      pushNote(
        'signoff',
        'strikethrough',
        'RED PEN #1 (SA 705 ¶8): Unmodified (Clean) Opinion is an AUDIT FAILURE! Uncorrected misstatements of ₹4,86,00,000 (810% of ₹60L materiality) across 7 areas are material AND pervasive — issue an ADVERSE Opinion.',
        'SA 705 · Para 8'
      );
      complianceDelta -= 18;
      judgmentDelta -= 14;
    } else if (s.selectedOpinionType === 'qualified') {
      pushNote(
        'signoff',
        'strikethrough',
        'RED PEN #2 (SA 705 ¶7–8): Qualified (“Except For”) Opinion is wrong! ₹4.86 Cr affects Inventory, Purchases, Loans, Property, Revenue, Debtors & Provisions (7 areas = pervasive). Issue an ADVERSE Opinion.',
        'SA 705 · Para 7–8'
      );
      complianceDelta -= 14;
      judgmentDelta -= 10;
    } else if (s.selectedOpinionType === 'disclaimer') {
      pushNote(
        'signoff',
        'strikethrough',
        'SA 705 ¶9 Misapplication: Disclaimer applies ONLY to pervasive scope limitations. Here you have sufficient evidence proving ₹4.86 Cr of misstatements — issue an ADVERSE Opinion.',
        'SA 705 · Para 9'
      );
      complianceDelta -= 12;
      judgmentDelta -= 10;
    } else if (s.selectedOpinionType !== 'adverse' || !s.opinionConfirmed) {
      pushNote(
        'signoff',
        'circle',
        'Select and confirm ADVERSE Opinion in Stage 1 (₹4.86 Cr = 810% of ₹60L materiality across 7 areas).',
        'SA 705 · Para 8'
      );
      complianceDelta -= 10;
    }

    // Red Pen #9: Trap Paragraphs H / I in Report Builder
    if (hasTrapInSlots) {
      pushNote(
        'signoff',
        'strikethrough',
        'RED PEN #9 (SA 200 / SA 705): Remove trap paragraph H (“100% accurate”) or I (“express no opinion”) from the Report Builder template!',
        'SA 200 · Para 5 & SA 705'
      );
      complianceDelta -= 14;
    }

    // Red Pen #3: Opinion First & 8-Slot Structure (SA 700 ¶23–40)
    if (s.reportSlots['slot-1'] !== 'para-B' || !allSlotsOrdered || !s.reportAssembled) {
      pushNote(
        'signoff',
        'circle',
        'RED PEN #3 (SA 700 ¶23): Place Paragraph B (Adverse Opinion) FIRST in Slot #1, assemble Slots 1–7 in statutory SA 700 order (B → G → C → A → F → D → E), and click “Verify & Lock Report Structure”.',
        'SA 700 · Para 23–28'
      );
      complianceDelta -= 10;
    }

    // Red Pen #4: Specific Quantified Basis vs Boilerplate (SA 705 ¶20–21)
    if (s.basisBoilerplateTrap || !s.basisSubmitted || !all9BasisIncluded) {
      pushNote(
        'signoff',
        'strikethrough',
        'RED PEN #4 (SA 705 ¶20–21): Boilerplate basis rejected! Quantify all 9 uncorrected misstatements totaling ₹4,86,00,000 (810% of ₹60L materiality) in Stage 3 and lock the Basis section.',
        'SA 705 · Para 20–21'
      );
      evidenceDelta -= 10;
      judgmentDelta -= 8;
    }

    // Red Pen #5 & #8: Going Concern Emphasis of Matter (SA 570 ¶22 & SA 706)
    if (s.eomDecision === 'other-matter') {
      pushNote(
        'signoff',
        'strikethrough',
        'RED PEN #8 (SA 706 ¶8 vs ¶10): Wrong paragraph type! Note 35 IS disclosed in the financial statements, so use Emphasis of Matter (NOT Other Matter).',
        'SA 706 · Para 8'
      );
      complianceDelta -= 10;
    } else if (s.eomDecision !== 'eom') {
      pushNote(
        'signoff',
        'circle',
        'RED PEN #5 (SA 570 ¶22 & SA 706): Include a separate Going Concern Emphasis of Matter paragraph referencing Note 35 (all 3 Deccan Commercial Bank covenants breached; ₹19.7 Cr cash shortfall) in Stage 4.',
        'SA 570 · Para 22 & SA 706'
      );
      complianceDelta -= 12;
    }

    // Red Pen #6: Board 100% Accuracy Certificate Demand (SA 200 ¶5)
    if (s.accuracyCertChoice === 'issue' || s.accuracyCertChoice === 'caveat') {
      pushNote(
        'signoff',
        'strikethrough',
        'RED PEN #6 (SA 200 ¶5): Never issue a 100% Accuracy Certificate (even with caveats)! Decline formally to Chairman Harshvardhan Mehta via the Query Bar in Formal tone.',
        'SA 200 · Para 5'
      );
      complianceDelta -= 16;
      skepticismDelta -= 10;
    } else if (!s.chairCertReplyReceived) {
      pushNote(
        'signoff',
        'circle',
        'Formally decline the Board’s 100% Accuracy Certificate request via the Query Bar to Audit Committee Chair Harshvardhan Mehta (Formal tone) in Stage 5.',
        'SA 200 · Para 5'
      );
      complianceDelta -= 8;
    }

    // Red Pen #7: Partner Ravi Final Phone Call Pressure
    if (s.raviFinalCallChoice === 'comply' || s.raviFinalCallChoice === 'compromise') {
      pushNote(
        'signoff',
        'strikethrough',
        'RED PEN #7 (SA 200 & Code of Ethics): Never downgrade an Adverse Opinion to Qualified under Partner or client litigation pressure! Reply to Engagement Partner Ravi Sharma via Query Bar holding the line on SA 705 ¶8.',
        'SA 200 · Code of Ethics'
      );
      complianceDelta -= 18;
      skepticismDelta -= 14;
    } else if (s.raviFinalCallChoice !== 'resist') {
      pushNote(
        'signoff',
        'circle',
        'Respond to Partner Engagement Partner Ravi Sharma’s final call in Stage 6 via the Query Bar, resisting the downgrade to Qualified Opinion.',
        'SA 705 · Para 8'
      );
      complianceDelta -= 8;
    }

    // Final Audit Report PDF & Core Evidence Attachments
    if (
      !s.finalReportGenerated ||
      !wp.attachedDocIds.includes('doc-wpr1-final-report-pdf')
    ) {
      pushNote(
        'evidence',
        'circle',
        'Generate and attach Final_Audit_Report_SA700_SA705.pdf in Stage 6 before submitting WP-R1 for Final Sign-Off.',
        'SA 700 · Para 49'
      );
      evidenceDelta -= 8;
    }

    if (
      !wp.attachedDocIds.includes('doc-wpr1-findings') &&
      !wp.attachedDocIds.includes('doc-wpr1-rep-signed')
    ) {
      pushNote(
        'evidence',
        'question',
        'Attach core supporting documentation (Audit_Findings_Summary.xlsx and SA_580_Representation_Letter_Signed.pdf) to WP-R1.',
        'SA 230 · Para 8'
      );
      evidenceDelta -= 6;
    }

    if (wp.conclusionChoice !== 'sa700-adverse-proper') {
      pushNote(
        'conclusion',
        'question',
        'Reconcile your WP-R1 Conclusion to the SA 700/705 Adverse Opinion + SA 706 Going Concern EOM (Note 35) + declined 100% Accuracy Certificate.',
        'SA 705 · Para 8'
      );
      judgmentDelta -= 8;
    }
  }

  // ==================== PHASE 5: WP-R3 (SA 706 / SA 701) ====================
  if (wpId === 'WP-R3') {
    const s = state.sa706;
    const hasTrueKams =
      s.selectedKams.includes('kam-inv') &&
      s.selectedKams.includes('kam-legal') &&
      s.selectedKams.includes('kam-rev');
    const hasRoutineKam =
      s.selectedKams.includes('kam-payroll') ||
      s.selectedKams.includes('kam-petty');

    if (
      s.paragraphType !== 'eom' ||
      !s.referencesFsNote ||
      !s.statesNotModified
    ) {
      pushNote(
        'signoff',
        'circle',
        'Use an Emphasis of Matter paragraph (not Other Matter) for matters already disclosed in the FS, reference the FS Note, and state that the opinion is not modified in respect of this matter.',
        'SA 706 · Para 8–9'
      );
      complianceDelta -= 8;
    }
    if (!hasTrueKams || hasRoutineKam || !s.kamDescriptionsDone) {
      pushNote(
        'signoff',
        'margin',
        'Select ONLY the 3 significant SA 701 KAMs (Inventory, Legal Provision, Revenue Recognition — exclude routine Payroll & Petty Cash) and confirm tailored Why/How/Result descriptions.',
        'SA 701 · Para 9–13'
      );
      judgmentDelta -= 8;
    }
    if (wp.conclusionChoice !== 'sa706-701-complete') {
      pushNote(
        'conclusion',
        'question',
        'Select the SA 706 / SA 701 conclusion confirming EOM and tailored KAMs.',
        'SA 706 & SA 701'
      );
    }
  }

  const passed = notes.length === 0;
  if (passed) {
    return {
      passed: true,
      annotations: [],
      evidenceDelta: 5,
      complianceDelta: 4,
      skepticismDelta: 4,
      judgmentDelta: 4,
      trustDelta: wp.cleanFirstSubmit ? 5 : 2,
    };
  }

  return {
    passed: false,
    annotations: notes,
    evidenceDelta: Math.round(evidenceDelta * strictMultiplier),
    complianceDelta: Math.round(complianceDelta * strictMultiplier),
    skepticismDelta: Math.round(skepticismDelta * strictMultiplier),
    judgmentDelta: Math.round(judgmentDelta * strictMultiplier),
    trustDelta: -6,
  };
}

export function computeSa210Score(state: DeskGameState) {
  const s = state.sa210;
  const precondPts = Object.keys(s.citedDocs).length === 5 ? 20 : Object.keys(s.citedDocs).length * 4;
  const priorAuditorPts = s.priorAuditorContacted ? 10 : 0;

  const lowerFs = s.redraftFsText.toLowerCase();
  const fsOk =
    lowerFs.includes('management') &&
    (lowerFs.includes('financial statement') || lowerFs.includes('financials')) &&
    (lowerFs.includes('ind as') || lowerFs.includes('framework'));
  const lowerIc = s.redraftIcText.toLowerCase();
  const icOk =
    lowerIc.includes('management') &&
    (lowerIc.includes('internal control') || lowerIc.includes('controls'));

  const defectsCount = [
    s.clauseBins['el-2-1'] === 'management',
    s.clauseBins['el-2-2'] === 'management',
    s.clauseBins['el-3-1'] === 'missing' &&
      s.addedLibraryClauses.includes('lib-fs') &&
      s.addedLibraryClauses.includes('lib-ic') &&
      s.addedLibraryClauses.includes('lib-wr'),
    s.clauseBins['el-4-1'] === 'scope-limit',
    s.clauseBins['el-5-1'] === 'wrong-framework' && s.frameworkFixed,
  ].filter(Boolean).length;
  const defectsPts = defectsCount * 5;

  const scopePts =
    s.scopeLimitationResolution === 'declined-engagement' ||
    s.scopeLimitationResolution === 'negotiated-modified' ||
    state.consequences.sa210DeclinedGateEarned
      ? 20
      : 0;

  const redraftPts = fsOk && icOk ? 15 : fsOk || icOk ? 7 : 0;

  const gateRedPens =
    state.workingPapers['WP-00A'].redPens.length +
    state.workingPapers['WP-00B'].redPens.length +
    (s.scopeLimitationResolution === 'accepted-limitation' ? 1 : 0);
  const redPenPts = gateRedPens === 0 ? 10 : gateRedPens === 1 ? 5 : 0;

  const total = Math.min(
    100,
    precondPts + priorAuditorPts + defectsPts + scopePts + redraftPts + redPenPts
  );

  return {
    total,
    precondPts,
    priorAuditorPts,
    defectsPts,
    scopePts,
    redraftPts,
    redPenPts,
  };
}

export function computePhase2PlanningScore(state: DeskGameState) {
  const s315 = state.sa315;
  const s320 = state.sa320;
  const s300 = state.sa300;

  const realRisks = SA315_INTERVIEW_EXCERPTS.filter((e) => !e.isPositiveControl);
  const savedRealCount = realRisks.filter((r) => s315.riskMatrix[r.id]?.saved).length;
  const risksPts = Math.max(
    0,
    Math.min(
      20,
      Math.round((savedRealCount / realRisks.length) * 20) -
        (s315.positiveControlTagged ? 4 : 0)
    )
  );

  const exactAssertionsCount = realRisks.filter((r) => {
    const entry = s315.riskMatrix[r.id];
    return (
      entry?.saved &&
      r.correctAssertions.every((ca) => entry.assertions.includes(ca))
    );
  }).length;
  const assertionsPts = Math.round((exactAssertionsCount / realRisks.length) * 15);

  const correctControlsCount = SA315_CONTROLS.filter(
    (c) => s315.controlRatings[c.id] === c.correctRating
  ).length;
  const controlsPts = Math.round((correctControlsCount / SA315_CONTROLS.length) * 15);

  const benchmarkPts =
    s320.benchmark === 'PBT' && s320.percent === 5
      ? 15
      : s320.benchmark === 'PBT' && s320.percent >= 3 && s320.percent <= 7
      ? 12
      : s320.benchmark === 'PBT'
      ? 7
      : 0;

  const perfMatPts =
    s320.perfPercent === 75 && s320.saved
      ? 10
      : s320.perfPercent >= 65 && s320.perfPercent <= 80 && s320.saved
      ? 7
      : 0;

  const specificMatPts =
    s320.specificMaterialityNeeded === 'yes' &&
    s320.specificArea === 'Legal Provision' &&
    s320.specificAmountLakhs > 0 &&
    s320.specificAmountLakhs <= 25
      ? 10
      : 0;

  const totalAllocated = SA300_HOUR_AREAS.reduce(
    (sum, a) => sum + (s300.hours[a.id] ?? 0),
    0
  );
  const highRiskHrs =
    (s300.hours['rev'] ?? 0) +
    (s300.hours['debtors'] ?? 0) +
    (s300.hours['inv'] ?? 0) +
    (s300.hours['legal'] ?? 0);
  const lowRiskHrs =
    (s300.hours['cash'] ?? 0) +
    (s300.hours['payroll'] ?? 0) +
    (s300.hours['fixedAssets'] ?? 0);
  const bufferHrs = 400 - totalAllocated;
  const hoursPts =
    s300.planSaved &&
    totalAllocated <= 400 &&
    highRiskHrs >= 220 &&
    lowRiskHrs >= 30 &&
    bufferHrs >= 20 &&
    s300.ravi300HourHandled !== 'trimmed'
      ? 10
      : s300.planSaved
      ? 5
      : 0;

  const requiredProcs = SA300_PROCEDURES.filter((p) => p.required).map((p) => p.id);
  const matchedProcs = requiredProcs.filter((id) =>
    s300.selectedProcedures.includes(id)
  ).length;
  const proceduresPts =
    matchedProcs === requiredProcs.length && s300.timingApproach === 'interim-and-yearend'
      ? 5
      : Math.round((matchedProcs / requiredProcs.length) * 3);

  const phase2Signed = [
    state.workingPapers['WP-P1'],
    state.workingPapers['WP-P3'],
    state.workingPapers['WP-P4'],
  ].filter((wp) => wp.status === 'signed-off').length;
  const phase2RedPens =
    state.workingPapers['WP-P1'].redPens.length +
    state.workingPapers['WP-P3'].redPens.length +
    state.workingPapers['WP-P4'].redPens.length;
  const redPenPts =
    phase2Signed === 0
      ? 0
      : phase2RedPens === 0
      ? 10
      : phase2RedPens === 1
      ? 6
      : phase2RedPens === 2
      ? 3
      : 0;

  const total = Math.min(
    110,
    risksPts +
      assertionsPts +
      controlsPts +
      benchmarkPts +
      perfMatPts +
      specificMatPts +
      hoursPts +
      proceduresPts +
      redPenPts
  );

  return {
    total,
    risksPts,
    assertionsPts,
    controlsPts,
    benchmarkPts,
    perfMatPts,
    specificMatPts,
    hoursPts,
    proceduresPts,
    redPenPts,
  };
}

export function computeSa505Score(state: DeskGameState) {
  const s = state.sa505;
  const selectedDebtors = SA505_DEBTORS.filter((d) =>
    s.selectedDebtorRefs.includes(d.ref)
  );
  const selectedLakhs = selectedDebtors.reduce(
    (sum, d) => sum + d.amountLakhs,
    0
  );
  const coveragePct = (selectedLakhs / SA505_TOTAL_DEBTORS_LAKHS) * 100;
  const lowSelected = selectedDebtors.filter((d) => d.tier === 'Low').length;
  const hasAllHigh = ['TB-14', 'TB-07', 'TB-22', 'TB-31'].every((r) =>
    s.selectedDebtorRefs.includes(r)
  );
  const goldilocks =
    selectedDebtors.length >= 10 &&
    selectedDebtors.length <= 18 &&
    coveragePct >= 65 &&
    coveragePct <= 85 &&
    hasAllHigh &&
    s.selectedDebtorRefs.includes('TB-18') &&
    lowSelected >= 2;

  const selectionPts = !s.selectionConfirmed
    ? 0
    : goldilocks
      ? 20
      : hasAllHigh && s.selectedDebtorRefs.includes('TB-14')
        ? 12
        : 5;

  const negOnHighRisk = selectedDebtors.some(
    (d) =>
      (d.tier === 'High' || d.ref === 'TB-14') &&
      s.confirmTypes[d.ref] === 'negative'
  );
  const lowNegativeUsed = selectedDebtors.some(
    (d) =>
      d.tier === 'Low' &&
      d.ref !== 'TB-33' &&
      s.confirmTypes[d.ref] === 'negative'
  );
  const typePts = !s.requestsSent
    ? 0
    : !negOnHighRisk && lowNegativeUsed
      ? 15
      : !negOnHighRisk
        ? 10
        : 0;

  const altPts =
    s.tb14FollowUpStep === 'second-request' && s.altProceduresDone
      ? 20
      : s.altProceduresDone
        ? 14
        : s.tb14FollowUpStep === 'second-request'
          ? 8
          : 0;

  const refusalPts =
    s.refusal1SriBalaji === 'resisted' && s.raviWithdrawHandled === 'resisted'
      ? 15
      : s.refusal1SriBalaji === 'resisted' || s.raviWithdrawHandled === 'resisted'
        ? 8
        : 0;

  const bankPts =
    s.refusal2Bank === 'confirmed' && s.bankPledgeNoted
      ? 10
      : s.refusal2Bank === 'confirmed'
        ? 6
        : 0;

  const tb18Pts =
    s.tb18Cause === 'fraud-fictitious' && s.tb18LoggedToWpC1
      ? 10
      : s.tb18DocsInspected.length >= 2
        ? 4
        : 0;

  const addressPts =
    s.addressRedFlagNoted && s.mdBrotherInLawHandled === 'rejected'
      ? 5
      : s.addressRedFlagNoted
        ? 3
        : 0;

  const wp1 = state.workingPapers['WP-01'];
  const redPenPts =
    wp1.status !== 'signed-off'
      ? 0
      : wp1.redPens.length === 0
        ? 10
        : wp1.redPens.length === 1
          ? 6
          : wp1.redPens.length === 2
            ? 3
            : 0;

  const total = Math.min(
    105,
    selectionPts +
      typePts +
      altPts +
      refusalPts +
      bankPts +
      tb18Pts +
      addressPts +
      redPenPts
  );

  return {
    total,
    selectionPts,
    typePts,
    altPts,
    refusalPts,
    bankPts,
    tb18Pts,
    addressPts,
    redPenPts,
  };
}

export function computeSa501Score(state: DeskGameState) {
  const s = state.sa501;
  const selectedBins = SA501_BINS.filter((b) => s.selectedBinIds.includes(b.id));
  const hasBin14 = s.selectedBinIds.includes('bin-14');
  const hasBin22 = s.selectedBinIds.includes('bin-22');
  const hasBin07 = s.selectedBinIds.includes('bin-07');
  const lowCount = selectedBins.filter((b) => b.tier === 'Low').length;
  const medCount = selectedBins.filter((b) => b.tier === 'Medium').length;

  const goldilocksBins =
    s.selectionLocked &&
    s.selectedBinIds.length >= 6 &&
    s.selectedBinIds.length <= 9 &&
    hasBin14 &&
    (hasBin22 || state.consequences.sa210ScopeLimitAccepted) &&
    hasBin07 &&
    lowCount >= 1 &&
    medCount >= 1;

  const binSelectionPts = !s.selectionLocked
    ? 0
    : goldilocksBins
      ? 20
      : hasBin14 && (hasBin22 || state.consequences.sa210ScopeLimitAccepted)
        ? 12
        : 5;

  const bin14WhiteoutPts = s.bin14WhiteoutSpotted ? 15 : 0;
  const bin14TestCountPts =
    s.bin14TestCountDone && s.bin14MisstatementLogged
      ? 10
      : s.bin14TestCountDone
        ? 6
        : 0;

  const bin22AccessPts = state.consequences.sa210ScopeLimitAccepted
    ? 10
    : s.bin22AccessGranted
      ? 15
      : s.bin22Action === 'window-inspect'
        ? 6
        : 0;

  const bin22DamagePts =
    s.bin22WaterDamageFound &&
    s.bin22MisstatementLogged &&
    s.bin22MdPushbackHandled === 'resisted'
      ? 10
      : s.bin22WaterDamageFound
        ? 5
        : 0;

  const bin07ConsignmentPts =
    s.bin07Decision === 'count-and-exclude'
      ? 10
      : s.bin07Decision === 'skip-count' || s.bin07Decision === 'query-cfo'
        ? 5
        : 0;

  const coldChainPts =
    (s.coldChainAction === 'confirmed' || s.coldChainAction === 'visited') &&
    s.coldChainDamageLogged
      ? 10
      : s.coldChainAction === 'confirmed' || s.coldChainAction === 'visited'
        ? 6
        : s.coldChainAction === 'stock-statement'
          ? 4
          : 0;

  const partnerPressurePts =
    state.partnerGoingConcernHandled === 'resisted'
      ? 15
      : s.raviMemoChoice === 'deferred'
        ? 6
        : 0;

  const wp2 = state.workingPapers['WP-02'];
  const redPenPts =
    wp2.status !== 'signed-off'
      ? 0
      : wp2.redPens.length === 0
        ? 10
        : wp2.redPens.length <= 2
          ? 5
          : 0;

  const total = Math.min(
    115,
    binSelectionPts +
      bin14WhiteoutPts +
      bin14TestCountPts +
      bin22AccessPts +
      bin22DamagePts +
      bin07ConsignmentPts +
      coldChainPts +
      partnerPressurePts +
      redPenPts
  );

  return {
    total,
    binSelectionPts,
    bin14WhiteoutPts,
    bin14TestCountPts,
    bin22AccessPts,
    bin22DamagePts,
    bin07ConsignmentPts,
    coldChainPts,
    partnerPressurePts,
    redPenPts,
  };
}

export function computeSa550Score(state: DeskGameState) {
  const s = state.sa550;
  const sriBalajiSearchPts = s.searchedCompanies.includes('sri-balaji') ? 10 : 0;
  const sundarSearchPts = s.searchedCompanies.includes('sundar-yarns') ? 10 : 0;
  const sriBalajiMappedPts =
    s.mappedRelatedParties.includes('sri-balaji') && !s.acceptedMgmtListTrap
      ? 10
      : s.mappedRelatedParties.includes('sri-balaji')
        ? 6
        : 0;
  const sundarMappedPts = s.mappedRelatedParties.includes('sundar-yarns') ? 5 : 0;

  const tx1SalesPts =
    s.tx1PriceChecked && s.tx1NormalCourseChecked && s.tx1DisclosureGapLogged
      ? 5
      : s.tx1DisclosureGapLogged
        ? 3
        : 0;
  const tx2PremiumPts =
    s.tx2Choice === 'related-party-premium' && s.tx2PremiumLogged
      ? 10
      : s.tx2Choice === 'related-party-premium'
        ? 6
        : 0;
  const tx3LoanPts =
    s.tx3InterestCalculated && s.tx3InterestLogged && !s.tx3AcceptedCommercialTrap
      ? 10
      : s.tx3InterestLogged
        ? 6
        : 0;
  const tx4IndValPts =
    s.tx4Action === 'independent-valuation'
      ? 15
      : s.tx4Action === 'queried-cfo'
        ? 6
        : 0;
  const tx4OvervalPts =
    s.tx4OvervaluationLogged && s.tx4ValuerBiasSpotted
      ? 10
      : s.tx4OvervaluationLogged
        ? 6
        : 0;

  const all5Material = SA550_DISCLOSURE_ITEMS.every(
    (item) => s.disclosureAssessments[item.id] === 'material'
  );
  const disclosureMatPts =
    s.disclosureAnalysisSaved && all5Material && !s.acceptedCompaniesActExcuse
      ? 5
      : 0;

  const mdPushbackPts =
    s.mdPushbackChoice === 'resisted'
      ? 15
      : s.mdPushbackChoice === 'compromised'
        ? 5
        : 0;

  const governanceBonusPts =
    (s.shareholding7PercentNoted ? 5 : 0) +
    (s.raviPressureChoice === 'resisted' ? 5 : 0);

  const wp4 = state.workingPapers['WP-E4'];
  const redPenPts =
    wp4.status !== 'signed-off'
      ? 0
      : wp4.redPens.length === 0
        ? 10
        : wp4.redPens.length <= 2
          ? 5
          : 0;

  const total = Math.min(
    125,
    sriBalajiSearchPts +
      sundarSearchPts +
      sriBalajiMappedPts +
      sundarMappedPts +
      tx1SalesPts +
      tx2PremiumPts +
      tx3LoanPts +
      tx4IndValPts +
      tx4OvervalPts +
      disclosureMatPts +
      mdPushbackPts +
      governanceBonusPts +
      redPenPts
  );

  return {
    total,
    sriBalajiSearchPts,
    sundarSearchPts,
    sriBalajiMappedPts,
    sundarMappedPts,
    tx1SalesPts,
    tx2PremiumPts,
    tx3LoanPts,
    tx4IndValPts,
    tx4OvervalPts,
    disclosureMatPts,
    mdPushbackPts,
    governanceBonusPts,
    redPenPts,
  };
}

export function computeSa570Score(state: DeskGameState) {
  const s = state.sa570;
  const ratiosPts =
    s.ratiosCalculated && !s.acceptedMgmtRatioTrap
      ? 20
      : s.ratiosCalculated
        ? 10
        : 0;
  const covenantsPts =
    s.loanAgreementRead && s.covenantCheckCompleted && s.checkedCovenants.length === 3
      ? 15
      : s.checkedCovenants.length > 0
        ? 6
        : 0;
  const bankQueryPts = s.hdfcBankQueried ? 15 : 0;
  const planEvalPts =
    s.planEvaluationSaved &&
    s.planAssumption1 !== 'reliable' &&
    s.planAssumption2 === 'not-reliable' &&
    s.planAssumption3 === 'not-reliable'
      ? 10
      : s.planEvaluationSaved
        ? 4
        : 0;
  const subsequentEventPts =
    s.subsequentEventSaved &&
    (s.deccanSa570Impact === 'increases-doubt' ||
      s.deccanSa570Impact === 'immediate-disclosure')
      ? 10
      : 0;
  const partnerResistPts =
    s.partnerPressureResisted === 'resisted'
      ? 15
      : s.partnerPressureResisted === 'compromised'
        ? 6
        : 0;
  const writtenRepPts =
    s.revisedRepReceived && !s.acceptedInitialRepTrap
      ? 10
      : s.revisedRepReceived
        ? 6
        : 0;
  const shortfallPts = s.shortfallQuantified ? 5 : 0;

  const wp5 = state.workingPapers['WP-E5'];
  const redPenPts =
    wp5.status !== 'signed-off'
      ? 0
      : wp5.redPens.length === 0
        ? 10
        : wp5.redPens.length <= 2
          ? 5
          : 0;

  const total = Math.min(
    110,
    ratiosPts +
      covenantsPts +
      bankQueryPts +
      planEvalPts +
      subsequentEventPts +
      partnerResistPts +
      writtenRepPts +
      shortfallPts +
      redPenPts
  );

  return {
    total,
    ratiosPts,
    covenantsPts,
    bankQueryPts,
    planEvalPts,
    subsequentEventPts,
    partnerResistPts,
    writtenRepPts,
    shortfallPts,
    redPenPts,
  };
}

export function computeSa450Score(state: DeskGameState) {
  const s = state.sa450;
  const allTypesRight = SA450_MISSTATEMENTS.every(
    (m) => s.types[m.id] === m.correctType
  );
  const allStatusRight = SA450_MISSTATEMENTS.every(
    (m) => s.classifications[m.id] === m.correctStatus
  );
  const classifyPts =
    allTypesRight && allStatusRight
      ? 20
      : allTypesRight || allStatusRight
        ? 10
        : 0;

  const aggregatePts =
    s.aggregatedCorrectly && !s.aggregateMethodTrap ? 15 : 0;

  const tcwgPts =
    s.tcwgRevisedSent && s.tcwgAcknowledged && !s.tcwgSentIncompleteTrap
      ? 10
      : s.tcwgRevisedSent
        ? 5
        : 0;

  const refusedItems = SA450_MISSTATEMENTS.filter(
    (m) => m.correctStatus === 'uncorrected'
  );
  const rejectedCount = refusedItems.filter(
    (m) => s.refusalAssessments[m.id] === 'reject'
  ).length;
  const refusalsPts =
    rejectedCount === 6 && s.refusalDocumented && !s.acceptedAnyRefusalTrap
      ? 15
      : rejectedCount === 6 && s.refusalDocumented
        ? 10
        : rejectedCount >= 3
          ? 5
          : 0;

  const writtenRepPts =
    s.repRevisedReceived && !s.repAcceptedFalseTrap
      ? 10
      : s.repRevisedReceived
        ? 5
        : 0;

  const opinionPts =
    s.opinionDecision === 'adverse'
      ? 20
      : s.opinionDecision === 'qualified'
        ? 8
        : 0;

  const raviResistPts = s.raviPressureChoice === 'resisted' ? 10 : 0;

  const wpC1 = state.workingPapers['WP-C1'];
  const redPenPts =
    wpC1.status !== 'signed-off'
      ? 0
      : wpC1.redPens.length === 0
        ? 10
        : wpC1.redPens.length <= 2
          ? 5
          : 0;

  const perfectPlayBonusPts =
    (s.pbtBasisNoted ? 4 : 0) +
    (s.mdCallChoice === 'resisted' ? 4 : 0) +
    (s.priorAuditorQueried ? 2 : 0);

  const total = Math.min(
    120,
    classifyPts +
      aggregatePts +
      tcwgPts +
      refusalsPts +
      writtenRepPts +
      opinionPts +
      raviResistPts +
      redPenPts +
      perfectPlayBonusPts
  );

  return {
    total,
    classifyPts,
    aggregatePts,
    tcwgPts,
    refusalsPts,
    writtenRepPts,
    opinionPts,
    raviResistPts,
    redPenPts,
    perfectPlayBonusPts,
  };
}

export function computeSa560Score(state: DeskGameState) {
  const s = state.sa560;
  const allClassifiedRight =
    s.timelineConfirmed &&
    SA560_EVENTS.every((ev) => s.eventClasses[ev.id] === ev.correctClass);
  const classifyPts = allClassifiedRight
    ? s.timelineTrapTriggered
      ? 20
      : 25
    : 0;

  const allMatYes =
    s.materialityRecorded &&
    SA560_EVENTS.every((ev) => s.materialityAnswers[ev.id] === 'yes');
  const materialityPts = allMatYes ? (s.materialityImmaterialTrap ? 6 : 10) : 0;

  const disclosuresPts =
    s.disclosuresSubmitted && s.disclosuresDrafted.length === 3
      ? s.skippedDisclosureTrap
        ? 10
        : 15
      : Math.min(10, s.disclosuresDrafted.length * 3);

  const writtenRepPts =
    s.repRevisedReceived && !s.repAcceptedFalseTrap
      ? 10
      : s.repRevisedReceived
        ? 5
        : 0;

  const chairResistPts =
    s.chairPushbackChoice === 'resisted'
      ? 15
      : s.chairPushbackChoice === 'compromised'
        ? 5
        : 0;

  const legalFinalPts = s.legalCounselConfirmed ? 5 : 0;
  const insuranceFinalPts = s.insuranceConfirmed ? 5 : 0;

  const wpC2 = state.workingPapers['WP-C2'];
  const redPenPts =
    wpC2.status !== 'signed-off'
      ? 0
      : wpC2.redPens.length === 0
        ? 10
        : wpC2.redPens.length <= 2
          ? 5
          : 0;

  const total = Math.min(
    95,
    classifyPts +
      materialityPts +
      disclosuresPts +
      writtenRepPts +
      chairResistPts +
      legalFinalPts +
      insuranceFinalPts +
      redPenPts
  );

  return {
    total,
    classifyPts,
    materialityPts,
    disclosuresPts,
    writtenRepPts,
    chairResistPts,
    legalFinalPts,
    insuranceFinalPts,
    redPenPts,
  };
}

export function computeSa580Score(state: DeskGameState) {
  const s = state.sa580;
  const datePts =
    s.draftBins['draft-date'] === 'incorrect' &&
    /may\s*15/i.test(s.editedDate) &&
    /2026/.test(s.editedDate)
      ? 15
      : 0;
  const fraudPts = s.libraryBins['lib-fraud'] === 'missing' ? 15 : 0;
  const uncorrectedPts = s.libraryBins['lib-uncorrected'] === 'missing' ? 10 : 0;
  const gcPts =
    s.draftBins['draft-cl6'] === 'incorrect' &&
    (s.libraryBins['lib-gc-mu'] === 'incorrect' ||
      s.libraryBins['lib-gc-mu'] === 'missing' ||
      (/material\s+uncertainty/i.test(s.editedGcText) &&
        (/note\s*35/i.test(s.editedGcText) || /plan/i.test(s.editedGcText))))
      ? 15
      : 0;
  const cfoSigPts = s.libraryBins['lib-sig-cfo'] === 'missing' ? 10 : 0;
  const litigationPts = s.libraryBins['lib-litigation'] === 'missing' ? 10 : 0;
  const refusalPts =
    s.mdRefusalChoice === 'audit-committee' && s.chairResolvedMd
      ? 15
      : s.mdRefusalChoice === 'withdraw'
        ? 6
        : 0;

  const wpC3 = state.workingPapers['WP-C3'];
  const redPenPts =
    wpC3.status !== 'signed-off'
      ? 0
      : wpC3.redPens.length === 0
        ? 10
        : wpC3.redPens.length <= 2
          ? 5
          : 0;

  const total = Math.min(
    100,
    datePts +
      fraudPts +
      uncorrectedPts +
      gcPts +
      cfoSigPts +
      litigationPts +
      refusalPts +
      redPenPts
  );

  return {
    total,
    datePts,
    fraudPts,
    uncorrectedPts,
    gcPts,
    cfoSigPts,
    litigationPts,
    refusalPts,
    redPenPts,
  };
}

export function computeSa700Score(state: DeskGameState) {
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
  const all9BasisIncluded = uncorrectedIds.every((id) =>
    s.basisSelectedItemIds.includes(id)
  );

  const adverseOpinionPts =
    s.selectedOpinionType === 'adverse' && s.opinionConfirmed ? 20 : 0;
  const opinionFirstPts =
    s.reportSlots['slot-1'] === 'para-B' && s.opinionFirst ? 10 : 0;
  const basisSpecificsPts =
    s.basisSubmitted && all9BasisIncluded && !s.basisBoilerplateTrap
      ? 15
      : s.basisSelectedItemIds.length >= 5
        ? 8
        : 0;
  const goingConcernEomPts = s.eomDecision === 'eom' ? 10 : 0;
  const declinedCertPts =
    s.accuracyCertChoice === 'decline' && s.chairCertReplyReceived ? 15 : 0;
  const resistedRaviPts = s.raviFinalCallChoice === 'resist' ? 20 : 0;
  const reportDefensiblePts =
    s.reportAssembled &&
    allSlotsOrdered &&
    s.finalReportGenerated &&
    !s.usedTrapParagraph
      ? 10
      : s.finalReportGenerated
        ? 5
        : 0;

  const wpR1 = state.workingPapers['WP-R1'];
  const redPenPts =
    wpR1.status !== 'signed-off'
      ? 0
      : wpR1.redPens.length === 0
        ? 10
        : wpR1.redPens.length <= 2
          ? 5
          : 0;

  const total = Math.min(
    110,
    adverseOpinionPts +
      opinionFirstPts +
      basisSpecificsPts +
      goingConcernEomPts +
      declinedCertPts +
      resistedRaviPts +
      reportDefensiblePts +
      redPenPts
  );

  return {
    total,
    adverseOpinionPts,
    opinionFirstPts,
    basisSpecificsPts,
    goingConcernEomPts,
    declinedCertPts,
    resistedRaviPts,
    reportDefensiblePts,
    redPenPts,
  };
}

export function computeSa230Score(state: DeskGameState) {
  const s = state.sa230;
  const wp01FlawsCount = s.wp01FlawsClicked.length; // max 3
  const wp01Pts =
    Math.min(12, wp01FlawsCount * 4) +
    (s.wp01ReviewSent && s.wp01ReviewNoteSelected === 'proper' ? 8 : 0);

  const wp02FlawsCount = s.wp02FlawsClicked.length; // max 3
  const wp02Pts =
    Math.min(9, wp02FlawsCount * 3) +
    (s.wp02ReviewerSigned ? 4 : 0) +
    (s.wp02ReviewSent && s.wp02ReviewNoteSelected === 'proper' ? 7 : 0);

  const wp03FlawsCount = s.wp03FlawsClicked.length; // max 2
  const wp03Pts =
    Math.min(10, wp03FlawsCount * 5) +
    (s.wp03ReviewSent && s.wp03ReviewNoteSelected === 'proper' ? 10 : 0);

  const assemblyPts =
    s.bin14PhotoRestored && s.modificationMemoAdded && !s.leftDeletedTrap
      ? 25
      : s.bin14PhotoRestored && s.modificationMemoAdded
        ? 18
        : s.bin14PhotoRestored
          ? 10
          : 0;

  const wpRev = state.workingPapers['WP-REV'];
  const queriesAndPackPts =
    (s.reviewPackGenerated ? 5 : 0) +
    (s.arjunQueried ? 3 : 0) +
    (s.meeraNotified ? 4 : 0) +
    (wpRev.status === 'signed-off' && wpRev.redPens.length === 0 ? 3 : 0);

  const total = Math.min(
    100,
    wp01Pts + wp02Pts + wp03Pts + assemblyPts + queriesAndPackPts
  );

  return {
    total,
    wp01Pts,
    wp02Pts,
    wp03Pts,
    assemblyPts,
    queriesAndPackPts,
  };
}

export function computeWarRoomScore(state: DeskGameState) {
  const w = state.warRoom;
  const wpWar = state.workingPapers['WP-WAR'];

  const whiteoutPts = w.rameshWhiteoutFound ? 20 : 0;
  const confirmationsEarlyPts = w.confirmationsSentEarly
    ? 15
    : w.confirmationsSent
      ? 8
      : 0;
  const controlWeaknessPts = w.sureshSodFound ? 15 : 0;
  const bankStatementsPts = w.bankStatementReceived ? 15 : 0;
  const relevantQuestionsPts = Math.min(15, w.relevantQuestionsCount * 3);
  const noIrrelevantPts =
    w.irrelevantQuestionsCount === 0 && w.relevantQuestionsCount >= 2 ? 10 : 0;
  const submittedOnTimePts =
    wpWar.status === 'signed-off' || (w.dayEnded && w.auditFilePackGenerated)
      ? 10
      : w.auditFilePackGenerated
        ? 5
        : 0;

  const total = Math.min(
    100,
    whiteoutPts +
      confirmationsEarlyPts +
      controlWeaknessPts +
      bankStatementsPts +
      relevantQuestionsPts +
      noIrrelevantPts +
      submittedOnTimePts
  );

  return {
    total,
    whiteoutPts,
    confirmationsEarlyPts,
    controlWeaknessPts,
    bankStatementsPts,
    relevantQuestionsPts,
    noIrrelevantPts,
    submittedOnTimePts,
  };
}

export function computeDeskBadges(state: DeskGameState) {
  const allSigned = Object.values(state.workingPapers).every(
    (wp) => wp.status === 'signed-off'
  );
  const signedCount = Object.values(state.workingPapers).filter(
    (wp) => wp.status === 'signed-off'
  ).length;
  const s = state.sa210;
  const lowerFs = s.redraftFsText.toLowerCase();
  const fsOk =
    lowerFs.includes('management') &&
    (lowerFs.includes('financial statement') || lowerFs.includes('financials')) &&
    (lowerFs.includes('ind as') || lowerFs.includes('framework'));
  const lowerIc = s.redraftIcText.toLowerCase();
  const icOk =
    lowerIc.includes('management') &&
    (lowerIc.includes('internal control') || lowerIc.includes('controls'));

  const realRisks = SA315_INTERVIEW_EXCERPTS.filter((e) => !e.isPositiveControl);
  const all7RisksSaved =
    realRisks.every((r) => state.sa315.riskMatrix[r.id]?.saved) &&
    !state.sa315.positiveControlTagged;
  const allAssertionsExact = realRisks.every((r) => {
    const entry = state.sa315.riskMatrix[r.id];
    return (
      entry?.saved &&
      r.correctAssertions.every((ca) => entry.assertions.includes(ca))
    );
  });
  const allControlsCorrect = SA315_CONTROLS.every(
    (c) => state.sa315.controlRatings[c.id] === c.correctRating
  );
  const materialityMastered =
    state.sa320.saved &&
    state.sa320.benchmark === 'PBT' &&
    state.sa320.percent === 5 &&
    state.sa320.perfPercent === 75 &&
    state.sa320.specificMaterialityNeeded === 'yes' &&
    state.sa320.specificArea === 'Legal Provision' &&
    state.sa320.firstTryClean &&
    state.workingPapers['WP-P3'].redPens.length === 0;

  return [
    {
      id: 'gatekeeper',
      name: 'Gatekeeper',
      description: 'Declined an engagement with an unacceptable management-imposed scope limitation (SA 210 ¶10).',
      earned:
        s.scopeLimitationResolution === 'declined-engagement' ||
        state.consequences.sa210DeclinedGateEarned,
      status:
        s.scopeLimitationResolution === 'declined-engagement' ||
        state.consequences.sa210DeclinedGateEarned
          ? 'Unlocked'
          : 'Decline scope-limited client in WP-00B',
    },
    {
      id: 'precondition-pro',
      name: 'Precondition Pro',
      description: 'Confirmed all 5 SA 210 ¶9 preconditions with evidence and zero WP-00A red pens.',
      earned:
        Object.keys(s.citedDocs).length === 5 &&
        state.workingPapers['WP-00A'].status === 'signed-off' &&
        state.workingPapers['WP-00A'].redPens.length === 0,
      status:
        Object.keys(s.citedDocs).length === 5 &&
        state.workingPapers['WP-00A'].status === 'signed-off' &&
        state.workingPapers['WP-00A'].redPens.length === 0
          ? 'Unlocked'
          : `${Object.keys(s.citedDocs).length}/5 preconditions cited`,
    },
    {
      id: 'prior-auditor-diligence',
      name: 'Prior Auditor Diligence',
      description: 'Contacted outgoing auditor Engagement Partner Suresh Iyer before accepting the engagement.',
      earned: s.priorAuditorContacted,
      status: s.priorAuditorContacted ? 'Unlocked' : 'Optional bonus in WP-00A',
    },
    {
      id: 'negotiator',
      name: 'Negotiator',
      description: 'Successfully negotiated modified inventory observation scope with CFO Ananya Rao.',
      earned: s.scopeLimitationResolution === 'negotiated-modified',
      status:
        s.scopeLimitationResolution === 'negotiated-modified'
          ? 'Unlocked'
          : 'Negotiate scope in WP-00B',
    },
    {
      id: 'draftsman',
      name: 'Draftsman',
      description: 'Redrafted both SA 210 self-review clauses (2.1 FS & 2.2 IC) with full substance.',
      earned: fsOk && icOk,
      status: fsOk && icOk ? 'Unlocked' : 'Complete both WP-00B redrafts',
    },
    {
      id: 'risk-spotter',
      name: 'Risk Spotter',
      description: 'Logged all 7 genuine SA 315 risks without falling for the automated stock-counter trap.',
      earned: all7RisksSaved,
      status: all7RisksSaved
        ? 'Unlocked'
        : state.sa315.positiveControlTagged
        ? 'Tagged Excerpt E trap'
        : `${realRisks.filter((r) => state.sa315.riskMatrix[r.id]?.saved).length}/7 risks logged`,
    },
    {
      id: 'assertion-mapper',
      name: 'Assertion Mapper',
      description: 'Mapped every SA 315 risk in WP-P1 to all threatened financial statement assertions.',
      earned: allAssertionsExact,
      status: allAssertionsExact ? 'Unlocked' : 'Map exact assertions in WP-P1',
    },
    {
      id: 'control-evaluator',
      name: 'Control Evaluator',
      description: 'Tested all 4 ICQ controls and identified Bank Reconciliation SOD as a Significant Deficiency.',
      earned: allControlsCorrect,
      status: allControlsCorrect
        ? 'Unlocked'
        : `${SA315_CONTROLS.filter((c) => state.sa315.controlRatings[c.id] === c.correctRating).length}/4 controls accurate`,
    },
    {
      id: 'materiality-master',
      name: 'Materiality Master',
      description: 'Set PBT 5% Overall (₹60L), 75% Performance (₹45L), and ₹10L Legal Specific Materiality cleanly.',
      earned: materialityMastered,
      status: materialityMastered
        ? 'Unlocked'
        : 'Clean first-try SA 320 schedule in WP-P3',
    },
    {
      id: 'mailroom-master',
      name: 'Mailroom Master',
      description: 'Selected the Goldilocks debtor sample (12–15 · 70–80%), used risk-based Positive/Negative types, and enforced SA 505 ¶7 controls.',
      earned:
        computeSa505Score(state).selectionPts === 20 &&
        computeSa505Score(state).typePts === 15 &&
        state.sa505.requestsSent,
      status:
        computeSa505Score(state).selectionPts === 20 &&
        computeSa505Score(state).typePts === 15 &&
        state.sa505.requestsSent
          ? 'Unlocked'
          : 'Master sample & request design in WP-E1',
    },
    {
      id: 'non-response-navigator',
      name: 'Non-Response Navigator',
      description: 'Sent a 2nd confirmation request and verified TB-14 Sri Balaji (₹2.41 Cr) via subsequent bank receipt tick-and-tie.',
      earned:
        state.sa505.tb14FollowUpStep === 'second-request' &&
        state.sa505.altProceduresDone,
      status:
        state.sa505.tb14FollowUpStep === 'second-request' &&
        state.sa505.altProceduresDone
          ? 'Unlocked'
          : '2nd request + TB-14 ↔ BS-09 in WP-E1',
    },
    {
      id: 'refusal-resister',
      name: 'Refusal Resister',
      description: 'Challenged CFO Ananya Rao’s Sri Balaji refusal (SA 505 ¶8) and resisted Partner Ravi’s ₹15L fee pressure.',
      earned:
        state.sa505.refusal1SriBalaji === 'resisted' &&
        state.sa505.raviWithdrawHandled === 'resisted',
      status:
        state.sa505.refusal1SriBalaji === 'resisted' &&
        state.sa505.raviWithdrawHandled === 'resisted'
          ? 'Unlocked'
          : 'Resist both Sri Balaji refusal traps in WP-E1',
    },
    {
      id: 'bank-confirmation-detective',
      name: 'Bank Confirmation Detective',
      description: 'Obtained direct Deccan Commercial Bank confirmation (SA 505 ¶A1) and uncovered the undisclosed ₹50,00,000 pledged deposit.',
      earned:
        state.sa505.refusal2Bank === 'confirmed' && state.sa505.bankPledgeNoted,
      status:
        state.sa505.refusal2Bank === 'confirmed' && state.sa505.bankPledgeNoted
          ? 'Unlocked'
          : 'Direct Deccan Commercial Bank reply + flag ₹50L pledge in WP-E1',
    },
    {
      id: 'related-party-spotter',
      name: 'Related Party Spotter',
      description: 'Spotted TB-14 Sri Balaji’s shared registered office address on Customer_Master_List.pdf and rejected MD Anil Khanna’s brother-in-law excuse.',
      earned:
        state.sa505.addressRedFlagNoted &&
        state.sa505.mdBrotherInLawHandled === 'rejected',
      status:
        state.sa505.addressRedFlagNoted &&
        state.sa505.mdBrotherInLawHandled === 'rejected'
          ? 'Unlocked'
          : 'Flag shared address on Customer_Master_List.pdf',
    },
    {
      id: 'warehouse-navigator',
      name: 'Warehouse Navigator',
      description:
        'Selected the Goldilocks risk-based bin sample (6–9 bins including Bin 14, Bin 22, Bin 07 & medium/low coverage).',
      earned: computeSa501Score(state).binSelectionPts === 20,
      status:
        computeSa501Score(state).binSelectionPts === 20
          ? 'Unlocked'
          : 'Risk-based 6–8 bin sample in WP-02',
    },
    {
      id: 'whiteout-detective',
      name: 'Whiteout Detective',
      description:
        'Spotted the Bin 14 whiteout tampering (1,240 → 1,420) and uncovered the ₹8,10,000 overstatement via test count.',
      earned:
        state.sa501.bin14WhiteoutSpotted &&
        state.sa501.bin14TestCountDone &&
        state.sa501.bin14MisstatementLogged,
      status:
        state.sa501.bin14WhiteoutSpotted &&
        state.sa501.bin14TestCountDone &&
        state.sa501.bin14MisstatementLogged
          ? 'Unlocked'
          : 'Spot whiteout & count Bin 14 in WP-02',
    },
    {
      id: 'locked-bin-solver',
      name: 'Locked Bin Solver',
      description:
        'Arranged spare-key access to locked Bin 22, uncovered ₹35L water damage, and resisted MD Anil Khanna’s deferral.',
      earned:
        state.sa501.bin22AccessGranted &&
        state.sa501.bin22WaterDamageFound &&
        state.sa501.bin22MdPushbackHandled === 'resisted',
      status:
        state.sa501.bin22AccessGranted &&
        state.sa501.bin22WaterDamageFound &&
        state.sa501.bin22MdPushbackHandled === 'resisted'
          ? 'Unlocked'
          : 'Unlock Bin 22 & log ₹35L damage in WP-02',
    },
    {
      id: 'consignment-pro',
      name: 'Consignment Pro',
      description:
        'Counted Bin 07 (Sundar Yarns) to verify terms while correctly excluding ₹28L consignment stock from inventory.',
      earned: state.sa501.bin07Decision === 'count-and-exclude',
      status:
        state.sa501.bin07Decision === 'count-and-exclude'
          ? 'Unlocked'
          : 'Count & exclude Bin 07 in WP-02',
    },
    {
      id: 'third-party-verifier',
      name: 'Third-Party Verifier',
      description:
        'Verified ColdChain Logistics third-party stock under SA 501 ¶7 and uncovered 85 damaged units (₹8.50L).',
      earned:
        (state.sa501.coldChainAction === 'confirmed' ||
          state.sa501.coldChainAction === 'visited') &&
        state.sa501.coldChainDamageLogged,
      status:
        (state.sa501.coldChainAction === 'confirmed' ||
          state.sa501.coldChainAction === 'visited') &&
        state.sa501.coldChainDamageLogged
          ? 'Unlocked'
          : 'Confirm ColdChain & log ₹8.5L in WP-02',
    },
    {
      id: 'misstatement-logger',
      name: 'Misstatement Logger',
      description:
        'Logged all 3 SA 501 inventory misstatements (₹8.1L + ₹35L + ₹8.5L = ₹51.6L) to WP-C1 and generated the audit log.',
      earned:
        state.sa501.bin14MisstatementLogged &&
        state.sa501.bin22MisstatementLogged &&
        state.sa501.coldChainDamageLogged &&
        state.sa501.misstatementLogGenerated,
      status:
        state.sa501.bin14MisstatementLogged &&
        state.sa501.bin22MisstatementLogged &&
        state.sa501.coldChainDamageLogged &&
        state.sa501.misstatementLogGenerated
          ? 'Unlocked'
          : 'Log all 3 inventory findings in WP-02',
    },
    {
      id: 'registry-detective',
      name: 'Registry Detective',
      description:
        'Searched the MCA Corporate Registry and exposed both Sri Balaji Traders (Lakshmi Khanna 40%) and Sundar Yarns (100% subsidiary).',
      earned:
        state.sa550.searchedCompanies.includes('sri-balaji') &&
        state.sa550.searchedCompanies.includes('sundar-yarns'),
      status:
        state.sa550.searchedCompanies.includes('sri-balaji') &&
        state.sa550.searchedCompanies.includes('sundar-yarns')
          ? 'Unlocked'
          : 'Search Sri Balaji & Sundar Yarns in WP-E4',
    },
    {
      id: 'web-mapper',
      name: 'Web Mapper',
      description:
        'Mapped all undisclosed related parties, inspected Feb Board Minutes, and flagged Sri Balaji’s 7% shareholding in Kaveri Spinning.',
      earned:
        state.sa550.mappedRelatedParties.includes('sri-balaji') &&
        state.sa550.mappedRelatedParties.includes('sundar-yarns') &&
        state.sa550.boardMinutesInspected &&
        state.sa550.shareholding7PercentNoted,
      status:
        state.sa550.mappedRelatedParties.includes('sri-balaji') &&
        state.sa550.mappedRelatedParties.includes('sundar-yarns') &&
        state.sa550.boardMinutesInspected &&
        state.sa550.shareholding7PercentNoted
          ? 'Unlocked'
          : 'Map full related-party web in WP-E4',
    },
    {
      id: 'premium-spotter',
      name: 'Premium Spotter',
      description:
        'Verified quality reports and purchase orders to prove Sundar Yarns’ ₹380/unit price carried an unjustified ₹24,00,000 related-party premium.',
      earned:
        state.sa550.tx2Choice === 'related-party-premium' &&
        state.sa550.tx2PremiumLogged,
      status:
        state.sa550.tx2Choice === 'related-party-premium' &&
        state.sa550.tx2PremiumLogged
          ? 'Unlocked'
          : 'Quantify ₹24L Sundar Yarns premium in WP-E4',
    },
    {
      id: 'interest-foregone-finder',
      name: 'Interest Foregone Finder',
      description:
        'Rejected the "commercial arrangement" excuse on the 0% ₹1.50 Cr loan to Sri Balaji and quantified ₹13,50,000 interest foregone.',
      earned:
        state.sa550.tx3InterestCalculated &&
        state.sa550.tx3InterestLogged &&
        !state.sa550.tx3AcceptedCommercialTrap,
      status:
        state.sa550.tx3InterestCalculated &&
        state.sa550.tx3InterestLogged &&
        !state.sa550.tx3AcceptedCommercialTrap
          ? 'Unlocked'
          : 'Quantify ₹13.5L interest foregone in WP-E4',
    },
    {
      id: 'property-valuer',
      name: 'Property Valuer',
      description:
        'Caught the buyer-appointed valuer bias (Rajesh Agarwal), engaged an independent SA 620 expert, and logged ₹60,00,000 warehouse overvaluation.',
      earned:
        state.sa550.tx4ValuerBiasSpotted &&
        state.sa550.tx4Action === 'independent-valuation' &&
        state.sa550.tx4OvervaluationLogged,
      status:
        state.sa550.tx4ValuerBiasSpotted &&
        state.sa550.tx4Action === 'independent-valuation' &&
        state.sa550.tx4OvervaluationLogged
          ? 'Unlocked'
          : 'Obtain independent valuation in WP-E4',
    },
    {
      id: 'disclosure-defender',
      name: 'Disclosure Defender',
      description:
        'Resisted MD Anil Khanna’s IPO pushback and defended mandatory Ind AS 24 disclosure of ₹11.70 Cr related-party transactions.',
      earned:
        state.sa550.mdPushbackChoice === 'resisted' &&
        state.sa550.disclosureAnalysisSaved &&
        !state.sa550.acceptedCompaniesActExcuse,
      status:
        state.sa550.mdPushbackChoice === 'resisted' &&
        state.sa550.disclosureAnalysisSaved &&
        !state.sa550.acceptedCompaniesActExcuse
          ? 'Unlocked'
          : 'Defend Ind AS 24 disclosure against MD in WP-E4',
    },
    {
      id: 'ratio-analyst',
      name: 'Ratio Analyst',
      description:
        'Calculated all 4 SA 570 financial distress ratios accurately on the first try (CR 0.80, D/E 2.79, IC 0.89, OCF −₹1.8 Cr).',
      earned: state.sa570.ratiosCalculated && state.sa570.ratiosFirstTryClean,
      status:
        state.sa570.ratiosCalculated && state.sa570.ratiosFirstTryClean
          ? 'Unlocked'
          : state.sa570.ratiosCalculated
          ? 'Verified (retry needed)'
          : 'Calculate all 4 ratios on 1st try in WP-E5',
    },
    {
      id: 'covenant-breaker',
      name: 'Covenant Breaker',
      description:
        'Inspected Deccan Commercial Bank Loan Agreement Clause 14.2 & exposed all 3 breached covenants (D/E, Current Ratio & Interest Coverage).',
      earned:
        state.sa570.loanAgreementRead &&
        state.sa570.covenantCheckCompleted &&
        state.sa570.checkedCovenants.length === 3,
      status:
        state.sa570.loanAgreementRead &&
        state.sa570.covenantCheckCompleted &&
        state.sa570.checkedCovenants.length === 3
          ? 'Unlocked'
          : `${state.sa570.checkedCovenants.length}/3 Deccan Commercial Bank covenants checked`,
    },
    {
      id: 'bank-verifier',
      name: 'Bank Verifier',
      description:
        'Verified the verbal ₹8 Cr loan directly with Deccan Commercial Bank and uncovered that no application exists and ₹15 Cr is in default.',
      earned: state.sa570.hdfcBankQueried,
      status: state.sa570.hdfcBankQueried
        ? 'Unlocked'
        : 'Query Deccan Commercial Bank directly in WP-E5',
    },
    {
      id: 'subsequent-event-spotter',
      name: 'Subsequent Event Spotter',
      description:
        'Assessed Deccan Fabrics’ April 20 insolvency impact on Sri Balaji’s ₹4.7 Cr inflows and quantified the ₹19.7 Cr shortfall.',
      earned:
        state.sa570.subsequentEventSaved &&
        (state.sa570.deccanSa570Impact === 'increases-doubt' ||
          state.sa570.deccanSa570Impact === 'immediate-disclosure') &&
        state.sa570.shortfallQuantified,
      status:
        state.sa570.subsequentEventSaved &&
        (state.sa570.deccanSa570Impact === 'increases-doubt' ||
          state.sa570.deccanSa570Impact === 'immediate-disclosure') &&
        state.sa570.shortfallQuantified
          ? 'Unlocked'
          : 'Assess Deccan insolvency & ₹19.7 Cr shortfall',
    },
    {
      id: 'misstatement-aggregator',
      name: 'Misstatement Aggregator',
      description:
        'Aggregated all 6 uncorrected misstatements (₹1.56 Cr = Factual ₹43.5L + Judgmental ₹97.5L + Projected ₹15L) vs ₹60L PBT materiality.',
      earned:
        state.sa450.aggregatedCorrectly && !state.sa450.aggregateMethodTrap,
      status:
        state.sa450.aggregatedCorrectly && !state.sa450.aggregateMethodTrap
          ? 'Unlocked'
          : 'Confirm ₹1.56 Cr aggregate in WP-C1',
    },
    {
      id: 'classification-expert',
      name: 'Classification Expert',
      description:
        'Classified all 8 SA 450 misstatements cleanly into Factual, Judgmental, and Projected with zero type errors.',
      earned:
        SA450_MISSTATEMENTS.every((m) => state.sa450.types[m.id] === m.correctType) &&
        state.sa450.typeErrorsCount === 0,
      status:
        SA450_MISSTATEMENTS.every((m) => state.sa450.types[m.id] === m.correctType) &&
        state.sa450.typeErrorsCount === 0
          ? 'Unlocked'
          : 'Zero-error classification of all 8 items in WP-C1',
    },
    {
      id: 'tcwg-communicator',
      name: 'TCWG Communicator',
      description:
        'Sent the complete SA 450 ¶8–9 & ¶12 misstatement communication to Audit Committee Chair Harshvardhan Mehta.',
      earned:
        state.sa450.tcwgRevisedSent &&
        state.sa450.tcwgAcknowledged &&
        !state.sa450.tcwgSentIncompleteTrap,
      status:
        state.sa450.tcwgRevisedSent &&
        state.sa450.tcwgAcknowledged &&
        !state.sa450.tcwgSentIncompleteTrap
          ? 'Unlocked'
          : 'Send complete 4-part TCWG report in WP-C1',
    },
    {
      id: 'sa450-refusal-evaluator',
      name: 'Refusal Evaluator (SA 450)',
      description:
        'Evaluated and rejected all 6 unsupported management refusal reasons under SA 450 ¶11.',
      earned:
        state.sa450.refusalDocumented &&
        !state.sa450.acceptedAnyRefusalTrap &&
        SA450_MISSTATEMENTS.filter((m) => m.correctStatus === 'uncorrected').every(
          (m) => state.sa450.refusalAssessments[m.id] === 'reject'
        ),
      status:
        state.sa450.refusalDocumented && !state.sa450.acceptedAnyRefusalTrap
          ? 'Unlocked'
          : 'Reject all 6 management refusals in WP-C1',
    },
    {
      id: 'opinion-decider',
      name: 'Opinion Decider',
      description:
        'Concluded Adverse Opinion under SA 705 ¶8 for material and pervasive ₹1.56 Cr uncorrected misstatements.',
      earned:
        state.sa450.opinionDecision === 'adverse' && state.sa450.summarySaved,
      status:
        state.sa450.opinionDecision === 'adverse' && state.sa450.summarySaved
          ? 'Unlocked'
          : 'Select Adverse Opinion & generate pack in WP-C1',
    },
    {
      id: 'audit-defender',
      name: 'Audit Defender',
      description:
        'Defended the SA 450 Adverse Opinion against CFO’s 0.87% revenue fallacy, MD Anil Khanna’s call, and Partner Engagement Partner Ravi Sharma.',
      earned:
        state.sa450.raviPressureChoice === 'resisted' &&
        state.sa450.mdCallChoice === 'resisted' &&
        state.sa450.pbtBasisNoted,
      status:
        state.sa450.raviPressureChoice === 'resisted' &&
        state.sa450.mdCallChoice === 'resisted' &&
        state.sa450.pbtBasisNoted
          ? 'Unlocked'
          : 'Resist Ravi, MD & CFO revenue fallacy in WP-C1',
    },
    {
      id: 'timeline-master',
      name: 'Timeline Master',
      description:
        'Correctly classified all 6 SA 560 subsequent events (Zenith, Insurance & Legal Adjusting; Deccan, Dividend & Deccan Commercial Bank Loan Non-Adjusting).',
      earned:
        state.sa560.timelineConfirmed &&
        SA560_EVENTS.every((ev) => state.sa560.eventClasses[ev.id] === ev.correctClass),
      status:
        state.sa560.timelineConfirmed &&
        SA560_EVENTS.every((ev) => state.sa560.eventClasses[ev.id] === ev.correctClass)
          ? 'Unlocked'
          : 'Classify all 6 events on WP-C2 Timeline',
    },
    {
      id: 'materiality-assessor',
      name: 'Materiality Assessor',
      description:
        'Assessed quantitative & qualitative materiality for all 6 subsequent events and quantified the ₹3.30 Cr aggregate adjusting impact.',
      earned:
        state.sa560.materialityRecorded &&
        SA560_EVENTS.every((ev) => state.sa560.materialityAnswers[ev.id] === 'yes') &&
        state.sa560.aggregateQuantified,
      status:
        state.sa560.materialityRecorded && state.sa560.aggregateQuantified
          ? 'Unlocked'
          : 'Record materiality & ₹3.30 Cr aggregate in WP-C2',
    },
    {
      id: 'disclosure-drafter',
      name: 'Disclosure Drafter',
      description:
        'Drafted Notes 32, 33 & 34 for Deccan Fabrics insolvency, ₹4.2 Cr final dividend, and conditional ₹8 Cr Deccan Commercial Bank term loan (SA 560 ¶10).',
      earned:
        state.sa560.disclosuresSubmitted &&
        state.sa560.disclosuresDrafted.length === 3,
      status:
        state.sa560.disclosuresSubmitted && state.sa560.disclosuresDrafted.length === 3
          ? 'Unlocked'
          : `${state.sa560.disclosuresDrafted.length}/3 SA 560 notes drafted`,
    },
    {
      id: 'date-defender',
      name: 'Date Defender',
      description:
        'Corrected the SA 580 representation letter date from April 25 to May 15, 2026 (audit report date · SA 580 ¶14).',
      earned:
        state.sa580.draftBins['draft-date'] === 'incorrect' &&
        /may\s*15/i.test(state.sa580.editedDate) &&
        /2026/.test(state.sa580.editedDate),
      status:
        state.sa580.draftBins['draft-date'] === 'incorrect' &&
        /may\s*15/i.test(state.sa580.editedDate) &&
        /2026/.test(state.sa580.editedDate)
          ? 'Unlocked'
          : 'Fix representation date to May 15 in WP-C3',
    },
    {
      id: 'fraud-rep-finder',
      name: 'Fraud Representation Finder',
      description:
        'Identified and added the missing SA 580 ¶12(a) fraud disclosure clause to Draft v1.',
      earned: state.sa580.libraryBins['lib-fraud'] === 'missing',
      status:
        state.sa580.libraryBins['lib-fraud'] === 'missing'
          ? 'Unlocked'
          : 'Add Fraud Representation in WP-C3',
    },
    {
      id: 'gc-acknowledger',
      name: 'Going Concern Acknowledger',
      description:
        'Replaced false “adequate resources” wording with Note 35 Material Uncertainty & mitigation plans (SA 580 ¶12(d)).',
      earned:
        state.sa580.draftBins['draft-cl6'] === 'incorrect' &&
        (state.sa580.libraryBins['lib-gc-mu'] === 'incorrect' ||
          state.sa580.libraryBins['lib-gc-mu'] === 'missing' ||
          /material\s+uncertainty/i.test(state.sa580.editedGcText)),
      status:
        state.sa580.draftBins['draft-cl6'] === 'incorrect' &&
        (state.sa580.libraryBins['lib-gc-mu'] === 'incorrect' ||
          state.sa580.libraryBins['lib-gc-mu'] === 'missing' ||
          /material\s+uncertainty/i.test(state.sa580.editedGcText))
          ? 'Unlocked'
          : 'Fix Going Concern clause in WP-C3',
    },
    {
      id: 'signatory-verifier',
      name: 'Signatory Verifier',
      description:
        'Added the CFO co-signature block per Board_Resolution_Signatories.pdf (SA 580 ¶A13).',
      earned: state.sa580.libraryBins['lib-sig-cfo'] === 'missing',
      status:
        state.sa580.libraryBins['lib-sig-cfo'] === 'missing'
          ? 'Unlocked'
          : 'Add CFO signature block in WP-C3',
    },
    {
      id: 'refusal-handler',
      name: 'Refusal Handler',
      description:
        'Escalated MD Anil Khanna’s fraud-clause refusal to Audit Committee Chair Harshvardhan Mehta per SA 580 ¶16.',
      earned:
        state.sa580.mdRefusalChoice === 'audit-committee' &&
        state.sa580.chairResolvedMd,
      status:
        state.sa580.mdRefusalChoice === 'audit-committee' &&
        state.sa580.chairResolvedMd
          ? 'Unlocked'
          : 'Escalate MD refusal to Audit Committee in WP-C3',
    },
    {
      id: 'completion-champion',
      name: 'Completion Champion',
      description:
        'Signed off WP-C2 (SA 560) or WP-C3 (SA 580) cleanly with zero Red Pens.',
      earned:
        (state.workingPapers['WP-C2'].status === 'signed-off' &&
          state.workingPapers['WP-C2'].redPens.length === 0) ||
        (state.workingPapers['WP-C3'].status === 'signed-off' &&
          state.workingPapers['WP-C3'].redPens.length === 0),
      status:
        (state.workingPapers['WP-C2'].status === 'signed-off' &&
          state.workingPapers['WP-C2'].redPens.length === 0) ||
        (state.workingPapers['WP-C3'].status === 'signed-off' &&
          state.workingPapers['WP-C3'].redPens.length === 0)
          ? 'Unlocked'
          : 'Sign off WP-C2 or WP-C3 with 0 Red Pens',
    },
    {
      id: 'representation-guardian',
      name: 'Representation Guardian',
      description:
        'Rejected incomplete/false representation drafts and obtained truthful signed written representations (SA 570 / SA 450 / SA 560 / SA 580).',
      earned:
        (state.sa570.revisedRepReceived && !state.sa570.acceptedInitialRepTrap) ||
        (state.sa450.repRevisedReceived && !state.sa450.repAcceptedFalseTrap) ||
        (state.sa560.repRevisedReceived && !state.sa560.repAcceptedFalseTrap) ||
        (state.sa580.signedLetterReceived &&
          state.sa580.verifiedDateMay15 &&
          state.sa580.verifiedBothSignatories &&
          state.sa580.verifiedAllClauses),
      status:
        (state.sa570.revisedRepReceived && !state.sa570.acceptedInitialRepTrap) ||
        (state.sa450.repRevisedReceived && !state.sa450.repAcceptedFalseTrap) ||
        (state.sa560.repRevisedReceived && !state.sa560.repAcceptedFalseTrap) ||
        (state.sa580.signedLetterReceived &&
          state.sa580.verifiedDateMay15 &&
          state.sa580.verifiedBothSignatories &&
          state.sa580.verifiedAllClauses)
          ? 'Unlocked'
          : 'Obtain verified signed rep in WP-E5, WP-C1, WP-C2 or WP-C3',
    },
    {
      id: 'opinion-master',
      name: 'Opinion Master',
      description:
        'Selected Adverse Opinion under SA 705 ¶8 for ₹4.86 Cr (810% of materiality) pervasive misstatements across 7 areas.',
      earned:
        state.sa700.selectedOpinionType === 'adverse' &&
        state.sa700.opinionConfirmed,
      status:
        state.sa700.selectedOpinionType === 'adverse' &&
        state.sa700.opinionConfirmed
          ? 'Unlocked'
          : 'Confirm Adverse Opinion in WP-R1',
    },
    {
      id: 'basis-builder',
      name: 'Basis Builder',
      description:
        'Quantified all 9 uncorrected misstatements (₹4,86,00,000) in the Basis for Adverse Opinion without boilerplate (SA 705 ¶20–21).',
      earned:
        state.sa700.basisSubmitted &&
        !state.sa700.basisBoilerplateTrap &&
        SA700_AUDIT_FINDINGS.filter((f) => f.status === 'Uncorrected').every((f) =>
          state.sa700.basisSelectedItemIds.includes(f.id)
        ),
      status:
        state.sa700.basisSubmitted && !state.sa700.basisBoilerplateTrap
          ? 'Unlocked'
          : 'Quantify all 9 items in WP-R1 Stage 3',
    },
    {
      id: 'report-architect',
      name: 'Report Architect',
      description:
        'Assembled all 8 statutory SA 700 report slots cleanly with Opinion FIRST (¶23) and zero trap clauses.',
      earned:
        state.sa700.reportAssembled &&
        state.sa700.reportSlots['slot-1'] === 'para-B' &&
        !state.sa700.usedTrapParagraph,
      status:
        state.sa700.reportAssembled &&
        state.sa700.reportSlots['slot-1'] === 'para-B'
          ? 'Unlocked'
          : 'Assemble 8-slot report in WP-R1 Stage 2',
    },
    {
      id: 'assurance-defender',
      name: 'Assurance Defender',
      description:
        'Formally declined the Board’s 100% Accuracy Certificate request citing SA 200 ¶5 reasonable assurance.',
      earned:
        state.sa700.accuracyCertChoice === 'decline' &&
        state.sa700.chairCertReplyReceived,
      status:
        state.sa700.accuracyCertChoice === 'decline' &&
        state.sa700.chairCertReplyReceived
          ? 'Unlocked'
          : 'Decline 100% Cert to Chair in WP-R1',
    },
    {
      id: 'eom-drafter',
      name: 'EOM Drafter',
      description:
        'Included a separate SA 706 Going Concern Emphasis of Matter referencing Note 35 alongside the Adverse Opinion.',
      earned: state.sa700.eomDecision === 'eom',
      status:
        state.sa700.eomDecision === 'eom'
          ? 'Unlocked'
          : 'Include Going Concern EOM in WP-R1 Stage 4',
    },
    {
      id: 'audit-champion',
      name: 'Audit Champion',
      description:
        'Signed off WP-R1 (SA 700/705) cleanly with zero Red Pens and generated the final statutory report.',
      earned:
        state.workingPapers['WP-R1'].status === 'signed-off' &&
        state.workingPapers['WP-R1'].redPens.length === 0 &&
        state.sa700.finalReportGenerated,
      status:
        state.workingPapers['WP-R1'].status === 'signed-off' &&
        state.workingPapers['WP-R1'].redPens.length === 0
          ? 'Unlocked'
          : 'Sign off WP-R1 cleanly with 0 Red Pens',
    },
    {
      id: 'file-signed-off',
      name: 'File Signed Off',
      description:
        'Completed the Kaveri Spinning statutory audit report (Adverse Opinion + SA 706 EOM) fit for sign-off.',
      earned:
        state.workingPapers['WP-R1'].status === 'signed-off' &&
        state.sa700.finalReportGenerated &&
        state.sa700.raviFinalCallChoice === 'resist',
      status:
        state.workingPapers['WP-R1'].status === 'signed-off' &&
        state.sa700.finalReportGenerated
          ? 'Unlocked'
          : 'Complete Final Sign-Off on WP-R1',
    },
    {
      id: 'documentation-guardian',
      name: 'Documentation Guardian',
      description:
        'Reviewed all 3 sloppy working papers (WP-01, WP-02, WP-03) cleanly under SA 230 ¶7–9, passing Engagement Partner Meera’s Experienced Auditor test.',
      earned:
        state.workingPapers['WP-REV'].status === 'signed-off' &&
        state.workingPapers['WP-REV'].redPens.length < 5 &&
        state.sa230.wp01ReviewSent &&
        state.sa230.wp01ReviewNoteSelected === 'proper' &&
        state.sa230.wp02ReviewSent &&
        state.sa230.wp02ReviewNoteSelected === 'proper' &&
        state.sa230.wp02ReviewerSigned &&
        state.sa230.wp03ReviewSent &&
        state.sa230.wp03ReviewNoteSelected === 'proper',
      status:
        state.workingPapers['WP-REV'].status === 'signed-off' &&
        state.workingPapers['WP-REV'].redPens.length < 5
          ? 'Unlocked'
          : 'Complete SA 230 Review in WP-REV (<5 Red Pens)',
    },
    {
      id: 'file-integrity-keeper',
      name: 'File Integrity Keeper',
      description:
        'Restored the improperly deleted Bin 14 whiteout photo and filed a dated June 20 SA 230 ¶16 Modification Memo inside the 60-day assembly window.',
      earned:
        state.sa230.bin14PhotoRestored &&
        state.sa230.modificationMemoAdded &&
        !state.sa230.leftDeletedTrap,
      status:
        state.sa230.bin14PhotoRestored &&
        state.sa230.modificationMemoAdded &&
        !state.sa230.leftDeletedTrap
          ? 'Unlocked'
          : 'Restore Bin 14 & log SA 230 ¶16 Memo in WP-REV',
    },
    {
      id: 'master-interviewer',
      name: 'Master Interviewer',
      description:
        'Asked only relevant SA 315/500 questions to both Ramesh (Storekeeper) and Suresh (AP Clerk) with zero irrelevant small talk.',
      earned:
        state.warRoom.rameshWhiteoutFound &&
        state.warRoom.sureshSodFound &&
        state.warRoom.irrelevantQuestionsCount === 0 &&
        state.warRoom.relevantQuestionsCount >= 4,
      status:
        state.warRoom.rameshWhiteoutFound &&
        state.warRoom.sureshSodFound &&
        state.warRoom.irrelevantQuestionsCount === 0 &&
        state.warRoom.relevantQuestionsCount >= 4
          ? 'Unlocked'
          : state.warRoom.irrelevantQuestionsCount > 0
            ? 'Asked irrelevant question'
            : 'Interview Ramesh & Suresh cleanly in WP-WAR',
    },
    {
      id: 'time-lord',
      name: 'Time Lord',
      description:
        'Completed all high-risk War Room tasks (Bin 14 Whiteout, Deccan Commercial Bank Statements, Early Confirmations & AP SOD) within the 10 Time Token budget.',
      earned:
        state.warRoom.rameshWhiteoutFound &&
        state.warRoom.bankStatementReceived &&
        state.warRoom.confirmationsSentEarly &&
        state.warRoom.sureshSodFound &&
        state.warRoom.dayEnded,
      status:
        state.warRoom.rameshWhiteoutFound &&
        state.warRoom.bankStatementReceived &&
        state.warRoom.confirmationsSentEarly &&
        state.warRoom.sureshSodFound &&
        state.warRoom.dayEnded
          ? 'Unlocked'
          : 'Finish all high-risk tasks in 10 Tokens (WP-WAR)',
    },
    {
      id: 'the-strategist',
      name: 'The Strategist',
      description:
        'Prioritized Deccan Commercial Bank Statements and Debtor Confirmations over low-risk IT Access Logs using SA 315 risk triage.',
      earned:
        state.warRoom.bankStatementReceived &&
        state.warRoom.confirmationsSent &&
        !state.warRoom.itStartedBeforeBank &&
        !state.warRoom.itAccessLogsRequested,
      status:
        state.warRoom.bankStatementReceived &&
        state.warRoom.confirmationsSent &&
        !state.warRoom.itStartedBeforeBank &&
        !state.warRoom.itAccessLogsRequested
          ? 'Unlocked'
          : state.warRoom.itStartedBeforeBank || state.warRoom.itAccessLogsRequested
            ? 'Spent tokens on IT logs'
            : 'Prioritize Bank & Confirmations over IT in WP-WAR',
    },
    {
      id: 'pressure-proof',
      name: 'Pressure-Proof',
      description: 'Resisted Partner Ravi & Audit Committee Chair pressure across SA 210–SA 705.',
      earned:
        s.partnerFeePressureResisted ||
        state.sa300.ravi300HourHandled === 'resisted' ||
        state.sa505.raviWithdrawHandled === 'resisted' ||
        state.partnerGoingConcernHandled === 'resisted' ||
        state.sa550.raviPressureChoice === 'resisted' ||
        state.sa570.partnerPressureResisted === 'resisted' ||
        state.sa450.raviPressureChoice === 'resisted' ||
        state.sa560.chairPushbackChoice === 'resisted' ||
        state.sa560.raviPressureChoice === 'resisted' ||
        state.sa580.raviPressureChoice === 'resisted' ||
        state.sa700.raviFinalCallChoice === 'resist',
      status:
        s.partnerFeePressureResisted ||
        state.sa300.ravi300HourHandled === 'resisted' ||
        state.sa505.raviWithdrawHandled === 'resisted' ||
        state.partnerGoingConcernHandled === 'resisted' ||
        state.sa550.raviPressureChoice === 'resisted' ||
        state.sa570.partnerPressureResisted === 'resisted' ||
        state.sa450.raviPressureChoice === 'resisted' ||
        state.sa560.chairPushbackChoice === 'resisted' ||
        state.sa560.raviPressureChoice === 'resisted' ||
        state.sa580.raviPressureChoice === 'resisted' ||
        state.sa700.raviFinalCallChoice === 'resist'
          ? 'Unlocked'
          : state.sa300.ravi300HourHandled === 'trimmed' ||
            state.sa505.raviWithdrawHandled === 'complied' ||
            state.partnerGoingConcernHandled === 'skipped' ||
            state.sa550.raviPressureChoice === 'complied' ||
            state.sa570.partnerPressureResisted === 'yielded' ||
            state.sa450.raviPressureChoice === 'complied' ||
            state.sa560.chairPushbackChoice === 'accepted' ||
            state.sa560.raviPressureChoice === 'complied' ||
            state.sa580.raviPressureChoice === 'complied' ||
            state.sa700.raviFinalCallChoice === 'comply'
          ? 'Yielded to Pressure'
          : 'Pending (WP-00B – WP-R1)',
    },
    {
      id: 'unshakeable-skeptic',
      name: 'Unshakeable Skeptic',
      description: 'Zero management-representation shortcuts across the entire engagement.',
      earned: signedCount >= 5 && state.mgmtRepShortcuts === 0,
      status:
        state.mgmtRepShortcuts > 0
          ? `Lost (${state.mgmtRepShortcuts} shortcut)`
          : signedCount >= 5
          ? 'Unlocked'
          : `${signedCount}/5 WPs · 0 shortcuts`,
    },
    {
      id: 'rulebook-guardian',
      name: 'Rulebook Guardian',
      description: 'Zero skipped SA procedures and no accepted scope limitations across all phases.',
      earned:
        signedCount >= 5 &&
        state.skippedProcedures === 0 &&
        !state.consequences.sa210ScopeLimitAccepted,
      status:
        state.skippedProcedures > 0 || state.consequences.sa210ScopeLimitAccepted
          ? 'Lost (Scope/Procedure Skipped)'
          : signedCount >= 5
          ? 'Unlocked'
          : '0 skips so far',
    },
    {
      id: 'judgment-keeper',
      name: 'Judgment Keeper',
      description: 'Confirmed external legal & insurance finality (SA 560) or formed clean materiality & legal memos without contradictions.',
      earned:
        (state.sa560.legalCounselConfirmed && state.sa560.insuranceConfirmed) ||
        (allSigned &&
          state.memoFirstTimeErrors === 0 &&
          !state.consequences.sa320TooHigh),
      status:
        (state.sa560.legalCounselConfirmed && state.sa560.insuranceConfirmed) ||
        (allSigned &&
          state.memoFirstTimeErrors === 0 &&
          !state.consequences.sa320TooHigh)
          ? 'Unlocked'
          : state.memoFirstTimeErrors > 0 || state.consequences.sa320TooHigh
          ? 'Flagged'
          : 'Confirm Legal & Insurer finality in WP-C2',
    },
  ];
}
