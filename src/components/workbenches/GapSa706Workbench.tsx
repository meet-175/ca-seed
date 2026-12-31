import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA706_CASE } from '../../data/inter/gap-sa706';
import { FinalCaseEngine } from '../final-engine';

export type GapSa706WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa706Workbench: React.FC<GapSa706WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA706_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa706Workbench;
