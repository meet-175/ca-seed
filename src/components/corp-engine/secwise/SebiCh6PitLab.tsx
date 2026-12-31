import React from 'react';
import {
  SEBI_CH6_LAW_REFERENCES,
  SEBI_CH6_PIT_CATALOGUE,
  SEBI_CH6_PIT_MODULES,
  SEBI_CH6_STORAGE_KEY,
  getSebiCh6Module,
} from '../../../data/corp/sebi/sebiCh6Pit';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh6PitLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh6PitLab: React.FC<SebiCh6PitLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SEBI (PIT) Regulations, 2015 — Insider Trading, SDD, Trading Plans & Informants"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH6_PIT_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Reg. 2 (6-month Connected Persons, Deemed Connected, Sec. 2(77) vs immediate relative & Balram Garg / Abhijit Rajan UPSI), Reg. 3 (legitimate purpose, IBC Sec. 29 IM, SA 200/230, internal tamper-proof 8-yr SDD & 2-td non-open-offer M&A DD), Reg. 4 (rebuttable presumption, off-market same-UPSI, ESOP exercise vs sale, Chinese Wall & Sec. 15G max ₹25 Cr / 3× profit), Reg. 5 (120d cool-off Trading Plans, ±20% price band, irrevocability & 2-td exchange filing), Reg. 8–9 & Sch. B (48h post-results window, pre-clearance, 6m contra-trade & SEBI IPEF vs MCA IEPF), and Reg. 7 / 9A / Ch. IIIA (7d Form B, ₹10L/2-td Form C, annual AC review, Sec. 177(9) vigil & ₹10 Cr informant reward)."
    storageKey={SEBI_CH6_STORAGE_KEY}
    catalogue={SEBI_CH6_PIT_CATALOGUE}
    getModule={getSebiCh6Module}
    lawReferences={SEBI_CH6_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh6PitLab;
