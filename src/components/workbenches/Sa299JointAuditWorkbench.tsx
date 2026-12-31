import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA299_SHARED_LIABILITY_CASE } from '../../data/final/sa299-shared-liability';

export type Sa299JointAuditWorkbenchProps = SpecializedWorkbenchProps;

export const Sa299JointAuditWorkbench: React.FC<Sa299JointAuditWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA299_SHARED_LIABILITY_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa299JointAuditWorkbench;
