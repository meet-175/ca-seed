import type { MeetingNoticeLine, MeetingScenario } from '../../types/corp/companyLedger';

export interface NoticeValidationResult {
  score: number; // out of 20
  truePositives: MeetingNoticeLine[];
  missedDefects: MeetingNoticeLine[];
  falsePositives: MeetingNoticeLine[];
  allCleanConfirmed: boolean;
  note: string;
}

/**
 * Evaluates the player's flagged notice line IDs against ground-truth defects.
 * Strict 7/10 scoring: missed defects and false flags both penalize the 20-mark rubric.
 */
export function evaluateNoticeCheck(
  scenario: MeetingScenario,
  flaggedLineIds: string[]
): NoticeValidationResult {
  const flaggedSet = new Set(flaggedLineIds);
  const defectiveLines = scenario.notice.lines.filter((l) => l.isDefective);
  const cleanLines = scenario.notice.lines.filter((l) => !l.isDefective);

  const truePositives = defectiveLines.filter((l) => flaggedSet.has(l.id));
  const missedDefects = defectiveLines.filter((l) => !flaggedSet.has(l.id));
  const falsePositives = cleanLines.filter((l) => flaggedSet.has(l.id));

  let score = 20;
  let allCleanConfirmed = false;

  if (defectiveLines.length === 0) {
    // Clean notice test (e.g., Scenario 4 ID Meeting)
    if (falsePositives.length === 0) {
      allCleanConfirmed = true;
      score = 20;
    } else {
      score = Math.max(0, 20 - falsePositives.length * 6);
    }
  } else {
    const earned = Math.round((truePositives.length / defectiveLines.length) * 20);
    const penalty = falsePositives.length * 4;
    score = Math.max(0, Math.min(20, earned - penalty));
  }

  const parts: string[] = [];
  if (defectiveLines.length === 0) {
    parts.push(
      allCleanConfirmed
        ? 'Clean notice confirmed with zero false positives.'
        : `${falsePositives.length} compliant line(s) falsely flagged as defective.`
    );
  } else {
    parts.push(`Caught ${truePositives.length}/${defectiveLines.length} defect(s).`);
    if (missedDefects.length > 0) {
      parts.push(`Missed: ${missedDefects.map((m) => m.label).join(', ')}.`);
    }
    if (falsePositives.length > 0) {
      parts.push(`${falsePositives.length} false flag(s) penalized (−4 each).`);
    }
  }

  return {
    score,
    truePositives,
    missedDefects,
    falsePositives,
    allCleanConfirmed,
    note: parts.join(' '),
  };
}
