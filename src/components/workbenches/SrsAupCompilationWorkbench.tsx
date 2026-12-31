import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SRS_NO_ASSURANCE_CASE } from '../../data/final/srs-no-assurance';

export type SrsAupCompilationWorkbenchProps = SpecializedWorkbenchProps;

export const SrsAupCompilationWorkbench: React.FC<
  SrsAupCompilationWorkbenchProps
> = (props) => {
  return (
    <FinalCaseEngine
      caseData={SRS_NO_ASSURANCE_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default SrsAupCompilationWorkbench;
