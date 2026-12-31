import React from 'react';
import {
  SEBI_CH1_ACT_CATALOGUE,
  SEBI_CH1_ACT_MODULES,
  SEBI_CH1_LAW_REFERENCES,
  SEBI_CH1_STORAGE_KEY,
  getSebiCh1Module,
} from '../../../data/corp/sebi/sebiCh1Act';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh1ActLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh1ActLab: React.FC<SebiCh1ActLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SEBI Act, 1992 — Chapter 1: Board Powers, Investigation, Adjudication, SAT & Recovery (Sec. 4–28A)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH1_ACT_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 4/11/11A/11AA/11B Board composition, preventive orders, deemed CIS (≥₹100 Cr), JMFC 90d bank attachment & IPEF disgorgement; Sec. 11C & 12 oath summons, Magistrate search/seizure, 6m book cap & intermediary hearing; Sec. 15A–15J exact penalty math (15A/15G/15HA, 3× profit, Bhavesh Pabari, 15-I(3) & 15JA CFI); Sec. 15K–15Z SAT 45d, Consent Order bar, Civil Court bar & SC 60+60 law-only appeals; and Sec. 15JB/24/24A/28A settlement exclusions, 10y/₹25 Cr prosecution & IT 2nd Schedule Recovery Officer bank/demat attachment."
    storageKey={SEBI_CH1_STORAGE_KEY}
    catalogue={SEBI_CH1_ACT_CATALOGUE}
    getModule={getSebiCh1Module}
    lawReferences={SEBI_CH1_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh1ActLab;
