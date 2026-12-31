import React from 'react';
import {
  SEBI_CH4_ICDR_CATALOGUE,
  SEBI_CH4_ICDR_MODULES,
  SEBI_CH4_LAW_REFERENCES,
  SEBI_CH4_STORAGE_KEY,
  getSebiCh4Module,
} from '../../../data/corp/sebi/sebiCh4Icdr';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh4IcdrLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh4IcdrLab: React.FC<SebiCh4IcdrLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SEBI (ICDR) Regulations, 2018 — IPO, MPC, Pricing, Rights, Pref, QIP & SME"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH4_ICDR_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Reg. 5–7 (wilful defaulter/FEO/OCD bars, Reg. 6(1) ₹3 Cr/₹15 Cr/₹1 Cr Profit Route vs Reg. 6(2) 75% QIB & SCRR Rule 19(2)(b) ₹400 Cr floor), Reg. 14–22 (20% MPC, ineligible shares, 18m vs 3-yr capex lock-in, 6m non-promoter & Reg. 8A OFS caps), Reg. 25–53 (21d DRHP, 105%–120% band, 60% Anchor 30/90d, 90% fresh subscription & T+3 listing), Reg. 60–100 (Fast-Track Rights, demat RE trading & SAST 10(4)), Reg. 158–170 (30d Relevant Date, max 90/10-TD VWAP, FEMA DCF, Reg. 166A Valuer, 15d allotment & 18m/25% forfeited warrants), and Reg. 171–179 + Ch. IX (QIP 365d SR/−5%/2–5 QIBs, Bonus 15d/2m & SME 2× public migration)."
    storageKey={SEBI_CH4_STORAGE_KEY}
    catalogue={SEBI_CH4_ICDR_CATALOGUE}
    getModule={getSebiCh4Module}
    lawReferences={SEBI_CH4_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh4IcdrLab;
