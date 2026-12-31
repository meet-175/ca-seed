import React from 'react';
import {
  IBC_CH6_LAW_REFERENCES,
  IBC_CH6_LIQUIDATION_CATALOGUE,
  IBC_CH6_LIQUIDATION_MODULES,
  IBC_CH6_STORAGE_KEY,
  getIbcCh6Module,
} from '../../../data/corp/ibc/ibcCh6Liquidation';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh6LiquidationLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh6LiquidationLab: React.FC<IbcCh6LiquidationLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 6: Liquidation, Estate, Sec. 52/53 Waterfall, Going Concern / Sec. 230 & Dissolution (Sec. 33–54)"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH6_LIQUIDATION_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 33–34 liquidation triggers, 66% CoC liquidation & Sec. 33(5) stay, Sec. 35–36 Liquidation Estate exclusions (PF/Gratuity u/s 36(4)(a)(iii), Ind AS 116 leased aircraft, subsidiary assets), Sec. 52 relinquish vs SARFAESI realise outside & Co. Act Sec. 77(3) void charges, 8-tier Sec. 53 waterfall pari passu math, Reg. 32/32A going-concern sale & Sec. 230 schemes (Arun Kumar Jagatramka + 90d Reg. 2B), and Sec. 42 14-day appeals, SCC governance & Sec. 54 dissolution (INC-28 in 7 days)."
    storageKey={IBC_CH6_STORAGE_KEY}
    catalogue={IBC_CH6_LIQUIDATION_CATALOGUE}
    getModule={getIbcCh6Module}
    lawReferences={IBC_CH6_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh6LiquidationLab;
