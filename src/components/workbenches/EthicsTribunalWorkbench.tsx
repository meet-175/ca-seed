import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { ETHICAL_TRIBUNAL_CASE } from '../../data/final/ethical-tribunal';

export type EthicsTribunalWorkbenchProps = SpecializedWorkbenchProps;

export const EthicsTribunalWorkbench: React.FC<EthicsTribunalWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={ETHICAL_TRIBUNAL_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EthicsTribunalWorkbench;
