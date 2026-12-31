import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_ETHICS_CASE } from '../../data/inter/gap-ethics';
import { FinalCaseEngine } from '../final-engine';

export type GapEthicsWorkbenchProps = SpecializedWorkbenchProps;

export const GapEthicsWorkbench: React.FC<GapEthicsWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_ETHICS_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapEthicsWorkbench;
