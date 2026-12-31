import { beforeEach, describe, expect, it } from 'vitest';
import {
  checkKeyTerms,
  computeHintPenaltyForLevel,
  countTermOccurrences,
  countWords,
  evaluateCaseAttempt,
  evaluateWrittenQuestionLock,
  getEffectiveTolerance,
  getScoreWeights,
  parseNumericInput,
  SCORE_WEIGHTS,
  WRITTEN_SHORT_ANSWER_CAP_RATIO,
} from '../../src/components/final-engine/scoring';
import {
  buildShuffledOptionOrderMap,
  clearSavedAttempt,
  createFreshAttempt,
  formatElapsedTime,
  getCaseStorageKey,
  loadSavedAttempt,
  readLocalStorageJson,
  removeLocalStorageKey,
  saveAttempt,
  shuffleIds,
  writeLocalStorageJson,
} from '../../src/components/final-engine/storage';
import type { FinalCaseDefinition } from '../../src/data/final/types';

function makeBaseCase(overrides: Partial<FinalCaseDefinition> = {}): FinalCaseDefinition {
  return {
    id: 'test-case-1',
    code: 'TEST-01',
    title: 'Test Audit Case',
    subtitle: 'Unit test fixture',
    standard: 'SA 500',
    mode: 'final',
    difficulty: 'Intermediate',
    estimatedMinutes: 30,
    passMark: 50,
    briefing: {
      clientName: 'Alpha Ltd',
      industry: 'Manufacturing',
      period: 'FY 2024-25',
      role: 'Audit Senior',
      scenario: 'Test scenario',
      objectives: ['Verify evidence'],
    },
    exhibits: [
      { id: 'ex-k1', label: 'Key 1', title: 'Key Exhibit 1', type: 'memo', content: 'k1', isKeyEvidence: true },
      { id: 'ex-k2', label: 'Key 2', title: 'Key Exhibit 2', type: 'memo', content: 'k2', isKeyEvidence: true },
      { id: 'ex-d1', label: 'Dist 1', title: 'Distractor 1', type: 'memo', content: 'd1', isKeyEvidence: false },
      { id: 'ex-d2', label: 'Dist 2', title: 'Distractor 2', type: 'memo', content: 'd2', isKeyEvidence: false },
    ],
    calculations: [
      {
        id: 'calc-1',
        prompt: 'Compute misstatement',
        unit: 'lakhs',
        expectedValue: 100,
        tolerance: 2,
        tolerancePercent: 5,
        weight: 1,
        explanation: '5% tolerance => 5',
      },
      {
        id: 'calc-2',
        prompt: 'Compute ratio',
        unit: '%',
        expectedValue: 20,
        tolerance: 0.5,
        weight: 1,
        explanation: 'Absolute tolerance 0.5',
      },
    ],
    decisions: [
      {
        id: 'dec-1',
        prompt: 'Select opinion',
        options: [
          { id: 'o1', label: 'Qualified opinion' },
          { id: 'o2', label: 'Unmodified opinion' },
          { id: 'o3', label: 'Adverse opinion' },
          { id: 'o4', label: 'Disclaimer' },
        ],
        correctOptionId: 'o1',
        relevantExhibitIds: ['ex-k1', 'ex-k2'],
        weight: 2,
        explanation: 'Qualified due to isolated issue',
      },
    ],
    writtenQuestions: [
      {
        id: 'wq-1',
        prompt: 'Draft audit note',
        minWordCount: 10,
        keyTerms: [
          { term: 'materiality', aliases: ['material misstatement'], rubricPointId: 'r1', minOccurrences: 1 },
          { term: 'SA 500', rubricPointId: 'r2', minOccurrences: 2 },
        ],
        rubric: [
          { id: 'r1', label: 'Discuss materiality', maxPoints: 5 },
          { id: 'r2', label: 'Cite SA 500 twice', maxPoints: 5 },
        ],
        modelAnswer: 'Sample answer',
      },
    ],
    ...overrides,
  } as FinalCaseDefinition;
}

