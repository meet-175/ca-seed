import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { PFI_STARTUP_PITCH_CASE } from '../../data/final/pfi-startup-pitch';

export type PfiAssuranceWorkbenchProps = SpecializedWorkbenchProps;

export const PfiAssuranceWorkbench: React.FC<PfiAssuranceWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={PFI_STARTUP_PITCH_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default PfiAssuranceWorkbench;
