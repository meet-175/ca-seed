import type { MeetingScenario } from '../../types/corp/companyLedger';

export interface MinutesElementCheck {
  id: string;
  label: string;
  matched: boolean;
  earned: number;
  weight: number;
  hint: string;
}

export interface MinutesEvaluationResult {
  score: number; // out of 20
  wordCount: number;
  checks: MinutesElementCheck[];
  note: string;
}

/**
 * Evaluates typed minutes against scenario-specific SS-1 / SS-2 elements.
 * Blind at 7/10 difficulty: caller only displays check results after submission.
 */
export function evaluateMinutes(
  scenario: MeetingScenario,
  minutesText: string
): MinutesEvaluationResult {
  const trimmed = minutesText.trim();
  if (!trimmed) {
    return {
      score: 0,
      wordCount: 0,
      checks: scenario.minutesExpectations.requiredElements.map((el) => ({
        id: el.id,
        label: el.label,
        matched: false,
        earned: 0,
        weight: el.weight,
        hint: el.hint,
      })),
      note: 'No minutes submitted.',
    };
  }

  const lower = trimmed.toLowerCase();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;
  let totalEarned = 0;

  const checks = scenario.minutesExpectations.requiredElements.map((el) => {
    const matched = el.keywords.some((kw) => lower.includes(kw.toLowerCase()));
    const earned = matched ? el.weight : 0;
    totalEarned += earned;
    return {
      id: el.id,
      label: el.label,
      matched,
      earned,
      weight: el.weight,
      hint: el.hint,
    };
  });

  const words = trimmed.split(/\s+/).filter(Boolean);
  const clauses = trimmed.split(/[.!?\n;]+/).map((c) => c.trim()).filter(Boolean);
  const connSet = new Set(['the','of','and','to','in','for','that','is','be','by','with','as','are','or','on','at','from','was','were','shall','resolved','meeting','board','members','chairperson','quorum','minutes']);
  const connRatio = words.length > 0 ? words.filter((w) => connSet.has(w.toLowerCase().replace(/[^a-z]/g, ''))).length / words.length : 0;
  const isBareList = words.length < 20 || connRatio < 0.10 || (clauses.length < 2 && connRatio < 0.25);

  // Penalize very terse bullet stubs under 25 words and cap bare keyword dumps below pass min (12/20)
  if (isBareList) {
    totalEarned = Math.min(Math.round(totalEarned * 0.5), 11);
  } else if (wordCount < 25) {
    totalEarned = Math.round(totalEarned * 0.65);
  }

  const score = Math.max(0, Math.min(20, totalEarned));
  const missed = checks.filter((c) => !c.matched).map((c) => c.label);

  const note =
    missed.length === 0
      ? wordCount < 25
        ? 'All elements mentioned, but minutes are too brief for SS-1/SS-2 compliance.'
        : 'All required SS-1/SS-2 minutes elements recorded cleanly.'
      : `Missing required element(s): ${missed.join(', ')}.`;

  return { score, wordCount, checks, note };
}
