import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_SCHOOL_STAGE_1 } from '../../data/inter/ent-school/stage1';
import { ENT_SCHOOL_STAGE_2 } from '../../data/inter/ent-school/stage2';
import { ENT_SCHOOL_STAGE_3 } from '../../data/inter/ent-school/stage3';
import { ENT_SCHOOL_STAGE_4 } from '../../data/inter/ent-school/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntSchoolWorkbenchProps = SpecializedWorkbenchProps;

const ENT_SCHOOL_STAGES = [
  ENT_SCHOOL_STAGE_1,
  ENT_SCHOOL_STAGE_2,
  ENT_SCHOOL_STAGE_3,
  ENT_SCHOOL_STAGE_4,
];

export const EntSchoolWorkbench: React.FC<EntSchoolWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-school',
        clientName: 'Nalanda Horizon Public School (Vidya Vikas Trust)',
        auditType: 'Educational Institution Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Educational Institution Campaign Cleared (${summary.combinedScore}/100)`
          : `Educational Institution Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Trust Deed governance, sequential advance-fee cut-off, capitation risk, fund-wise Sec. 11(5)/13(1)(d) checks, 85.56% application test, and SA 705 reporting.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_SCHOOL_STAGES}
      campaignId="ent-school"
      campaignTitle="Educational Institution Complete Audit — Nalanda Horizon Public School"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntSchoolWorkbench;
