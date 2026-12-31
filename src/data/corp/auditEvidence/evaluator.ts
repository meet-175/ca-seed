import type {
  AuditEvidenceCasePack,
  EvaluatedRelationResult,
  EvaluationReport,
  ExpectedRelation,
  PlayerSubmission,
} from '../../../types/corp/auditEvidence';
import { CASE_LIBRARY } from './caseGenerator';

function gradeFromPct(pct: number): string {
  if (pct >= 85) return 'Partner-Grade Forensic Skepticism';
  if (pct >= 70) return 'Strong Corroborated Audit Work';
  if (pct >= 55) return 'Developing — Partial Corroboration';
  return 'Needs Deeper Substantive Evidence';
}

export function evaluateFiledRelations(
  pack: AuditEvidenceCasePack,
  submission: PlayerSubmission,
): EvaluationReport {
  const key = pack.hidden_answer_key;
  const tpl = CASE_LIBRARY.find((c) => c.case_id === pack.case_id);
  const distractorSet = new Set(key.distractors);
  const matchedExpectedIds = new Set<string>();
  const allLinkedSourceIds = new Set<string>();

  const evaluated: EvaluatedRelationResult[] = [];
  let distractorFalsePositives = 0;

  for (const filed of submission.relations) {
    filed.source_ids.forEach((id) => allLinkedSourceIds.add(id));

    const hasDistractor = filed.source_ids.some((id) => distractorSet.has(id));
    if (hasDistractor && filed.relation_type === 'DISTRACTOR') {
      evaluated.push({
        filed,
        verdict: 'DISTRACTOR_CORRECTLY_FLAGGED',
        points_awarded: 2,
        feedback: 'Correctly separated plausible distractor evidence from core audit findings.',
      });
      continue;
    }

    if (
      hasDistractor &&
      (filed.relation_type === 'SUPPORTS' ||
        filed.relation_type === 'CORROBORATES' ||
        filed.relation_type === 'CHAIN')
    ) {
      distractorFalsePositives += 1;
      evaluated.push({
        filed,
        verdict: 'DISTRACTOR_FALSE_POSITIVE',
        points_awarded: -key.scoring_weights.false_positive_penalty_per_distractor,
        feedback:
          'False positive: distractor item linked as conclusive evidence. Always test relevance before building a fraud chain.',
      });
      continue;
    }

    // Match against expected relations
    let bestExp: ExpectedRelation | undefined;
    let bestScore = 0;
    for (const exp of key.correct_relations) {
      if (matchedExpectedIds.has(exp.relation_id)) continue;
      const overlap = exp.source_ids.filter((id) => filed.source_ids.includes(id)).length;
      if (overlap === 0) continue;
      let score = overlap * 2;
      if (filed.target_id === exp.target_id) score += 4;
      else if (filed.target_kind === exp.target_kind) score += 2;
      if (filed.relation_type === exp.relation_type) score += 3;
      if (score > bestScore) {
        bestScore = score;
        bestExp = exp;
      }
    }

    if (bestExp && bestScore >= 6) {
      matchedExpectedIds.add(bestExp.relation_id);
      const exactType = filed.relation_type === bestExp.relation_type;
      const exactTarget = filed.target_id === bestExp.target_id;
      const awarded = exactType && exactTarget ? bestExp.weight : Math.round(bestExp.weight * 0.7);
      evaluated.push({
        filed,
        verdict: exactType && exactTarget ? 'EXACT_MATCH' : 'PARTIAL_MATCH',
        points_awarded: awarded,
        feedback: bestExp.explanation,
      });
    } else if (bestExp && bestScore >= 4) {
      matchedExpectedIds.add(bestExp.relation_id);
      evaluated.push({
        filed,
        verdict: 'PARTIAL_MATCH',
        points_awarded: Math.round(bestExp.weight * 0.5),
        feedback: `Relevant source item spotted, though expected relation is ${bestExp.relation_type} → ${bestExp.target_label}.`,
      });
    } else {
      evaluated.push({
        filed,
        verdict: 'UNSCORED_NOISE',
        points_awarded: 0,
        feedback: 'Does not advance a core audit assertion or corroborated chain.',
      });
    }
  }

  // Raw relation score capped at 40
  const rawRelPts = evaluated
    .filter((e) => e.verdict !== 'DISTRACTOR_FALSE_POSITIVE')
    .reduce((s, e) => s + e.points_awarded, 0);
  const maxRel = key.scoring_weights.correct_relations;
  const maxPossibleExpectedWeight = Math.max(
    1,
    key.correct_relations.reduce((s, r) => s + r.weight, 0),
  );
  const correct_relations = Math.min(
    maxRel,
    Math.round((rawRelPts / Math.min(maxPossibleExpectedWeight, 48)) * maxRel),
  );

  // Corroboration & chain score (max 20)
  const hasChainRelation = submission.relations.some(
    (r) =>
      r.relation_type === 'CHAIN' &&
      !r.source_ids.some((id) => distractorSet.has(id)) &&
      (r.target_kind === 'fraud_hypothesis' || r.target_kind === 'red_flag'),
  );
  const pairHits = key.corroboration_pairs.filter(
    ([a, b]) => allLinkedSourceIds.has(a) && allLinkedSourceIds.has(b),
  ).length;
  const corroboration_met = pairHits >= 1 && (hasChainRelation || pairHits >= 2);

  let corroboration_chains = 0;
  if (pairHits >= 1) corroboration_chains += 8;
  if (pairHits >= 2) corroboration_chains += 6;
  if (hasChainRelation) corroboration_chains += 6;
  corroboration_chains = Math.min(key.scoring_weights.corroboration_chains, corroboration_chains);

  // Red flag & fraud hypothesis identification (15 + 15)
  const red_flag_identification =
    submission.selected_red_flag_id === 'RF-CORRECT'
      ? key.scoring_weights.red_flag_identification
      : 0;
  const fraud_hypothesis_identification =
    submission.selected_fraud_hypothesis_id === 'FH-CORRECT'
      ? key.scoring_weights.fraud_hypothesis_identification
      : 0;

  // Legal rationale keyword check (max 10)
  const text = submission.concluding_rationale.toLowerCase();
  const keywords = tpl?.rationale_keywords ?? ['sa 240', 'sa 500', 'corroborat'];
  const matchedKeywords = keywords.filter((kw) => text.includes(kw.toLowerCase())).length;
  let legal_rationale = 0;
  if (text.trim().length >= 30) {
    legal_rationale = Math.min(
      key.scoring_weights.legal_rationale,
      Math.round((matchedKeywords / Math.max(3, Math.min(5, keywords.length))) * key.scoring_weights.legal_rationale),
    );
    if (text.includes('corroborat') || text.includes('indicator')) {
      legal_rationale = Math.min(key.scoring_weights.legal_rationale, legal_rationale + 1);
    }
  }

  // False-positive distractor penalty
  const false_positive_penalty =
    distractorFalsePositives * key.scoring_weights.false_positive_penalty_per_distractor;

  // Volume-spam penalty (never reward dumping excessive unscored links!)
  const extraNoise = Math.max(
    0,
    submission.relations.length - key.scoring_weights.max_volume_ratio_before_cap,
  );
  const volume_penalty = Math.min(15, extraNoise * 2);

  // Penalty if user explicitly treats red flag as conclusive fraud without corroboration
  const uncorroboratedDeduction = submission.treats_red_flag_as_conclusive_without_corroboration
    ? 5
    : 0;

  const totalRaw =
    correct_relations +
    corroboration_chains +
    red_flag_identification +
    fraud_hypothesis_identification +
    legal_rationale -
    false_positive_penalty -
    volume_penalty -
    uncorroboratedDeduction;

  const total_score = Math.max(0, Math.min(100, Math.round(totalRaw)));
  const sufficient_set_covered = key.minimum_sufficient_evidence.every((id) =>
    allLinkedSourceIds.has(id),
  );

  const missed_relations = key.correct_relations.filter(
    (exp) => !matchedExpectedIds.has(exp.relation_id),
  );
  const false_positives = evaluated.filter(
    (e) => e.verdict === 'DISTRACTOR_FALSE_POSITIVE',
  );

  const feedback_summary: string[] = [
    corroboration_met
      ? 'Corroboration standard met: independent evidence linked to support the red flag and hypothesis.'
      : 'Corroboration incomplete: remember a single red flag is only an indicator, not proof of fraud (SA 240). Pair core records with corroborating evidence.',
    sufficient_set_covered
      ? 'Minimum sufficient evidence set covered.'
      : `Missed ${key.minimum_sufficient_evidence.filter((id) => !allLinkedSourceIds.has(id)).length} item(s) from the minimum sufficient evidence set.`,
    false_positives.length > 0
      ? `Penalty applied for ${false_positives.length} distractor false positive(s) linked as conclusive evidence.`
      : 'Zero distractor false positives — clean professional skepticism.',
    ...(volume_penalty > 0
      ? [`Volume penalty (-${volume_penalty}): filing excessive low-value relations does not improve audit quality.`]
      : []),
    ...(uncorroboratedDeduction > 0
      ? ['Deduction (-5): fraud cannot be asserted as proved solely from an uncorroborated red flag.']
      : []),
  ];

  return {
    case_id: pack.case_id,
    random_seed: pack.random_seed,
    total_score,
    max_score: 100,
    percentage: total_score,
    grade: gradeFromPct(total_score),
    breakdown: {
      correct_relations,
      corroboration_chains,
      red_flag_identification,
      fraud_hypothesis_identification,
      legal_rationale,
      false_positive_penalty: false_positive_penalty + uncorroboratedDeduction,
      volume_penalty,
    },
    corroboration_met,
    sufficient_set_covered,
    matched_relations: evaluated.filter((e) => e.verdict !== 'DISTRACTOR_FALSE_POSITIVE'),
    missed_relations,
    false_positives,
    feedback_summary,
    answer_key: key,
  };
}
