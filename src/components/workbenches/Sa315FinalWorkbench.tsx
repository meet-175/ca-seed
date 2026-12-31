import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA315_IT_MATRIX_CASE } from '../../data/final/sa315-it-matrix';

export type Sa315FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa315FinalWorkbench: React.FC<Sa315FinalWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA315_IT_MATRIX_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa315FinalWorkbench;
