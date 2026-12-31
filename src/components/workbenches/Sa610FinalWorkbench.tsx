import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA610_INSIDE_JOB_CASE } from '../../data/final/sa610-inside-job';

export type Sa610FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa610FinalWorkbench: React.FC<Sa610FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA610_INSIDE_JOB_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa610FinalWorkbench;
