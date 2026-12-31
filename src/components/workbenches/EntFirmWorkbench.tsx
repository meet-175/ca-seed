import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_FIRM_STAGE_1 } from '../../data/inter/ent-firm/stage1';
import { ENT_FIRM_STAGE_2 } from '../../data/inter/ent-firm/stage2';
import { ENT_FIRM_STAGE_3 } from '../../data/inter/ent-firm/stage3';
import { ENT_FIRM_STAGE_4 } from '../../data/inter/ent-firm/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntFirmWorkbenchProps = SpecializedWorkbenchProps;

const ENT_FIRM_STAGES = [
  ENT_FIRM_STAGE_1,
  ENT_FIRM_STAGE_2,
  ENT_FIRM_STAGE_3,
  ENT_FIRM_STAGE_4,
];

export const EntFirmWorkbench: React.FC<EntFirmWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-firm',
        clientName: 'M/s Sahyadri Precision Components',
        auditType: 'Partnership Firm Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Partnership Audit Campaign Cleared (${summary.combinedScore}/100)`
          : `Partnership Audit Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Partnership Deed compliance, Sec. 44AB, Sec. 40(b), AS 26 Goodwill, and Sec. 37 dispute reporting.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_FIRM_STAGES}
      campaignId="ent-firm"
      campaignTitle="Partnership Firm Complete Audit — Sahyadri Precision Components"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntFirmWorkbench;
