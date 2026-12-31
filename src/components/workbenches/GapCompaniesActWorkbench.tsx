import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { GAP_COMPANIES_ACT_CASE } from '../../data/inter/gap-companies-act';
import { FinalCaseEngine } from '../final-engine';

export type GapCompaniesActWorkbenchProps = SpecializedWorkbenchProps;

export const GapCompaniesActWorkbench: React.FC<GapCompaniesActWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={GAP_COMPANIES_ACT_CASE}
    mode="inter"
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default GapCompaniesActWorkbench;
