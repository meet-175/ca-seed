import type {
  CalculationQuestion,
  CaseEngineMode,
  DecisionQuestion,
  FinalCaseDefinition,
  HintLevel,
  PersistedFinalAttempt,
  WrittenKeyTerm,
  WrittenQuestion,
} from '../../data/final/types';

export const SCORE_WEIGHTS = {
  evidence: 25,
  calculations: 20,
  judgement: 25,
  written: 30,
  total: 100,
  passMark: 50,
} as const;

export const SCORE_WEIGHTS_BY_MODE = {
  final: {
    evidence: 25,
    calculations: 20,
    judgement: 25,
    written: 30,
    total: 100,
    passMark: 50,
  },
  inter: {
    evidence: 30,
    calculations: 20,
    judgement: 25,
    written: 25,
    total: 100,
    passMark: 50,
  },
} as const;

export function getScoreWeights(mode: CaseEngineMode = 'final') {
  return SCORE_WEIGHTS_BY_MODE[mode];
}

export interface EvidenceBreakdown {
  score: number;
  maxScore: 25 | 30;
  totalKeyExhibits: number;
  truePositives: string[];
  missedKeyExhibits: string[];
  falsePositives: string[];
}

export interface CalculationItemResult {
  question: CalculationQuestion;
  rawInput: string;
  parsedValue: number | null;
  effectiveTolerance: number;
  isWithinTolerance: boolean;
  earnedWeight: number;
  maxWeight: number;
}

export interface CalculationBreakdown {
  score: number;
  maxScore: 20;
  correctCount: number;
  totalCount: number;
  items: CalculationItemResult[];
}

export interface DecisionItemResult {
  question: DecisionQuestion;
  selectedOptionId: string | null;
  citedExhibitIds: string[];
  optionCorrect: boolean;
  supportingExhibitValid: boolean;
  earnedWeight: number;
  maxWeight: number;
}

export interface JudgementBreakdown {
  score: number;
  maxScore: 25;
  fullyCorrectCount: number;
  totalCount: number;
  items: DecisionItemResult[];
}

export const WRITTEN_SHORT_ANSWER_CAP_RATIO = 0.45;

export interface KeyTermCheckResult {
  term: string;
  found: boolean;
  occurrences: number;
  minOccurrences: number;
  rubricPointId?: string;
  met: boolean;
}

export interface RubricPointLockStatus {
  rubricPointId: string;
  hasKeyTerms: boolean;
  termsMet: boolean;
  missingTerms: string[];
  requiredTerms: KeyTermCheckResult[];
  checkboxUnlocked: boolean;
}

export interface WrittenQuestionLockResult {
  wordCount: number;
  minWordCount: number;
  meetsMinWordCount: boolean;
  keyTermChecks: KeyTermCheckResult[];
  rubricPointStatuses: RubricPointLockStatus[];
  metRubricPointsCount: number;
  totalRubricPointsCount: number;
  keyTermCoverageCap: number;
  wordCountCap: number;
  effectiveScoreCap: number;
  allCheckboxesUnlocked: boolean;
}

export interface WrittenItemResult {
  question: WrittenQuestion;
  answerText: string;
  submitted: boolean;
  checkedRubricIds: string[];
  earnedRubricPoints: number;
  maxRubricPoints: number;
  keyTermChecks: KeyTermCheckResult[];
  missingKeyTerms: string[];
  wordCount: number;
  minWordCount: number;
  meetsMinWordCount: boolean;
  rawRubricEarned: number;
  keyTermCoverageCap: number;
  wordCountCap: number;
  rubricPointStatuses: RubricPointLockStatus[];
}

export interface WrittenBreakdown {
  score: number;
  maxScore: 25 | 30;
  items: WrittenItemResult[];
}

export interface SupportDeductionSummary {
  refresherOpened: boolean;
  refresherPoints: number;
  hintsUnlockedCount: number;
  hintsPoints: number;
  totalDeduction: number;
}

