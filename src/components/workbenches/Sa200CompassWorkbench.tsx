import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA200_CASE } from '../../data/inter/core-sa200';
import { FinalCaseEngine } from '../final-engine';

export type Sa200CompassWorkbenchProps = SpecializedWorkbenchProps;

export const Sa200CompassWorkbench: React.FC<Sa200CompassWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA200_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa200CompassWorkbench;
