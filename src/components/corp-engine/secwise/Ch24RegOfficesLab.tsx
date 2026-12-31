import React from 'react';
import {
  CH24_LAW_REFERENCES,
  CH24_REG_CATALOGUE,
  CH24_REG_MODULES,
  CH24_STORAGE_KEY,
  getCh24Module,
} from '../../../data/corp/caFinal/ch24RegOffices';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch24RegOfficesLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch24RegOfficesLab: React.FC<Ch24RegOfficesLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXIV: Registration Offices, Fees & MCA21 V3 (Sec. 396–404)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${CH24_REG_MODULES.length} Modules · 6-Stage Engine`}
    description="Master MCA21 V3 DSC authentication, STP vs Non-STP & Rule 10 (15d / max 2 resubmissions), Sec. 397/399 certified copy admissibility & Sec. 80 deemed charge notice, Sec. 403 ₹100/day uncapped & 2×–12× slab escalation (plus Sec. 454 non-waiver), Rule 8(12) pre-certification & Sec. 448/449/CA Cl 7 traps, and CRC / C-PACE / CPC / RD / ROC jurisdiction routing."
    storageKey={CH24_STORAGE_KEY}
    catalogue={CH24_REG_CATALOGUE}
    getModule={getCh24Module}
    lawReferences={CH24_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch24RegOfficesLab;
