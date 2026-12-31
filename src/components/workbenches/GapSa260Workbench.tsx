import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA260_CASE } from '../../data/inter/gap-sa260';
import { FinalCaseEngine } from '../final-engine';

export type GapSa260WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa260Workbench: React.FC<GapSa260WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA260_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa260Workbench;
