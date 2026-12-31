import type { FormSchema } from '../../../types/filing/formSchema';
import { registerLoadedFormGuide } from '../formGuides';

type SchemaChunkMap = Record<string, FormSchema>;
type ChunkLoader = () => Promise<SchemaChunkMap>;

/**
 * Dynamic chunk loaders grouped by modular schema file.
 * Zero form schemas are eagerly parsed when the Filing Desk opens —
 * each chunk loads on demand (~10ms) and is cached in memory.
 */
const CHUNK_LOADERS: Record<string, ChunkLoader> = {
  // Core 12 individual e-Forms
  spicePartB: () => import('./spicePartB').then((m) => ({ 'spice-part-b': m.spicePartBSchema })),
  pas3: () => import('./pas3').then((m) => ({ 'pas-3': m.pas3Schema })),
  chg1: () => import('./chg1').then((m) => ({ 'chg-1': m.chg1Schema })),
  dir12: () => import('./dir12').then((m) => ({ 'dir-12': m.dir12Schema })),
  mgt14: () => import('./mgt14').then((m) => ({ 'mgt-14': m.mgt14Schema })),
  inc20a: () => import('./inc20a').then((m) => ({ 'inc-20a': m.inc20aSchema })),
  adt1: () => import('./adt1').then((m) => ({ 'adt-1': m.adt1Schema })),
  adt4: () => import('./adt4').then((m) => ({ 'adt-4': m.adt4Schema })),
  dpt3: () => import('./dpt3').then((m) => ({ 'dpt-3': m.dpt3Schema })),
  mgt7: () => import('./mgt7').then((m) => ({ 'mgt-7': m.mgt7Schema })),
  aoc4: () => import('./aoc4').then((m) => ({ 'aoc-4': m.aoc4Schema })),
  inc27: () => import('./inc27').then((m) => ({ 'inc-27': m.inc27Schema })),

  // Original extras (24 forms)
  incorporationExtras: () =>
    import('./incorporationExtras').then((m) => ({
      'spice-part-a': m.spicePartASchema,
      'inc-33': m.inc33Schema,
      'inc-34': m.inc34Schema,
      'inc-9': m.inc9Schema,
      'dir-2': m.dir2Schema,
    })),
  directorsAndMeetingsExtras: () =>
    import('./directorsAndMeetingsExtras').then((m) => ({
      'mbp-1': m.mbp1Schema,
      'mgt-11': m.mgt11Schema,
      'mgt-15': m.mgt15Schema,
      'mgt-7a': m.mgt7aSchema,
      'aoc-4-cfs': m.aoc4CfsSchema,
    })),
  shareCapitalExtras: () =>
    import('./shareCapitalExtras').then((m) => ({
      'pas-4': m.pas4Schema,
      'pas-5': m.pas5Schema,
      'pas-6': m.pas6Schema,
      'sh-7': m.sh7Schema,
      'sh-9': m.sh9Schema,
      'sh-11': m.sh11Schema,
    })),
  chargesAndOtherExtras: () =>
    import('./chargesAndOtherExtras').then((m) => ({
      'chg-9': m.chg9Schema,
      'chg-4': m.chg4Schema,
      'chg-8': m.chg8Schema,
      'inc-22': m.inc22Schema,
      'inc-23': m.inc23Schema,
      'inc-24': m.inc24Schema,
      'caa-2': m.caa2Schema,
      'fc-gpr': m.fcGprSchema,
    })),

  // Foreign Companies, Audit/Governance & LLP (17 forms)
  foreignCompanies: () =>
    import('./foreignCompanies').then((m) => ({
      'fc-1': m.fc1Schema,
      'fc-2': m.fc2Schema,
      'fc-3': m.fc3Schema,
      'fc-4': m.fc4Schema,
    })),
  auditAndGovernanceNew: () =>
    import('./auditAndGovernanceNew').then((m) => ({
      'adt-2': m.adt2Schema,
      'adt-3': m.adt3Schema,
      'ben-2': m.ben2Schema,
      'mgt-6': m.mgt6Schema,
      'sh-4': m.sh4Schema,
      'sh-13': m.sh13Schema,
      'pas-2': m.pas2Schema,
      'aoc-1': m.aoc1Schema,
    })),
  llpForms: () =>
    import('./llpForms').then((m) => ({
      'llp-form-3': m.llpForm3Schema,
      'llp-form-4': m.llpForm4Schema,
      'llp-form-8': m.llpForm8Schema,
      'llp-form-11': m.llpForm11Schema,
      'llp-fillip': m.llpFillipSchema,
    })),

  // CA Inter & 2025-2026 MCA V3 / LLP (17 forms)
  caInterFormsPart1: () =>
    import('./caInterFormsPart1').then((m) => ({
      'aoc-2': m.aoc2Schema,
      'csr-1': m.csr1Schema,
      'csr-2': m.csr2Schema,
      'inc-3': m.inc3Schema,
      'inc-4': m.inc4Schema,
      'inc-12': m.inc12Schema,
      'sh-8': m.sh8Schema,
      'sh-10': m.sh10Schema,
    })),
  caInterFormsPart2: () =>
    import('./caInterFormsPart2').then((m) => ({
      'dpt-1': m.dpt1Schema,
      'chg-6': m.chg6Schema,
      'iepf-1': m.iepf1Schema,
      'iepf-2': m.iepf2Schema,
      'mgt-8': m.mgt8Schema,
      'cra-2': m.cra2Schema,
      'cra-4': m.cra4Schema,
      'llp-form-18': m.llpForm18Schema,
      'llp-form-24': m.llpForm24Schema,
    })),

  // Batch 1: INC / RD / CRL e-Forms (9 forms)
  incRdCrlEforms: () =>
    import('./incRdCrlEforms').then((m) => ({
      'inc-6': m.inc6Schema,
      'inc-18': m.inc18Schema,
      'inc-20': m.inc20Schema,
      'inc-22a': m.inc22aSchema,
      'inc-28': m.inc28Schema,
      'inc-35': m.inc35Schema,
      'rd-1': m.rd1Schema,
      'rd-gnl-5': m.rdGnl5Schema,
      'crl-1': m.crl1Schema,
    })),

  // Batch 2: Directors & MR e-Forms (8 forms)
  directorsMrEforms: () =>
    import('./directorsMrEforms').then((m) => ({
      'dir-3': m.dir3Schema,
      'dir-3-kyc': m.dir3KycSchema,
      'dir-3c': m.dir3cSchema,
      'dir-5': m.dir5Schema,
      'dir-6': m.dir6Schema,
      'dir-11': m.dir11Schema,
      'mr-1': m.mr1Schema,
      'mr-2': m.mr2Schema,
    })),

  // Batch 3: Annual, NFRA & IEPF e-Forms (9 forms)
  accountsNfraIepfEforms: () =>
    import('./accountsNfraIepfEforms').then((m) => ({
      'aoc-4-xbrl': m.aoc4XbrlSchema,
      'aoc-4-nbfc': m.aoc4NbfcSchema,
      'aoc-5': m.aoc5Schema,
      'nfra-1': m.nfra1Schema,
      'nfra-2': m.nfra2Schema,
      'iepf-1a': m.iepf1aSchema,
      'iepf-3': m.iepf3Schema,
      'iepf-4': m.iepf4Schema,
      'iepf-5': m.iepf5Schema,
    })),

  // Batch 4A: Strike-Off, Dormant, GNL, ADJ & CG-1 e-Forms (11 forms)
  strikeoffDormantGnlEforms: () =>
    import('./strikeoffDormantGnlEforms').then((m) => ({
      'stk-2': m.stk2Schema,
      'urc-1': m.urc1Schema,
      'gnl-1': m.gnl1Schema,
      'gnl-2': m.gnl2Schema,
      'gnl-3': m.gnl3Schema,
      'gnl-4': m.gnl4Schema,
      adj: m.adjSchema,
      'msc-1': m.msc1Schema,
      'msc-3': m.msc3Schema,
      'msc-4': m.msc4Schema,
      'cg-1': m.cg1Schema,
    })),

  // Batch 4B: Nidhi, MSME-1, CSR CFI, Complaints & Refund e-Forms (9 forms)
  nidhiMsmeComplaintsEforms: () =>
    import('./nidhiMsmeComplaintsEforms').then((m) => ({
      'ndh-1': m.ndh1Schema,
      'ndh-2': m.ndh2Schema,
      'ndh-3': m.ndh3Schema,
      'ndh-4': m.ndh4Schema,
      'msme-form-1': m.msmeForm1Schema,
      'cfi-csr': m.cfiCsrSchema,
      icp: m.icpSchema,
      scp: m.scpSchema,
      'form-refund': m.formRefundSchema,
    })),

  // Batch 5A: Physical INC/PAS/SH/DPT/CHG Forms & Registers (27 forms)
  physicalIncShDptChg: () =>
    import('./physicalIncShDptChg').then((m) => m.PHYSICAL_INC_SH_DPT_CHG_SCHEMAS),

  // Batch 5B: Physical MGT/BEN/AOC/CRA/DIR/MBP/MR/FC/URC/MSC/STK Forms (30 forms)
  physicalMgtBenDirMbp: () =>
    import('./physicalMgtBenDirMbp').then((m) => m.PHYSICAL_MGT_BEN_DIR_MBP_SCHEMAS),

  // Batch 6: Corporate Restructuring & Mediation CAA/RSC/MDC Forms (23 forms)
  restructuringCaaRscMdc: () =>
    import('./restructuringCaaRscMdc').then((m) => m.RESTRUCTURING_CAA_RSC_MDC_SCHEMAS),

  // Batch 7: Tribunal NCLT & NCLAT Rules, 2016 Forms (25 forms)
  tribunalNcltNclat: () =>
    import('./tribunalNcltNclat').then((m) => m.TRIBUNAL_NCLT_NCLAT_SCHEMAS),

  // CA Final IBC 2016 & SEBI (17 forms)
  caFinalIbcSebiForms: () =>
    import('./caFinalIbcSebiForms').then((m) => m.CA_FINAL_IBC_SEBI_SCHEMAS),

  // 2025–2026 Amendment Forms (2 forms: CAA-10A, STK-3A)
  caFinal2026AmendmentForms: () =>
    import('./caFinal2026AmendmentForms').then((m) => m.CA_FINAL_2026_AMENDMENT_SCHEMAS),
};

