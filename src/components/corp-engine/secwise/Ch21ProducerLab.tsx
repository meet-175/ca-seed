import React from 'react';
import {
  CH21_LAW_REFERENCES,
  CH21_PRODUCER_CATALOGUE,
  CH21_STORAGE_KEY,
  getCh21Module,
} from '../../../data/corp/caFinal/ch21Producer';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch21ProducerLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch21ProducerLab: React.FC<Ch21ProducerLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXI: Conversion & Producer Companies (Sec. 366–378ZU)"
    eyebrow="5 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Convert LLPs/firms via URC-1/URC-2 & Sec. 368 vesting with IT Sec. 47(xiii) tax protection, incorporate Producer Companies with no 200-member cap & Sec. 446B relief, run 1-member-1-vote Boards & 90-day first AGMs, audit patronage bonus / CA-only internal audit / 6m-7y member loans & Rule 9B 5-yr demat, and manage Inter-State Co-op conversion, 2/3rd mergers, reconversion & Sec. 378ZT strike-off."
    storageKey={CH21_STORAGE_KEY}
    catalogue={CH21_PRODUCER_CATALOGUE}
    getModule={getCh21Module}
    lawReferences={CH21_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch21ProducerLab;
