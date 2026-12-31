import React from 'react';
import {
  IBC_CH2_INITIATION_CATALOGUE,
  IBC_CH2_INITIATION_MODULES,
  IBC_CH2_LAW_REFERENCES,
  IBC_CH2_STORAGE_KEY,
  getIbcCh2Module,
} from '../../../data/corp/ibc/ibcCh2Initiation';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface IbcCh2InitiationLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const IbcCh2InitiationLab: React.FC<IbcCh2InitiationLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="IBC, 2016 — Chapter 2: Initiation, Admission, Timelines, Withdrawal & Malicious Filing (Sec. 6–12A & 65)"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${IBC_CH2_INITIATION_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 7 Financial Creditor admission (Form 1, NeSL IU Form D, Sec. 77 charge proof, 14d/7d cure, mandatory Form 2 IRP & Innoventive vs Vidarbha/M. Suresh Kumar Reddy), Sec. 8–9 Operational Creditor pre-existing dispute forensics (Form 3/4/5, 10d reply & Mobilox plausible contention), Sec. 10 voluntary initiation & Sec. 11(b) 12-month bar, Sec. 12 CIRP 180/270/330-day clock & Essar Steel exclusions, Sec. 12A withdrawal (90% CoC, Form FA & GLAS Trust v. BYJU Raveendran Rule 11 bar), and Sec. 65 collusive/malicious filing prosecution with Sec. 447 & e-ADT-4."
    storageKey={IBC_CH2_STORAGE_KEY}
    catalogue={IBC_CH2_INITIATION_CATALOGUE}
    getModule={getIbcCh2Module}
    lawReferences={IBC_CH2_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default IbcCh2InitiationLab;
