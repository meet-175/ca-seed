import React from 'react';
import {
  SEBI_CH7_BUYBACK_CATALOGUE,
  SEBI_CH7_BUYBACK_MODULES,
  SEBI_CH7_LAW_REFERENCES,
  SEBI_CH7_STORAGE_KEY,
  getSebiCh7Module,
} from '../../../data/corp/sebi/sebiCh7Buyback';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh7BuybackLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh7BuybackLab: React.FC<SebiCh7BuybackLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SEBI (Buy-Back of Securities) Regulations, 2018 — Limits, Tender Offers, Sunset & Extinguishment"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH7_BUYBACK_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Reg. 4 & Sec. 68 (10% Board vs 25% SR, 2:1 debt-equity lower-of standalone/consolidated, paid-up + free reserves + securities premium & Finance Act 2024 deemed dividend tax), Reg. 6–11 (tender offer record date, 15% small-holder ≤₹2L reservation, entitlement ratio, escrow deposit & 5-wd payout), Reg. 16–22 (open-market phase-out sunset, 75% minimum utilisation, separate window & book-building structuring), Reg. 4/24 & Sec. 70 (3-year default cure, group/subsidiary bar, 1-yr cool-off & 6-mo further-issue lock-out), and Reg. 11/24 & SH-11 (7-wd physical / demat extinguishment, Sec. 69 CRR & SH-11/SH-15 statutory audit)."
    storageKey={SEBI_CH7_STORAGE_KEY}
    catalogue={SEBI_CH7_BUYBACK_CATALOGUE}
    getModule={getSebiCh7Module}
    lawReferences={SEBI_CH7_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh7BuybackLab;
