import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA620_EXPERT_CLASH_CASE } from '../../data/final/sa620-expert-clash';

export type Sa620ExpertClashWorkbenchProps = SpecializedWorkbenchProps;

export const Sa620ExpertClashWorkbench: React.FC<
  Sa620ExpertClashWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA620_EXPERT_CLASH_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa620ExpertClashWorkbench;
