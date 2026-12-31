import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA520_CASE } from '../../data/inter/core-sa520';
import { FinalCaseEngine } from '../final-engine';

export type Sa520AnalyticsWorkbenchProps = SpecializedWorkbenchProps;

export const Sa520AnalyticsWorkbench: React.FC<Sa520AnalyticsWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA520_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa520AnalyticsWorkbench;
