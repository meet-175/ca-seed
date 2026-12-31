import React from 'react';
import {
  CH26_LAW_REFERENCES,
  CH26_NIDHI_CATALOGUE,
  CH26_NIDHI_MODULES,
  CH26_STORAGE_KEY,
  getCh26Module,
} from '../../../data/corp/caFinal/ch26Nidhis';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch26NidhisLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch26NidhisLab: React.FC<Ch26NidhisLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXVI: Nidhis (Sec. 406 & Nidhi Rules, 2014)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${CH26_NIDHI_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Nidhi incorporation & prior NDH-4 gate (Public Co, 'Nidhi Limited', ₹10L equity-only, no preference shares, RBI Sec. 45-IA), Year-1 milestones (200 members, ₹20L NOF, 1:20 ratio, 10% Rule 14 TD, NDH-1/NDH-2), Rule 6 prohibitions & Rule 15 secured lending (vs Sec. 447/RBI/SEBI CIS), Rule 10/16/18 branches/7.5% interest spread/25% dividend cap & Rule 9A(11) demat exemption, and NDH-3/Rule 22 auditor cert/NDH-4 rejection defence."
    storageKey={CH26_STORAGE_KEY}
    catalogue={CH26_NIDHI_CATALOGUE}
    getModule={getCh26Module}
    lawReferences={CH26_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch26NidhisLab;
