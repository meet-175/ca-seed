import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA320_MATERIALITY_COCKPIT_CASE } from '../../data/final/sa320-materiality-cockpit';

export type Sa320FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa320FinalWorkbench: React.FC<Sa320FinalWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA320_MATERIALITY_COCKPIT_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa320FinalWorkbench;
