import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA402_SUBSERVICE_TRAP_CASE } from '../../data/final/sa402-subservice-trap';

export type Sa402AdvancedWorkbenchProps = SpecializedWorkbenchProps;

export const Sa402AdvancedWorkbench: React.FC<Sa402AdvancedWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA402_SUBSERVICE_TRAP_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa402AdvancedWorkbench;
