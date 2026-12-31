import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SAE_ASSURANCE_LAB_CASE } from '../../data/final/sae-assurance-lab';

export type SaeAssuranceWorkbenchProps = SpecializedWorkbenchProps;

export const SaeAssuranceWorkbench: React.FC<SaeAssuranceWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SAE_ASSURANCE_LAB_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default SaeAssuranceWorkbench;
