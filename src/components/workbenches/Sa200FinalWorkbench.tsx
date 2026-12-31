import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA200_ULTIMATUM_CASE } from '../../data/final/sa200-ultimatum';

export type Sa200FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa200FinalWorkbench: React.FC<Sa200FinalWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA200_ULTIMATUM_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa200FinalWorkbench;
