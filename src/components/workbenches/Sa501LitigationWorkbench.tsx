import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA501_LEGAL_SHOWDOWN_CASE } from '../../data/final/sa501-legal-showdown';

export type Sa501LitigationWorkbenchProps = SpecializedWorkbenchProps;

export const Sa501LitigationWorkbench: React.FC<
  Sa501LitigationWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={SA501_LEGAL_SHOWDOWN_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa501LitigationWorkbench;
