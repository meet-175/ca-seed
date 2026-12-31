import { describe, it, expect } from 'vitest';
import { evaluateCaseAttempt } from '../src/components/final-engine/scoring';
import { createFreshAttempt } from '../src/components/final-engine/storage';
import { BANK_REGULATORY_GAUNTLET_CASE } from '../src/data/final/bank-regulatory-gauntlet';

describe('Calculation pass gate', () => {
  const c = BANK_REGULATORY_GAUNTLET_CASE;
  const keyIds = c.exhibits.filter((e) => e.isKeyEvidence).map((e) => e.id);

  function fillAllExceptCalcs(caseObj: typeof c) {
    const a = createFreshAttempt(caseObj);
    a.flaggedExhibitIds = keyIds;
    for (const d of caseObj.decisions) {
      a.decisionResponses[d.id] = {
        selectedOptionId: d.correctOptionId,
        citedExhibitIds: d.relevantExhibitIds.slice(0, 1),
      };
    }
    for (const q of caseObj.writtenQuestions) {
      a.writtenResponses[q.id] = {
        answerText: q.modelAnswer.join(' '),
        submitted: true,
        checkedRubricIds: q.rubric.map((r) => r.id),
        selfAssessmentConfirmed: true,
      };
    }
    return a;
  }

  it('blocks passing when calculations.length > 0 and calculations.score === 0 even if total >= 50', () => {
    const a = fillAllExceptCalcs(c);
    const r = evaluateCaseAttempt(c, a);
    expect(r.calculations.score).toBe(0);
    expect(r.totalScore).toBeGreaterThanOrEqual(50);
    expect(r.calcGatePassed).toBe(false);
    expect(r.passed).toBe(false);
  });

  it('enforces optional per-case minCalcScore threshold when provided', () => {
    const withMin = { ...c, minCalcScore: 10 };
    const aZero = fillAllExceptCalcs(withMin);
    expect(evaluateCaseAttempt(withMin, aZero).calcGatePassed).toBe(false);

    const aFull = fillAllExceptCalcs(withMin);
    for (const q of withMin.calculations) aFull.calculationInputs[q.id] = String(q.expectedValue);
    const rFull = evaluateCaseAttempt(withMin, aFull);
    expect(rFull.calcGatePassed).toBe(true);
    expect(rFull.passed).toBe(true);
  });

  it('allows passing with calcScore === 0 when case has zero calculations', () => {
    const noCalcCase = { ...c, calculations: [] };
    const a = fillAllExceptCalcs(noCalcCase);
    const r = evaluateCaseAttempt(noCalcCase, a);
    expect(r.calculations.score).toBe(0);
    expect(r.calcGatePassed).toBe(true);
    expect(r.passed).toBe(true);
  });
});
