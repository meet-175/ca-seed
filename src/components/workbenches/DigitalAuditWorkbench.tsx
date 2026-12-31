import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { CYBER_HEIST_CASE } from '../../data/final/cyber-heist';

export type DigitalAuditWorkbenchProps = SpecializedWorkbenchProps;

export const DigitalAuditWorkbench: React.FC<DigitalAuditWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={CYBER_HEIST_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default DigitalAuditWorkbench;