export interface FinalScoreReport {
  mode: CaseEngineMode;
  evidence: EvidenceBreakdown;
  calculations: CalculationBreakdown;
  judgement: JudgementBreakdown;
  written: WrittenBreakdown;
  rawScore: number;
  deductions: SupportDeductionSummary;
  /** Strictly computed sum out of 100 (after deductions) with zero score floor. */
  totalScore: number;
  maxScore: 100;
  /** True when calculations.length === 0, or calculations score satisfies minCalcScore (default > 0). */
  calcGatePassed: boolean;
  /** Strictly computed: totalScore >= passMark && calcGatePassed. */
  passed: boolean;
}

export function parseNumericInput(raw: string | undefined): number | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[₹,%\s]/g, '').trim();
  if (!cleaned) return null;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function getEffectiveTolerance(q: CalculationQuestion): number {
  const absTol = Math.max(0, q.tolerance);
  if (typeof q.tolerancePercent === 'number' && q.tolerancePercent > 0) {
    const pctTol = Math.abs(q.expectedValue) * (q.tolerancePercent / 100);
    return Math.max(absTol, pctTol);
  }
  return absTol;
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function countTermOccurrences(
  answerText: string,
  kt: WrittenKeyTerm
): number {
  const normalized = answerText.toLowerCase();
  if (!normalized.trim()) return 0;
  const candidates = Array.from(
    new Set(
      [kt.term, ...(kt.aliases ?? [])]
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
    )
  ).sort((a, b) => b.length - a.length);
  if (candidates.length === 0) return 0;
  const pattern = new RegExp(candidates.map(escapeRegExp).join('|'), 'g');
  const matches = normalized.match(pattern);
  return matches ? matches.length : 0;
}

export function checkKeyTerms(
  answerText: string,
  keyTerms: WrittenKeyTerm[]
): KeyTermCheckResult[] {
  return keyTerms.map((kt) => {
    const minOccurrences = Math.max(1, kt.minOccurrences ?? 1);
    const occurrences = countTermOccurrences(answerText, kt);
    return {
      term: kt.term,
      found: occurrences > 0,
      occurrences,
      minOccurrences,
      rubricPointId: kt.rubricPointId,
      met: occurrences >= minOccurrences,
    };
  });
}

export function evaluateWrittenQuestionLock(
  question: WrittenQuestion,
  answerText: string
): WrittenQuestionLockResult {
  const wordCount = countWords(answerText);
  const minWordCount = Math.max(0, question.minWordCount ?? 0);
  const meetsMinWordCount = wordCount >= minWordCount;
  const keyTermChecks = checkKeyTerms(answerText, question.keyTerms);
  const maxRubricPoints = question.rubric.reduce((sum, r) => sum + r.maxPoints, 0);

  const hasAnyExplicitLink = keyTermChecks.some((kt) => Boolean(kt.rubricPointId));

  const rubricPointStatuses: RubricPointLockStatus[] = question.rubric.map((r, idx) => {
    const requiredTerms = hasAnyExplicitLink
      ? keyTermChecks.filter((kt) => kt.rubricPointId === r.id)
      : question.rubric.length > 0
        ? keyTermChecks.filter((_, kIdx) => kIdx % question.rubric.length === idx)
        : [];
    if (requiredTerms.length === 0) {
      return {
        rubricPointId: r.id,
        hasKeyTerms: false,
        termsMet: true,
        missingTerms: [],
        requiredTerms: [],
        checkboxUnlocked: meetsMinWordCount,
      };
    }
    const unmet = requiredTerms.filter((k) => !k.met);
    const termsMet = unmet.length === 0;
    return {
      rubricPointId: r.id,
      hasKeyTerms: true,
      termsMet,
      missingTerms: unmet.map((k) =>
        k.minOccurrences > 1 ? `${k.term} (${k.occurrences}/${k.minOccurrences})` : k.term
      ),
      requiredTerms,
      checkboxUnlocked: meetsMinWordCount && termsMet,
    };
  });

  const totalRubricPointsCount = question.rubric.length;
  const metRubricPointsCount = rubricPointStatuses.filter((p) => p.termsMet).length;
  const coverageFraction =
    totalRubricPointsCount > 0 ? metRubricPointsCount / totalRubricPointsCount : 0;
  const keyTermCoverageCap = Math.round(maxRubricPoints * coverageFraction);
  const wordCountCap = meetsMinWordCount
    ? maxRubricPoints
    : Math.floor(maxRubricPoints * WRITTEN_SHORT_ANSWER_CAP_RATIO);
  const effectiveScoreCap = Math.min(keyTermCoverageCap, wordCountCap);
  const allCheckboxesUnlocked = rubricPointStatuses.every((p) => p.checkboxUnlocked);

  return {
    wordCount,
    minWordCount,
    meetsMinWordCount,
    keyTermChecks,
    rubricPointStatuses,
    metRubricPointsCount,
    totalRubricPointsCount,
    keyTermCoverageCap,
    wordCountCap,
    effectiveScoreCap,
    allCheckboxesUnlocked,
  };
}

export function computeHintPenaltyForLevel(
  level: HintLevel | 0 | undefined,
  penalties: readonly [number, number, number] = [1, 1, 2]
): number {
  if (!level) return 0;
  let total = 0;
  if (level >= 1) total += penalties[0];
  if (level >= 2) total += penalties[1];
  if (level >= 3) total += penalties[2];
  return total;
}

export function evaluateCaseAttempt(
  caseData: FinalCaseDefinition,
  attempt: PersistedFinalAttempt,
  modeOverride?: CaseEngineMode
): FinalScoreReport {
  const mode: CaseEngineMode = modeOverride ?? caseData.mode ?? 'final';
  const weights = getScoreWeights(mode);

  // 1. Evidence — true positives minus false positive distractor penalty, zero floor
  const flaggedSet = new Set(attempt.flaggedExhibitIds);
  const keyExhibits = caseData.exhibits.filter((e) => e.isKeyEvidence);
  const distractorExhibits = caseData.exhibits.filter((e) => !e.isKeyEvidence);

  const truePositives = keyExhibits
    .filter((e) => flaggedSet.has(e.id))
    .map((e) => e.id);
  const missedKeyExhibits = keyExhibits
    .filter((e) => !flaggedSet.has(e.id))
    .map((e) => e.id);
  const falsePositives = distractorExhibits
    .filter((e) => flaggedSet.has(e.id))
    .map((e) => e.id);

  const validExhibitIds = new Set(caseData.exhibits.map((e) => e.id));
  const totalFlagged = Array.from(flaggedSet).filter((id) =>
    validExhibitIds.has(id)
  ).length;

  let evidenceScore = 0;
  if (keyExhibits.length > 0 && totalFlagged > 0) {
    const recall = truePositives.length / keyExhibits.length;
    const precision = truePositives.length / totalFlagged;
    evidenceScore = Math.max(
      0,
      Math.min(weights.evidence, Math.round(recall * precision * weights.evidence))
    );
  }

  const evidence: EvidenceBreakdown = {
    score: evidenceScore,
    maxScore: weights.evidence,
    totalKeyExhibits: keyExhibits.length,
    truePositives,
    missedKeyExhibits,
    falsePositives,
  };

  // 2. Calculations (20 pts) — tolerance checked, zero floor
  const calcItems: CalculationItemResult[] = caseData.calculations.map((q) => {
    const rawInput = attempt.calculationInputs[q.id] ?? '';
    const parsedValue = parseNumericInput(rawInput);
    const effectiveTolerance = getEffectiveTolerance(q);
    const isWithinTolerance =
      parsedValue !== null &&
      Math.abs(parsedValue - q.expectedValue) <= effectiveTolerance + 1e-9;
    const maxWeight = q.weight ?? 1;
    return {
      question: q,
      rawInput,
      parsedValue,
      effectiveTolerance,
      isWithinTolerance,
      earnedWeight: isWithinTolerance ? maxWeight : 0,
      maxWeight,
    };
  });

  const totalCalcWeight = calcItems.reduce((sum, item) => sum + item.maxWeight, 0);
  const earnedCalcWeight = calcItems.reduce((sum, item) => sum + item.earnedWeight, 0);
  const calculationScore =
    totalCalcWeight > 0
      ? Math.max(
          0,
          Math.min(
            weights.calculations,
            Math.round((earnedCalcWeight / totalCalcWeight) * weights.calculations)
          )
        )
      : 0;

  const calculations: CalculationBreakdown = {
    score: calculationScore,
    maxScore: weights.calculations,
    correctCount: calcItems.filter((i) => i.isWithinTolerance).length,
    totalCount: calcItems.length,
    items: calcItems,
  };

  // 3. Judgement (25 pts) — 4 shuffled options + mandatory supporting exhibit (when exhibits exist), zero floor
  const hasExhibits = caseData.exhibits.length > 0;
  const decisionItems: DecisionItemResult[] = caseData.decisions.map((q) => {
    const response = attempt.decisionResponses[q.id];
    const selectedOptionId = response?.selectedOptionId ?? null;
    const citedExhibitIds = response?.citedExhibitIds ?? [];
    const uniqueCitedIds = Array.from(new Set(citedExhibitIds));
    const optionCorrect = selectedOptionId === q.correctOptionId;
    const relevantSet = new Set(q.relevantExhibitIds);
    const relevantCitedCount = uniqueCitedIds.filter((id) =>
      relevantSet.has(id)
    ).length;
    const supportingExhibitValid =
      !hasExhibits || q.relevantExhibitIds.length === 0
        ? true
        : uniqueCitedIds.length > 0 &&
          relevantCitedCount === uniqueCitedIds.length;
    const maxWeight = q.weight ?? 1;

    let earnedWeight = 0;
    if (optionCorrect) {
      if (!hasExhibits || q.relevantExhibitIds.length === 0) {
        earnedWeight = maxWeight;
      } else if (uniqueCitedIds.length > 0 && relevantCitedCount > 0) {
        const citationRatio = Math.min(
          1,
          relevantCitedCount / uniqueCitedIds.length
        );
        earnedWeight = maxWeight * citationRatio;
      } else {
        earnedWeight = 0;
      }
    }

    return {
      question: q,
      selectedOptionId,
      citedExhibitIds,
      optionCorrect,
      supportingExhibitValid,
      earnedWeight,
      maxWeight,
    };
  });

  const totalDecisionWeight = decisionItems.reduce((sum, i) => sum + i.maxWeight, 0);
  const earnedDecisionWeight = decisionItems.reduce((sum, i) => sum + i.earnedWeight, 0);
  const judgementScore =
    totalDecisionWeight > 0
      ? Math.max(
          0,
          Math.min(
            weights.judgement,
            Math.round((earnedDecisionWeight / totalDecisionWeight) * weights.judgement)
          )
        )
      : 0;

  const judgement: JudgementBreakdown = {
    score: judgementScore,
    maxScore: weights.judgement,
    fullyCorrectCount: decisionItems.filter(
      (i) => i.optionCorrect && i.supportingExhibitValid
    ).length,
    totalCount: decisionItems.length,
    items: decisionItems,
  };

  // 4. Written Self-Assessment (30 final / 25 inter) — ticked rubric points scaled, zero floor
  const writtenItems: WrittenItemResult[] = caseData.writtenQuestions.map((q) => {
    const resp = attempt.writtenResponses[q.id];
    const answerText = resp?.answerText ?? '';
    const submitted = Boolean(resp?.submitted);
    const checkedSet = new Set(resp?.checkedRubricIds ?? []);
    const maxRubricPoints = q.rubric.reduce((sum, r) => sum + r.maxPoints, 0);
    const lock = evaluateWrittenQuestionLock(q, answerText);
    const rawRubricEarned = submitted
      ? q.rubric.reduce(
          (sum, r) => (checkedSet.has(r.id) ? sum + r.maxPoints : sum),
          0
        )
      : 0;
    const earnedRubricPoints = submitted
      ? Math.min(rawRubricEarned, lock.keyTermCoverageCap, lock.wordCountCap)
      : 0;
    const missingKeyTerms = lock.keyTermChecks
      .filter((k) => !k.met)
      .map((k) =>
        k.minOccurrences > 1 ? `${k.term} (${k.occurrences}/${k.minOccurrences})` : k.term
      );

    return {
      question: q,
      answerText,
      submitted,
      checkedRubricIds: Array.from(checkedSet),
      earnedRubricPoints,
      maxRubricPoints,
      keyTermChecks: lock.keyTermChecks,
      missingKeyTerms,
      wordCount: lock.wordCount,
      minWordCount: lock.minWordCount,
      meetsMinWordCount: lock.meetsMinWordCount,
      rawRubricEarned,
      keyTermCoverageCap: lock.keyTermCoverageCap,
      wordCountCap: lock.wordCountCap,
      rubricPointStatuses: lock.rubricPointStatuses,
    };
  });

  const totalRubricMax = writtenItems.reduce((sum, i) => sum + i.maxRubricPoints, 0);
  const totalRubricEarned = writtenItems.reduce(
    (sum, i) => sum + i.earnedRubricPoints,
    0
  );
  const writtenScore =
    totalRubricMax > 0
      ? Math.max(
          0,
          Math.min(
            weights.written,
            Math.round((totalRubricEarned / totalRubricMax) * weights.written)
          )
        )
      : 0;

  const written: WrittenBreakdown = {
    score: writtenScore,
    maxScore: weights.written,
    items: writtenItems,
  };

  // 5. Optional Inter Support Deductions (Concept Refresher + 3-level Hints)
  const refresherOpened = Boolean(attempt.conceptRefresherOpened);
  const refresherPenalty = caseData.interSupport?.conceptRefresher?.penaltyPoints ?? 3;
  const refresherPoints = refresherOpened ? Math.max(0, refresherPenalty) : 0;

  const hintPenalties = caseData.interSupport?.hintLevelPenalties ?? [1, 1, 2];
  let hintsUnlockedCount = 0;
  let hintsPoints = 0;
  for (const level of Object.values(attempt.unlockedHintLevels ?? {})) {
    if (level === 1 || level === 2 || level === 3) {
      hintsUnlockedCount += level;
      hintsPoints += computeHintPenaltyForLevel(level, hintPenalties);
    }
  }

  const totalDeduction = refresherPoints + hintsPoints;
  const rawScore = evidenceScore + calculationScore + judgementScore + writtenScore;
  const totalScore = Math.max(0, Math.min(weights.total, rawScore - totalDeduction));
  const hasCalculations = caseData.calculations.length > 0;
  const calcGatePassed = !hasCalculations
    ? true
    : caseData.minCalcScore !== undefined
      ? calculationScore >= caseData.minCalcScore
      : calculationScore > 0;
  const judgementGatePassed = caseData.decisions.length === 0 || judgementScore > 0;
  const passed = totalScore >= weights.passMark && calcGatePassed && judgementGatePassed;

  return {
    mode,
    evidence,
    calculations,
    judgement,
    written,
    rawScore,
    deductions: {
      refresherOpened,
      refresherPoints,
      hintsUnlockedCount,
      hintsPoints,
      totalDeduction,
    },
    totalScore,
    maxScore: weights.total,
    calcGatePassed,
    passed,
  };
}
