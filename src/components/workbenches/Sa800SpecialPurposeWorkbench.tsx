import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA800_BESPOKE_AUDIT_CASE } from '../../data/final/sa800-bespoke-audit';

export type Sa800SpecialPurposeWorkbenchProps = SpecializedWorkbenchProps;

export const Sa800SpecialPurposeWorkbench: React.FC<
  Sa800SpecialPurposeWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA800_BESPOKE_AUDIT_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa800SpecialPurposeWorkbench;