const FORM_ID_TO_CHUNK: Record<string, keyof typeof CHUNK_LOADERS> = {
  // Core 12
  'spice-part-b': 'spicePartB',
  'pas-3': 'pas3',
  'chg-1': 'chg1',
  'dir-12': 'dir12',
  'mgt-14': 'mgt14',
  'inc-20a': 'inc20a',
  'adt-1': 'adt1',
  'adt-4': 'adt4',
  'dpt-3': 'dpt3',
  'mgt-7': 'mgt7',
  'aoc-4': 'aoc4',
  'inc-27': 'inc27',
  // Incorporation extras (5)
  'spice-part-a': 'incorporationExtras',
  'inc-33': 'incorporationExtras',
  'inc-34': 'incorporationExtras',
  'inc-9': 'incorporationExtras',
  'dir-2': 'incorporationExtras',
  // Directors & Meetings extras (5)
  'mbp-1': 'directorsAndMeetingsExtras',
  'mgt-11': 'directorsAndMeetingsExtras',
  'mgt-15': 'directorsAndMeetingsExtras',
  'mgt-7a': 'directorsAndMeetingsExtras',
  'aoc-4-cfs': 'directorsAndMeetingsExtras',
  // Share Capital extras (6)
  'pas-4': 'shareCapitalExtras',
  'pas-5': 'shareCapitalExtras',
  'pas-6': 'shareCapitalExtras',
  'sh-7': 'shareCapitalExtras',
  'sh-9': 'shareCapitalExtras',
  'sh-11': 'shareCapitalExtras',
  // Charges & Other extras (8)
  'chg-9': 'chargesAndOtherExtras',
  'chg-4': 'chargesAndOtherExtras',
  'chg-8': 'chargesAndOtherExtras',
  'inc-22': 'chargesAndOtherExtras',
  'inc-23': 'chargesAndOtherExtras',
  'inc-24': 'chargesAndOtherExtras',
  'caa-2': 'chargesAndOtherExtras',
  'fc-gpr': 'chargesAndOtherExtras',
  // Foreign Companies (4)
  'fc-1': 'foreignCompanies',
  'fc-2': 'foreignCompanies',
  'fc-3': 'foreignCompanies',
  'fc-4': 'foreignCompanies',
  // Audit & Governance (8)
  'adt-2': 'auditAndGovernanceNew',
  'adt-3': 'auditAndGovernanceNew',
  'ben-2': 'auditAndGovernanceNew',
  'mgt-6': 'auditAndGovernanceNew',
  'sh-4': 'auditAndGovernanceNew',
  'sh-13': 'auditAndGovernanceNew',
  'pas-2': 'auditAndGovernanceNew',
  'aoc-1': 'auditAndGovernanceNew',
  // LLP (5)
  'llp-form-3': 'llpForms',
  'llp-form-4': 'llpForms',
  'llp-form-8': 'llpForms',
  'llp-form-11': 'llpForms',
  'llp-fillip': 'llpForms',
  // CA Inter Part 1 (8)
  'aoc-2': 'caInterFormsPart1',
  'csr-1': 'caInterFormsPart1',
  'csr-2': 'caInterFormsPart1',
  'inc-3': 'caInterFormsPart1',
  'inc-4': 'caInterFormsPart1',
  'inc-12': 'caInterFormsPart1',
  'sh-8': 'caInterFormsPart1',
  'sh-10': 'caInterFormsPart1',
  // CA Inter Part 2 (9)
  'dpt-1': 'caInterFormsPart2',
  'chg-6': 'caInterFormsPart2',
  'iepf-1': 'caInterFormsPart2',
  'iepf-2': 'caInterFormsPart2',
  'mgt-8': 'caInterFormsPart2',
  'cra-2': 'caInterFormsPart2',
  'cra-4': 'caInterFormsPart2',
  'llp-form-18': 'caInterFormsPart2',
  'llp-form-24': 'caInterFormsPart2',
  // Batch 1 (9)
  'inc-6': 'incRdCrlEforms',
  'inc-18': 'incRdCrlEforms',
  'inc-20': 'incRdCrlEforms',
  'inc-22a': 'incRdCrlEforms',
  'inc-28': 'incRdCrlEforms',
  'inc-35': 'incRdCrlEforms',
  'rd-1': 'incRdCrlEforms',
  'rd-gnl-5': 'incRdCrlEforms',
  'crl-1': 'incRdCrlEforms',
  // Batch 2 (8)
  'dir-3': 'directorsMrEforms',
  'dir-3-kyc': 'directorsMrEforms',
  'dir-3c': 'directorsMrEforms',
  'dir-5': 'directorsMrEforms',
  'dir-6': 'directorsMrEforms',
  'dir-11': 'directorsMrEforms',
  'mr-1': 'directorsMrEforms',
  'mr-2': 'directorsMrEforms',
  // Batch 3 (9)
  'aoc-4-xbrl': 'accountsNfraIepfEforms',
  'aoc-4-nbfc': 'accountsNfraIepfEforms',
  'aoc-5': 'accountsNfraIepfEforms',
  'nfra-1': 'accountsNfraIepfEforms',
  'nfra-2': 'accountsNfraIepfEforms',
  'iepf-1a': 'accountsNfraIepfEforms',
  'iepf-3': 'accountsNfraIepfEforms',
  'iepf-4': 'accountsNfraIepfEforms',
  'iepf-5': 'accountsNfraIepfEforms',
  // Batch 4A (11)
  'stk-2': 'strikeoffDormantGnlEforms',
  'urc-1': 'strikeoffDormantGnlEforms',
  'gnl-1': 'strikeoffDormantGnlEforms',
  'gnl-2': 'strikeoffDormantGnlEforms',
  'gnl-3': 'strikeoffDormantGnlEforms',
  'gnl-4': 'strikeoffDormantGnlEforms',
  adj: 'strikeoffDormantGnlEforms',
  'msc-1': 'strikeoffDormantGnlEforms',
  'msc-3': 'strikeoffDormantGnlEforms',
  'msc-4': 'strikeoffDormantGnlEforms',
  'cg-1': 'strikeoffDormantGnlEforms',
  // Batch 4B (9)
  'ndh-1': 'nidhiMsmeComplaintsEforms',
  'ndh-2': 'nidhiMsmeComplaintsEforms',
  'ndh-3': 'nidhiMsmeComplaintsEforms',
  'ndh-4': 'nidhiMsmeComplaintsEforms',
  'msme-form-1': 'nidhiMsmeComplaintsEforms',
  'cfi-csr': 'nidhiMsmeComplaintsEforms',
  icp: 'nidhiMsmeComplaintsEforms',
  scp: 'nidhiMsmeComplaintsEforms',
  'form-refund': 'nidhiMsmeComplaintsEforms',
  // Batch 5A (27)
  'inc-8': 'physicalIncShDptChg',
  'inc-11': 'physicalIncShDptChg',
  'inc-11a': 'physicalIncShDptChg',
  'inc-11b': 'physicalIncShDptChg',
  'inc-13': 'physicalIncShDptChg',
  'inc-14': 'physicalIncShDptChg',
  'inc-15': 'physicalIncShDptChg',
  'inc-16-17': 'physicalIncShDptChg',
  'inc-19': 'physicalIncShDptChg',
  'inc-25': 'physicalIncShDptChg',
  'inc-25a': 'physicalIncShDptChg',
  'inc-26': 'physicalIncShDptChg',
  'pas-1': 'physicalIncShDptChg',
  'sh-1': 'physicalIncShDptChg',
  'sh-2': 'physicalIncShDptChg',
  'sh-3': 'physicalIncShDptChg',
  'sh-5': 'physicalIncShDptChg',
  'sh-6': 'physicalIncShDptChg',
  'sh-12': 'physicalIncShDptChg',
  'sh-14': 'physicalIncShDptChg',
  'sh-15': 'physicalIncShDptChg',
  'dpt-2': 'physicalIncShDptChg',
  'dpt-4': 'physicalIncShDptChg',
  'chg-2': 'physicalIncShDptChg',
  'chg-3': 'physicalIncShDptChg',
  'chg-5': 'physicalIncShDptChg',
  'chg-7': 'physicalIncShDptChg',
  // Batch 5B (30)
  'mgt-1': 'physicalMgtBenDirMbp',
  'mgt-2': 'physicalMgtBenDirMbp',
  'mgt-3': 'physicalMgtBenDirMbp',
  'mgt-12': 'physicalMgtBenDirMbp',
  'mgt-13': 'physicalMgtBenDirMbp',
  'ben-1': 'physicalMgtBenDirMbp',
  'ben-3': 'physicalMgtBenDirMbp',
  'ben-4': 'physicalMgtBenDirMbp',
  'aoc-3': 'physicalMgtBenDirMbp',
  'aoc-3a': 'physicalMgtBenDirMbp',
  'cra-1': 'physicalMgtBenDirMbp',
  'cra-3': 'physicalMgtBenDirMbp',
  'dir-3a': 'physicalMgtBenDirMbp',
  'dir-3b': 'physicalMgtBenDirMbp',
  'dir-8': 'physicalMgtBenDirMbp',
  'dir-9': 'physicalMgtBenDirMbp',
  'dir-10': 'physicalMgtBenDirMbp',
  'mbp-2': 'physicalMgtBenDirMbp',
  'mbp-3': 'physicalMgtBenDirMbp',
  'mbp-4': 'physicalMgtBenDirMbp',
  'mr-3': 'physicalMgtBenDirMbp',
  'fc-5': 'physicalMgtBenDirMbp',
  'urc-2': 'physicalMgtBenDirMbp',
  'msc-2': 'physicalMgtBenDirMbp',
  'msc-5': 'physicalMgtBenDirMbp',
  'stk-1': 'physicalMgtBenDirMbp',
  'stk-3': 'physicalMgtBenDirMbp',
  'stk-5-6': 'physicalMgtBenDirMbp',
  'stk-7': 'physicalMgtBenDirMbp',
  'stk-8': 'physicalMgtBenDirMbp',
  // Batch 6 (23)
  'caa-1': 'restructuringCaaRscMdc',
  'caa-3': 'restructuringCaaRscMdc',
  'caa-4': 'restructuringCaaRscMdc',
  'caa-5': 'restructuringCaaRscMdc',
  'caa-6': 'restructuringCaaRscMdc',
  'caa-7': 'restructuringCaaRscMdc',
  'caa-8': 'restructuringCaaRscMdc',
  'caa-9': 'restructuringCaaRscMdc',
  'caa-10': 'restructuringCaaRscMdc',
  'caa-11': 'restructuringCaaRscMdc',
  'caa-12': 'restructuringCaaRscMdc',
  'caa-13': 'restructuringCaaRscMdc',
  'caa-14': 'restructuringCaaRscMdc',
  'caa-15': 'restructuringCaaRscMdc',
  'rsc-1': 'restructuringCaaRscMdc',
  'rsc-2': 'restructuringCaaRscMdc',
  'rsc-3': 'restructuringCaaRscMdc',
  'rsc-4': 'restructuringCaaRscMdc',
  'rsc-5': 'restructuringCaaRscMdc',
  'rsc-6': 'restructuringCaaRscMdc',
  'rsc-7': 'restructuringCaaRscMdc',
  'mdc-1': 'restructuringCaaRscMdc',
  'mdc-2': 'restructuringCaaRscMdc',
  // Batch 7 (25)
  'nclt-1': 'tribunalNcltNclat',
  'nclt-2': 'tribunalNcltNclat',
  'nclt-3': 'tribunalNcltNclat',
  'nclt-3b': 'tribunalNcltNclat',
  'nclt-4': 'tribunalNcltNclat',
  'nclt-5': 'tribunalNcltNclat',
  'nclt-6': 'tribunalNcltNclat',
  'nclt-7': 'tribunalNcltNclat',
  'nclt-8': 'tribunalNcltNclat',
  'nclt-9': 'tribunalNcltNclat',
  'nclt-10': 'tribunalNcltNclat',
  'nclt-11': 'tribunalNcltNclat',
  'nclt-12': 'tribunalNcltNclat',
  'nclt-13': 'tribunalNcltNclat',
  'nclt-14': 'tribunalNcltNclat',
  'nclt-15': 'tribunalNcltNclat',
  'nclt-16': 'tribunalNcltNclat',
  'nclt-17': 'tribunalNcltNclat',
  'nclt-18': 'tribunalNcltNclat',
  'nclat-3': 'tribunalNcltNclat',
  'nclat-5': 'tribunalNcltNclat',
  'nclat-6': 'tribunalNcltNclat',
  'nclat-7': 'tribunalNcltNclat',
  'nclat-8': 'tribunalNcltNclat',
  'nclat-9': 'tribunalNcltNclat',
  // CA Final IBC 2016 & SEBI (17)
  'ibc-form-1': 'caFinalIbcSebiForms',
  'ibc-form-3': 'caFinalIbcSebiForms',
  'ibc-form-a': 'caFinalIbcSebiForms',
  'ibc-form-b': 'caFinalIbcSebiForms',
  'ibc-form-c': 'caFinalIbcSebiForms',
  'ibc-form-ca': 'caFinalIbcSebiForms',
  'ibc-form-fa': 'caFinalIbcSebiForms',
  'ibc-form-g': 'caFinalIbcSebiForms',
  'ibc-form-h': 'caFinalIbcSebiForms',
  'ibc-form-p4': 'caFinalIbcSebiForms',
  'sebi-lodr-30': 'caFinalIbcSebiForms',
  'sebi-lodr-24a': 'caFinalIbcSebiForms',
  'sebi-lodr-27': 'caFinalIbcSebiForms',
  'sebi-sast-29': 'caFinalIbcSebiForms',
  'sebi-sast-31': 'caFinalIbcSebiForms',
  'sebi-pit-form-b': 'caFinalIbcSebiForms',
  'sebi-pit-form-c': 'caFinalIbcSebiForms',
  // 2025–2026 Amendment Forms (2)
  'caa-10a': 'caFinal2026AmendmentForms',
  'stk-3a': 'caFinal2026AmendmentForms',
};

