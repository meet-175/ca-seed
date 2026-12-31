import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA500_EVIDENCE_LOCKER_CASE } from '../../data/final/sa500-evidence-locker';

export type Sa500EvidenceLockerWorkbenchProps = SpecializedWorkbenchProps;

export const Sa500EvidenceLockerWorkbench: React.FC<
  Sa500EvidenceLockerWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA500_EVIDENCE_LOCKER_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa500EvidenceLockerWorkbench;
