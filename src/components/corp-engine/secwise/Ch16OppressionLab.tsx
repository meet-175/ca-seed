import React from 'react';
import {
  CH16_LAW_REFERENCES,
  CH16_OPPRESSION_CATALOGUE,
  CH16_STORAGE_KEY,
  getCh16Module,
} from '../../../data/corp/caFinal/ch16Oppression';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch16OppressionLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch16OppressionLab: React.FC<Ch16OppressionLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XVI: Oppression & Mismanagement (Sec. 241–246)"
    eyebrow="5 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Distinguish commercial wisdom from oppression (Sec. 241), verify Equity + Preference maintainability & waiver rules (Sec. 244), execute NCLT buyouts, 3-month clawbacks & 5-yr bars (Sec. 242–243), run Rule 84 class actions (Sec. 245), and solve 50:50 JV deadlocks (Sec. 246)."
    storageKey={CH16_STORAGE_KEY}
    catalogue={CH16_OPPRESSION_CATALOGUE}
    getModule={getCh16Module}
    lawReferences={CH16_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch16OppressionLab;
