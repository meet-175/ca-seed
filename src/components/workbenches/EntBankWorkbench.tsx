import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_BANK_STAGE_1 } from '../../data/inter/ent-bank/stage1';
import { ENT_BANK_STAGE_2 } from '../../data/inter/ent-bank/stage2';
import { ENT_BANK_STAGE_3 } from '../../data/inter/ent-bank/stage3';
import { ENT_BANK_STAGE_4 } from '../../data/inter/ent-bank/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntBankWorkbenchProps = SpecializedWorkbenchProps;

const ENT_BANK_STAGES = [
  ENT_BANK_STAGE_1,
  ENT_BANK_STAGE_2,
  ENT_BANK_STAGE_3,
  ENT_BANK_STAGE_4,
];

export const EntBankWorkbench: React.FC<EntBankWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-bank',
        clientName: 'Deccan Pragati Bank Ltd. — Shivaji Nagar Branch (0418)',
        auditType: 'Bank Branch Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Bank Branch Audit Cleared (${summary.combinedScore}/100)`
          : `Bank Branch Audit Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across ₹15,000.00 L Branch TB, ₹2.00 L vault cash shortage + 11 retention-limit breaches, ₹18.00 L DEAF overdue & ₹35.00 L stale inter-branch debits (₹53 L LFAR flag), *Aarya Textiles* (₹450 L restructured kept Standard) + *Sahyadri Cold Chain* (₹250 L out-of-order CC w/ ₹5 L circular credit) → GNPA ₹1,000.00 L (11.76%), ₹36 L int. rev. + ₹105 L 15% prov., ₹143.00 L total MOC (₹270 → ₹127.00 L profit), and Modified Report + Revised LFAR.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_BANK_STAGES}
      campaignId="ent-bank"
      campaignTitle="Bank Branch Complete Audit — Deccan Pragati Bank (0418)"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntBankWorkbench;
