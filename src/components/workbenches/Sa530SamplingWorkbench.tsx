import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA530_CASE } from '../../data/inter/core-sa530';
import { FinalCaseEngine } from '../final-engine';

export type Sa530SamplingWorkbenchProps = SpecializedWorkbenchProps;

export const Sa530SamplingWorkbench: React.FC<Sa530SamplingWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA530_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa530SamplingWorkbench;
