import React from 'react';
import {
  IBC_CH5_LAW_REFERENCES,
  IBC_CH5_RESOLUTION_PLAN_CATALOGUE,
  IBC_CH5_RESOLUTION_PLAN_MODULES,
  IBC_CH5_STORAGE_KEY,
  getIbcCh5Module,
} from '../../../data/corp/ibc/ibcCh5ResolutionPlan';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh5ResolutionPlanLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh5ResolutionPlanLab: React.FC<IbcCh5ResolutionPlanLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 5: IM, Sec. 29A, Resolution Plans, Commercial Wisdom & Clean Slate (Sec. 29–32A)"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH5_RESOLUTION_PLAN_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 29A(a)–(j) disqualification & ArcelorMittal veil-piercing, pure-play Financial Entity & Sec. 240A MSME exemptions (Hari Babu Thota), Sec. 29 IM, UPSI/SDD, Form G, Reg. 35 Fair Value & Swiss Challenge, Form H, Sec. 30(2) floors & prior CCI approval, 66% CoC commercial wisdom (K. Sashidhar, Essar Steel, Rainbow Papers) with Sec. 79/MAT, and Ghanashyam Mishra clean slate plus Sec. 32A immunity shield."
    storageKey={IBC_CH5_STORAGE_KEY}
    catalogue={IBC_CH5_RESOLUTION_PLAN_CATALOGUE}
    getModule={getIbcCh5Module}
    lawReferences={IBC_CH5_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh5ResolutionPlanLab;
