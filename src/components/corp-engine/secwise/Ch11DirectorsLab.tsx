import React from 'react';
import {
  CH11_DIRECTORS_CATALOGUE,
  CH11_LAW_REFERENCES,
  CH11_STORAGE_KEY,
  getCh11Module,
} from '../../../data/corp/caFinal/ch11Directors';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch11DirectorsLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch11DirectorsLab: React.FC<Ch11DirectorsLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XI: Directors (Sec. 149–172)"
    eyebrow="8 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Work through contradictory data rooms, exact statutory calculators, high-difficulty CM/BM decisions, clause drafting, adversarial pushback, and filing/case-law debriefs across Companies Act, SEBI LODR, IBC, FEMA, and CARO 2020."
    storageKey={CH11_STORAGE_KEY}
    catalogue={CH11_DIRECTORS_CATALOGUE}
    getModule={getCh11Module}
    lawReferences={CH11_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch11DirectorsLab;
