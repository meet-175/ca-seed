import { describe, it, expect } from 'vitest';
import {
  evaluateCaseAttempt,
  evaluateWrittenQuestionLock,
  getScoreWeights,
} from '../src/components/final-engine/scoring';
import { createFreshAttempt } from '../src/components/final-engine/storage';
import { BANK_REGULATORY_GAUNTLET_CASE } from '../src/data/final/bank-regulatory-gauntlet';
import type { FinalCaseDefinition } from '../src/data/final/types';

function padWords(base: string, targetWords: number): string {
  const filler = 'audit evidence management review documentation verification compliance assessment control testing balance'.split(' ');
  const out = base.trim().split(/\s+/).filter(Boolean);
  let i = 0;
  while (out.length < targetWords) {
    out.push(filler[i % filler.length]);
    i++;
  }
  return out.join(' ');
}

function makeAttemptWithWritten(c: FinalCaseDefinition, answerText: string, tickAll = true) {
  const a = createFreshAttempt(c);
  for (const q of c.writtenQuestions) {
    a.writtenResponses[q.id] = {
      answerText,
      submitted: true,
      checkedRubricIds: tickAll ? q.rubric.map((r) => r.id) : [],
      selfAssessmentConfirmed: true,
    };
  }
  return a;
}

describe('Written scoring anti-exploit gates', () => {
  const c = BANK_REGULATORY_GAUNTLET_CASE;
  const q = c.writtenQuestions[0];
  const weights = getScoreWeights(c.mode ?? 'final');

  it('caps "asdf" + all rubric boxes ticked to 0 (<= 25% of rubric max)', () => {
    const attempt = makeAttemptWithWritten(c, 'asdf', true);
    const report = evaluateCaseAttempt(c, attempt);
    const item = report.written.items[0];
    expect(item.meetsMinWordCount).toBe(false);
    expect(item.keyTermCoverageCap).toBe(0);
    expect(item.earnedRubricPoints).toBe(0);
    expect(report.written.score).toBe(0);
    expect(report.written.score).toBeLessThanOrEqual(weights.written * 0.25);
    expect(item.rubricPointStatuses.every((p) => !p.checkboxUnlocked)).toBe(true);
  });

  it('penalizes bare keyword list so it fails written component (<50%) without dropping to 0', () => {
    const keywordList = q.keyTerms.map((k) => k.term).join(' ');
    const attempt = makeAttemptWithWritten(c, keywordList, true);
    const report = evaluateCaseAttempt(c, attempt);
    const item = report.written.items[0];
    expect(item.meetsMinWordCount).toBe(false);
    expect(report.written.score).toBeGreaterThan(0);
    expect(report.written.score).toBeLessThan(weights.written * 0.5);
    expect(item.rubricPointStatuses.every((p) => !p.checkboxUnlocked)).toBe(true);
  });

  it('awards full rubric marks for a real model answer meeting minWordCount and all key terms', () => {
    const realAnswer = q.modelAnswer.join(' ');
    const attempt = makeAttemptWithWritten(c, realAnswer, true);
    const report = evaluateCaseAttempt(c, attempt);
    const item = report.written.items[0];
    expect(item.meetsMinWordCount).toBe(true);
    expect(item.keyTermCoverageCap).toBe(item.maxRubricPoints);
    expect(item.earnedRubricPoints).toBe(item.maxRubricPoints);
    expect(report.written.score).toBe(weights.written);
    expect(item.rubricPointStatuses.every((p) => p.checkboxUnlocked)).toBe(true);
  });

  it('caps score proportionally when prose meets minWordCount but only partial key terms are covered', () => {
    const firstRubricId = q.rubric[0].id;
    const secondRubricId = q.rubric[1].id;
    const includedTerms = q.keyTerms
      .filter((k) => k.rubricPointId === firstRubricId || k.rubricPointId === secondRubricId)
      .map((k) => k.term)
      .join(' ');
    const partialProse = padWords(includedTerms, (q.minWordCount ?? 60) + 15);
    const attempt = makeAttemptWithWritten(c, partialProse, true);
    const report = evaluateCaseAttempt(c, attempt);
    const item = report.written.items[0];
    const metCount = item.rubricPointStatuses.filter((p) => p.termsMet).length;
    const expectedCap = Math.round(item.maxRubricPoints * (metCount / q.rubric.length));
    expect(item.meetsMinWordCount).toBe(true);
    expect(metCount).toBeGreaterThanOrEqual(2);
    expect(metCount).toBeLessThan(q.rubric.length);
    expect(item.keyTermCoverageCap).toBe(expectedCap);
    expect(item.earnedRubricPoints).toBe(expectedCap);
    expect(item.rubricPointStatuses.some((p) => p.checkboxUnlocked)).toBe(true);
    expect(item.rubricPointStatuses.some((p) => !p.checkboxUnlocked)).toBe(true);
  });

  it('keeps rubric points with zero linked keyTerms checkbox-only (backward-compat) and enforces minOccurrences', () => {
    const syntheticQ = {
      ...q,
      minWordCount: 10,
      keyTerms: [
        { term: 'materiality', rubricPointId: q.rubric[0].id, minOccurrences: 2 },
      ],
    };
    const oneHit = evaluateWrittenQuestionLock(
      syntheticQ,
      padWords('materiality only appears once here', 15)
    );
    expect(oneHit.rubricPointStatuses[0].termsMet).toBe(false);
    expect(oneHit.rubricPointStatuses[0].checkboxUnlocked).toBe(false);
    expect(oneHit.rubricPointStatuses[1].hasKeyTerms).toBe(false);
    expect(oneHit.rubricPointStatuses[1].termsMet).toBe(true);
    expect(oneHit.rubricPointStatuses[1].checkboxUnlocked).toBe(true);

    const twoHits = evaluateWrittenQuestionLock(
      syntheticQ,
      padWords('materiality check confirms materiality threshold applied', 15)
    );
    expect(twoHits.rubricPointStatuses[0].termsMet).toBe(true);
    expect(twoHits.rubricPointStatuses[0].checkboxUnlocked).toBe(true);
  });
});
