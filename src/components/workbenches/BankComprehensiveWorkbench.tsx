import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { BANK_REGULATORY_GAUNTLET_CASE } from '../../data/final/bank-regulatory-gauntlet';

export type BankComprehensiveWorkbenchProps = SpecializedWorkbenchProps;

export const BankComprehensiveWorkbench: React.FC<
  BankComprehensiveWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={BANK_REGULATORY_GAUNTLET_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default BankComprehensiveWorkbench;
