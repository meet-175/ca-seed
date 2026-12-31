import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA705_TRIAGE_MATRIX_CASE } from '../../data/final/sa705-triage-matrix';

export type Sa705ModificationWorkbenchProps = SpecializedWorkbenchProps;

export const Sa705ModificationWorkbench: React.FC<
  Sa705ModificationWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA705_TRIAGE_MATRIX_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa705ModificationWorkbench;
