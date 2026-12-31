import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { RISK_COMMAND_CENTER_CASE } from '../../data/final/risk-command-center';

export type RiskBasedAuditWorkbenchProps = SpecializedWorkbenchProps;

export const RiskBasedAuditWorkbench: React.FC<RiskBasedAuditWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={RISK_COMMAND_CENTER_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default RiskBasedAuditWorkbench;
