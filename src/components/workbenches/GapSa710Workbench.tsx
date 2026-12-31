import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA710_CASE } from '../../data/inter/gap-sa710';
import { FinalCaseEngine } from '../final-engine';

export type GapSa710WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa710Workbench: React.FC<GapSa710WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA710_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa710Workbench;
