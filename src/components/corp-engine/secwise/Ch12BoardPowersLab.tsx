import React from 'react';
import {
  CH12_BOARD_POWERS_CATALOGUE,
  CH12_LAW_REFERENCES,
  CH12_STORAGE_KEY,
  getCh12Module,
} from '../../../data/corp/caFinal/ch12BoardPowers';
import { DeepCaseLab } from './DeepCaseWorkbench';

export interface Ch12BoardPowersLabProps {
  initialModuleId?: string;
  onExit: () => void;
}

export const Ch12BoardPowersLab: React.FC<Ch12BoardPowersLabProps> = ({
  initialModuleId,
  onExit,
}) => (
  <DeepCaseLab
    title="CA Final Paper 4 — Chapter XII: Board Meetings & Powers (Sec. 173–195)"
    eyebrow="8 × 2-Hour Real-World Dual-Role Simulations · 6-Stage Engine"
    description="Tackle hybrid VC boardrooms, committee reconstitutions & electronic ADT-4 fraud escalations, Sec. 180 borrowing/undertaking caps, contributions, prohibited Sec. 185 loans, Sec. 186 treasury math, structured e-Form AOC-2 RPTs, and hidden non-cash/OPC contracts."
    storageKey={CH12_STORAGE_KEY}
    catalogue={CH12_BOARD_POWERS_CATALOGUE}
    getModule={getCh12Module}
    lawReferences={CH12_LAW_REFERENCES}
    initialModuleId={initialModuleId}
    onExit={onExit}
  />
);

export default Ch12BoardPowersLab;
