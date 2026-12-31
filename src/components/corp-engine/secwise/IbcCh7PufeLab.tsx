import React from 'react';
import {
  IBC_CH7_LAW_REFERENCES,
  IBC_CH7_PUFE_CATALOGUE,
  IBC_CH7_PUFE_MODULES,
  IBC_CH7_STORAGE_KEY,
  getIbcCh7Module,
} from '../../../data/corp/ibc/ibcCh7Pufe';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh7PufeLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh7PufeLab: React.FC<IbcCh7PufeLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 7: PUFE Transactions & Fraudulent/Wrongful Trading (Sec. 43–51 & 66)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH7_PUFE_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 43–44 preferences (2-yr/1-yr look-back, ordinary course & Anuj Jain third-party mortgage test), Sec. 45–49 undervalued & defrauding-creditor transfers (Sec. 47 creditor standing & Sec. 49 no look-back limit), Sec. 50–51 extortionate credit (uniform 2-yr window & RBI-FSP safe harbour), Sec. 66(1)–(2) fraudulent vs wrongful trading (Gluckrich Capital, SA 240, electronic ADT-4 eff. 14 Jul 2025 & Sec. 447), and Reg. 38(2)(d) post-plan PUFE survival & 70/30 CoC/SRA allocation."
    storageKey={IBC_CH7_STORAGE_KEY}
    catalogue={IBC_CH7_PUFE_CATALOGUE}
    getModule={getIbcCh7Module}
    lawReferences={IBC_CH7_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh7PufeLab;
