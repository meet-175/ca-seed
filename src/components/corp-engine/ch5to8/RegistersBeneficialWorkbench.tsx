import React from 'react';
import type { CompanyLedger, CorpRole, LedgerMutation } from '../../../types/corp/companyLedger';
import { CH5TO8_SCENARIOS } from '../../../data/corp/ch5to8Gaps';
import { Ch5to8ScenarioWorkbench } from './Ch5to8ScenarioWorkbench';

export interface RegistersBeneficialWorkbenchProps {
  ledger: CompanyLedger;
  role: CorpRole;
  onCommitMutations: (mutations: LedgerMutation[]) => void;
}

export const RegistersBeneficialWorkbench: React.FC<RegistersBeneficialWorkbenchProps> = (props) => {
  const scenario = CH5TO8_SCENARIOS.find((s) => s.id === 'ch5to8-cv3-registers')!;
  return <Ch5to8ScenarioWorkbench scenario={scenario} readOnly {...props} />;
};
