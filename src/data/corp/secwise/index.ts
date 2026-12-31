import type { SecWiseModule } from './types';
import { SEC_46_MODULE } from './sec46ShareCertificate';
import { SEC_47_MODULE } from './sec47VotingRights';
import { SEC_61_MODULE } from './sec61AlterationCapital';
import { SEC_62B_MODULE } from './sec62bEsop';
import { SEC_62C_MODULE } from './sec62cPreferential';
import { SEC_64_MODULE } from './sec64Sh7Notice';
import { SEC_72_MODULE } from './sec72Nomination';

export * from './types';
export * from './sectionCatalogue';
export * from './lawReferences.secwise';

export const CH4_SECWISE_MODULES: SecWiseModule[] = [
  SEC_46_MODULE,
  SEC_47_MODULE,
  SEC_61_MODULE,
  SEC_62B_MODULE,
  SEC_62C_MODULE,
  SEC_64_MODULE,
  SEC_72_MODULE,
];

export const CH4_SECWISE_MODULE_MAP: Record<string, SecWiseModule> = Object.fromEntries(
  CH4_SECWISE_MODULES.map((m) => [m.id, m])
);

export const CH4_SECWISE_TOTAL_CORE_DECISIONS = CH4_SECWISE_MODULES.reduce(
  (sum, m) => sum + m.cmPath.decisions.length + m.bmPath.decisions.length,
  0
);

export function getSecWiseModule(id: string): SecWiseModule | undefined {
  return CH4_SECWISE_MODULE_MAP[id];
}
