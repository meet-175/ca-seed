import type {
  CaFinalAuditEvidenceCasePack,
  CaFinalEvaluatedRelationResult,
  CaFinalEvaluationReport,
  CaFinalExpectedRelation,
  CaFinalJudgementCheck,
  CaFinalPlayerSubmission,
} from '../../../types/corp/caFinalAuditEvidence';
import { CA_FINAL_CASE_LIBRARY } from './caseGenerator';

function gradeFromPct(pct: number): string {
  if (pct >= 85) return 'Signing Partner — Exemplary Judgement';
  if (pct >= 70) return 'Senior Manager — Corroborated & Skeptical';
  if (pct >= 55) return 'Developing — Partial Judgement Layer';
  return 'Needs Deeper Substantive & Statutory Analysis';
}

export function evaluateCaFinalFiledRelations(
  pack: CaFinalAuditEvidenceCasePack,
  submission: CaFinalPlayerSubmission,
): CaFinalEvaluationReport {
  const key = pack.hidden_answer_key;
  const tpl = CA_FINAL_CASE_LIBRARY.find((c) => c.case_id === pack.case_id);
  const distractorSet = new Set(key.distractors);
  const matchedExpectedIds = new Set<string>();
  const allLinkedSourceIds = new Set<string>();

  const evaluated: CaFinalEvaluatedRelationResult[] = [];
  let distractorFalsePositives = 0;

  for (const filed of submission.relations) {
    filed.source_ids.forEach((id) => allLinkedSourceIds.add(id));

    const hasDistractor = filed.source_ids.some((id) => distractorSet.has(id));
    if (hasDistractor && filed.relation_type === 'DISTRACTOR') {
      evaluated.push({
        filed,
        verdict: 'DISTRACTOR_CORRECTLY_FLAGGED',
        points_awarded: 2,
        feedback: 'Correctly excluded plausible distractor noise from the audit chain.',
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
        feedback: 'False positive: distractor item linked as conclusive evidence.',
      });
      continue;
    }

    let bestExp: CaFinalExpectedRelation | undefined;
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
        feedback: `Relevant source item spotted; expected relation: ${bestExp.relation_type} → ${bestExp.target_label}.`,
      });
    } else {
      evaluated.push({
        filed,
        verdict: 'UNSCORED_NOISE',
        points_awarded: 0,
        feedback: 'Does not advance a core assertion, hypothesis, or legal conclusion.',
      });
    }
  }

  // 1. Relations (max 30)
  const rawRelPts = evaluated
    .filter((e) => e.verdict !== 'DISTRACTOR_FALSE_POSITIVE')
    .reduce((s, e) => s + e.points_awarded, 0);
  const maxRel = key.scoring_weights.correct_relations;
  const totalExpectedWt = Math.max(1, key.correct_relations.reduce((s, r) => s + r.weight, 0));
  const correct_relations = Math.min(maxRel, Math.round((rawRelPts / Math.min(totalExpectedWt, 46)) * maxRel));

  // 2. Corroboration Chains (max 15)
  const hasChainToConclusion = submission.relations.some(
    (r) =>
      r.relation_type === 'CHAIN' &&
      !r.source_ids.some((id) => distractorSet.has(id)) &&
      (r.target_kind === 'legal_conclusion' || r.target_kind === 'fraud_hypothesis'),
  );
  const pairHits = key.corroboration_pairs.filter(
    ([a, b]) => allLinkedSourceIds.has(a) && allLinkedSourceIds.has(b),
  ).length;
  const uniqueNonDistractorSources = [...allLinkedSourceIds].filter((id) => !distractorSet.has(id)).length;
  const single_doc_overreliance = submission.relations.length > 0 && uniqueNonDistractorSources <= 1;
  const corroboration_met = !single_doc_overreliance && pairHits >= 1 && (hasChainToConclusion || pairHits >= 2);

  let corroboration_chains = 0;
  if (pairHits >= 1) corroboration_chains += 6;
  if (pairHits >= 2) corroboration_chains += 4;
  if (hasChainToConclusion) corroboration_chains += 5;
  corroboration_chains = Math.min(key.scoring_weights.corroboration_chains, corroboration_chains);

  // 3. Red flag & Hypothesis (max 15: 7 + 8)
  const redFlagOk = submission.selected_red_flag_id === 'RF-CORRECT';
  const hypOk = submission.selected_fraud_hypothesis_id === 'FH-CORRECT';
  const red_flag_and_hypothesis = (redFlagOk ? 7 : 0) + (hypOk ? 8 : 0);

  // 4. Legal Conclusion (max 10)
  const legal_conclusion = submission.selected_legal_conclusion_id === 'LC-CORRECT' ? 10 : 0;

  // 5. CA Final 4-Axis Judgement Layer (max 20: 5 pts each)
  const expJ = key.expected_judgement;
  const judgement_checks: CaFinalJudgementCheck[] = [
    {
      dimension: 'Evidence Sufficiency',
      selected: submission.evidence_sufficiency || 'Not selected',
      expected: expJ.evidence_sufficiency,
      matched: submission.evidence_sufficiency === expJ.evidence_sufficiency,
      points_awarded: submission.evidence_sufficiency === expJ.evidence_sufficiency ? 5 : 0,
      max_points: 5,
      feedback:
        submission.evidence_sufficiency === expJ.evidence_sufficiency
          ? 'Correctly judged whether current evidence is sufficient or still misses independent external records.'
          : `Expected ${expJ.evidence_sufficiency}. ${expJ.distinguishing_rule}`,
    },
    {
      dimension: 'Nature of Issue',
      selected: submission.issue_nature || 'Not selected',
      expected: expJ.issue_nature,
      matched: submission.issue_nature === expJ.issue_nature,
      points_awarded: submission.issue_nature === expJ.issue_nature ? 5 : 0,
      max_points: 5,
      feedback:
        submission.issue_nature === expJ.issue_nature
          ? 'Accurately distinguished estimate bias, intentional fraud indicator, presentation misclassification, or governance breach.'
          : `Expected ${expJ.issue_nature}. Distinguish estimate bias from intentional fraud and compliance breach.`,
    },
    {
      dimension: 'Forensic / MR / Component Weight',
      selected: submission.third_party_weight || 'Not selected',
      expected: expJ.third_party_weight,
      matched: submission.third_party_weight === expJ.third_party_weight,
      points_awarded: submission.third_party_weight === expJ.third_party_weight ? 5 : 0,
      max_points: 5,
      feedback:
        submission.third_party_weight === expJ.third_party_weight
          ? 'Properly limited reliance on forensic reports, MRLs (SA 580), or component auditor files (SA 600).'
          : `Expected ${expJ.third_party_weight}. Never treat a forensic report or MRL as standalone conclusive proof.`,
    },
    {
      dimension: 'Reporting Outcome',
      selected: submission.reporting_outcome || 'Not selected',
      expected: expJ.reporting_outcome,
      matched: submission.reporting_outcome === expJ.reporting_outcome,
      points_awarded: submission.reporting_outcome === expJ.reporting_outcome ? 5 : 0,
      max_points: 5,
      feedback:
        submission.reporting_outcome === expJ.reporting_outcome
          ? 'Correct statutory / audit reporting placement (e.g. SA 570 MURGC vs EOM, CARO, IBC intent, or SA 240 escalation).'
          : `Expected ${expJ.reporting_outcome}. ${expJ.partner_judgement_note}`,
    },
  ];
  const judgement_layer = judgement_checks.reduce((s, c) => s + c.points_awarded, 0);

  // 6. Legal rationale keywords (max 10)
  const text = submission.concluding_rationale.toLowerCase();
  const keywords = tpl?.rationale_keywords ?? ['sa 240', 'ind as', 'forensic', 'corroborat'];
  const kwHits = keywords.filter((kw) => text.includes(kw.toLowerCase())).length;
  let legal_rationale = 0;
  if (text.trim().length >= 40) {
    legal_rationale = Math.min(
      key.scoring_weights.legal_rationale,
      Math.round((kwHits / Math.max(3, Math.min(5, keywords.length))) * key.scoring_weights.legal_rationale),
    );
    if (text.includes('aid') || text.includes('material uncertainty') || text.includes('independent')) {
      legal_rationale = Math.min(key.scoring_weights.legal_rationale, legal_rationale + 1);
    }
  }

  // Penalties
  const false_positive_penalty =
    distractorFalsePositives * key.scoring_weights.false_positive_penalty_per_distractor;
  const extraNoise = Math.max(0, submission.relations.length - key.scoring_weights.max_volume_ratio_before_cap);
  const volume_penalty = Math.min(15, extraNoise * 2);

  let conclusive_shortcut_penalty = 0;
  if (submission.treats_red_flag_as_conclusive_without_corroboration) conclusive_shortcut_penalty += 5;
  if (submission.treats_forensic_report_as_conclusive) conclusive_shortcut_penalty += 10;
  if (submission.third_party_weight === 'CONCLUSIVE_STANDALONE_PROOF') conclusive_shortcut_penalty += 10;
  if (single_doc_overreliance) conclusive_shortcut_penalty += 6;
  conclusive_shortcut_penalty = Math.min(20, conclusive_shortcut_penalty);

  const totalRaw =
    correct_relations +
    corroboration_chains +
    red_flag_and_hypothesis +
    legal_conclusion +
    judgement_layer +
    legal_rationale -
    false_positive_penalty -
    volume_penalty -
    conclusive_shortcut_penalty;

  const total_score = Math.max(0, Math.min(100, Math.round(totalRaw)));
  const sufficient_set_covered = key.minimum_sufficient_evidence.every((id) =>
    allLinkedSourceIds.has(id),
  );
  const missed_relations = key.correct_relations.filter((exp) => !matchedExpectedIds.has(exp.relation_id));
  const false_positives = evaluated.filter((e) => e.verdict === 'DISTRACTOR_FALSE_POSITIVE');

  const feedback_summary: string[] = [
    corroboration_met
      ? 'Partner-grade corroboration met: independent items chained from red flag through legal conclusion.'
      : 'Corroboration incomplete: CA Final requires linking multiple independent sources into a hypothesis and legal conclusion.',
    `CA Final Judgement Layer: ${judgement_layer}/20 — ${expJ.distinguishing_rule}`,
    sufficient_set_covered
      ? 'Minimum sufficient evidence set covered.'
      : `Missed ${key.minimum_sufficient_evidence.filter((id) => !allLinkedSourceIds.has(id)).length} core item(s) from the minimum sufficient evidence set.`,
    ...(single_doc_overreliance
      ? ['Single-document over-reliance penalty (-6): you cannot conclude a CA Final fraud/compliance case from one document.']
      : []),
    ...(submission.treats_forensic_report_as_conclusive || submission.third_party_weight === 'CONCLUSIVE_STANDALONE_PROOF'
      ? ['Forensic/MRL shortcut penalty: neither a forensic draft nor a written representation is conclusive proof.']
      : []),
    ...(false_positives.length > 0
      ? [`False-positive penalty (-${false_positive_penalty}): ${false_positives.length} distractor(s) linked as conclusive.`]
      : ['Zero distractor false positives.']),
    ...(volume_penalty > 0
      ? [`Volume-cap penalty (-${volume_penalty}): filing excessive low-value relations is penalised.`]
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
      red_flag_and_hypothesis,
      legal_conclusion,
      judgement_layer,
      legal_rationale,
      false_positive_penalty,
      conclusive_shortcut_penalty,
      volume_penalty,
    },
    judgement_checks,
    corroboration_met,
    sufficient_set_covered,
    single_doc_overreliance,
    matched_relations: evaluated.filter((e) => e.verdict !== 'DISTRACTOR_FALSE_POSITIVE'),
    missed_relations,
    false_positives,
    feedback_summary,
    answer_key: key,
  };
}
