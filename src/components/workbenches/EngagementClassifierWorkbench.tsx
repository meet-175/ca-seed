import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { ENGAGEMENT_CLASSIFIER_CASE } from '../../data/final/engagement-classifier';

export type EngagementClassifierWorkbenchProps = SpecializedWorkbenchProps;

export const EngagementClassifierWorkbench: React.FC<
  EngagementClassifierWorkbenchProps
> = (props) => {
  return (
    <FinalCaseEngine
      caseData={ENGAGEMENT_CLASSIFIER_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default EngagementClassifierWorkbench;
