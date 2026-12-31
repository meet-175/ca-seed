import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_CINEMA_STAGE_1 } from '../../data/inter/ent-cinema/stage1';
import { ENT_CINEMA_STAGE_2 } from '../../data/inter/ent-cinema/stage2';
import { ENT_CINEMA_STAGE_3 } from '../../data/inter/ent-cinema/stage3';
import { ENT_CINEMA_STAGE_4 } from '../../data/inter/ent-cinema/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntCinemaWorkbenchProps = SpecializedWorkbenchProps;

const ENT_CINEMA_STAGES = [
  ENT_CINEMA_STAGE_1,
  ENT_CINEMA_STAGE_2,
  ENT_CINEMA_STAGE_3,
  ENT_CINEMA_STAGE_4,
];

export const EntCinemaWorkbench: React.FC<EntCinemaWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-cinema',
        clientName: 'M/s Royal Plaza Multiplex Pvt. Ltd.',
        auditType: 'Cinema Theatre Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Cinema Audit Campaign Cleared (${summary.combinedScore}/100)`
          : `Cinema Audit Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Fire NOC & offline POS checks, 10,000 unreconciled tickets (₹15.00 L net / ₹17.70 L gross), ₹6.00 L extra CineMax film hire, ₹2.50 L F&B shortage (+₹1.20 L ITC flag), ₹4.00 L scrapped projector, and SA 705 Revenue Verification reporting.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_CINEMA_STAGES}
      campaignId="ent-cinema"
      campaignTitle="Cinema Theatre Complete Audit — Royal Plaza Multiplex"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntCinemaWorkbench;
