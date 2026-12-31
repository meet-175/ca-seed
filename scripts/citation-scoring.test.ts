import { describe, it, expect } from 'vitest';
import { evaluateCaseAttempt } from '../src/components/final-engine/scoring';
import { createFreshAttempt } from '../src/components/final-engine/storage';
import { BANK_REGULATORY_GAUNTLET_CASE } from '../src/data/final/bank-regulatory-gauntlet';

describe('Exhibit citation scoring (anti-wrongCite)', () => {
  const c = BANK_REGULATORY_GAUNTLET_CASE;
  const allIds = c.exhibits.map((e) => e.id);
  const firstIrrelevant = (d: (typeof c.decisions)[number]) =>
    allIds.find((id) => !d.relevantExhibitIds.includes(id))!;

  it('awards full judgement credit when all cited exhibits are relevant', () => {
    const a = createFreshAttempt(c);
    for (const d of c.decisions) {
      a.decisionResponses[d.id] = {
        selectedOptionId: d.correctOptionId,
        citedExhibitIds: d.relevantExhibitIds.slice(0, 1),
      };
    }
    const r = evaluateCaseAttempt(c, a);
    expect(r.judgement.score).toBe(r.judgement.maxScore);
    expect(r.judgement.items.every((i) => i.supportingExhibitValid)).toBe(true);
  });

  it('scales credit by relevant/total ratio when irrelevant exhibits are mixed in', () => {
    const a = createFreshAttempt(c);
    for (const d of c.decisions) {
      a.decisionResponses[d.id] = {
        selectedOptionId: d.correctOptionId,
        citedExhibitIds: [d.relevantExhibitIds[0], firstIrrelevant(d)],
      };
    }
    const r = evaluateCaseAttempt(c, a);
    expect(r.judgement.items.every((i) => !i.supportingExhibitValid)).toBe(true);
    expect(r.judgement.score).toBe(Math.round(r.judgement.maxScore * 0.5));
  });

  it('deduplicates repeated exhibit IDs so spam cannot inflate the ratio', () => {
    const a = createFreshAttempt(c);
    for (const d of c.decisions) {
      const rel = d.relevantExhibitIds[0];
      a.decisionResponses[d.id] = {
        selectedOptionId: d.correctOptionId,
        citedExhibitIds: [rel, rel, rel, firstIrrelevant(d)],
      };
    }
    const r = evaluateCaseAttempt(c, a);
    expect(r.judgement.score).toBe(Math.round(r.judgement.maxScore * 0.5));
  });

  it('awards 0 citation credit when NO relevant exhibit is cited (never 75%)', () => {
    const a = createFreshAttempt(c);
    for (const d of c.decisions) {
      a.decisionResponses[d.id] = {
        selectedOptionId: d.correctOptionId,
        citedExhibitIds: [firstIrrelevant(d)],
      };
    }
    const r = evaluateCaseAttempt(c, a);
    expect(r.judgement.score).toBe(0);
    expect(r.judgement.items.every((i) => !i.supportingExhibitValid)).toBe(true);
  });

  it('awards 0 credit when wrong option is selected even with relevant exhibit', () => {
    const a = createFreshAttempt(c);
    for (const d of c.decisions) {
      const wrongOpt = d.options.find((o) => o.id !== d.correctOptionId)!;
      a.decisionResponses[d.id] = {
        selectedOptionId: wrongOpt.id,
        citedExhibitIds: d.relevantExhibitIds.slice(0, 1),
      };
    }
    const r = evaluateCaseAttempt(c, a);
    expect(r.judgement.score).toBe(0);
  });
});
