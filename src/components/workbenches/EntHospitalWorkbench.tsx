import React, { useCallback } from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { ENT_HOSPITAL_STAGE_1 } from '../../data/inter/ent-hospital/stage1';
import { ENT_HOSPITAL_STAGE_2 } from '../../data/inter/ent-hospital/stage2';
import { ENT_HOSPITAL_STAGE_3 } from '../../data/inter/ent-hospital/stage3';
import { ENT_HOSPITAL_STAGE_4 } from '../../data/inter/ent-hospital/stage4';
import { CampaignRunner, type CampaignSummaryResult } from '../final-engine';

export type EntHospitalWorkbenchProps = SpecializedWorkbenchProps;

const ENT_HOSPITAL_STAGES = [
  ENT_HOSPITAL_STAGE_1,
  ENT_HOSPITAL_STAGE_2,
  ENT_HOSPITAL_STAGE_3,
  ENT_HOSPITAL_STAGE_4,
];

export const EntHospitalWorkbench: React.FC<EntHospitalWorkbenchProps> = (props) => {
  const { onComplete } = props;

  const handleCampaignComplete = useCallback(
    (summary: CampaignSummaryResult) => {
      const passed = summary.combinedScore >= 50;
      onComplete({
        clientId: 'ent-hospital',
        clientName: 'Narmada Multispeciality Hospital Pvt. Ltd.',
        auditType: 'Hospital Complete Audit (4-Stage Campaign)',
        score: summary.combinedScore,
        maxScore: summary.maxScore,
        passed,
        riskDelta: passed ? -6 : 8,
        localAuditRisk: Math.max(0, 100 - summary.combinedScore),
        redPenTriggered: !passed,
        rippleHeadline: passed
          ? `Hospital Audit Cleared (${summary.combinedScore}/100)`
          : `Hospital Audit Flagged (${summary.combinedScore}/100)`,
        rippleDetail: `Completed ${summary.completedStagesCount}/${summary.stagesCount} stages across shared BILL_ADMIN HIS controls, ₹18.00 L billing-after-discharge twist, ₹11.00 L expired/missing pharmacy (stock ₹79.00 L), ₹24.00 L disallowed TPA claims (Net TPA ₹168.00 L), ₹15.00 L MRI repairs-in-PPE (Net PPE ₹905.00 L), ₹14.00 L doctor accruals (zero Sec. 194J TDS), ₹120 → ₹38.00 L PBT, ₹1,306.00 L Adjusted BS, and SA 705 Modified Report + SA 265 Internal Control Letter.`,
        completedAt: summary.completedAt,
      });
    },
    [onComplete]
  );

  return (
    <CampaignRunner
      stages={ENT_HOSPITAL_STAGES}
      campaignId="ent-hospital"
      campaignTitle="Hospital Complete Audit — Narmada Multispeciality Hospital"
      mode="inter"
      careerState={props.careerState}
      onComplete={handleCampaignComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EntHospitalWorkbench;
