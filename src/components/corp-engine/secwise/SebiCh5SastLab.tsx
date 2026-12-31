import React from 'react';
import {
  SEBI_CH5_LAW_REFERENCES,
  SEBI_CH5_SAST_CATALOGUE,
  SEBI_CH5_SAST_MODULES,
  SEBI_CH5_STORAGE_KEY,
  getSebiCh5Module,
} from '../../../data/corp/sebi/sebiCh5Sast';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh5SastLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh5SastLab: React.FC<SebiCh5SastLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SEBI (SAST) Regulations, 2011 — Takeover Code, Open Offers & Disclosures"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH5_SAST_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Reg. 3–4 (25% initial, 5% gross creeping, 75% Rule 19A cap & Subhkam control test), Reg. 5–6 (80% 3-prong indirect deemed direct, 10% p.a. interest & voluntary offers), Reg. 7–8 (26% diluted size, 10% freq trading, 60-TD VWAP & non-compete add-back), Reg. 13–22 & 26(6) (same-day PA, 25%/10% escrow, 5+5 wd DPS/DLOF, 15 wd rival bar, Reg. 22 freeze & IDC advice), Reg. 10–11 (3-yr/125% inter-se, NCLT 25%/33%, IBC Sec. 31 Reg. 10(1)(da) & Reg. 11 Panel), and Reg. 29–31 (5%/±2% 2-wd filings, NDUs, 50%/20% encumbrance, 7-wd annual FY cert & BEN-2)."
    storageKey={SEBI_CH5_STORAGE_KEY}
    catalogue={SEBI_CH5_SAST_CATALOGUE}
    getModule={getSebiCh5Module}
    lawReferences={SEBI_CH5_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh5SastLab;
