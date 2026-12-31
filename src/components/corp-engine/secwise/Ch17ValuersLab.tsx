import React from 'react';
import {
  CH17_LAW_REFERENCES,
  CH17_STORAGE_KEY,
  CH17_VALUERS_CATALOGUE,
  getCh17Module,
} from '../../../data/corp/caFinal/ch17Valuers';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch17ValuersLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch17ValuersLab: React.FC<Ch17ValuersLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XVII: Registered Valuers (Sec. 247 & Rules)"
    eyebrow="5 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Map mandatory RV triggers across Companies Act, FEMA, ICDR & Rule 11UA, audit 3-year cooling-off & RVO status, redline DCF/Ind AS 113 & SA 620 reports, execute IBC CIRP 47-day dual-valuer & Sec. 45 protocols, and try Sec. 247(3)–(4) fraudulent valuation liability."
    storageKey={CH17_STORAGE_KEY}
    catalogue={CH17_VALUERS_CATALOGUE}
    getModule={getCh17Module}
    lawReferences={CH17_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch17ValuersLab;
