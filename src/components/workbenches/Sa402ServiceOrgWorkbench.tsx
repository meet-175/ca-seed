import React from 'react';
import type { SpecializedWorkbenchProps } from '../../data/specializedRegistry';
import { FinalCaseEngine } from '../final-engine';
import { SA402_CLOUD_SERVER_CASE } from '../../data/final/sa402-cloud-server';

export type Sa402ServiceOrgWorkbenchProps = SpecializedWorkbenchProps;

export const Sa402ServiceOrgWorkbench: React.FC<Sa402ServiceOrgWorkbenchProps> = (props) => (
  <FinalCaseEngine
    caseData={SA402_CLOUD_SERVER_CASE}
    careerState={props.careerState}
    onComplete={props.onComplete}
    onReturnHome={props.onReturnHome}
    returnLabel={props.returnLabel}
  />
);

export default Sa402ServiceOrgWorkbench;
