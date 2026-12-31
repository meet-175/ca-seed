import React from 'react';
import {
  CH25_LAW_REFERENCES,
  CH25_STATS_CATALOGUE,
  CH25_STATS_MODULES,
  CH25_STORAGE_KEY,
  getCh25Module,
} from '../../../data/corp/caFinal/ch25Statistics';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch25StatisticsLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch25StatisticsLab: React.FC<Ch25StatisticsLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXV: Statistics & MSME Reporting (Sec. 405)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${CH25_STATS_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Specified Companies MSME Form 1 (45d written / 15d unwritten, Micro & Small only, 31 Oct / 30 Apr), MSMED Sec. 16/22/23 & IT Sec. 43B(h) disallowance, Schedule III 4-row trade payables ageing & SA 500/505 audit checks, Sec. 405(1)–(5) Gazette directives & Foreign Company coverage, ROC e-Adjudication Sec. 405(4) civil penalties + Sec. 446B Small Co 50% cap, and ERP vendor controls with CGST Sec. 16(2) 180d ITC reversal."
    storageKey={CH25_STORAGE_KEY}
    catalogue={CH25_STATS_CATALOGUE}
    getModule={getCh25Module}
    lawReferences={CH25_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch25StatisticsLab;
