import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_LLP_STAGE_1 } from '../../data/inter/ent-llp/stage1';
import { ENT_LLP_STAGE_2 } from '../../data/inter/ent-llp/stage2';
import { ENT_LLP_STAGE_3 } from '../../data/inter/ent-llp/stage3';
import { ENT_LLP_STAGE_4 } from '../../data/inter/ent-llp/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntLlpWorkbenchProps = SpecializedWorkbenchProps;

const ENT_LLP_STAGES = [
  ENT_LLP_STAGE_1,
  ENT_LLP_STAGE_2,
  ENT_LLP_STAGE_3,
  ENT_LLP_STAGE_4,
];

export const EntLlpWorkbench: React.FC<EntLlpWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-llp',
        clientName: 'M/s Deccan MedTech Solutions LLP',
        auditType: 'Limited Liability Partnership Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `LLP Audit Campaign Cleared (${summary.combinedScore}/100)`
          : `LLP Audit Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Small LLP & Rule 24 audit applicability, Rule 23(2) non-cash valuation, Form 8 solvency deficit, Form 11 delay, and SA 705/570 reporting.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_LLP_STAGES}
      campaignId="ent-llp"
      campaignTitle="LLP Complete Audit — Deccan MedTech Solutions LLP"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntLlpWorkbench;
