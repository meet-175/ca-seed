import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_GOVT_STAGE_1 } from '../../data/inter/ent-govt/stage1';
import { ENT_GOVT_STAGE_2 } from '../../data/inter/ent-govt/stage2';
import { ENT_GOVT_STAGE_3 } from '../../data/inter/ent-govt/stage3';
import { ENT_GOVT_STAGE_4 } from '../../data/inter/ent-govt/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntGovtWorkbenchProps = SpecializedWorkbenchProps;

const ENT_GOVT_STAGES = [
  ENT_GOVT_STAGE_1,
  ENT_GOVT_STAGE_2,
  ENT_GOVT_STAGE_3,
  ENT_GOVT_STAGE_4,
];

export const EntGovtWorkbench: React.FC<EntGovtWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-govt',
        clientName: 'Directorate of Rural Irrigation & Minor Works (Demand No. 42)',
        auditType: 'Government Department Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Government Department Audit Cleared (${summary.combinedScore}/100)`
          : `Government Department Audit Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Demand No. 42 Appropriation checks (₹1,200.00 L grant), ₹32.00 L solo IT sanction (> ₹20 L DFPR cap), ₹18.00 L propriety & March-Rush breaches, ₹25.00 L illegal Rev→Cap shift, ₹45.00 L withheld MB-118 bill → ₹35.00 L Net Excess Over Grant (Art. 205 PAC), ₹14.00 L Sec. 17 obsolete stores write-down (usable ₹76.00 L), ₹1,445.00 L Adjusted Ledger, and formal C&AG Draft Inspection Report.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_GOVT_STAGES}
      campaignId="ent-govt"
      campaignTitle="Government Department Audit — Rural Irrigation (Demand No. 42)"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntGovtWorkbench;
