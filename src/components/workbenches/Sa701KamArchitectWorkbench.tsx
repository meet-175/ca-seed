import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA701_KAM_ARCHITECT_CASE } from '../../data/final/sa701-kam-architect';

export type Sa701KamArchitectWorkbenchProps = SpecializedWorkbenchProps;

export const Sa701KamArchitectWorkbench: React.FC<
  Sa701KamArchitectWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA701_KAM_ARCHITECT_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa701KamArchitectWorkbench;
