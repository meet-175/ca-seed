import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { PSU_CAG_TRIBUNAL_CASE } from '../../data/final/psu-cag-tribunal';

export type PsuAuditWorkbenchProps = SpecializedWorkbenchProps;

export const PsuAuditWorkbench: React.FC<PsuAuditWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={PSU_CAG_TRIBUNAL_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default PsuAuditWorkbench;
