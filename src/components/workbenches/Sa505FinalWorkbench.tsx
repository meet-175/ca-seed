import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA505_AUTHENTICITY_LAB_CASE } from '../../data/final/sa505-authenticity-lab';

export type Sa505FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa505FinalWorkbench: React.FC<Sa505FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA505_AUTHENTICITY_LAB_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa505FinalWorkbench;
