import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA520_DATA_ANOMALY_CASE } from '../../data/final/sa520-data-anomaly';

export type Sa520FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa520FinalWorkbench: React.FC<Sa520FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA520_DATA_ANOMALY_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa520FinalWorkbench;
