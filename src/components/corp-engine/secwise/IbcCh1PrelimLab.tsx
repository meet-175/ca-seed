import React from 'react';
import {
  IBC_CH1_LAW_REFERENCES,
  IBC_CH1_PRELIM_CATALOGUE,
  IBC_CH1_PRELIM_MODULES,
  IBC_CH1_STORAGE_KEY,
  getIbcCh1Module,
} from '../../../data/corp/ibc/ibcCh1Prelim';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh1PrelimLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh1PrelimLab: React.FC<IbcCh1PrelimLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 1: Preliminaries, Jurisdiction & Limitation (Sec. 1–5 & 238A)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH1_PRELIM_MODULES.length} Modules · 6-Stage Engine`}
    description="Master IBC entity applicability (Companies, LLPs, PGs vs RBI FSP ≥₹500 Cr), ₹1 Cr threshold aggregation & permanent Sec. 10A COVID bar, Financial vs Operational Debt (homebuyers 100/10%, advances, CCDs, operating vs finance lease, bank guarantees), Sec. 5(24) related-party forensic mapping & Phoenix ARC sham assignment bar, Sec. 60/238 multi-act clashes (Sundaresh Bhatt, Monnet Ispat, Indus Biotech, DRT vs NCLT), and Sec. 238A Limitation Act 3-year clocks & Bishal Jaiswal Balance Sheet resets."
    storageKey={IBC_CH1_STORAGE_KEY}
    catalogue={IBC_CH1_PRELIM_CATALOGUE}
    getModule={getIbcCh1Module}
    lawReferences={IBC_CH1_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh1PrelimLab;
