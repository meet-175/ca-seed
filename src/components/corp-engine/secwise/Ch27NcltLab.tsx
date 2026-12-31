import React from 'react';
import {
  CH27_LAW_REFERENCES,
  CH27_NCLT_CATALOGUE,
  CH27_NCLT_MODULES,
  CH27_STORAGE_KEY,
  getCh27Module,
} from '../../../data/corp/caFinal/ch27Nclt';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch27NcltLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch27NcltLab: React.FC<Ch27NcltLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXVII: NCLT & NCLAT (Sec. 407–434)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${CH27_NCLT_MODULES.length} Modules · 6-Stage Engine`}
    description="Master NCLT/NCLAT bench constitution, qualifications, age limits & Sec. 419(5) President reference (plus IBC Sec. 60), Sec. 420(2) 2-year rectification vs appeal bar & Sec. 425 HC contempt powers, cross-act appeal matrix (Co. Act 45+45 / 60+60 vs IBC 30+15 / 45+15 vs SEBI 15T/15Z) & consent-order bar, Sec. 430 civil-court ouster, Sec. 432 CA/CS/CMA appearance & Sec. 433/IBC 238A Limitation Act resets, and Sec. 424(3) decree execution, Sec. 434 HC transfers & Art. 226 writs."
    storageKey={CH27_STORAGE_KEY}
    catalogue={CH27_NCLT_CATALOGUE}
    getModule={getCh27Module}
    lawReferences={CH27_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch27NcltLab;
