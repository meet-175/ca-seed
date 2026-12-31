import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA580_THE_STANDOFF_CASE } from '../../data/final/sa580-the-standoff';

export type Sa580FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa580FinalWorkbench: React.FC<Sa580FinalWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA580_THE_STANDOFF_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa580FinalWorkbench;
