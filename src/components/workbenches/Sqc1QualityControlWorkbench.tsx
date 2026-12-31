import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SQC1_CRISIS_CASE } from '../../data/final/sqc1-crisis';

export type Sqc1QualityControlWorkbenchProps = SpecializedWorkbenchProps;

export const Sqc1QualityControlWorkbench: React.FC<
  Sqc1QualityControlWorkbenchProps
> = (props) => {
  return (
    <FinalCaseEngine
      caseData={SQC1_CRISIS_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sqc1QualityControlWorkbench;