describe('final-engine scoring helpers', () => {
  it('returns correct score weights for final and inter modes', () => {
    expect(getScoreWeights('final')).toEqual(SCORE_WEIGHTS);
    expect(getScoreWeights('inter')).toMatchObject({
      evidence: 30,
      calculations: 20,
      judgement: 25,
      written: 25,
      passMark: 50,
    });
  });

  it('parses numeric inputs with currency, commas, percentages, and invalid strings', () => {
    expect(parseNumericInput(undefined)).toBeNull();
    expect(parseNumericInput('')).toBeNull();
    expect(parseNumericInput('   ')).toBeNull();
    expect(parseNumericInput('₹ 1,250.50 %')).toBeCloseTo(1250.5);
    expect(parseNumericInput('not-a-number')).toBeNull();
  });

  it('uses max of absolute and percentage tolerance', () => {
    const c = makeBaseCase();
    expect(getEffectiveTolerance(c.calculations[0])).toBe(5);
    expect(getEffectiveTolerance(c.calculations[1])).toBe(0.5);
  });

  it('counts words and key term occurrences including aliases and regex characters', () => {
    expect(countWords('   ')).toBe(0);
    expect(countWords('one  two\nthree')).toBe(3);
    expect(countTermOccurrences('  ', { term: 'SA 500' })).toBe(0);
    expect(
      countTermOccurrences('The material misstatement affects materiality.', {
        term: 'materiality',
        aliases: ['material misstatement'],
      })
    ).toBe(2);
    expect(countTermOccurrences('Check (a+b) literal', { term: '(a+b)' })).toBe(1);
    expect(countTermOccurrences('anything', { term: '   ' })).toBe(0);
  });

  it('checks key terms with minOccurrences enforcement', () => {
    const res = checkKeyTerms('SA 500 applies once', [
      { term: 'SA 500', minOccurrences: 2, rubricPointId: 'r2' },
    ]);
    expect(res[0]).toMatchObject({ found: true, occurrences: 1, minOccurrences: 2, met: false });
  });

  it('computes hint penalty cumulatively across levels 0-3', () => {
    expect(computeHintPenaltyForLevel(0)).toBe(0);
    expect(computeHintPenaltyForLevel(undefined)).toBe(0);
    expect(computeHintPenaltyForLevel(1, [2, 3, 4])).toBe(2);
    expect(computeHintPenaltyForLevel(2, [2, 3, 4])).toBe(5);
    expect(computeHintPenaltyForLevel(3, [2, 3, 4])).toBe(9);
  });
});

describe('written question locking branches', () => {
  it('caps score when answer is below minWordCount', () => {
    const q = makeBaseCase().writtenQuestions[0];
    const lock = evaluateWrittenQuestionLock(q, 'materiality SA 500 SA 500');
    expect(lock.meetsMinWordCount).toBe(false);
    expect(lock.wordCountCap).toBe(Math.floor(10 * WRITTEN_SHORT_ANSWER_CAP_RATIO));
    expect(lock.allCheckboxesUnlocked).toBe(false);
    expect(lock.effectiveScoreCap).toBe(lock.wordCountCap);
  });

  it('caps score by keyTerm coverage when some rubric terms are missing', () => {
    const q = makeBaseCase().writtenQuestions[0];
    const text = 'We assessed materiality carefully with full audit documentation across several working papers today.';
    const lock = evaluateWrittenQuestionLock(q, text);
    expect(lock.meetsMinWordCount).toBe(true);
    expect(lock.metRubricPointsCount).toBe(1);
    expect(lock.keyTermCoverageCap).toBe(5);
    expect(lock.rubricPointStatuses[0].checkboxUnlocked).toBe(true);
    expect(lock.rubricPointStatuses[1].checkboxUnlocked).toBe(false);
    expect(lock.rubricPointStatuses[1].missingTerms).toEqual(['SA 500 (0/2)']);
  });

  it('supports implicit round-robin linking when no rubricPointId is provided', () => {
    const base = makeBaseCase().writtenQuestions[0];
    const q = {
      ...base,
      keyTerms: [{ term: 'alpha' }, { term: 'beta' }],
    };
    const lock = evaluateWrittenQuestionLock(q, 'alpha alpha beta one two three four five six seven eight nine ten');
    expect(lock.allCheckboxesUnlocked).toBe(true);
  });

  it('unlocks rubric point with no linked key terms once minWordCount is satisfied', () => {
    const base = makeBaseCase().writtenQuestions[0];
    const q = {
      ...base,
      keyTerms: [{ term: 'materiality', rubricPointId: 'r1' }],
    };
    const lock = evaluateWrittenQuestionLock(q, 'materiality one two three four five six seven eight nine ten');
    expect(lock.rubricPointStatuses[1]).toMatchObject({ hasKeyTerms: false, termsMet: true, checkboxUnlocked: true });
  });
});

