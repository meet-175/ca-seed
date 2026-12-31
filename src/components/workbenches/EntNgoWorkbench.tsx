import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_NGO_STAGE_1 } from '../../data/inter/ent-ngo/stage1';
import { ENT_NGO_STAGE_2 } from '../../data/inter/ent-ngo/stage2';
import { ENT_NGO_STAGE_3 } from '../../data/inter/ent-ngo/stage3';
import { ENT_NGO_STAGE_4 } from '../../data/inter/ent-ngo/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntNgoWorkbenchProps = SpecializedWorkbenchProps;

const ENT_NGO_STAGES = [
  ENT_NGO_STAGE_1,
  ENT_NGO_STAGE_2,
  ENT_NGO_STAGE_3,
  ENT_NGO_STAGE_4,
];

export const EntNgoWorkbench: React.FC<EntNgoWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-ngo',
        clientName: 'Aasha Rural Health Foundation',
        auditType: 'NGO With Foreign Contributions Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `NGO FCRA Audit Campaign Cleared (${summary.combinedScore}/100)`
          : `NGO FCRA Audit Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across FCRA Sec. 17 National Industrial Bank setup (₹8 L Deccan Commercial Bank + ₹14 L Local Bank commingling = ₹22 L), ₹12 L Sec. 7 sub-grant, ₹36 L True FC Admin (24.00% > 20% cap), ₹20 L mislabelled FC PPE (₹4 L missing pump), mandatory Form 10B, and SA 705 Report + Compliance Memo.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_NGO_STAGES}
      campaignId="ent-ngo"
      campaignTitle="NGO With Foreign Contributions Audit — Aasha Rural Health Foundation"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntNgoWorkbench;
