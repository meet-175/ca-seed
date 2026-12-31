import { describe, expect, it } from 'vitest';

import { ALL_PLAYABLE_PUBLIC_MODULES } from '../../src/data/corp/publicTrack';
import { PUBLIC_PC2_TO_5_LAW_REFERENCES } from '../../src/data/corp/publicTrack/lawReferences.publicPc2To5';
import { CH4_SECWISE_MODULES } from '../../src/data/corp/secwise';
import { PVT_SECTIONS_MODULES } from '../../src/data/corp/pvtSections';
import { PVT_SECTIONS_LAW_REFERENCES } from '../../src/data/corp/pvtSections/lawReferences.pvtSections';
import { INSTRUMENTS_MODULES } from '../../src/data/corp/instruments';
import { INSTRUMENTS_LAW_REFERENCES } from '../../src/data/corp/instruments/lawReferences.instruments';
import { LLP_MODULES } from '../../src/data/corp/llp';
import { CH1_CH2_LAW_REFERENCES } from '../../src/data/corp/lawReferences.ch1ch2';
import { LAW_REFERENCES_CH3 } from '../../src/data/corp/lawReferences.ch3';
import { adt4Schema } from '../../src/data/filing/formSchemas/adt4';
import { aoc1Schema } from '../../src/data/filing/formSchemas/auditAndGovernanceNew';
import { mgt7aSchema } from '../../src/data/filing/formSchemas/directorsAndMeetingsExtras';
import { pas6Schema } from '../../src/data/filing/formSchemas/shareCapitalExtras';

