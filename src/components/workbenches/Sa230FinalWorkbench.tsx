import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA230_ASSEMBLY_TRAP_CASE } from '../../data/final/sa230-assembly-trap';

export type Sa230FinalWorkbenchProps = SpecializedWorkbenchProps;

export const Sa230FinalWorkbench: React.FC<Sa230FinalWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA230_ASSEMBLY_TRAP_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa230FinalWorkbench;
