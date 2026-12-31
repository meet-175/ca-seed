import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_TRUST_STAGE_1 } from '../../data/inter/ent-trust/stage1';
import { ENT_TRUST_STAGE_2 } from '../../data/inter/ent-trust/stage2';
import { ENT_TRUST_STAGE_3 } from '../../data/inter/ent-trust/stage3';
import { ENT_TRUST_STAGE_4 } from '../../data/inter/ent-trust/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntTrustWorkbenchProps = SpecializedWorkbenchProps;

const ENT_TRUST_STAGES = [
  ENT_TRUST_STAGE_1,
  ENT_TRUST_STAGE_2,
  ENT_TRUST_STAGE_3,
  ENT_TRUST_STAGE_4,
];

export const EntTrustWorkbench: React.FC<EntTrustWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-trust',
        clientName: 'Seva Jyoti Public Charitable Trust',
        auditType: 'Public Charitable Trust Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Charitable Trust Campaign Cleared (${summary.combinedScore}/100)`
          : `Charitable Trust Campaign Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across Deed/12AB/10BB scope, ₹20 L undirected corpus reclassification, ₹14 L disallowed application (88.89% → 73.00%, ₹24 L shortfall), ₹25 L Sec. 11(5)/13(1)(d) NCDs, ₹12 L Sec. 13(1)(c) related-party loan, ₹47 L Corpus gap, and SA 705 + Form 10BB reporting.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_TRUST_STAGES}
      campaignId="ent-trust"
      campaignTitle="Public Charitable Trust Complete Audit — Seva Jyoti Trust"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntTrustWorkbench;
