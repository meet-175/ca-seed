import React from 'react';
import {
  SEBI_CH3_LAW_REFERENCES,
  SEBI_CH3_LODR_CATALOGUE,
  SEBI_CH3_LODR_MODULES,
  SEBI_CH3_STORAGE_KEY,
  getSebiCh3Module,
} from '../../../data/corp/sebi/sebiCh3Lodr';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh3LodrLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh3LodrLab: React.FC<SebiCh3LodrLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SEBI (LODR) Regulations, 2015 — Board, Committees, RPTs, Events & HVDLE"
    eyebrow={`8 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH3_LODR_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Reg. 17 & 17A (≥50% NEDs, 1/2 IDs for Exec/Promoter Chair, Top-1000 Independent Woman Director, 75-yr NED SR rule, 3m vacancy & 7/3 listed caps), Reg. 18–21 (Audit 2/3rd IDs/120d, NRC all-NED 2/3rd, SRC & RMC 210d + SA 260/ADT-4), Reg. 23 (≥10% RP, min ₹1,000 Cr/10% TO, 5% royalty, ID-only AC & all-RP abstention), Reg. 16/24/24A (10% vs 20% global ID seat, parent SR & 60d ASCR), Reg. 30 & Sch. III (Para A vs B, 30m/12h/24h & Top-100/250 rumours), Reg. 27/29/31/33 (5d notice, 45d/60d, 21d, SA 705 & 48h PIT window), Reg. 37/38/42/44 (pre-NCLT NOC, 25% MPS, 7-wd Record Date, 48h voting & Top-100 webcast), and Reg. 34/46/50–62 (BRSR Core SAE 3000, website & HVDLE)."
    storageKey={SEBI_CH3_STORAGE_KEY}
    catalogue={SEBI_CH3_LODR_CATALOGUE}
    getModule={getSebiCh3Module}
    lawReferences={SEBI_CH3_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh3LodrLab;
