import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA250_ENVIRONMENTAL_CASE } from '../../data/final/sa250-environmental';

export type Sa250LawsWorkbenchProps = SpecializedWorkbenchProps;

export const Sa250LawsWorkbench: React.FC<Sa250LawsWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA250_ENVIRONMENTAL_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa250LawsWorkbench;