describe('evaluateCaseAttempt scoring branches', () => {
  it('scores a perfect attempt 100/100 and passes', () => {
    const c = makeBaseCase();
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = ['ex-k1', 'ex-k2'];
    a.calculationInputs = { 'calc-1': '104', 'calc-2': '20.4' };
    a.decisionResponses = { 'dec-1': { selectedOptionId: 'o1', citedExhibitIds: ['ex-k1'] } };
    a.writtenResponses = {
      'wq-1': {
        answerText: 'Materiality reviewed under SA 500 and documented again under SA 500 for this engagement.',
        submitted: true,
        checkedRubricIds: ['r1', 'r2'],
        selfAssessmentConfirmed: true,
      },
    };
    const r = evaluateCaseAttempt(c, a);
    expect(r.evidence.score).toBe(25);
    expect(r.calculations.score).toBe(20);
    expect(r.judgement.score).toBe(25);
    expect(r.written.score).toBe(30);
    expect(r.totalScore).toBe(100);
    expect(r.calcGatePassed).toBe(true);
    expect(r.passed).toBe(true);
  });

  it('scores 0 evidence when nothing flagged and penalizes precision when flagging all exhibits', () => {
    const c = makeBaseCase();
    const empty = createFreshAttempt(c);
    expect(evaluateCaseAttempt(c, empty).evidence.score).toBe(0);

    const allFlagged = createFreshAttempt(c);
    allFlagged.flaggedExhibitIds = ['ex-k1', 'ex-k2', 'ex-d1', 'ex-d2', 'unknown-id'];
    const r = evaluateCaseAttempt(c, allFlagged);
    // recall = 2/2 = 1, precision = 2/4 = 0.5 => round(0.5 * 25) = 13
    expect(r.evidence.score).toBe(13);
    expect(r.evidence.falsePositives).toEqual(['ex-d1', 'ex-d2']);
  });

  it('fails calcGate when calculations exist and score is 0 or below minCalcScore', () => {
    const c = makeBaseCase();
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = ['ex-k1', 'ex-k2'];
    a.decisionResponses = { 'dec-1': { selectedOptionId: 'o1', citedExhibitIds: ['ex-k1'] } };
    a.writtenResponses = {
      'wq-1': {
        answerText: 'Materiality reviewed under SA 500 and documented again under SA 500 for this engagement.',
        submitted: true,
        checkedRubricIds: ['r1', 'r2'],
        selfAssessmentConfirmed: true,
      },
    };
    const rZero = evaluateCaseAttempt(c, a);
    expect(rZero.totalScore).toBe(80);
    expect(rZero.calcGatePassed).toBe(false);
    expect(rZero.passed).toBe(false);

    const cMin = makeBaseCase({ minCalcScore: 15 });
    a.calculationInputs = { 'calc-1': '100', 'calc-2': '999' }; // 10/20
    const rMin = evaluateCaseAttempt(cMin, a);
    expect(rMin.calculations.score).toBe(10);
    expect(rMin.calcGatePassed).toBe(false);
    expect(rMin.passed).toBe(false);
  });

  it('passes calcGate when a case has zero calculation questions', () => {
    const c = makeBaseCase({ calculations: [] });
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = ['ex-k1', 'ex-k2'];
    a.decisionResponses = { 'dec-1': { selectedOptionId: 'o1', citedExhibitIds: ['ex-k1'] } };
    a.writtenResponses = {
      'wq-1': {
        answerText: 'Materiality reviewed under SA 500 and documented again under SA 500 for this engagement.',
        submitted: true,
        checkedRubricIds: ['r1', 'r2'],
        selfAssessmentConfirmed: true,
      },
    };
    const r = evaluateCaseAttempt(c, a);
    expect(r.calcGatePassed).toBe(true);
    expect(r.passed).toBe(true);
  });

  it('handles decision partial citations, wrong citations, zero judgement gate, and no-exhibit decisions', () => {
    const c = makeBaseCase();
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = ['ex-k1', 'ex-k2'];
    a.calculationInputs = { 'calc-1': '100', 'calc-2': '20' };
    a.writtenResponses = {
      'wq-1': {
        answerText: 'Materiality reviewed under SA 500 and documented again under SA 500 for this engagement.',
        submitted: true,
        checkedRubricIds: ['r1', 'r2'],
        selfAssessmentConfirmed: true,
      },
    };

    // Wrong citation => 0 judgement => judgementGate fails even with 75 raw pts
    a.decisionResponses = { 'dec-1': { selectedOptionId: 'o1', citedExhibitIds: ['ex-d1'] } };
    const rWrong = evaluateCaseAttempt(c, a);
    expect(rWrong.judgement.score).toBe(0);
    expect(rWrong.totalScore).toBe(75);
    expect(rWrong.passed).toBe(false);

    // Mixed relevant + irrelevant => 50% credit
    a.decisionResponses = { 'dec-1': { selectedOptionId: 'o1', citedExhibitIds: ['ex-k1', 'ex-d1'] } };
    const rPartial = evaluateCaseAttempt(c, a);
    expect(rPartial.judgement.score).toBe(13);
    expect(rPartial.passed).toBe(true);

    // No citations => 0 credit
    a.decisionResponses = { 'dec-1': { selectedOptionId: 'o1', citedExhibitIds: [] } };
    expect(evaluateCaseAttempt(c, a).judgement.score).toBe(0);

    // Case with no exhibits grants full decision weight if option correct
    const cNoEx = makeBaseCase({ exhibits: [], decisions: [{ ...makeBaseCase().decisions[0], relevantExhibitIds: [] }] });
    a.decisionResponses = { 'dec-1': { selectedOptionId: 'o1', citedExhibitIds: [] } };
    expect(evaluateCaseAttempt(cNoEx, a).judgement.score).toBe(25);
  });

  it('scores unsubmitted written responses as 0 and applies inter support deductions with zero floor', () => {
    const c = makeBaseCase({
      mode: 'inter',
      interSupport: {
        conceptRefresher: { title: 'Refresher', summary: 's', keyPoints: [], penaltyPoints: 4 },
        hintLevelPenalties: [2, 2, 3],
      },
    });
    const a = createFreshAttempt(c);
    a.conceptRefresherOpened = true;
    a.unlockedHintLevels = { 'dec-1': 3, 'calc-1': 1 };
    const r = evaluateCaseAttempt(c, a, 'inter');
    expect(r.mode).toBe('inter');
    expect(r.written.score).toBe(0);
    expect(r.deductions).toMatchObject({
      refresherOpened: true,
      refresherPoints: 4,
      hintsUnlockedCount: 4,
      hintsPoints: 9,
      totalDeduction: 13,
    });
    expect(r.totalScore).toBe(0);
  });
});

