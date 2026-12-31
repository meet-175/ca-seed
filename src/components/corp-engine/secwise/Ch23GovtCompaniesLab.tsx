import React from 'react';
import {
  CH23_GOVT_CATALOGUE,
  CH23_GOVT_MODULES,
  CH23_LAW_REFERENCES,
  CH23_STORAGE_KEY,
  getCh23Module,
} from '../../../data/corp/caFinal/ch23GovtCompanies';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch23GovtCompaniesLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch23GovtCompaniesLab: React.FC<Ch23GovtCompaniesLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXIII: Government Companies & PSU Governance (Sec. 394–395)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${CH23_GOVT_MODULES.length} Modules · 6-Stage Engine`}
    description="Audit Sec. 2(45) combined CG+SG holdings, DVR voting-power traps & deemed subsidiaries, master CAG First/Subsequent/Casual-Vacancy auditor clocks & 60-day supplementary audits, execute Sec. 394 Parliamentary & Sec. 395 State-only placement (including liquidation!), and navigate MCA 5 June 2015 Sec. 462 exemptions vs SEBI LODR Reg. 17 ID vacancy fines."
    storageKey={CH23_STORAGE_KEY}
    catalogue={CH23_GOVT_CATALOGUE}
    getModule={getCh23Module}
    lawReferences={CH23_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch23GovtCompaniesLab;
