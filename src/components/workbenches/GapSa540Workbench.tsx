import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA540_CASE } from '../../data/inter/gap-sa540';
import { FinalCaseEngine } from '../final-engine';

export type GapSa540WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa540Workbench: React.FC<GapSa540WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA540_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa540Workbench;
