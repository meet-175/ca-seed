import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA570_FINAL_COUNTDOWN_CASE } from '../../data/final/sa570-final-countdown';

export type Sa570FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa570FinalWorkbench: React.FC<Sa570FinalWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA570_FINAL_COUNTDOWN_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa570FinalWorkbench;
