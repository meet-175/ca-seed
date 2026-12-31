import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { GREENWASH_INC_CASE } from '../../data/final/greenwash-inc';

export type EsgAssuranceWorkbenchProps = SpecializedWorkbenchProps;

export const EsgAssuranceWorkbench: React.FC<EsgAssuranceWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={GREENWASH_INC_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EsgAssuranceWorkbench;
