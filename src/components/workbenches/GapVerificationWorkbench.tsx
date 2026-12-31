import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_VERIFICATION_CASE } from '../../data/inter/gap-verification';
import { FinalCaseEngine } from '../final-engine';

export type GapVerificationWorkbenchProps = SpecializedWorkbenchProps;

export const GapVerificationWorkbench: React.FC<GapVerificationWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_VERIFICATION_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapVerificationWorkbench;
