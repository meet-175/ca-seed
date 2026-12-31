import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { MINISTRY_INFRASTRUCTURE_CASE } from '../../data/final/ministry-infrastructure';

export type MinistryInfrastructureWorkbenchProps = SpecializedWorkbenchProps;

export const MinistryInfrastructureWorkbench: React.FC<
  MinistryInfrastructureWorkbenchProps
> = (props) => {
  return (
    <FinalCaseEngine
      caseData={MINISTRY_INFRASTRUCTURE_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default MinistryInfrastructureWorkbench;
