import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_MSCS_STAGE_1 } from '../../data/inter/ent-mscs/stage1';
import { ENT_MSCS_STAGE_2 } from '../../data/inter/ent-mscs/stage2';
import { ENT_MSCS_STAGE_3 } from '../../data/inter/ent-mscs/stage3';
import { ENT_MSCS_STAGE_4 } from '../../data/inter/ent-mscs/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntMscsWorkbenchProps = SpecializedWorkbenchProps;

const ENT_MSCS_STAGES = [
  ENT_MSCS_STAGE_1,
  ENT_MSCS_STAGE_2,
  ENT_MSCS_STAGE_3,
  ENT_MSCS_STAGE_4,
];

export const EntMscsWorkbench: React.FC<EntMscsWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-mscs',
        clientName: 'Sahyadri Interstate Agro & Credit MSCS Ltd.',
        auditType: 'Multi-State Co-operative Society Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Multi-State Co-op Audit Cleared (${summary.combinedScore}/100)`
          : `Multi-State Co-op Audit Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Sec. 70 Central Registrar panel checks, ₹28.00 L book-entry-only JVs (JV-904 ₹18 L evergreening + JV-912 ₹10 L fake interest), ₹20.00 L Adjusted Profit, ₹25.00 L unauthorized Vindhya Infra equity (35% spousal stake), Sec. 63 reserves (₹5.00 L + ₹0.20 L), ₹710.00 L Adjusted BS, and Sec. 73 Modified Report + Central Registrar Special Report.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_MSCS_STAGES}
      campaignId="ent-mscs"
      campaignTitle="Multi-State Co-operative Society Audit — Sahyadri Interstate MSCS"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntMscsWorkbench;
