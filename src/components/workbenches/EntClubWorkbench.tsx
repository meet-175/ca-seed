import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_CLUB_STAGE_1 } from '../../data/inter/ent-club/stage1';
import { ENT_CLUB_STAGE_2 } from '../../data/inter/ent-club/stage2';
import { ENT_CLUB_STAGE_3 } from '../../data/inter/ent-club/stage3';
import { ENT_CLUB_STAGE_4 } from '../../data/inter/ent-club/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntClubWorkbenchProps = SpecializedWorkbenchProps;

const ENT_CLUB_STAGES = [
  ENT_CLUB_STAGE_1,
  ENT_CLUB_STAGE_2,
  ENT_CLUB_STAGE_3,
  ENT_CLUB_STAGE_4,
];

export const EntClubWorkbench: React.FC<EntClubWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-club',
        clientName: 'The Malabar Gymkhana & Recreation Club',
        auditType: 'Club Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Club Audit Campaign Cleared (${summary.combinedScore}/100)`
          : `Club Audit Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Bye-Laws & FL-III licence checks, unauthorised ₹6.00 L arrears write-off, ₹3.50 L bar shortage, ₹12.00 L entrance fee capitalisation, mutuality tax, and SA 705 reporting.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_CLUB_STAGES}
      campaignId="ent-club"
      campaignTitle="Club Complete Audit — The Malabar Gymkhana & Recreation Club"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntClubWorkbench;
