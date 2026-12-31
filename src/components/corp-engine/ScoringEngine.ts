import type {
  CompanyLedger,
  DocumentSubmission,
  DocumentWorkspaceSpec,
  ExecuteSubmission,
  RolePathDefinition,
  RubricBreakdown,
} from '../../types/corp/companyLedger';
import { evaluateDeadlineAndExecution } from './DeadlineEngine';
import { CORP_DIFFICULTY_PROFILE } from '../../data/corp/difficultyConfig';

export const PASS_TOTAL_THRESHOLD = CORP_DIFFICULTY_PROFILE.passTotalThreshold;
export const PASS_RUBRIC_MIN = CORP_DIFFICULTY_PROFILE.passRubricMin;

export interface EvaluationInput {
  path: RolePathDefinition;
  selectedLawIds: string[];
  sequenceOrder: string[];
  doc: DocumentSubmission;
  exec: ExecuteSubmission;
  ledgerBefore: CompanyLedger;
}

function clamp20(n: number): number {
  return Math.max(0, Math.min(20, Math.round(n)));
}

export function evaluateDocumentAccuracy(
  spec: DocumentWorkspaceSpec,
  doc: DocumentSubmission
): { score: number; feedback: string } {
  if (spec.mode === 'draft') {
    const text = (doc.draftText ?? '').trim();
    if (!text) {
      return { score: 0, feedback: 'No draft content submitted.' };
    }
    const lower = text.toLowerCase();
    const words = text.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const clauses = text
      .split(/[.!?\n;]+/)
      .map((c) => c.trim())
      .filter(Boolean);

    // Function words & operative legal drafting verbs indicate real clause phrasing vs bare keyword dumps
    const connectorWords = new Set([
      'the', 'of', 'and', 'to', 'in', 'for', 'that', 'is', 'be', 'by', 'with', 'as',
      'are', 'or', 'on', 'at', 'from', 'shall', 'must', 'may', 'not', 'within', 'under',
      'pursuant', 'subject', 'resolved', 'hereby', 'company', 'board', 'section', 'act',
    ]);
    const connectorHits = words.filter((w) =>
      connectorWords.has(w.toLowerCase().replace(/[^a-z]/g, ''))
    ).length;
    const connectorRatio = wordCount > 0 ? connectorHits / wordCount : 0;
    const avgClauseWords = clauses.length > 0 ? wordCount / clauses.length : wordCount;
    const hasClausePunctuation = /[.;:\n]/.test(text);
    const isBareKeywordList =
      wordCount < 18 ||
      connectorRatio < 0.10 ||
      (clauses.length < 2 && connectorRatio < 0.20) ||
      (clauses.length === 1 && !hasClausePunctuation && connectorRatio < 0.35) ||
      avgClauseWords < 4.5;

    let earned = 0;
    const missed: string[] = [];

    for (const c of spec.criteria) {
      // Check that at least one keyword appears inside a real clause (or bare text before cap)
      const hitInClause = clauses.some((cl) => {
        const clLower = cl.toLowerCase();
        const clWords = cl.split(/\s+/).filter(Boolean).length;
        const matched = c.keywords.some((kw) => clLower.includes(kw.toLowerCase()));
        return matched && clWords >= 4;
      });
      const hitRaw = c.keywords.some((kw) => lower.includes(kw.toLowerCase()));
      if (hitInClause && !isBareKeywordList) {
        earned += c.weight;
      } else if (hitRaw) {
        // Partial credit only when keyword appears without proper clause phrasing
        earned += c.weight * 0.5;
        missed.push(`${c.label} (needs full clause)`);
      } else {
        missed.push(c.label);
      }
    }

    if (
      wordCount <
      Math.max(12, Math.floor(spec.suggestedMinWords * CORP_DIFFICULTY_PROFILE.minDraftWordRatio))
    ) {
      earned = Math.round(earned * CORP_DIFFICULTY_PROFILE.shortDraftMultiplier);
    }

    // Hard anti-exploit cap: bare keyword lists can never pass drafting (>=15/20)
    if (isBareKeywordList) {
      earned = Math.min(earned, 11);
    }

    const score = clamp20(earned);
    return {
      score,
      feedback: isBareKeywordList
        ? `Draft reads like a bare keyword list — write complete operative statutory clauses (${wordCount} words; capped <15/20).`
        : missed.length === 0
          ? `Draft covers all required clauses in operative form (${wordCount} words).`
          : `Missing/weak clauses: ${missed.join('; ')} (${wordCount} words).`,
    };
  }

  if (spec.mode === 'template') {
    const values = doc.templateValues ?? {};
    let earned = 0;
    const missed: string[] = [];

    for (const f of spec.fields) {
      const raw = (values[f.id] ?? '').trim();
      if (!raw) {
        missed.push(f.label);
        continue;
      }
      if (f.expectedValue !== undefined) {
        if (raw.toLowerCase() === f.expectedValue.toLowerCase()) {
          earned += f.weight;
        } else {
          missed.push(f.label);
        }
      } else if (f.expectedKeywords && f.expectedKeywords.length > 0) {
        const lower = raw.toLowerCase();
        const hits = f.expectedKeywords.filter((kw) => lower.includes(kw.toLowerCase())).length;
        earned += (hits / f.expectedKeywords.length) * f.weight;
        if (hits < f.expectedKeywords.length) missed.push(f.label);
      } else {
        earned += f.weight;
      }
    }

    const score = clamp20(earned);
    return {
      score,
      feedback:
        missed.length === 0
          ? 'All template fields accurately completed.'
          : `Review field(s): ${missed.join(', ')}.`,
    };
  }

  // error-id mode
  const flagged = new Set(doc.flaggedErrorIds ?? []);
  let earned = 0;
  let falsePositives = 0;
  const missedDefects: string[] = [];

  for (const item of spec.items) {
    const didFlag = flagged.has(item.id);
    if (item.isDefective) {
      if (didFlag) {
        earned += item.weight;
      } else {
        missedDefects.push(item.clauseTitle);
      }
    } else if (didFlag) {
      falsePositives += 1;
    }
  }

  earned -= falsePositives * 2;

  if (spec.draftFixKeywords && spec.draftFixKeywords.length > 0) {
    const fixLower = (doc.fixText ?? '').toLowerCase();
    for (const k of spec.draftFixKeywords) {
      if (k.keywords.some((kw) => fixLower.includes(kw.toLowerCase()))) {
        earned += k.weight;
      } else {
        missedDefects.push(`Fix: ${k.label}`);
      }
    }
  }

  const score = clamp20(earned);
  const parts: string[] = [];
  if (missedDefects.length === 0 && falsePositives === 0) {
    parts.push('All statutory defects identified and corrected accurately.');
  } else {
    if (missedDefects.length > 0) parts.push(`Missed: ${missedDefects.join(', ')}.`);
    if (falsePositives > 0) parts.push(`${falsePositives} valid clause(s) incorrectly flagged.`);
  }

  return { score, feedback: parts.join(' ') };
}

