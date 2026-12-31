import React from 'react';
import {
  CH19_LAW_REFERENCES,
  CH19_REPEALED_BRIDGE_CATALOGUE,
  CH19_STORAGE_KEY,
  getCh19Module,
} from '../../../data/corp/caFinal/ch19RepealedBridge';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch19RepealedBridgeLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch19RepealedBridgeLab: React.FC<Ch19RepealedBridgeLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XIX Bridge: Legacy Repeal & IBC Distress Triage"
    eyebrow="5 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Catch omitted Sec. 253–269 traps & Sec. 434 transfers, route distress across RBI ICA, Sec. 230 CDR, Sec. 10 CIRP & MSME PPIRP, handle SA 570/CARO 3(xix)/Sec. 66(2) going-concern crises, block Sec. 43/45 insider transfers, and unlock IBC Sec. 31 Clean Slate, ICDR Reg. 158 & IT Sec. 79(2)(c)."
    storageKey={CH19_STORAGE_KEY}
    catalogue={CH19_REPEALED_BRIDGE_CATALOGUE}
    getModule={getCh19Module}
    lawReferences={CH19_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch19RepealedBridgeLab;
