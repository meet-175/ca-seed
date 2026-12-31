import React from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import {
  CASE_LIBRARY,
  evaluateFiledRelations,
  generateAuditEvidenceCase,
  verifyCaseQuality,
} from '../../src/data/corp/auditEvidence';
import { AuditEvidenceSimulation } from '../../src/components/corp-engine/AuditEvidenceSimulation';

describe('CA Inter Corporate Affairs — 40-Case Audit-Evidence Simulation', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('defines all 40 cases C01–C40 and every case passes strict reconciliation and quality checks', () => {
    expect(CASE_LIBRARY).toHaveLength(40);
    for (let i = 1; i <= 40; i++) {
      const expectedId = `C${String(i).padStart(2, '0')}`;
      const found = CASE_LIBRARY.find((c) => c.case_id === expectedId);
      expect(found, `Missing case ${expectedId}`).toBeDefined();

      const pack = generateAuditEvidenceCase({ seed: `TEST-${expectedId}-2026`, forceCaseId: expectedId });
      const check = verifyCaseQuality(pack);
      expect(check.errors, `${expectedId} quality errors`).toEqual([]);
      expect(check.ok).toBe(true);
      expect(pack.bills_issued.length).toBeGreaterThanOrEqual(50);
      expect(pack.bills_received.length).toBeGreaterThanOrEqual(50);
      expect(pack.testimonies.length).toBeGreaterThanOrEqual(8);
      expect(pack.testimonies.length).toBeLessThanOrEqual(12);
      expect(pack.hidden_answer_key.distractors.length).toBeGreaterThanOrEqual(20);
      expect(pack.financial_statements.balance_sheet.balanced).toBe(true);
      expect(pack.financial_statements.trial_balance.balanced).toBe(true);
      expect(pack.financial_statements.cash_flow_statement.reconciled).toBe(true);
    }
  });

  it('produces deterministic output for identical seed and excludes previous case when randomising', () => {
    const a = generateAuditEvidenceCase({ seed: 'AE-DETERMIN-2026' });
    const b = generateAuditEvidenceCase({ seed: 'AE-DETERMIN-2026' });
    expect(a.case_id).toBe(b.case_id);
    expect(a.company_profile.name).toBe(b.company_profile.name);
    expect(a.company_profile.turnover).toBe(b.company_profile.turnover);

    const prevId = a.case_id;
    for (let i = 0; i < 15; i++) {
      const next = generateAuditEvidenceCase({ seed: `SEQ-${i}`, excludeCaseId: prevId });
      expect(next.case_id).not.toBe(prevId);
    }
  });

  it('scores valid corroborated chains highly and penalises distractor false positives and spam', () => {
    const pack = generateAuditEvidenceCase({ seed: 'AE-SCORE-01', forceCaseId: 'C16' });
    const goodReport = evaluateFiledRelations(pack, {
      relations: pack.hidden_answer_key.correct_relations.map((r, idx) => ({
        id: `F-${idx}`,
        source_ids: r.source_ids,
        target_id: r.target_id,
        target_kind: r.target_kind,
        target_label: r.target_label,
        relation_type: r.relation_type,
        reason: r.explanation,
        created_at: '2026-12-27T00:00:00Z',
      })),
      selected_red_flag_id: 'RF-CORRECT',
      selected_fraud_hypothesis_id: 'FH-CORRECT',
      concluding_rationale:
        'Undisclosed related party transactions violate Sec. 188, Sec. 189, MBP-4, MBP-1, SA 550 and CARO; corroborated evidence shows arm length risk.',
      treats_red_flag_as_conclusive_without_corroboration: false,
    });
    expect(goodReport.total_score).toBeGreaterThanOrEqual(85);
    expect(goodReport.corroboration_met).toBe(true);
    expect(goodReport.false_positives).toHaveLength(0);

    const badDistractorId = pack.hidden_answer_key.distractors[0];
    const badReport = evaluateFiledRelations(pack, {
      relations: [
        {
          id: 'BAD-1',
          source_ids: [badDistractorId],
          target_id: 'T-HYP',
          target_kind: 'fraud_hypothesis',
          target_label: 'Hypothesis',
          relation_type: 'SUPPORTS',
          reason: 'Irrelevant item treated as proof',
          created_at: '2026-12-27T00:00:00Z',
        },
      ],
      selected_red_flag_id: 'RF-D1',
      selected_fraud_hypothesis_id: 'FH-D1',
      concluding_rationale: 'Fraud proved immediately.',
      treats_red_flag_as_conclusive_without_corroboration: true,
    });
    expect(badReport.false_positives).toHaveLength(1);
    expect(badReport.breakdown.false_positive_penalty).toBeGreaterThan(0);
    expect(badReport.total_score).toBeLessThan(20);
  });

  it('renders AuditEvidenceSimulation hiding the answer key until submission and supports New Case', () => {
    render(<AuditEvidenceSimulation />);

    expect(screen.getByRole('heading', { name: /File Relations Workbench/i })).toBeTruthy();
    expect(screen.getByText(/Seed:/i)).toBeTruthy();
    expect(screen.queryByTestId('audit-evidence-report')).toBeNull();
    expect(document.body.textContent).not.toContain('[VERIFY');

    fireEvent.click(screen.getByTestId('audit-evidence-submit'));
    expect(screen.getByTestId('audit-evidence-report')).toBeTruthy();
    expect(screen.getByText(/Hidden Answer Key Revealed/i)).toBeTruthy();

    fireEvent.click(screen.getByTestId('audit-evidence-new-case'));
    expect(screen.queryByTestId('audit-evidence-report')).toBeNull();
  });
});
