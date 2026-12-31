import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { KAVERI_GROUP_CASE } from '../../data/final/kaveri-group';

export type Sa600GroupAuditWorkbenchProps = SpecializedWorkbenchProps;

export const Sa600GroupAuditWorkbench: React.FC<Sa600GroupAuditWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={KAVERI_GROUP_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa600GroupAuditWorkbench;
