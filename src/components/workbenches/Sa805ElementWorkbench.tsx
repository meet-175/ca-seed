import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA805_ELEMENT_AUDIT_CASE } from '../../data/final/sa805-element-audit';

export type Sa805ElementWorkbenchProps = SpecializedWorkbenchProps;

export const Sa805ElementWorkbench: React.FC<Sa805ElementWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA805_ELEMENT_AUDIT_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa805ElementWorkbench;
