import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA530_STATISTICAL_AUDITOR_CASE } from '../../data/final/sa530-statistical-auditor';

export type Sa530FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa530FinalWorkbench: React.FC<Sa530FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA530_STATISTICAL_AUDITOR_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa530FinalWorkbench;
