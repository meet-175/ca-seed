import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA560_POST_REPORT_DISCOVERY_CASE } from '../../data/final/sa560-post-report-discovery';

export type Sa560FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa560FinalWorkbench: React.FC<Sa560FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA560_POST_REPORT_DISCOVERY_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa560FinalWorkbench;
