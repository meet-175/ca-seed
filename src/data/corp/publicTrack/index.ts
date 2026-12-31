import type { PublicSectionModule } from './types';
import { PC_1_1_MODULE } from './pc-1.1';
import { PC_1_2_MODULE } from './pc-1.2';
import { PC_1_3_MODULE } from './pc-1.3';
import { PC_1_4_MODULE } from './pc-1.4';
import { PC_1_5_MODULE } from './pc-1.5';
import { PC_1_6_MODULE } from './pc-1.6';
import { PC_1_7_MODULE } from './pc-1.7';
import { PC_1_8_MODULE } from './pc-1.8';
import { PUBLIC_PC2_MODULES } from './pc-2';
import { PUBLIC_PC1B_MODULES } from './pc-1b';
import { PUBLIC_PC3_MODULES } from './pc-3';
import { PUBLIC_PC4_MODULES } from './pc-4';
import { PUBLIC_PC5_MODULES } from './pc-5';
import { PUBLIC_PC6_MODULES } from './pc-6';

export const PUBLIC_PC1_MODULES: PublicSectionModule[] = [
  PC_1_1_MODULE,
  PC_1_2_MODULE,
  PC_1_3_MODULE,
  PC_1_4_MODULE,
  PC_1_5_MODULE,
  PC_1_6_MODULE,
  PC_1_7_MODULE,
  PC_1_8_MODULE,
];

export {
  PUBLIC_PC1B_MODULES,
  PUBLIC_PC2_MODULES,
  PUBLIC_PC3_MODULES,
  PUBLIC_PC4_MODULES,
  PUBLIC_PC5_MODULES,
  PUBLIC_PC6_MODULES,
};

export const ALL_PLAYABLE_PUBLIC_MODULES: PublicSectionModule[] = [
  ...PUBLIC_PC1_MODULES,
  ...PUBLIC_PC1B_MODULES,
  ...PUBLIC_PC2_MODULES,
  ...PUBLIC_PC3_MODULES,
  ...PUBLIC_PC4_MODULES,
  ...PUBLIC_PC5_MODULES,
  ...PUBLIC_PC6_MODULES,
];

export const PUBLIC_PC1_MODULE_MAP: Record<string, PublicSectionModule> = Object.fromEntries(
  PUBLIC_PC1_MODULES.map((m) => [m.id, m])
);

export const PUBLIC_TRACK_MODULE_MAP: Record<string, PublicSectionModule> = Object.fromEntries(
  ALL_PLAYABLE_PUBLIC_MODULES.map((m) => [m.id, m])
);

export function getPublicSectionModule(id: string): PublicSectionModule | undefined {
  return PUBLIC_TRACK_MODULE_MAP[id];
}

export * from './types';
export * from './publicTrackCatalogue';
export * from './lawReferences.publicCh1ch2';
export * from './lawReferences.publicPc2To5';
export * from './lawReferences.publicPc6';
export * from './lawReferences.publicCaInterExtras';
