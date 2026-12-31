import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SQC1_TRIBUNAL_CASE } from '../../data/final/sqc1-tribunal';

export type Sqc1PeerReviewWorkbenchProps = SpecializedWorkbenchProps;

export const Sqc1PeerReviewWorkbench: React.FC<
  Sqc1PeerReviewWorkbenchProps
> = (props) => {
  return (
    <FinalCaseEngine
      caseData={SQC1_TRIBUNAL_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sqc1PeerReviewWorkbench;
