import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_HOTEL_STAGE_1 } from '../../data/inter/ent-hotel/stage1';
import { ENT_HOTEL_STAGE_2 } from '../../data/inter/ent-hotel/stage2';
import { ENT_HOTEL_STAGE_3 } from '../../data/inter/ent-hotel/stage3';
import { ENT_HOTEL_STAGE_4 } from '../../data/inter/ent-hotel/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntHotelWorkbenchProps = SpecializedWorkbenchProps;

const ENT_HOTEL_STAGES = [
  ENT_HOTEL_STAGE_1,
  ENT_HOTEL_STAGE_2,
  ENT_HOTEL_STAGE_3,
  ENT_HOTEL_STAGE_4,
];

export const EntHotelWorkbench: React.FC<EntHotelWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-hotel',
        clientName: 'Malwa Heritage Palace Hotels Pvt. Ltd.',
        auditType: 'Hotel Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Hotel Audit Cleared (${summary.combinedScore}/100)`
          : `Hotel Audit Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across FRONTDESK_SUP / BAR_POS_VOID controls, 420 unaccounted room nights (₹21.00 L skimmed cash) + ₹9.00 L bar KOT voids (₹30.00 L total fraud), ₹8.00 L cellar/F&B loss (₹5.50 L liquor match!), ₹12.00 L torn linen, ₹15.00 L deferred wedding advances (Advances ₹90.00 L), ₹60 → ₹25.00 L PBT, ₹1,190.00 L Adjusted BS, and SA 705 Modified Report + Sec. 143(12) Escalation + CARO cl. (xi).`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_HOTEL_STAGES}
      campaignId="ent-hotel"
      campaignTitle="Hotel Complete Audit — Malwa Heritage Palace Hotels"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntHotelWorkbench;
