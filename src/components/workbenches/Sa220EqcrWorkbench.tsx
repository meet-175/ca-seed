import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA220_EQCR_VETO_CASE } from '../../data/final/sa220-eqcr-veto';

export type Sa220EqcrWorkbenchProps = SpecializedWorkbenchProps;

export const Sa220EqcrWorkbench: React.FC<Sa220EqcrWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA220_EQCR_VETO_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa220EqcrWorkbench;
