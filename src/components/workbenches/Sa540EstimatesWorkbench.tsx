import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA540_RANGE_REASONABLENESS_CASE } from '../../data/final/sa540-range-reasonableness';

export type Sa540EstimatesWorkbenchProps = SpecializedWorkbenchProps;

export const Sa540EstimatesWorkbench: React.FC<Sa540EstimatesWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA540_RANGE_REASONABLENESS_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa540EstimatesWorkbench;
