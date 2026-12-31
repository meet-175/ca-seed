import React from 'react';
import {
  CH29_LAW_REFERENCES,
  CH29_MISC_CATALOGUE,
  CH29_MISC_MODULES,
  CH29_STORAGE_KEY,
  getCh29Module,
} from '../../../data/corp/caFinal/ch29Misc';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch29MiscLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch29MiscLab: React.FC<Ch29MiscLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XXIX: Miscellaneous Provisions (Sec. 447–470)"
    eyebrow={`6 × 2-Hour Real-World Dual-Role Simulations · ${CH29_MISC_MODULES.length} Modules · 6-Stage Engine`}
    description="Master Sec. 447 corporate fraud materiality split (min ₹10L / 1% turnover, public interest 3y floor, e-ADT-4), Sec. 448–453 false statements, legal-heirs withholding & 2× repeat fines, Sec. 454/454A MCA V3 e-Adjudication, 60d Form ADJ RD appeal & 2× repeat penalty, Sec. 455 dormant company lifecycle (MSC-1 to MSC-4, 5-yr ceiling & Sec. 165 exclusion), Sec. 458–463 conditional exemptions (Sec. 92/137 check), CG-1 vs CHG-8 & HC relief, and Sec. 464–470 >50-partner illegal associations, HUF/professional carve-outs & LLP restructuring."
    storageKey={CH29_STORAGE_KEY}
    catalogue={CH29_MISC_CATALOGUE}
    getModule={getCh29Module}
    lawReferences={CH29_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch29MiscLab;
