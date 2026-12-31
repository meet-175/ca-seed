import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA330_RESPONSE_ENGINE_CASE } from '../../data/final/sa330-response-engine';

export type Sa330ResponseEngineWorkbenchProps = SpecializedWorkbenchProps;

export const Sa330ResponseEngineWorkbench: React.FC<Sa330ResponseEngineWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA330_RESPONSE_ENGINE_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa330ResponseEngineWorkbench;
