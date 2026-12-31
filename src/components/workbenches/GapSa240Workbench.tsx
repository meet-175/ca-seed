import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA240_CASE } from '../../data/inter/gap-sa240';
import { FinalCaseEngine } from '../final-engine';

export type GapSa240WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa240Workbench: React.FC<GapSa240WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA240_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa240Workbench;
