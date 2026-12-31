import React from 'react';
import {
  IBC_CH4_COC_CATALOGUE,
  IBC_CH4_COC_MODULES,
  IBC_CH4_LAW_REFERENCES,
  IBC_CH4_STORAGE_KEY,
  getIbcCh4Module,
} from '../../../data/corp/ibc/ibcCh4Coc';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh4CocLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh4CocLab: React.FC<IbcCh4CocLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 4: Committee of Creditors, AR, RP Replacement, Meetings & Sec. 28 Veto (Sec. 21–28)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH4_COC_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 21 CoC voting shares, related-party exclusion (Phoenix ARC v. Spade & 2nd proviso), Reg. 16 OC-only CoC (18+1+1), Sec. 21(6A)/25A Authorised Representatives (>50% casting-vote rule vs Sec. 12A individual tally & Debenture Trustee), Sec. 22/23/27 7-day 1st CoC, 66% RP replacement (Form AA, IBBI 10d) & Reg. 34B ethics, Sec. 24 notice/33% quorum/adjournment/48h minutes, and Sec. 28 prior 66% veto audit across all 13 restricted actions."
    storageKey={IBC_CH4_STORAGE_KEY}
    catalogue={IBC_CH4_COC_CATALOGUE}
    getModule={getIbcCh4Module}
    lawReferences={IBC_CH4_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh4CocLab;
