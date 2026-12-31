import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import type { EvaluationReport } from '../../types/corp/auditEvidence';
import { AuditEvidenceSimulation } from '../corp-engine/AuditEvidenceSimulation';

export const AuditEvidenceWorkbench: React.FC<SpecializedWorkbenchProps> = ({
  onComplete,
  onReturnHome,
}) => {
  const handleEvaluated = useCallback(
    (report: EvaluationReport, companyName: string) => {
      const passed = report.total_score >= 60 && report.corroboration_met;
      onComplete({
        clientId: 'audit-evidence-lab',
        clientName: companyName,
        auditType: `Audit-Evidence Simulation (${report.case_id} · Seed ${report.random_seed})`,
        score: report.total_score,
        maxScore: report.max_score,
        passed,
        riskDelta: passed ? -4 : 5,
        localAuditRisk: Math.max(0, 100 - report.total_score),
        redPenTriggered: report.false_positives.length > 0,
        rippleHeadline: passed
          ? `Case ${report.case_id} Corroborated (${report.total_score}/100)`
          : `Case ${report.case_id} Gaps Flagged (${report.total_score}/100)`,
        rippleDetail: report.feedback_summary.join(' '),
        completedAt: new Date().toISOString(),
      });
    },
    [onComplete],
  );

  return (
    <div className="min-h-screen bg-[#0B1220]">
      <AuditEvidenceSimulation onBack={onReturnHome} onEvaluated={handleEvaluated} />
    </div>
  );
};

export default AuditEvidenceWorkbench;
