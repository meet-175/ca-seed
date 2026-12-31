import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA700_FINAL_DRAFT_CASE } from '../../data/final/sa700-final-draft';

export type Sa700FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa700FinalWorkbench: React.FC<Sa700FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA700_FINAL_DRAFT_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa700FinalWorkbench;
