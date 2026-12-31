import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA240_WHISTLEBLOWER_CASE } from '../../data/final/sa240-whistleblower';

export type Sa240FraudWorkbenchProps = SpecializedWorkbenchProps;

export const Sa240FraudWorkbench: React.FC<Sa240FraudWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA240_WHISTLEBLOWER_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa240FraudWorkbench;
