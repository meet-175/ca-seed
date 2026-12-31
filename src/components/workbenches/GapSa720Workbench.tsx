import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA720_CASE } from '../../data/inter/gap-sa720';
import { FinalCaseEngine } from '../final-engine';

export type GapSa720WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa720Workbench: React.FC<GapSa720WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA720_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa720Workbench;
