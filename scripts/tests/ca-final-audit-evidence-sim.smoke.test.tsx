import React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  CA_FINAL_CASE_LIBRARY,
  evaluateCaFinalFiledRelations,
  generateCaFinalAuditEvidenceCase,
  verifyCaFinalCaseQuality,
} from '../../src/data/corp/caFinalAuditEvidence';
import { CaFinalAuditEvidenceSimulation } from '../../src/components/corp-engine/CaFinalAuditEvidenceSimulation';

describe('CA Final Audit-Evidence Simulation (F01–F40)', () => {
  it('generates all 40 cases F01–F40 passing strict CA Final quality checks', () => {
    expect(CA_FINAL_CASE_LIBRARY).toHaveLength(40);
    for (const tpl of CA_FINAL_CASE_LIBRARY) {
      const pack = generateCaFinalAuditEvidenceCase({
        seed: `TEST-${tpl.case_id}`,
        forceCaseId: tpl.case_id,
      });
      const check = verifyCaFinalCaseQuality(pack);
      expect(check.errors, `Case ${tpl.case_id} quality errors: ${check.errors.join('; ')}`).toEqual([]);
      expect(pack.bills_issued.length + pack.bills_received.length).toBeGreaterThanOrEqual(100);
      expect(pack.hidden_answer_key.distractors.length).toBeGreaterThanOrEqual(25);
      expect(pack.testimonies.length).toBeGreaterThanOrEqual(10);
      expect(pack.testimonies.length).toBeLessThanOrEqual(14);
      expect(pack.group_structure.entities.length).toBeGreaterThanOrEqual(4);
    }
  });

  it('produces deterministic output for identical seed and avoids repeating excludeCaseId', () => {
    const a = generateCaFinalAuditEvidenceCase({ seed: 'CAF-DET-99' });
    const b = generateCaFinalAuditEvidenceCase({ seed: 'CAF-DET-99' });
    expect(a.case_id).toBe(b.case_id);
    expect(a.company_profile.name).toBe(b.company_profile.name);
    expect(a.company_profile.turnover).toBe(b.company_profile.turnover);

    for (let i = 0; i < 15; i++) {
      const next = generateCaFinalAuditEvidenceCase({ excludeCaseId: 'F21' });
      expect(next.case_id).not.toBe('F21');
    }
  });

  it('penalises single-doc over-reliance & forensic-conclusive shortcuts and rewards 4-axis judgement', () => {
    const pack = generateCaFinalAuditEvidenceCase({ seed: 'CAF-SCORE-35', forceCaseId: 'F35' });
    const expJ = pack.hidden_answer_key.expected_judgement;

    // Bad shortcut submission (1 source only + forensic conclusive + distractor)
    const distractorId = pack.hidden_answer_key.distractors[0];
    const bad = evaluateCaFinalFiledRelations(pack, {
      relations: [
        {
          id: 'R1',
          source_ids: [distractorId],
          target_id: pack.target_options[4].target_id,
          target_kind: 'fraud_hypothesis',
          target_label: pack.target_options[4].label,
          relation_type: 'SUPPORTS',
          reason: 'Distractor shortcut',
          created_at: new Date().toISOString(),
        },
      ],
      selected_red_flag_id: 'RF-D1',
      selected_fraud_hypothesis_id: 'FH-D1',
      selected_legal_conclusion_id: 'LC-D1',
      evidence_sufficiency: 'SUFFICIENT_WITH_CORROBORATION',
      issue_nature: 'INTENTIONAL_FRAUD_INDICATOR',
      third_party_weight: 'CONCLUSIVE_STANDALONE_PROOF',
      reporting_outcome: 'EMPHASIS_OF_MATTER_SA706',
      concluding_rationale: 'Too short',
      treats_red_flag_as_conclusive_without_corroboration: true,
      treats_forensic_report_as_conclusive: true,
    });
    expect(bad.breakdown.conclusive_shortcut_penalty).toBeGreaterThanOrEqual(15);
    expect(bad.breakdown.false_positive_penalty).toBeGreaterThan(0);
    expect(bad.total_score).toBeLessThan(20);

    // Strong submission covering expected relations & all 4 judgement axes
    const good = evaluateCaFinalFiledRelations(pack, {
      relations: pack.hidden_answer_key.correct_relations.map((cr, idx) => ({
        id: `G-${idx}`,
        source_ids: cr.source_ids,
        target_id: cr.target_id,
        target_kind: cr.target_kind,
        target_label: cr.target_label,
        relation_type: cr.relation_type,
        reason: cr.explanation,
        created_at: new Date().toISOString(),
      })),
      selected_red_flag_id: 'RF-CORRECT',
      selected_fraud_hypothesis_id: 'FH-CORRECT',
      selected_legal_conclusion_id: 'LC-CORRECT',
      evidence_sufficiency: expJ.evidence_sufficiency,
      issue_nature: expJ.issue_nature,
      third_party_weight: expJ.third_party_weight,
      reporting_outcome: expJ.reporting_outcome,
      concluding_rationale:
        'A forensic report is only an investigative aid under IBC Reg. 35A and Sec. 66, never conclusive proof; independent verification and disclaimer review are mandatory.',
    });
    expect(good.breakdown.judgement_layer).toBe(20);
    expect(good.corroboration_met).toBe(true);
    expect(good.total_score).toBeGreaterThanOrEqual(80);
  });

  it('renders UI hiding answer key until submit and supports New Case rotation', () => {
    render(<CaFinalAuditEvidenceSimulation />);
    expect(screen.getByRole('heading', { name: /File Relations & Judgement Workbench/i })).toBeTruthy();
    expect(screen.queryByText(/Hidden Answer Key Revealed/i)).toBeNull();

    const seedBefore = screen.getByText(/Seed:/i).textContent;
    fireEvent.click(screen.getByRole('button', { name: /Submit Judgement & Reveal Answer Key/i }));
    expect(screen.getByText(/Hidden Answer Key Revealed/i)).toBeTruthy();
    expect(screen.getByText(/4-Axis Judgement Breakdown/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /New Case/i }));
    expect(screen.queryByText(/Hidden Answer Key Revealed/i)).toBeNull();
    const seedAfter = screen.getByText(/Seed:/i).textContent;
    expect(seedAfter).not.toBe(seedBefore);
  });
});
