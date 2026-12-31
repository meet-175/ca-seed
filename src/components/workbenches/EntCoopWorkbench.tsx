import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_COOP_STAGE_1 } from '../../data/inter/ent-coop/stage1';
import { ENT_COOP_STAGE_2 } from '../../data/inter/ent-coop/stage2';
import { ENT_COOP_STAGE_3 } from '../../data/inter/ent-coop/stage3';
import { ENT_COOP_STAGE_4 } from '../../data/inter/ent-coop/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntCoopWorkbenchProps = SpecializedWorkbenchProps;

const ENT_COOP_STAGES = [
  ENT_COOP_STAGE_1,
  ENT_COOP_STAGE_2,
  ENT_COOP_STAGE_3,
  ENT_COOP_STAGE_4,
];

export const EntCoopWorkbench: React.FC<EntCoopWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-coop',
        clientName: 'Kaveri Krishi & Gramin Co-op Credit Society Ltd.',
        auditType: 'Co-operative Society (State) Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Co-op Society Audit Campaign Cleared (${summary.combinedScore}/100)`
          : `Co-op Society Audit Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Bye-Laws 9/14/22/26, ₹32.00 L committee loan limit breach (₹18 L direct + ₹14 L split family loans), 20.00% overdue ratio, ₹15.00 L unauthorized Deccan Agro NCDs, ₹4.00 L excess Vice-Chair shares, ₹2.00 L Statutory Reserve, Grade C downgrade, and Special Report to the Registrar.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_COOP_STAGES}
      campaignId="ent-coop"
      campaignTitle="Co-operative Society (State) Audit — Kaveri Krishi Credit Society"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntCoopWorkbench;
