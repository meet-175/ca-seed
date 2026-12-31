import React from 'react';
import {
  CH13_LAW_REFERENCES,
  CH13_REMUNERATION_CATALOGUE,
  CH13_STORAGE_KEY,
  getCh13Module,
} from '../../../data/corp/caFinal/ch13Remuneration';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch13RemunerationLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch13RemunerationLab: React.FC<Ch13RemunerationLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XIII: Managerial Personnel & Remuneration (Sec. 196–205 & Sch. V)"
    eyebrow="6 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Work through MD/WTD appointment gates & Form MR-1, Sec. 197 profit waterfalls, forensic Sec. 198 net profit reconciliations, Schedule V effective capital slabs, Sec. 199/202 clawbacks & exit pay caps, and KMP vacancies with MR-3/LODR Reg. 24A secretarial audits."
    storageKey={CH13_STORAGE_KEY}
    catalogue={CH13_REMUNERATION_CATALOGUE}
    getModule={getCh13Module}
    lawReferences={CH13_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch13RemunerationLab;
