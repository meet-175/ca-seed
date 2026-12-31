import { describe, it, expect } from 'vitest';
import { evaluateCaseAttempt } from '../src/components/final-engine/scoring';
import { createFreshAttempt } from '../src/components/final-engine/storage';
import { BANK_REGULATORY_GAUNTLET_CASE } from '../src/data/final/bank-regulatory-gauntlet';

describe('Precision-weighted evidence flagging credit', () => {
  const c = BANK_REGULATORY_GAUNTLET_CASE;
  const keyIds = c.exhibits.filter((e) => e.isKeyEvidence).map((e) => e.id);
  const distractorIds = c.exhibits.filter((e) => !e.isKeyEvidence).map((e) => e.id);
  const allIds = c.exhibits.map((e) => e.id);

  it('scores 0 when nothing is flagged', () => {
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = [];
    expect(evaluateCaseAttempt(c, a).evidence.score).toBe(0);
  });

  it('awards full credit when only all key exhibits are flagged', () => {
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = keyIds;
    const r = evaluateCaseAttempt(c, a);
    expect(r.evidence.score).toBe(r.evidence.maxScore);
  });

  it('reduces credit by precision (key/total) when flagging all exhibits', () => {
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = allIds;
    const r = evaluateCaseAttempt(c, a);
    const expected = Math.round((keyIds.length / allIds.length) * r.evidence.maxScore);
    expect(r.evidence.score).toBe(expected);
    expect(r.evidence.score).toBeLessThan(r.evidence.maxScore);
  });

  it('scores 0 when only distractors are flagged', () => {
    const a = createFreshAttempt(c);
    a.flaggedExhibitIds = distractorIds;
    expect(evaluateCaseAttempt(c, a).evidence.score).toBe(0);
  });
});
