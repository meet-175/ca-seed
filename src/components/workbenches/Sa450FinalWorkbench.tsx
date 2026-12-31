import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA450_QUALITATIVE_TRAP_CASE } from '../../data/final/sa450-qualitative-trap';

export type Sa450FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa450FinalWorkbench: React.FC<Sa450FinalWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA450_QUALITATIVE_TRAP_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa450FinalWorkbench;