describe('December 2026 ICAI CA Inter Amendments & Mandatory Dual-Role Audit', () => {
  it('enforces Small Company Sec. 2(85) ₹10 Cr / ₹100 Cr eff. 1 Dec 2025', () => {
    const ch1Ref = CH1_CH2_LAW_REFERENCES.find((r) => r.effectiveFrom === '2025-12-01');
    expect(ch1Ref).toBeDefined();

    const ch3SmallRef = LAW_REFERENCES_CH3.find((r) => r.id === 'ch3-rule-9a-small-co');
    expect(ch3SmallRef?.effectiveFrom).toBe('2025-12-01');
    expect(ch3SmallRef?.summary).toContain('₹10 Cr');
    expect(ch3SmallRef?.summary).toContain('₹100 Cr');

    expect(mgt7aSchema.effectiveFrom).toBe('2025-12-01');
    expect(mgt7aSchema.verifyNote).toContain('1 Dec 2025');

    const pvtSec86 = PVT_SECTIONS_LAW_REFERENCES.find((r) => r.id === 'pvt-ref-86');
    expect(pvtSec86?.effectiveFrom).toBe('2025-12-01');
  });

  it('enforces Rule 8(5) POSH & Maternity Benefit Board’s Report disclosures eff. 14 Jul 2025', () => {
    const poshRef = INSTRUMENTS_LAW_REFERENCES.find((r) => r.id === 'inst-ref-posh');
    const matRef = INSTRUMENTS_LAW_REFERENCES.find((r) => r.id === 'inst-ref-maternity');
    expect(poshRef?.effectiveFrom).toBe('2025-07-14');
    expect(matRef?.effectiveFrom).toBe('2025-07-14');

    const pc52Ref = PUBLIC_PC2_TO_5_LAW_REFERENCES.find((r) => r.id === 'pub-sec134');
    expect(pc52Ref?.effectiveFrom).toBe('2025-07-14');
    expect(pc52Ref?.summary).toContain('Rule 8(5)(x)');
    expect(pc52Ref?.summary).toContain('Rule 8(5)(xiii)');

    const pc52 = ALL_PLAYABLE_PUBLIC_MODULES.find((m) => m.id === 'pc-5.2');
    expect(pc52?.effectiveFrom).toBe('2025-07-14');
    expect(pc52?.cmPath.decisions.some((d) => d.id === 'pc-5.2-cm-d3')).toBe(true);
    expect(pc52?.cmPath.handoffArtifact.content).toContain('14 Jul 2025');
  });

  it('enforces linked e-forms AOC-1 / AOC-2 & electronic ADT-4 eff. 14 Jul 2025', () => {
    expect(adt4Schema.effectiveFrom).toBe('2025-07-14');
    expect(adt4Schema.verifyNote).toContain('14 Jul 2025');
    expect(adt4Schema.guide?.effectiveFrom).toBe('2025-07-14');

    expect(aoc1Schema.effectiveFrom).toBe('2025-07-14');
    expect(aoc1Schema.verifyNote).toContain('14 Jul 2025');
    expect(aoc1Schema.guide?.effectiveFrom).toBe('2025-07-14');

    const pc51Ref = PUBLIC_PC2_TO_5_LAW_REFERENCES.find((r) => r.id === 'pub-sec129-3');
    const pc56Ref = PUBLIC_PC2_TO_5_LAW_REFERENCES.find((r) => r.id === 'pub-sec143-12');
    expect(pc51Ref?.effectiveFrom).toBe('2025-07-14');
    expect(pc51Ref?.summary).toContain('AOC-2');
    expect(pc56Ref?.effectiveFrom).toBe('2025-07-14');
    expect(pc56Ref?.summary).toContain('electronic Form ADT-4');
  });

  it('enforces CSR ZCZP on Social Stock Exchange up to 10% eff. 27 May 2026', () => {
    const csrInstRef = INSTRUMENTS_LAW_REFERENCES.find((r) => r.id === 'inst-ref-csr');
    expect(csrInstRef?.effectiveFrom).toBe('2026-05-27');
    expect(csrInstRef?.summary).toContain('ZCZP');
    expect(csrInstRef?.summary).toContain('10%');

    const instCsr = INSTRUMENTS_MODULES.find((m) => m.id === 'inst-csr');
    expect(instCsr?.effectiveFrom).toBe('2026-05-27');
    expect(instCsr?.cmPath.decisions.some((d) => d.id === 'csr-cm-4')).toBe(true);
    expect(instCsr?.cmPath.handoffArtifact.content).toContain('27 May 2026');

    const pc53Ref = PUBLIC_PC2_TO_5_LAW_REFERENCES.find((r) => r.id === 'pub-sec135');
    expect(pc53Ref?.effectiveFrom).toBe('2026-05-27');
    expect(pc53Ref?.summary).toContain('ZCZP');
    expect(pc53Ref?.summary).toContain('10%');

    const pc53 = ALL_PLAYABLE_PUBLIC_MODULES.find((m) => m.id === 'pc-5.3');
    expect(pc53?.effectiveFrom).toBe('2026-05-27');
    expect(pc53?.cmPath.decisions.some((d) => d.id === 'pc-5.3-cm-d3')).toBe(true);
  });

  it('enforces Rule 9B demat deadline 30 Jun 2025 + 18-month rolling rule', () => {
    expect(pas6Schema.effectiveFrom).toBe('2025-06-30');
    expect(pas6Schema.verifyNote).toContain('30 Jun 2025');
    expect(pas6Schema.verifyNote).toContain('18-month rolling rule');

    const ch3SmallRef = LAW_REFERENCES_CH3.find((r) => r.id === 'ch3-rule-9a-small-co');
    expect(ch3SmallRef?.summary).toContain('30 Jun 2025');
    expect(ch3SmallRef?.summary).toContain('18-month rolling rule');

    const pvtSec45 = PVT_SECTIONS_LAW_REFERENCES.find((r) => r.id === 'pvt-ref-45');
    expect(pvtSec45?.effectiveFrom).toBe('2025-06-30');
    expect(pvtSec45?.sourceVerification).toContain('30 Jun 2025');
    expect(pvtSec45?.sourceVerification).toContain('18-month rolling rule');

    const sec45Mod = PVT_SECTIONS_MODULES.find((m) => m.id === 'sec-45');
    const rule9bDec = sec45Mod?.bmPath.decisions.find((d) => d.id === 's45-bm-3');
    expect(rule9bDec?.verifyNote).toContain('30 Jun 2025');
    expect(rule9bDec?.verifyNote).toContain('18-month rolling rule');
  });

  it('confirms mandatory dual-role structure and zero [VERIFY] in labels across all SecWise & Public modules', () => {
    const allModules = [
      ...ALL_PLAYABLE_PUBLIC_MODULES,
      ...CH4_SECWISE_MODULES,
      ...PVT_SECTIONS_MODULES,
      ...INSTRUMENTS_MODULES,
      ...LLP_MODULES,
    ];
    expect(allModules.length).toBe(46 + 7 + 31 + 3 + 6);

    for (const mod of allModules) {
      expect(mod.cmPath.decisions.length, `${mod.id} cmPath`).toBeGreaterThanOrEqual(2);
      expect(mod.cmPath.handoffArtifact.content.length, `${mod.id} handoff`).toBeGreaterThan(20);
      expect(mod.bmPath.decisions.some((d) => d.isHandoffCheck), `${mod.id} isHandoffCheck`).toBe(true);
      expect(mod.bmPath.standaloneDecision, `${mod.id} standaloneDecision`).toBeDefined();

      const allDecs = [
        ...mod.cmPath.decisions,
        ...mod.bmPath.decisions,
        mod.bmPath.standaloneDecision,
      ];
      for (const d of allDecs) {
        expect(d.prompt, `${d.id} prompt`).not.toContain('[VERIFY]');
        expect(d.options).toHaveLength(4);
        expect(d.options.filter((o) => o.isCorrect)).toHaveLength(1);
        for (const opt of d.options) {
          expect(opt.label, `${d.id}/${opt.id} label`).not.toContain('[VERIFY]');
          expect(opt.citation, `${d.id}/${opt.id} citation`).not.toContain('[VERIFY]');
        }
      }
      expect(mod.cmPath.handoffArtifact.content, `${mod.id} handoff VERIFY`).not.toContain('[VERIFY]');
    }
  });
});
