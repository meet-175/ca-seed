import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA706_PLACEMENT_PUZZLE_CASE } from '../../data/final/sa706-placement-puzzle';

export type Sa706EomWorkbenchProps = SpecializedWorkbenchProps;

export const Sa706EomWorkbench: React.FC<Sa706EomWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA706_PLACEMENT_PUZZLE_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa706EomWorkbench;
