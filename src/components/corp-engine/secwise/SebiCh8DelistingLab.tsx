import React from 'react';
import {
  SEBI_CH8_DELISTING_CATALOGUE,
  SEBI_CH8_DELISTING_MODULES,
  SEBI_CH8_LAW_REFERENCES,
  SEBI_CH8_STORAGE_KEY,
  getSebiCh8Module,
} from '../../../data/corp/sebi/sebiCh8Delisting';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface SebiCh8DelistingLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const SebiCh8DelistingLab: React.FC<SebiCh8DelistingLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="SEBI (Delisting of Equity Shares) Regulations, 2021 — Governance, RBB, Fixed-Price, Compulsory & IBC"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${SEBI_CH8_DELISTING_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Reg. 8–12 (same-day IPA, Peer-Reviewed CS 2-yr DD, PIT Reg. 3 SDD & 2:1 public Postal Ballot), Reg. 20–22 & 22A (SAST Reg. 8 Floor Price, RBB vs Fixed-Price +15% premium, 90% gate & Counter-Offer), Reg. 24–28 & 40 (100% escrow, 5-wd payout, 1-yr remaining exit, Sec. 236 contrast & 3/5-yr re-listing bar), Reg. 32–34 & SCRA Sec. 21A (Compulsory Panel, Independent Valuer fair value, 10-yr promoter/WTD bar, ICDR Reg. 5 & 15-day SAT appeal), and Reg. 3(2) / 35–37 (Small Co., Sec. 232 parent-sub merger & IBC Sec. 31 exemption)."
    storageKey={SEBI_CH8_STORAGE_KEY}
    catalogue={SEBI_CH8_DELISTING_CATALOGUE}
    getModule={getSebiCh8Module}
    lawReferences={SEBI_CH8_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default SebiCh8DelistingLab;
