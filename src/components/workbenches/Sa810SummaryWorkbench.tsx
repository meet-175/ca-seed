import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA810_EXECUTIVE_SUMMARY_CASE } from '../../data/final/sa810-executive-summary';

export type Sa810SummaryWorkbenchProps = SpecializedWorkbenchProps;

export const Sa810SummaryWorkbench: React.FC<Sa810SummaryWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA810_EXECUTIVE_SUMMARY_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa810SummaryWorkbench;
