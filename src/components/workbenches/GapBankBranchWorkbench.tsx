import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_BANK_BRANCH_CASE } from '../../data/inter/gap-bank-branch';
import { FinalCaseEngine } from '../final-engine';

export type GapBankBranchWorkbenchProps = SpecializedWorkbenchProps;

export const GapBankBranchWorkbench: React.FC<GapBankBranchWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_BANK_BRANCH_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapBankBranchWorkbench;
