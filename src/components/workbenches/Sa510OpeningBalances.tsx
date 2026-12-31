import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA510_CASE } from '../../data/inter/core-sa510';
import { FinalCaseEngine } from '../final-engine';

export type Sa510OpeningBalancesProps = SpecializedWorkbenchProps;

export const Sa510OpeningBalances: React.FC<Sa510OpeningBalancesProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA510_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa510OpeningBalances;
