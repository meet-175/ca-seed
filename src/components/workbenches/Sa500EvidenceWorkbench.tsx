import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { CORE_SA500_CASE } from '../../data/inter/core-sa500';
import { FinalCaseEngine } from '../final-engine';

export type Sa500EvidenceWorkbenchProps = SpecializedWorkbenchProps;

export const Sa500EvidenceWorkbench: React.FC<Sa500EvidenceWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={CORE_SA500_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa500EvidenceWorkbench;
