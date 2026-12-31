import React from 'react';
import {
  CH18_LAW_REFERENCES,
  CH18_STORAGE_KEY,
  CH18_STRIKEOFF_CATALOGUE,
  getCh18Module,
} from '../../../data/corp/caFinal/ch18StrikeOff';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch18StrikeOffLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch18StrikeOffLab: React.FC<Ch18StrikeOffLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XVIII: Strike-Off & Revival (Sec. 248–252)"
    eyebrow="5 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Defend STK-1 notices (Sec. 10A/12(9)/455), build C-PACE STK-2 packs (STK-8 ≤30d, Sec. 8 exclusion), catch Sec. 249 3-month & IBC bars, manage Sec. 250/179/164(2) post-dissolution liability, and run 3y vs 20y NCLT Sec. 252 revival petitions."
    storageKey={CH18_STORAGE_KEY}
    catalogue={CH18_STRIKEOFF_CATALOGUE}
    getModule={getCh18Module}
    lawReferences={CH18_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch18StrikeOffLab;
