import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA265_CASE } from '../../data/inter/core-sa265';
import { FinalCaseEngine } from '../final-engine';

export type Sa265ManagementLetterProps = SpecializedWorkbenchProps;

export const Sa265ManagementLetter: React.FC<Sa265ManagementLetterProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA265_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa265ManagementLetter;
