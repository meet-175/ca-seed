import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import type { CorpRole } from '../../types/corp/companyLedger';
import { CorporateEngine } from '../corp-engine/CorporateEngine';

export type CorporateAffairsWorkbenchProps = SpecializedWorkbenchProps;

export const CorporateAffairsWorkbench: React.FC<CorporateAffairsWorkbenchProps> = ({
  onComplete,
  onReturnHome,
  returnLabel,
}) => {
  const handleMilestone = useCallback(
    (payload: {
      role: CorpRole;
      completedCount: number;
      avgScore: number;
      passedCount: number;
    }) => {
      if (payload.completedCount < 4) return;
      const passed = payload.passedCount === 4;
      onComplete({
        clientId: 'corp-affairs',
        clientName: 'Aarav Technologies Private Limited',
        auditType: `Corporate Affairs — Dept. 1 Incorporation (${payload.role === 'CM' ? 'Compliance Manager' : 'Board Member'})`,
        score: payload.avgScore,
        maxScore: 100,
        passed,
        riskDelta: passed ? -5 : 6,
        localAuditRisk: Math.max(0, 100 - payload.avgScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Incorporation Cleared as ${payload.role} (${payload.avgScore}/100 avg)`
          : `Incorporation Gaps Flagged as ${payload.role} (${payload.passedCount}/4 passed)`,
        rippleDetail: `Completed all 4 Incorporation assignments on shared Company Ledger (${payload.passedCount}/4 passed across 5 independent rubrics). Switch Role Replay is now unlocked.`,
        completedAt: new Date().toISOString(),
      });
    },
    [onComplete]
  );

  return (
    <CorporateEngine
      onReturnHome={onReturnHome}
      returnLabel={returnLabel}
      onLifecycleMilestone={handleMilestone}
    />
  );
};

export default CorporateAffairsWorkbench;