describe('final-engine storage helpers', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('round-trips JSON helpers, key formatting, shuffle, and elapsed time', () => {
    expect(getCaseStorageKey('c1', 'final')).toBe('ca_final_engine_v1_c1');
    expect(getCaseStorageKey('c1', 'inter')).toBe('ca_inter_engine_v1_c1');
    expect(writeLocalStorageJson('k1', { ok: true })).toBe(true);
    expect(readLocalStorageJson('k1', { ok: false })).toEqual({ value: { ok: true }, available: true });
    expect(readLocalStorageJson('missing', { ok: false })).toEqual({ value: { ok: false }, available: true });
    expect(removeLocalStorageKey('k1')).toBe(true);

    const ids = ['a', 'b', 'c', 'd'];
    const shuffled = shuffleIds(ids);
    expect(shuffled.sort()).toEqual(ids);
    expect(buildShuffledOptionOrderMap(makeBaseCase())['dec-1']).toHaveLength(4);
    expect(formatElapsedTime(65)).toBe('01:05');
    expect(formatElapsedTime(3661)).toBe('01:01:01');
  });

  it('saves, loads, hydrates, detects progress, and clears attempts', () => {
    const c = makeBaseCase();
    expect(loadSavedAttempt(c).resumed).toBe(false);

    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = ['ex-k1', 'bogus-ex'];
    a.elapsedSeconds = 120;
    a.unlockedHintLevels = { 'calc-1': 2 };
    expect(saveAttempt(a, 'final')).toBe(true);

    const loaded = loadSavedAttempt(c, 'final');
    expect(loaded.resumed).toBe(true);
    expect(loaded.attempt.flaggedExhibitIds).toEqual(['ex-k1']);
    expect(loaded.attempt.unlockedHintLevels).toEqual({ 'calc-1': 2 });

    expect(clearSavedAttempt(c.id, 'final')).toBe(true);
    expect(loadSavedAttempt(c, 'final').resumed).toBe(false);
  });

  it('handles corrupt JSON and mismatched caseId safely', () => {
    const c = makeBaseCase();
    window.localStorage.setItem(getCaseStorageKey(c.id, 'final'), '{bad json');
    expect(loadSavedAttempt(c, 'final').storageAvailable).toBe(false);

    window.localStorage.setItem(getCaseStorageKey(c.id, 'final'), JSON.stringify({ caseId: 'other' }));
    expect(loadSavedAttempt(c, 'final').resumed).toBe(false);
  });
});
