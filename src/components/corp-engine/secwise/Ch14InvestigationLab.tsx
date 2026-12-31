import React from 'react';
import {
  CH14_INVESTIGATION_CATALOGUE,
  CH14_LAW_REFERENCES,
  CH14_STORAGE_KEY,
  getCh14Module,
} from '../../../data/corp/caFinal/ch14Investigation';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch14InvestigationLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch14InvestigationLab: React.FC<Ch14InvestigationLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XIV: Inspection, Inquiry & Investigation (Sec. 206–229)"
    eyebrow="5 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Defend ROC Sec. 206–208 show-cause notices & audit-trail inspections, run Sec. 209 dawn-raid seizure & 180-day return protocols, navigate CG/NCLT Sec. 210–213 probes, handle SFIO Sec. 212 arrest/bail & PMLA triggers, and protect whistleblowers & assets under Sec. 218–229."
    storageKey={CH14_STORAGE_KEY}
    catalogue={CH14_INVESTIGATION_CATALOGUE}
    getModule={getCh14Module}
    lawReferences={CH14_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch14InvestigationLab;
