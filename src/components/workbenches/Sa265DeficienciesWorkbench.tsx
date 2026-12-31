import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA265_CONTROL_GLITCH_CASE } from '../../data/final/sa265-control-glitch';

export type Sa265DeficienciesWorkbenchProps = SpecializedWorkbenchProps;

export const Sa265DeficienciesWorkbench: React.FC<Sa265DeficienciesWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA265_CONTROL_GLITCH_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa265DeficienciesWorkbench;
