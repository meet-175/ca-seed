import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_SA620_CASE } from '../../data/inter/gap-sa620';
import { FinalCaseEngine } from '../final-engine';

export type GapSa620WorkbenchProps = SpecializedWorkbenchProps;

export const GapSa620Workbench: React.FC<GapSa620WorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_SA620_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapSa620Workbench;
