import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA510_SUCCESSORS_DILEMMA_CASE } from '../../data/final/sa510-successors-dilemma';

export type Sa510FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa510FinalWorkbench: React.FC<Sa510FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA510_SUCCESSORS_DILEMMA_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa510FinalWorkbench;
