import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA550_SHELL_GAME_CASE } from '../../data/final/sa550-shell-game';

export type Sa550FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa550FinalWorkbench: React.FC<Sa550FinalWorkbenchProps> = (
  props
) => (
  <FinalCaseEngine
    caseData={SA550_SHELL_GAME_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa550FinalWorkbench;
