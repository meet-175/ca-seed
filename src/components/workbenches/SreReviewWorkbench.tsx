import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SRE_REVIEW_LAB_CASE } from '../../data/final/sre-review-lab';

export type SreReviewWorkbenchProps = SpecializedWorkbenchProps;

export const SreReviewWorkbench: React.FC<SreReviewWorkbenchProps> = (props) => {
  return (
    <FinalCaseEngine
      caseData={SRE_REVIEW_LAB_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default SreReviewWorkbench;
