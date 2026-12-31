import React from 'react';
import {
  CH20_LAW_REFERENCES,
  CH20_STORAGE_KEY,
  CH20_WINDING_UP_CATALOGUE,
  getCh20Module,
} from '../../../data/corp/caFinal/ch20WindingUp';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch20WindingUpLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch20WindingUpLab: React.FC<Ch20WindingUpLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XX: Winding Up (Sec. 270–365)"
    eyebrow="7 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Evaluate post-IBC Sec. 271–273 petition gates & ROC sanction rules, run the 30-day SoA / WUC / Sec. 279 stay / 60-day report sprint, settle List A/B contributories & 12-seat Advisory Committees, calculate Sec. 326–327 payouts vs IBC Sec. 53, prosecute Sec. 328–334 clawbacks & Sec. 336–342 misfeasance, and close via Sec. 361 summary winding up, CLDUA & Sec. 356 voiding."
    storageKey={CH20_STORAGE_KEY}
    catalogue={CH20_WINDING_UP_CATALOGUE}
    getModule={getCh20Module}
    lawReferences={CH20_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch20WindingUpLab;
