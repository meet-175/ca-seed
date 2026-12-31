import React from 'react';
import {
  CH28_LAW_REFERENCES,
  CH28_SPECIAL_COURTS_CATALOGUE,
  CH28_SPECIAL_COURTS_MODULES,
  CH28_STORAGE_KEY,
  getCh28Module,
} from '../../../data/corp/caFinal/ch28SpecialCourts';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch28SpecialCourtsLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch28SpecialCourtsLab: React.FC<Ch28SpecialCourtsLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXVIII: Special Courts, Compounding, Mediation & Lesser Penalties (Sec. 435–446B)"
    eyebrow={`5 × 2-Hour Real-World Dual-Role Simulations · ${CH28_SPECIAL_COURTS_MODULES.length} Modules · 6-Stage Engine`}
    description="Master two-tier Special Courts (Sessions/ASJ ≥2 yrs vs MM/JMFC <2 yrs), summary trials (≤3 yrs / 1-yr cap) & Sec. 437 HC appeals, Sec. 439 non-cognizable rule, SFIO Sec. 212(6) & SEBI Sec. 24 complaint standing, Sec. 441 compounding eligibility (RD ≤₹25L vs NCLT >₹25L, 3-yr & investigation bars, GNL-1 + INC-28 7-day filing vs FEMA RBI compounding), Sec. 442 Mediation Panel 3-month disposal & Sec. 446 fine allocation, and Sec. 446B 50% lesser penalties (₹2L co / ₹1L officer caps)."
    storageKey={CH28_STORAGE_KEY}
    catalogue={CH28_SPECIAL_COURTS_CATALOGUE}
    getModule={getCh28Module}
    lawReferences={CH28_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch28SpecialCourtsLab;
