import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA701_CASE } from '../../data/inter/core-sa701';
import { FinalCaseEngine } from '../final-engine';

export type Sa701KamWorkbenchProps = SpecializedWorkbenchProps;

export const Sa701KamWorkbench: React.FC<Sa701KamWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA701_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa701KamWorkbench;
