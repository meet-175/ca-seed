import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA210_ULTIMATUM_CASE } from '../../data/final/sa210-ultimatum';

export type Sa210FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa210FinalWorkbench: React.FC<Sa210FinalWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA210_ULTIMATUM_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa210FinalWorkbench;
