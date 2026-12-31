import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { GROUP_CONSOLIDATION_PUPPET_MASTER_CASE } from '../../data/final/group-consolidation-puppet-master';

export type GroupAuditConsolidationWorkbenchProps = SpecializedWorkbenchProps;

export const GroupAuditConsolidationWorkbench: React.FC<
  GroupAuditConsolidationWorkbenchProps
> = (props) => (
  <FinalCaseEngine
    caseData={GROUP_CONSOLIDATION_PUPPET_MASTER_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GroupAuditConsolidationWorkbench;
