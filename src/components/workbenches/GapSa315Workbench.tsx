import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA315_CASE } from '../../data/inter/gap-sa315';
import { FinalCaseEngine } from '../final-engine';

export type GapSa315WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa315Workbench: React.FC<GapSa315WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA315_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa315Workbench;
