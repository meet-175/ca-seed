import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import type { CaFinalEvaluationReport } from '../../types/corp/caFinalAuditEvidence';
import { CaFinalAuditEvidenceSimulation } from '../corp-engine/CaFinalAuditEvidenceSimulation';

export const CaFinalAuditEvidenceWorkbench: React.FC<SpecializedWorkbenchProps> = ({
  onComplete,
  onReturnHome,
}) => {
  const handleEvaluated = useCallback(
    (report: CaFinalEvaluationReport, companyName: string) => {
      const passed = report.total_score >= 60 && report.corroboration_met;
      onComplete({
        clientId: 'ca-final-audit-evidence-lab',
        clientName: companyName,
        auditType: `CA Final Audit-Evidence Lab (${report.case_id} · Seed ${report.random_seed})`,
        score: report.total_score,
        maxScore: report.max_score,
        passed,
        riskDelta: passed ? -5 : 6,
        localAuditRisk: Math.max(0, 100 - report.total_score),
        redPenTriggered:
          report.false_positives.length > 0 || report.breakdown.conclusive_shortcut_penalty > 0,
        rippleHeadline: passed
          ? `CA Final Case ${report.case_id} Signed Off (${report.total_score}/100)`
          : `CA Final Case ${report.case_id} Judgement Gaps (${report.total_score}/100)`,
        rippleDetail: report.feedback_summary.join(' '),
        completedAt: new Date().toISOString(),
      });
    },
    [onComplete],
  );

  return (
    <div className="min-h-screen bg-[#0B1220]">
      <CaFinalAuditEvidenceSimulation onBack={onReturnHome} onEvaluated={handleEvaluated} />
    </div>
  );
};

export default CaFinalAuditEvidenceWorkbench;
