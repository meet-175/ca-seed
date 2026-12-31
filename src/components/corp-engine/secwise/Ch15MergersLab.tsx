import React from 'react';
import {
  CH15_LAW_REFERENCES,
  CH15_MERGERS_CATALOGUE,
  CH15_STORAGE_KEY,
  getCh15Module,
} from '../../../data/corp/caFinal/ch15Mergers';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch15MergersLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch15MergersLab: React.FC<Ch15MergersLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XV: Mergers, Arrangements & Amalgamations (Sec. 230–240)"
    eyebrow="7 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Execute NCLT Sec. 230 voting matrices, Sec. 232 merger/demerger swaps & treasury-share bans, Sec. 233 fast-track mergers (Dec 2025 ₹10/₹100 Cr), Sec. 234 cross-border RBI/FEMA deals, Sec. 235–236 squeeze-outs, Sec. 237–240 forced mergers, and multi-regulator IBC/SAST capstones."
    storageKey={CH15_STORAGE_KEY}
    catalogue={CH15_MERGERS_CATALOGUE}
    getModule={getCh15Module}
    lawReferences={CH15_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch15MergersLab;
