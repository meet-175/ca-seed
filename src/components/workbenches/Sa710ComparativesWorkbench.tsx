import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA710_TIME_TRAVELER_CASE } from '../../data/final/sa710-time-traveler';

export type Sa710ComparativesWorkbenchProps = SpecializedWorkbenchProps;

export const Sa710ComparativesWorkbench: React.FC<
  Sa710ComparativesWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA710_TIME_TRAVELER_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa710ComparativesWorkbench;
