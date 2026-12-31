import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA705_CASE } from '../../data/inter/gap-sa705';
import { FinalCaseEngine } from '../final-engine';

export type GapSa705WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa705Workbench: React.FC<GapSa705WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA705_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa705Workbench;
