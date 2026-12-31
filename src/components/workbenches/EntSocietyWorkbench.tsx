import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_SOCIETY_STAGE_1 } from '../../data/inter/ent-society/stage1';
import { ENT_SOCIETY_STAGE_2 } from '../../data/inter/ent-society/stage2';
import { ENT_SOCIETY_STAGE_3 } from '../../data/inter/ent-society/stage3';
import { ENT_SOCIETY_STAGE_4 } from '../../data/inter/ent-society/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntSocietyWorkbenchProps = SpecializedWorkbenchProps;

const ENT_SOCIETY_STAGES = [
  ENT_SOCIETY_STAGE_1,
  ENT_SOCIETY_STAGE_2,
  ENT_SOCIETY_STAGE_3,
  ENT_SOCIETY_STAGE_4,
];

export const EntSocietyWorkbench: React.FC<EntSocietyWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-society',
        clientName: 'Navrang Cultural & Literary Society',
        auditType: 'Registered Society Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Society Audit Campaign Cleared (${summary.combinedScore}/100)`
          : `Society Audit Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Bye-Law 10 quorum & Registrar checks, ₹14.50 L unapproved expenses (split bills + no-quorum), ₹8.00 L deferred restricted grant, ₹18.00 L FD shortfall, ₹3.00 L missing sound board, and SA 705 Report + SA 265 Committee Letter.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_SOCIETY_STAGES}
      campaignId="ent-society"
      campaignTitle="Registered Society Complete Audit — Navrang Cultural Society"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntSocietyWorkbench;
