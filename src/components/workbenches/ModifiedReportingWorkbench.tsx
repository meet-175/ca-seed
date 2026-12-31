import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { GRAND_FINALE_CASE } from '../../data/final/grand-finale';

export type ModifiedReportingWorkbenchProps = SpecializedWorkbenchProps;

export const ModifiedReportingWorkbench: React.FC<
  ModifiedReportingWorkbenchProps
> = (props) => {
  return (
    <FinalCaseEngine
      caseData={GRAND_FINALE_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default ModifiedReportingWorkbench;
