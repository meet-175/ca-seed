import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_IFC_CASE } from '../../data/inter/gap-ifc';
import { FinalCaseEngine } from '../final-engine';

export type GapIfcWorkbenchProps = SpecializedWorkbenchProps;

export const GapIfcWorkbench: React.FC<GapIfcWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_IFC_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapIfcWorkbench;
