import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { MA_DETECTIVE_FORENSIC_CASE } from '../../data/final/ma-detective-forensic';

export type ForensicDueDiligenceWorkbenchProps = SpecializedWorkbenchProps;

export const ForensicDueDiligenceWorkbench: React.FC<
  ForensicDueDiligenceWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={MA_DETECTIVE_FORENSIC_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default ForensicDueDiligenceWorkbench;
