import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { INTERNAL_AUDIT_SHIELD_CASE } from '../../data/final/internal-audit-shield';

export type InternalAuditWorkbenchProps = SpecializedWorkbenchProps;

export const InternalAuditWorkbench: React.FC<InternalAuditWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={INTERNAL_AUDIT_SHIELD_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default InternalAuditWorkbench;
