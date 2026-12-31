import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA300_CASE } from '../../data/inter/core-sa300';
import { FinalCaseEngine } from '../final-engine';

export type Sa300StrategyWorkbenchProps = SpecializedWorkbenchProps;

export const Sa300StrategyWorkbench: React.FC<Sa300StrategyWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA300_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa300StrategyWorkbench;
