import React from 'react';
import {
  SEBI_CH2_LAW_REFERENCES,
  SEBI_CH2_SCRA_CATALOGUE,
  SEBI_CH2_SCRA_MODULES,
  SEBI_CH2_STORAGE_KEY,
  getSebiCh2Module,
} from '../../../data/corp/sebi/sebiCh2Scra';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh2ScraLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh2ScraLab: React.FC<SebiCh2ScraLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SCRA, 1956 & SCRR, 1957 — Exchanges, MPS, Contracts, Delisting & Dividend Title"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH2_SCRA_MODULES.length} Modules · 6-Stage Engine`}
    description="Master SCRA Sec. 2(h)/4B/8A/11–12 (securities, demutualisation ≥51% public, Clearing Corp & supersession), SCRR Rules 19(2)(b) & 19A (₹400 Cr IPO floor, 12m SAST cure, IBC Rule 19A(5) glide path & approved MPS routes), SCRA Sec. 13–18A + SEBI 2013 Notification (T+1 spot delivery, SHA put options, Sec. 58(2) & FEMA pricing), Sec. 21–22F (Co. Act Sec. 40 dual-listing trap, 15-day SAT appeals, 10-wk deemed refusal & 10-yr delisting bar), and Sec. 23–27B (15-day dividend lodgement, Sec. 126 abeyance, Sec. 23A–23N & 23L)."
    storageKey={SEBI_CH2_STORAGE_KEY}
    catalogue={SEBI_CH2_SCRA_CATALOGUE}
    getModule={getSebiCh2Module}
    lawReferences={SEBI_CH2_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh2ScraLab;
