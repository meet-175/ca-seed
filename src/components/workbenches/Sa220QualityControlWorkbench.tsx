import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA220_CASE } from '../../data/inter/core-sa220';
import { FinalCaseEngine } from '../final-engine';

export type Sa220QualityControlWorkbenchProps = SpecializedWorkbenchProps;

export const Sa220QualityControlWorkbench: React.FC<Sa220QualityControlWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={CORE_SA220_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa220QualityControlWorkbench;