export function evaluateAssignment(input: EvaluationInput): RubricBreakdown {
  const { path, selectedLawIds, sequenceOrder, doc, exec, ledgerBefore } = input;

  // 1. Legal Accuracy (20) — zero floor
  const reqLaws = path.law.requiredLawIds;
  const selectedSet = new Set(selectedLawIds);
  const matchedLaws = reqLaws.filter((id) => selectedSet.has(id)).length;
  const extraWrongLaws = selectedLawIds.filter((id) => !reqLaws.includes(id)).length;
  const legalRaw =
    reqLaws.length > 0
      ? (matchedLaws / reqLaws.length) * 20 -
        extraWrongLaws * CORP_DIFFICULTY_PROFILE.wrongLawPenalty
      : 0;
  const legalAccuracy = clamp20(legalRaw);
  const legalNote =
    matchedLaws === reqLaws.length && extraWrongLaws === 0
      ? `All ${reqLaws.length} required statutory reference(s) selected with zero decoys.`
      : `Matched ${matchedLaws}/${reqLaws.length} required reference(s)${
          extraWrongLaws > 0 ? ` with ${extraWrongLaws} incorrect/decoy selection(s)` : ''
        }.`;

  // 2. Procedural Sequence (20) — position matching + adjacent order pairs
  const correctOrder = path.law.correctSequenceOrder;
  let seqMatches = 0;
  for (let i = 0; i < correctOrder.length; i++) {
    if (sequenceOrder[i] === correctOrder[i]) seqMatches += 1;
  }
  const procRatio = correctOrder.length > 0 ? seqMatches / correctOrder.length : 0;
  let procScore = procRatio * 20;
  // Bonus/penalty from critical question if present in investigate stage
  if (path.investigate.criticalQuestion) {
    const picked = path.investigate.criticalQuestion.options.find(
      (o) => o.id === doc.criticalQuestionOptionId
    );
    if (!picked?.isBest) {
      procScore = Math.max(0, procScore - 4);
    }
  }
  const proceduralSequence = clamp20(procScore);
  const procNote =
    seqMatches === correctOrder.length
      ? 'Exact statutory sequence followed.'
      : `${seqMatches}/${correctOrder.length} procedural steps in the right order.`;

  // 3. Document Accuracy (20)
  const docEval = evaluateDocumentAccuracy(path.prepare, doc);
  const documentAccuracy = docEval.score;

  // 4. Deadline Accuracy (20)
  const deadlineEval = evaluateDeadlineAndExecution(path.execute, exec, ledgerBefore);
  const deadlineAccuracy = deadlineEval.score;

  // 5. Final Compliance (20) — checks whether resulting ledger state is genuinely compliant
  // Penalizes heavily if trap forms were filed, key law missed, or non-compliant decision approved
  let complianceRaw = 0;
  if (deadlineEval.trapTriggered) {
    complianceRaw = 0; // substantive compliance failure — e.g. filing repealed INC-21 or approving defective resolution
  } else {
    complianceRaw =
      (legalAccuracy / 20) * 5 +
      (proceduralSequence / 20) * 4 +
      (documentAccuracy / 20) * 5 +
      (deadlineAccuracy / 20) * 6;
    if (matchedLaws < reqLaws.length) {
      complianceRaw = Math.min(
        complianceRaw,
        CORP_DIFFICULTY_PROFILE.missingLawComplianceCap
      );
    }
    if (!deadlineEval.dueDateCorrect && !path.execute.noDeadlineRequired) {
      complianceRaw = Math.min(
        complianceRaw,
        CORP_DIFFICULTY_PROFILE.missedDeadlineComplianceCap
      );
    }
  }
  const finalCompliance = clamp20(complianceRaw);
  const finalNote = deadlineEval.trapTriggered
    ? 'Resulting ledger state contains a substantive compliance defect (trap/improper approval).'
    : finalCompliance >= 16
      ? 'Resulting company ledger state is clean and compliant.'
      : finalCompliance >= 8
        ? 'Partial compliance — ledger records open review gap(s).'
        : 'Resulting ledger state is non-compliant and flags follow-up remediation.';

  const total =
    legalAccuracy +
    proceduralSequence +
    documentAccuracy +
    deadlineAccuracy +
    finalCompliance;

  const passed =
    total >= PASS_TOTAL_THRESHOLD &&
    legalAccuracy >= PASS_RUBRIC_MIN &&
    proceduralSequence >= PASS_RUBRIC_MIN &&
    documentAccuracy >= PASS_RUBRIC_MIN &&
    deadlineAccuracy >= PASS_RUBRIC_MIN &&
    finalCompliance >= PASS_RUBRIC_MIN;

  return {
    legalAccuracy,
    proceduralSequence,
    documentAccuracy,
    deadlineAccuracy,
    finalCompliance,
    total,
    passed,
    notes: {
      legalAccuracy: legalNote,
      proceduralSequence: procNote,
      documentAccuracy: docEval.feedback,
      deadlineAccuracy: deadlineEval.feedback,
      finalCompliance: finalNote,
    },
  };
}
