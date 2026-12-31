import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_SOLE_STAGE_1 } from '../../data/inter/ent-sole/stage1';
import { ENT_SOLE_STAGE_2 } from '../../data/inter/ent-sole/stage2';
import { ENT_SOLE_STAGE_3 } from '../../data/inter/ent-sole/stage3';
import { ENT_SOLE_STAGE_4 } from '../../data/inter/ent-sole/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntSoleWorkbenchProps = SpecializedWorkbenchProps;

const ENT_SOLE_STAGES = [
  ENT_SOLE_STAGE_1,
  ENT_SOLE_STAGE_2,
  ENT_SOLE_STAGE_3,
  ENT_SOLE_STAGE_4,
];

export const EntSoleWorkbench: React.FC<EntSoleWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-sole',
        clientName: 'M/s Konkan Spice & Specialty Foods',
        auditType: 'Sole Proprietorship Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Sole Proprietorship Campaign Cleared (${summary.combinedScore}/100)`
          : `Sole Proprietorship Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across entity scope boundary, unrecorded cash sales (Sec. 44AB), personal drawings, mixed personal loans (Sec. 269SS), and SA 705/Form 3CB–3CD reporting.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_SOLE_STAGES}
      campaignId="ent-sole"
      campaignTitle="Sole Proprietorship Complete Audit — Konkan Spice & Specialty Foods"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntSoleWorkbench;