export const CA_FINAL_IBC_SEBI_FORM_IDS = new Set<string>([
  // IBC 2016 (10 forms)
  'ibc-form-1',
  'ibc-form-3',
  'ibc-form-a',
  'ibc-form-b',
  'ibc-form-c',
  'ibc-form-ca',
  'ibc-form-fa',
  'ibc-form-g',
  'ibc-form-h',
  'ibc-form-p4',
  // SEBI (7 forms)
  'sebi-lodr-30',
  'sebi-lodr-24a',
  'sebi-lodr-27',
  'sebi-sast-29',
  'sebi-sast-31',
  'sebi-pit-form-b',
  'sebi-pit-form-c',
]);

export const ALL_FORM_SCHEMA_IDS = Object.freeze(Object.keys(FORM_ID_TO_CHUNK));
export const FORM_SCHEMA_CHUNK_COUNT = Object.keys(CHUNK_LOADERS).length;

const SCHEMA_CACHE: Record<string, FormSchema> = {};
const IN_FLIGHT_CHUNKS: Record<string, Promise<SchemaChunkMap> | undefined> = {};

function loadChunk(chunkKey: keyof typeof CHUNK_LOADERS): Promise<SchemaChunkMap> {
  const existingPromise = IN_FLIGHT_CHUNKS[chunkKey];
  if (existingPromise) return existingPromise;

  const loader = CHUNK_LOADERS[chunkKey];
  const promise = loader()
    .then((schemas) => {
      const ownedSchemas: SchemaChunkMap = {};
      for (const [id, schema] of Object.entries(schemas)) {
        if (FORM_ID_TO_CHUNK[id] !== chunkKey) continue;
        ownedSchemas[id] = schema;
        SCHEMA_CACHE[id] = schema;
        registerLoadedFormGuide(id, schema.guide);
      }
      return ownedSchemas;
    })
    .catch((err) => {
      delete IN_FLIGHT_CHUNKS[chunkKey];
      throw err;
    });

  IN_FLIGHT_CHUNKS[chunkKey] = promise;
  return promise;
}

