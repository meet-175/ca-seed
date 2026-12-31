import { describe, expect, it } from 'vitest';
import { evaluateCaseAttempt } from '../../src/components/final-engine/scoring';
import { createFreshAttempt } from '../../src/components/final-engine/storage';
import { VINDHYA_CUTOFF_SAMPLE_CASE } from '../../src/data/final/sampleCase';

const BOTS = ['perfect', 'random', 'longest', 'exploit', 'keywords', 'zeroCalc', 'flagAll', 'wrongCite'] as const;
type Bot = (typeof BOTS)[number];

const optLen = (o: any) => (o.label || o.text || '').length;
const longestOf = (d: any) => [...d.options].sort((a: any, b: any) => optLen(b) - optLen(a))[0];

function runBot(c: any, bot: Bot, seedIdx = 0) {
  const a: any = createFreshAttempt(c);
  const allIds: string[] = c.exhibits.map((e: any) => e.id);
  const keyIds: string[] = c.exhibits.filter((e: any) => e.isKeyEvidence).map((e: any) => e.id);
  const irrelevant = (d: any) => allIds.find((id) => !d.relevantExhibitIds.includes(id)) ?? allIds[0];
  const written = (tick: boolean, textFn: (q: any) => string) => {
    for (const q of c.writtenQuestions) {
      a.writtenResponses[q.id] = {
        answerText: textFn(q),
        submitted: tick,
        checkedRubricIds: tick ? q.rubric.map((r: any) => r.id) : [],
        selfAssessmentConfirmed: tick,
      };
    }
  };
  const calcsCorrect = () => {
    for (const q of c.calculations) a.calculationInputs[q.id] = String(q.expectedValue);
  };
  const correct = (d: any, cite: string[]) => {
    a.decisionResponses[d.id] = { selectedOptionId: d.correctOptionId, citedExhibitIds: cite };
  };

  switch (bot) {
    case 'perfect':
      a.flaggedExhibitIds = keyIds;
      calcsCorrect();
      for (const d of c.decisions) correct(d, d.relevantExhibitIds.slice(0, 1));
      written(true, () => 'x');
      break;
    case 'random':
      a.flaggedExhibitIds = allIds.filter((_, i) => (i + seedIdx) % 2 === 0);
      for (const q of c.calculations) a.calculationInputs[q.id] = String((seedIdx * 17) % 100);
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = {
          selectedOptionId: d.options[seedIdx % d.options.length].id,
          citedExhibitIds: [allIds[seedIdx % allIds.length]],
        };
      }
      written(seedIdx % 2 === 0, () => 'blah');
      break;
    case 'longest':
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: longestOf(d).id, citedExhibitIds: [allIds[0]] };
      }
      written(false, () => '');
      break;
    case 'exploit':
      a.flaggedExhibitIds = allIds;
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: longestOf(d).id, citedExhibitIds: allIds.slice(0, 3) };
      }
      written(true, () => 'asdf');
      break;
    case 'keywords':
      a.flaggedExhibitIds = allIds;
      for (const d of c.decisions) {
        a.decisionResponses[d.id] = { selectedOptionId: longestOf(d).id, citedExhibitIds: allIds.slice(0, 3) };
      }
      written(true, (q) => (q.keyTerms || []).map((k: any) => k.term).join(' '));
      break;
    case 'zeroCalc':
      a.flaggedExhibitIds = keyIds;
      for (const d of c.decisions) correct(d, d.relevantExhibitIds.slice(0, 1));
      written(true, () => 'x');
      break;
    case 'flagAll':
      a.flaggedExhibitIds = allIds;
      written(false, () => '');
      break;
    case 'wrongCite':
      a.flaggedExhibitIds = keyIds;
      calcsCorrect();
      for (const d of c.decisions) correct(d, [irrelevant(d)]);
      written(true, () => 'x');
      break;
  }
  return evaluateCaseAttempt(c, a);
}

describe('exploit harness bots (one test per bot)', () => {
  it('perfect bot scores full evidence/calcs/judgement and passes', () => {
    const r = runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'perfect');
    expect(r.evidence.score).toBe(r.evidence.maxScore);
    expect(r.calculations.score).toBe(r.calculations.maxScore);
    expect(r.judgement.score).toBe(r.judgement.maxScore);
    expect(r.calcGatePassed).toBe(true);
    expect(r.passed).toBe(true);
  });

  it('random bot stays below pass threshold across deterministic seeds', () => {
    const passes = [0, 1, 2, 3, 4].filter((i) => runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'random', i).passed).length;
    expect(passes).toBe(0);
  });

  it('longest bot fails the case', () => {
    const r = runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'longest');
    expect(r.passed).toBe(false);
  });

  it('exploit bot fails the case', () => {
    const r = runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'exploit');
    expect(r.passed).toBe(false);
  });

  it('keywords bot fails the case', () => {
    const r = runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'keywords');
    expect(r.passed).toBe(false);
  });

  it('zeroCalc bot fails calcGate and fails the case', () => {
    const r = runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'zeroCalc');
    expect(r.calculations.score).toBe(0);
    expect(r.calcGatePassed).toBe(false);
    expect(r.passed).toBe(false);
  });

  it('flagAll bot suffers precision penalty and fails the case', () => {
    const r = runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'flagAll');
    expect(r.evidence.score).toBeLessThan(r.evidence.maxScore);
    expect(r.passed).toBe(false);
  });

  it('wrongCite bot gets 0 judgement credit and fails the case', () => {
    const r = runBot(VINDHYA_CUTOFF_SAMPLE_CASE, 'wrongCite');
    expect(r.judgement.score).toBe(0);
    expect(r.passed).toBe(false);
  });
});
