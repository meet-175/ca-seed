import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_HP_STAGE_1 } from '../../data/inter/ent-hp/stage1';
import { ENT_HP_STAGE_2 } from '../../data/inter/ent-hp/stage2';
import { ENT_HP_STAGE_3 } from '../../data/inter/ent-hp/stage3';
import { ENT_HP_STAGE_4 } from '../../data/inter/ent-hp/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntHpWorkbenchProps = SpecializedWorkbenchProps;

const ENT_HP_STAGES = [
  ENT_HP_STAGE_1,
  ENT_HP_STAGE_2,
  ENT_HP_STAGE_3,
  ENT_HP_STAGE_4,
];

export const EntHpWorkbench: React.FC<EntHpWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-hp',
        clientName: 'Vindhya Wheels & Equipment Finance Ltd.',
        auditType: 'Hire Purchase & Leasing Company Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Hire Purchase & Leasing Audit Cleared (${summary.combinedScore}/100)`
          : `Hire Purchase & Leasing Audit Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across RBI 50/50 PBC (58.65% / 65.31%), missing RTO Form-34 liens (₹24.00 L), ₹18.00 L front-loaded HP charges (SoD), ₹10.00 L AS 19 Lease Equalisation, ₹19.00 L repossessed yard overvaluation twist (₹48 → ₹29 L NRV), ₹120.00 L >90 DPD NPAs (₹9 L int. reversal + ₹12 L provision), ₹75 → ₹7.00 L PBT, ₹1,302.00 L Adjusted BS, and Modified Report + CARO cl. (xvi) + RBI NBFC Auditor’s Report.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_HP_STAGES}
      campaignId="ent-hp"
      campaignTitle="Hire Purchase & Leasing Audit — Vindhya Wheels & Equipment Finance"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntHpWorkbench;
