import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA720_GLOSSY_ANNUAL_REPORT_CASE } from '../../data/final/sa720-glossy-annual-report';

export type Sa720OtherInfoWorkbenchProps = SpecializedWorkbenchProps;

export const Sa720OtherInfoWorkbench: React.FC<
  Sa720OtherInfoWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA720_GLOSSY_ANNUAL_REPORT_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa720OtherInfoWorkbench;
