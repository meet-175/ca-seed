import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA610_CASE } from '../../data/inter/core-sa610';
import { FinalCaseEngine } from '../final-engine';

export type Sa610InternalAuditProps = SpecializedWorkbenchProps;

export const Sa610InternalAudit: React.FC<Sa610InternalAuditProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA610_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa610InternalAudit;
