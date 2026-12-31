import React from 'react';
import {
  IBC_CH3_LAW_REFERENCES,
  IBC_CH3_MORATORIUM_CATALOGUE,
  IBC_CH3_MORATORIUM_MODULES,
  IBC_CH3_STORAGE_KEY,
  getIbcCh3Module,
} from '../../../data/corp/ibc/ibcCh3Moratorium';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh3MoratoriumLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh3MoratoriumLab: React.FC<IbcCh3MoratoriumLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 3: Moratorium, Essential Supplies, Claims, Control & Going Concern (Sec. 13–20)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH3_MORATORIUM_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 14 moratorium shield vs exceptions (SARFAESI, landlord eviction, SBI v. V. Ramakrishnan guarantor carve-out, P. Mohanraj Sec. 138 NI Act split & Sec. 96 contrast), Sec. 14(2)/(2A) essential vs critical supplies & Govt mining licenses (Reg. 32 & Sec. 5(13)), Sec. 13/15/18 Form A within 3 days & Forms B–F verification (amended Reg. 12(1) belated claims & SA 505), Sec. 17–19 suspended Board, bank freeze & Sec. 19(2) cooperation orders, and Sec. 20 going-concern interim finance (66% proviso) & Sec. 18 subsidiary/Ind AS 116 exclusions."
    storageKey={IBC_CH3_STORAGE_KEY}
    catalogue={IBC_CH3_MORATORIUM_CATALOGUE}
    getModule={getIbcCh3Module}
    lawReferences={IBC_CH3_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh3MoratoriumLab;