export function hasFormSchemaLoader(formId: string): boolean {
  return Object.prototype.hasOwnProperty.call(FORM_ID_TO_CHUNK, formId);
}

export function isLazyFormId(formId: string): boolean {
  return CA_FINAL_IBC_SEBI_FORM_IDS.has(formId);
}

export function getCachedFormSchema(formId: string): FormSchema | null {
  return SCHEMA_CACHE[formId] ?? null;
}

/**
 * Returns a cached FormSchema synchronously if its dynamic chunk has already loaded.
 * Use `loadFormSchema(formId)` to dynamically import schemas on demand.
 */
export function getFormSchema(formId: string): FormSchema | null {
  return getCachedFormSchema(formId);
}

/**
 * Primary async loader for all 238 interactive form schemas.
 * Dynamically imports only the requested batch chunk and caches it in memory.
 */
export async function loadFormSchema(formId: string): Promise<FormSchema | null> {
  const cached = SCHEMA_CACHE[formId];
  if (cached) return cached;

  const chunkKey = FORM_ID_TO_CHUNK[formId];
  if (!chunkKey) return null;

  const chunk = await loadChunk(chunkKey);
  return chunk[formId] ?? SCHEMA_CACHE[formId] ?? null;
}

/** Backwards-compatible alias for `loadFormSchema`. */
export async function getFormSchemaAsync(formId: string): Promise<FormSchema | null> {
  return loadFormSchema(formId);
}

export async function loadCaFinalIbcSebiSchemas(): Promise<Record<string, FormSchema>> {
  return loadChunk('caFinalIbcSebiForms');
}

export async function loadAllFormSchemas(): Promise<Record<string, FormSchema>> {
  await Promise.all(
    (Object.keys(CHUNK_LOADERS) as Array<keyof typeof CHUNK_LOADERS>).map((key) =>
      loadChunk(key)
    )
  );
  return { ...SCHEMA_CACHE };
}
