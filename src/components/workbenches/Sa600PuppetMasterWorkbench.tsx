import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA600_PUPPET_MASTER_CASE } from '../../data/final/sa600-puppet-master';

export type Sa600PuppetMasterWorkbenchProps = SpecializedWorkbenchProps;

export const Sa600PuppetMasterWorkbench: React.FC<Sa600PuppetMasterWorkbenchProps> = (
  props
) => {
  return (
    <FinalCaseEngine
      caseData={SA600_PUPPET_MASTER_CASE}
      careerState={props.careerState}
      onComplete={props.onComplete}
      onReturnHome={props.onReturnHome}
      returnLabel={props.returnLabel}
    />
  );
};

export default Sa600PuppetMasterWorkbench;
