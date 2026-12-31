import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA300_MASTER_STRATEGY_CASE } from '../../data/final/sa300-master-strategy';

export type Sa300FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa300FinalWorkbench: React.FC<Sa300FinalWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA300_MASTER_STRATEGY_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa300FinalWorkbench;
