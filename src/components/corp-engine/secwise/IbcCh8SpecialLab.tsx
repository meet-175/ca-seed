import React from 'react';
import {
  IBC_CH8_LAW_REFERENCES,
  IBC_CH8_SPECIAL_CATALOGUE,
  IBC_CH8_SPECIAL_MODULES,
  IBC_CH8_STORAGE_KEY,
  getIbcCh8Module,
} from '../../../data/corp/ibc/ibcCh8Special';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh8SpecialLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh8SpecialLab: React.FC<IbcCh8SpecialLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 8: Special Tracks (PPIRP, Fast-Track, Voluntary Liquidation, Appeals & Personal Guarantors)"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH8_SPECIAL_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 54A–54F MSME PPIRP initiation (Udyam, ₹10L default, Form P4 ≥66% unrelated FC, SR/MGT-14, DIP & 3-yr cool-off), Sec. 54G–54P Base Plan & Swiss Challenge (20% OC impairment, 90+30=120d cap & switch to CIRP), Sec. 55–58 Fast-Track CIRP (Dec 2025 Small Co ₹10 Cr/₹100 Cr, DPIIT Startup, 90+45=135d & Rule 9B), Sec. 59 Voluntary Liquidation (solvency, 4-wk SR, 2/3rd creditor nod, STK-2 contrast & 14d ROC filing), Sec. 61–62 appeals (NCLAT 30+15 / SC 45+15 vs Co. Act & SEBI), and Part III Sec. 94–121 Personal Guarantors (Dilip Jiwrajka, Sec. 96/99/100, 75% repayment plan & Lalit Kumar Jain)."
    storageKey={IBC_CH8_STORAGE_KEY}
    catalogue={IBC_CH8_SPECIAL_CATALOGUE}
    getModule={getIbcCh8Module}
    lawReferences={IBC_CH8_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh8SpecialLab;
