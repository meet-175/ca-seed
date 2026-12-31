import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_LOCAL_STAGE_1 } from '../../data/inter/ent-local/stage1';
import { ENT_LOCAL_STAGE_2 } from '../../data/inter/ent-local/stage2';
import { ENT_LOCAL_STAGE_3 } from '../../data/inter/ent-local/stage3';
import { ENT_LOCAL_STAGE_4 } from '../../data/inter/ent-local/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntLocalWorkbenchProps = SpecializedWorkbenchProps;

const ENT_LOCAL_STAGES = [
  ENT_LOCAL_STAGE_1,
  ENT_LOCAL_STAGE_2,
  ENT_LOCAL_STAGE_3,
  ENT_LOCAL_STAGE_4,
];

export const EntLocalWorkbench: React.FC<EntLocalWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-local',
        clientName: 'Indrapura Municipal Council',
        auditType: 'Local Body (Municipality) Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Municipal Local Fund Audit Cleared (${summary.combinedScore}/100)`
          : `Municipal Local Fund Audit Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across NMAM fund checks, Property Tax DCB (75.00%), ₹14.00 L unbanked cash twist (₹11 L late + ₹3 L missing shortage), ₹12.00 L split e-tender works, ₹22.00 L overstated Water-Supply UC, ₹10.00 L Adjusted Surplus, ₹652.00 L Adjusted BS, and Modified Report + ₹48.00 L Part-II DLFA Observations.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_LOCAL_STAGES}
      campaignId="ent-local"
      campaignTitle="Local Body (Municipality) Audit — Indrapura Municipal Council"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntLocalWorkbench;
