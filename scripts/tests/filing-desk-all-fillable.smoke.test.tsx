import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { FORM_CATALOGUE } from '../../src/data/filing/formCatalogue';
import {
  ALL_FORM_SCHEMA_IDS,
  CA_FINAL_IBC_SEBI_FORM_IDS,
  FORM_SCHEMA_CHUNK_COUNT,
  loadFormSchema,
} from '../../src/data/filing/formSchemas';
import { FORM_GUIDES_BY_ID, getFormGuide } from '../../src/data/filing/formGuides';
import { FORM_CATEGORIES } from '../../src/types/filing/formSchema';
import { createSeedLedger } from '../../src/data/corp/ledgerSeed';
import { RoleContextProvider } from '../../src/components/corp-engine/RoleContext';
import { McaPortalDashboard } from '../../src/components/filing-desk/McaPortalDashboard';
import { FormBuilderSkeleton } from '../../src/components/filing-desk/FormBuilder';

import { resolveModuleTrigger } from '../../src/data/filing/moduleFilingTriggers';

const NEW_FORM_IDS = [
  'fc-1',
  'fc-2',
  'fc-3',
  'fc-4',
  'adt-2',
  'adt-3',
  'ben-2',
  'mgt-6',
  'sh-4',
  'sh-13',
  'pas-2',
  'aoc-1',
  'llp-form-3',
  'llp-form-4',
  'llp-form-8',
  'llp-form-11',
  'llp-fillip',
  // 17 additional CA Inter & 2025-2026 amended MCA V3 / LLP forms
  'aoc-2',
  'csr-1',
  'csr-2',
  'inc-3',
  'inc-4',
  'inc-12',
  'sh-8',
  'sh-10',
  'dpt-1',
  'chg-6',
  'iepf-1',
  'iepf-2',
  'mgt-8',
  'cra-2',
  'cra-4',
  'llp-form-18',
  'llp-form-24',
] as const;

const BATCH_1_EFORM_IDS = [
  'inc-6',
  'inc-18',
  'inc-20',
  'inc-22a',
  'inc-28',
  'inc-35',
  'rd-1',
  'rd-gnl-5',
  'crl-1',
] as const;

const BATCH_2_EFORM_IDS = [
  'dir-3',
  'dir-3-kyc',
  'dir-3c',
  'dir-5',
  'dir-6',
  'dir-11',
  'mr-1',
  'mr-2',
] as const;

const BATCH_3_EFORM_IDS = [
  'aoc-4-xbrl',
  'aoc-4-nbfc',
  'aoc-5',
  'nfra-1',
  'nfra-2',
  'iepf-1a',
  'iepf-3',
  'iepf-4',
  'iepf-5',
] as const;

const BATCH_4A_EFORM_IDS = [
  'stk-2',
  'urc-1',
  'gnl-1',
  'gnl-2',
  'gnl-3',
  'gnl-4',
  'adj',
  'msc-1',
  'msc-3',
  'msc-4',
  'cg-1',
] as const;

const BATCH_4B_EFORM_IDS = [
  'ndh-1',
  'ndh-2',
  'ndh-3',
  'ndh-4',
  'msme-form-1',
  'cfi-csr',
  'icp',
  'scp',
  'form-refund',
] as const;

const BATCH_5A_PHYSICAL_IDS = [
  'inc-8',
  'inc-11',
  'inc-11a',
  'inc-11b',
  'inc-13',
  'inc-14',
  'inc-15',
  'inc-16-17',
  'inc-19',
  'inc-25',
  'inc-25a',
  'inc-26',
  'pas-1',
  'sh-1',
  'sh-2',
  'sh-3',
  'sh-5',
  'sh-6',
  'sh-12',
  'sh-14',
  'sh-15',
  'dpt-2',
  'dpt-4',
  'chg-2',
  'chg-3',
  'chg-5',
  'chg-7',
] as const;

const BATCH_5B_PHYSICAL_IDS = [
  'mgt-1',
  'mgt-2',
  'mgt-3',
  'mgt-12',
  'mgt-13',
  'ben-1',
  'ben-3',
  'ben-4',
  'aoc-3',
  'aoc-3a',
  'cra-1',
  'cra-3',
  'dir-3a',
  'dir-3b',
  'dir-8',
  'dir-9',
  'dir-10',
  'mbp-2',
  'mbp-3',
  'mbp-4',
  'mr-3',
  'fc-5',
  'urc-2',
  'msc-2',
  'msc-5',
  'stk-1',
  'stk-3',
  'stk-5-6',
  'stk-7',
  'stk-8',
] as const;

const BATCH_6_RESTRUCTURING_IDS = [
  'caa-1',
  'caa-3',
  'caa-4',
  'caa-5',
  'caa-6',
  'caa-7',
  'caa-8',
  'caa-9',
  'caa-10',
  'caa-11',
  'caa-12',
  'caa-13',
  'caa-14',
  'caa-15',
  'rsc-1',
  'rsc-2',
  'rsc-3',
  'rsc-4',
  'rsc-5',
  'rsc-6',
  'rsc-7',
  'mdc-1',
  'mdc-2',
] as const;

const BATCH_7_TRIBUNAL_IDS = [
  'nclt-1',
  'nclt-2',
  'nclt-3',
  'nclt-3b',
  'nclt-4',
  'nclt-5',
  'nclt-6',
  'nclt-7',
  'nclt-8',
  'nclt-9',
  'nclt-10',
  'nclt-11',
  'nclt-12',
  'nclt-13',
  'nclt-14',
  'nclt-15',
  'nclt-16',
  'nclt-17',
  'nclt-18',
  'nclat-3',
  'nclat-5',
  'nclat-6',
  'nclat-7',
  'nclat-8',
  'nclat-9',
] as const;

describe('Filing Desk — all 240 catalogue forms dynamically lazy-loaded (32 chunks)', () => {
  it('has 240 unique catalogue entries and loadFormSchema resolves every single one with valid fields & guide', async () => {
    expect(FORM_CATALOGUE.length).toBe(240);
    expect(CA_FINAL_IBC_SEBI_FORM_IDS.size).toBe(17);
    expect(ALL_FORM_SCHEMA_IDS.length).toBe(240);
    expect(FORM_SCHEMA_CHUNK_COUNT).toBe(32);

    const ids = FORM_CATALOGUE.map((e) => e.id);
    expect(new Set(ids).size).toBe(FORM_CATALOGUE.length);

    const nonFillable = FORM_CATALOGUE.filter((e) => !e.hasBuilderSchema);
    expect(nonFillable).toEqual([]);

    const ledger = createSeedLedger();

    for (const entry of FORM_CATALOGUE) {
      const schema = await loadFormSchema(entry.id);
      expect(schema, `Missing dynamic schema for ${entry.id}`).toBeTruthy();
      if (!schema) continue;

      expect(schema.formId).toBe(entry.id);
      expect(schema.sections.length).toBeGreaterThan(0);
      expect(schema.sections.flatMap((s) => s.fields).length).toBeGreaterThan(0);
      expect(schema.attachments.length).toBeGreaterThan(0);
      expect(schema.validators.length).toBeGreaterThan(0);
      expect(schema.guide).toBeTruthy();
      expect(FORM_GUIDES_BY_ID[entry.id] ?? getFormGuide(entry)).toBeTruthy();

      const due = schema.dueDateRule.compute(ledger, {});
      expect(due).toBeTruthy();
      expect(typeof due.label).toBe('string');

      const fee = schema.computeFee({}, due.dueDate || ledger.referenceDate, ledger.referenceDate, ledger);
      expect(fee).toBeTruthy();
      expect(fee.isPlaceholder).toBe(true);
      expect(fee.verifyNote.length).toBeGreaterThan(0);
    }

    expect(FORM_CATEGORIES).toContain('Mergers & Reduction');
    expect(FORM_CATEGORIES).toContain('Tribunal (NCLT/NCLAT)');
  });

  it('meets mandatory build standard for all 25 Batch 7 NCLT & NCLAT Rules, 2016 tribunal forms', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_7_TRIBUNAL_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry, `Missing catalogue entry for ${id}`).toBeTruthy();
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.category).toBe('Tribunal (NCLT/NCLAT)');
      expect(entry?.mode).toBe('tribunal');

      const schema = await loadFormSchema(id);
      expect(schema, `Missing schema for ${id}`).toBeTruthy();
      if (!schema) continue;

      const fields = schema.sections.flatMap((s) => s.fields);
      expect(fields.length, `${id} field count`).toBeGreaterThanOrEqual(8);
      expect(fields.length, `${id} field count`).toBeLessThanOrEqual(14);
      expect(
        fields.filter((f) => typeof f.ledgerPrefill === 'function').length,
        `${id} ledgerPrefill count`
      ).toBeGreaterThanOrEqual(2);
      expect(
        fields.filter((f) => f.type === 'computed').length,
        `${id} computed count`
      ).toBeGreaterThanOrEqual(1);
      expect(schema.guide.mcaV3Steps.length).toBeGreaterThanOrEqual(3);
      expect(schema.guide.commonErrors.length).toBeGreaterThanOrEqual(2);
      expect(schema.guide.attachments.length).toBeGreaterThanOrEqual(2);
      expect(schema.guide.dueDate).toContain('Sec. 421');
      expect(schema.guide.dueDate).toContain('Sec. 423');
      expect(schema.filingPurpose({}, ledger).length).toBeGreaterThan(0);
    }

    // NCLT-1: Sec. 244 eligibility & Bharat Kosh / NCLT-6 affidavit errors
    const nclt1 = (await loadFormSchema('nclt-1'))!;
    const sec244Err = nclt1.validators
      .map((v) => v.check({ proceedingType: 'sec_241_242', sec244EligibleOrWaived: false, bharatKoshPaid: true }, [], ledger))
      .find(Boolean);
    expect(sec244Err?.fieldKey).toBe('sec244EligibleOrWaived');
    const feeErr = nclt1.validators
      .map((v) => v.check({ proceedingType: 'ia_reply', sec244EligibleOrWaived: true, bharatKoshPaid: false }, [], ledger))
      .find(Boolean);
    expect(feeErr?.fieldKey).toBe('bharatKoshPaid');

    // NCLT-6: personal knowledge vs belief verification split error
    const nclt6 = (await loadFormSchema('nclt-6'))!;
    const splitErr = nclt6.validators
      .map((v) => v.check({ paraVerificationSplit: false }, [], ledger))
      .find(Boolean);
    expect(splitErr?.fieldKey).toBe('paraVerificationSplit');

    // NCLT-9: Sec. 252(1) >3yr error for any_person & Sec. 252(3) >20yr error for company_member
    const nclt9 = (await loadFormSchema('nclt-9'))!;
    const lim3YrErr = nclt9.validators
      .map((v) => v.check({ appellantCapacity: 'any_person', recordDate: '2020-01-01', appealFilingDate: '2024-01-01' }, [], ledger))
      .find(Boolean);
    expect(lim3YrErr?.fieldKey).toBe('appealFilingDate');
    const lim20YrErr = nclt9.validators
      .map((v) => v.check({ appellantCapacity: 'company_member', recordDate: '2000-01-01', appealFilingDate: '2025-01-01' }, [], ledger))
      .find(Boolean);
    expect(lim20YrErr?.fieldKey).toBe('appealFilingDate');

    // NCLT-13: Rule 84 threshold error
    const nclt13 = (await loadFormSchema('nclt-13'))!;
    const r84Err = nclt13.validators
      .map((v) => v.check({ rule84ThresholdMet: false }, [], ledger))
      .find(Boolean);
    expect(r84Err?.fieldKey).toBe('rule84ThresholdMet');

    // NCLAT-9: Sec. 423 >120d error & non-question-of-law error
    const nclat9 = (await loadFormSchema('nclat-9'))!;
    const sc120Err = nclat9.validators
      .map((v) => v.check({ recordDate: '2026-01-01', scFilingDate: '2026-06-01', questionOfLawConfirmed: true }, [], ledger))
      .find(Boolean);
    expect(sc120Err?.fieldKey).toBe('scFilingDate');
    const scLawErr = nclat9.validators
      .map((v) => v.check({ recordDate: '2026-01-01', scFilingDate: '2026-02-01', questionOfLawConfirmed: false }, [], ledger))
      .find(Boolean);
    expect(scLawErr?.fieldKey).toBe('questionOfLawConfirmed');
  });

  it('meets mandatory build standard for all 23 Batch 6 Corporate Restructuring & Mediation forms', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_6_RESTRUCTURING_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry, `Missing catalogue entry for ${id}`).toBeTruthy();
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.category).toBe('Mergers & Reduction');

      const schema = await loadFormSchema(id);
      expect(schema, `Missing schema for ${id}`).toBeTruthy();
      if (!schema) continue;

      const fields = schema.sections.flatMap((s) => s.fields);
      expect(fields.length, `${id} field count`).toBeGreaterThanOrEqual(8);
      expect(fields.length, `${id} field count`).toBeLessThanOrEqual(14);
      expect(
        fields.filter((f) => typeof f.ledgerPrefill === 'function').length,
        `${id} ledgerPrefill count`
      ).toBeGreaterThanOrEqual(2);
      expect(
        fields.filter((f) => f.type === 'computed').length,
        `${id} computed count`
      ).toBeGreaterThanOrEqual(1);
      expect(schema.guide.mcaV3Steps.length).toBeGreaterThanOrEqual(3);
      expect(schema.guide.commonErrors.length).toBeGreaterThanOrEqual(2);
      expect(schema.guide.attachments.length).toBeGreaterThanOrEqual(2);
      expect(schema.filingPurpose({}, ledger).length).toBeGreaterThan(0);
    }

    // CAA-4: dual majority (>50% headcount AND >=75% value)
    const caa4 = (await loadFormSchema('caa-4'))!;
    const caa4NumFail = caa4.validators
      .map((v) => v.check({ totalVotersNumber: 10, inFavourNumber: 5, totalValueInr: 1000, inFavourValueInr: 900 }, [], ledger))
      .find(Boolean);
    expect(caa4NumFail?.fieldKey).toBe('inFavourNumber');
    const caa4ValFail = caa4.validators
      .map((v) => v.check({ totalVotersNumber: 10, inFavourNumber: 8, totalValueInr: 1000, inFavourValueInr: 700 }, [], ledger))
      .find(Boolean);
    expect(caa4ValFail?.fieldKey).toBe('inFavourValueInr');

    // CAA-5: >7d after CAA-4 error
    const caa5 = (await loadFormSchema('caa-5'))!;
    const caa5Err = caa5.validators
      .map((v) => v.check({ recordDate: '2026-12-01', petitionFilingDate: '2026-12-12', as133CertAttached: true }, [], ledger))
      .find(Boolean);
    expect(caa5Err?.fieldKey).toBe('petitionFilingDate');

    // CAA-11: >=90% members + >=90% creditors + <=7d
    const caa11 = (await loadFormSchema('caa-11'))!;
    const caa11Err = caa11.validators
      .map((v) => v.check({ membersApprovalPct: 85, creditorsApprovalPct: 95, recordDate: '2026-12-01', filingDate: '2026-12-05' }, [], ledger))
      .find(Boolean);
    expect(caa11Err?.fieldKey).toBe('membersApprovalPct');

    // RSC-1: no deposit default bar & Sec. 133 AS cert required
    const rsc1 = (await loadFormSchema('rsc-1'))!;
    const rsc1DepErr = rsc1.validators
      .map((v) => v.check({ noDepositDefaultDecl: false, as133CertAttached: true }, [], ledger))
      .find(Boolean);
    expect(rsc1DepErr?.fieldKey).toBe('noDepositDefaultDecl');
    const rsc1AsErr = rsc1.validators
      .map((v) => v.check({ noDepositDefaultDecl: true, as133CertAttached: false }, [], ledger))
      .find(Boolean);
    expect(rsc1AsErr?.fieldKey).toBe('as133CertAttached');

    // MDC-1: >=15 yrs practice for CA/CS/CMA/Advocate
    const mdc1 = (await loadFormSchema('mdc-1'))!;
    const mdc1Err = mdc1.validators
      .map((v) => v.check({ qualificationCategory: 'prof_15yr', yearsExperience: 10, noDisciplinaryPending: true }, [], ledger))
      .find(Boolean);
    expect(mdc1Err?.fieldKey).toBe('yearsExperience');

    // MDC-2: Rule 30 fraud/investigation exclusion
    const mdc2 = (await loadFormSchema('mdc-2'))!;
    const mdc2Err = mdc2.validators
      .map((v) => v.check({ nonCompoundableCheck: false }, [], ledger))
      .find(Boolean);
    expect(mdc2Err?.fieldKey).toBe('nonCompoundableCheck');
  });

  it('meets mandatory build standard for all 30 Batch 5B physical forms, statutory registers, reports & notices', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_5B_PHYSICAL_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry, `Missing catalogue entry for ${id}`).toBeTruthy();
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.mode).toBe('physical');

      const schema = await loadFormSchema(id);
      expect(schema, `Missing schema for ${id}`).toBeTruthy();
      if (!schema) continue;

      const fields = schema.sections.flatMap((s) => s.fields);
      expect(fields.length, `${id} field count`).toBeGreaterThanOrEqual(8);
      expect(fields.length, `${id} field count`).toBeLessThanOrEqual(14);
      expect(
        fields.filter((f) => typeof f.ledgerPrefill === 'function').length,
        `${id} ledgerPrefill count`
      ).toBeGreaterThanOrEqual(2);
      expect(
        fields.filter((f) => f.type === 'computed').length,
        `${id} computed count`
      ).toBeGreaterThanOrEqual(1);
      expect(schema.guide.mcaV3Steps.length).toBeGreaterThanOrEqual(3);
      expect(schema.guide.commonErrors.length).toBeGreaterThanOrEqual(2);
      expect(schema.guide.attachments.length).toBeGreaterThanOrEqual(2);
      expect(schema.filingPurpose({}, ledger).length).toBeGreaterThan(0);
    }

    const mgt13 = (await loadFormSchema('mgt-13'))!;
    expect(mgt13.validators.map((v) => v.check({ recordDate: '2026-12-01', reportDate: '2026-12-12' }, [], ledger)).find(Boolean)?.fieldKey).toBe('reportDate');

    const ben1 = (await loadFormSchema('ben-1'))!;
    expect(ben1.validators.map((v) => v.check({ indirectHoldingPct: 25, hasIndirectHolding: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('indirectHoldingPct');

    const aoc3 = (await loadFormSchema('aoc-3'))!;
    expect(aoc3.validators.map((v) => v.check({ isListedCompany: false, fullFsAvailableOnDemand: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('isListedCompany');

    const cra3 = (await loadFormSchema('cra-3'))!;
    expect(cra3.validators.map((v) => v.check({ recordDate: '2026-03-31', submissionDate: '2026-10-15' }, [], ledger)).find(Boolean)?.severity).toBe('warning');

    const dir8 = (await loadFormSchema('dir-8'))!;
    expect(dir8.validators.map((v) => v.check({ noSec164Default: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('noSec164Default');

    const mbp2 = (await loadFormSchema('mbp-2'))!;
    expect(mbp2.validators.map((v) => v.check({ transactionAmountInr: 1000, sec186CeilingInr: 5000, unanimousBrPassed: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('unanimousBrPassed');

    const mbp4 = (await loadFormSchema('mbp-4'))!;
    expect(mbp4.validators.map((v) => v.check({ placedAtNextBmSigned: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('placedAtNextBmSigned');

    const mr3 = (await loadFormSchema('mr-3'))!;
    expect(mr3.validators.map((v) => v.check({ icsiUdin: '' }, [], ledger)).find(Boolean)?.fieldKey).toBe('icsiUdin');

    const stk1 = (await loadFormSchema('stk-1'))!;
    expect(stk1.validators.map((v) => v.check({ recordDate: '2026-11-01', replySentDate: '2026-12-10' }, [], ledger)).find(Boolean)?.fieldKey).toBe('replySentDate');

    const stk3 = (await loadFormSchema('stk-3'))!;
    expect(stk3.validators.map((v) => v.check({ totalDirectors: 3, directorsSignedCount: 2, dulyNotarised: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('directorsSignedCount');

    const stk8 = (await loadFormSchema('stk-8'))!;
    expect(stk8.validators.map((v) => v.check({ recordDate: '2026-11-01', stk2FilingDate: '2026-12-15', totalLiabilitiesInr: 0 }, [], ledger)).find(Boolean)?.fieldKey).toBe('stk2FilingDate');
  });

  it('meets mandatory build standard for all 27 Batch 5A physical forms, registers, certificates, deeds & notices', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_5A_PHYSICAL_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry, `Missing catalogue entry for ${id}`).toBeTruthy();
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.mode).toBe('physical');

      const schema = await loadFormSchema(id);
      expect(schema, `Missing schema for ${id}`).toBeTruthy();
      if (!schema) continue;

      const fields = schema.sections.flatMap((s) => s.fields);
      expect(fields.length, `${id} field count`).toBeGreaterThanOrEqual(8);
      expect(fields.length, `${id} field count`).toBeLessThanOrEqual(14);
      expect(fields.filter((f) => typeof f.ledgerPrefill === 'function').length).toBeGreaterThanOrEqual(2);
      expect(fields.filter((f) => f.type === 'computed').length).toBeGreaterThanOrEqual(1);
      expect(schema.guide.mcaV3Steps.length).toBeGreaterThanOrEqual(3);
      expect(schema.guide.commonErrors.length).toBeGreaterThanOrEqual(2);
      expect(schema.guide.attachments.length).toBeGreaterThanOrEqual(2);
      expect(schema.filingPurpose({}, ledger).length).toBeGreaterThan(0);
    }

    const inc13 = (await loadFormSchema('inc-13'))!;
    expect(inc13.validators.map((v) => v.check({ dividendProhibitedClause: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('dividendProhibitedClause');

    const inc25a = (await loadFormSchema('inc-25a'))!;
    expect(inc25a.validators.map((v) => v.check({ recordDate: '2026-12-01', rd1FilingDate: '2026-12-15' }, [], ledger)).find(Boolean)?.fieldKey).toBe('rd1FilingDate');

    const inc26 = (await loadFormSchema('inc-26'))!;
    expect(inc26.validators.map((v) => v.check({ recordDate: '2026-12-01', inc23FilingDate: '2026-12-20' }, [], ledger)).find(Boolean)?.fieldKey).toBe('inc23FilingDate');

    const sh1 = (await loadFormSchema('sh-1'))!;
    expect(sh1.validators.map((v) => v.check({ recordDate: '2026-12-01', issueDate: '2026-12-10', signedByTwoDirectors: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('signedByTwoDirectors');

    const sh6 = (await loadFormSchema('sh-6'))!;
    expect(sh6.validators.map((v) => v.check({ min1YrVestingMet: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('min1YrVestingMet');

    const dpt2 = (await loadFormSchema('dpt-2'))!;
    expect(dpt2.validators.map((v) => v.check({ recordDate: '2026-12-01', dpt1IssueDate: '2026-12-05' }, [], ledger)).find(Boolean)?.fieldKey).toBe('dpt1IssueDate');

    const chg7 = (await loadFormSchema('chg-7'))!;
    expect(chg7.validators.map((v) => v.check({ authByCsOrDir: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('authByCsOrDir');
  });

  it('meets mandatory build standard for all 9 Batch 4B Nidhi, MSME-1, CSR CFI, Complaints & Refund e-Forms', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_4B_EFORM_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.mode).toBe('e-form');
      const schema = await loadFormSchema(id);
      expect(schema).toBeTruthy();
      if (!schema) continue;
      const fields = schema.sections.flatMap((s) => s.fields);
      expect(fields.length).toBeGreaterThanOrEqual(8);
      expect(fields.length).toBeLessThanOrEqual(14);
      expect(fields.filter((f) => typeof f.ledgerPrefill === 'function').length).toBeGreaterThanOrEqual(2);
      expect(fields.filter((f) => f.type === 'computed').length).toBeGreaterThanOrEqual(1);
    }

    const ndh1 = (await loadFormSchema('ndh-1'))!;
    expect(ndh1.validators.map((v) => v.check({ netOwnedFundsInr: 1000000, memberCount: 210, totalDepositsInr: 5000000, unencumberedTermDepositsInr: 1000000 }, [], ledger)).find(Boolean)?.fieldKey).toBe('netOwnedFundsInr');

    const ndh4 = (await loadFormSchema('ndh-4'))!;
    expect(ndh4.validators.map((v) => v.check({ paidUpCapitalInr: 1500000, netOwnedFundsInr: 2500000, fitAndProperAll: true, sh7Pas3BarAck: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('sh7Pas3BarAck');

    const msme1 = (await loadFormSchema('msme-form-1'))!;
    expect(msme1.validators.map((v) => v.check({ enterpriseCategory: 'medium', outstandingOver45Inr: 0 }, [], ledger)).find(Boolean)?.fieldKey).toBe('enterpriseCategory');
    expect(msme1.validators.map((v) => v.check({ enterpriseCategory: 'small', outstandingOver45Inr: 200000 }, [], ledger)).find(Boolean)?.severity).toBe('warning');

    const cfiCsr = (await loadFormSchema('cfi-csr'))!;
    expect(cfiCsr.validators.map((v) => v.check({ avgNetProfit3YrInr: 100000000, actualSpentInr: 1000000, unspentAccount30dTransferred: false, schVii6mTransferred: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('unspentAccount30dTransferred');
  });

  it('meets mandatory build standard for all 11 Batch 4A Strike-Off, Dormant, GNL, ADJ & CG-1 e-Forms', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_4A_EFORM_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.mode).toBe('e-form');
      const schema = await loadFormSchema(id);
      expect(schema).toBeTruthy();
      if (!schema) continue;
      const fields = schema.sections.flatMap((s) => s.fields);
      expect(fields.length).toBeGreaterThanOrEqual(8);
      expect(fields.length).toBeLessThanOrEqual(14);
      expect(fields.filter((f) => typeof f.ledgerPrefill === 'function').length).toBeGreaterThanOrEqual(2);
      expect(fields.filter((f) => f.type === 'computed').length).toBeGreaterThanOrEqual(1);
    }

    const stk2 = (await loadFormSchema('stk-2'))!;
    expect(stk2.computeFee({}, '2026-12-26', '2026-12-26', ledger).totalFee).toBe(10000);
    expect(stk2.validators.map((v) => v.check({ totalLiabilitiesInr: 50000, noSec249Disqualifier: true, overdueFilingsCleared: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('totalLiabilitiesInr');
    expect(stk2.validators.map((v) => v.check({ totalLiabilitiesInr: 0, noSec249Disqualifier: false, overdueFilingsCleared: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('noSec249Disqualifier');

    const urc1 = (await loadFormSchema('urc-1'))!;
    expect(urc1.validators.map((v) => v.check({ proposedCompanyType: 'public_limited', memberCount: 4, securedCreditorsNoc: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('memberCount');

    const gnl1 = (await loadFormSchema('gnl-1'))!;
    expect(gnl1.validators.map((v) => v.check({ applicationType: 'agm_extension', isFirstAgm: true, requestedExtensionDays: 30 }, [], ledger)).find(Boolean)?.fieldKey).toBe('isFirstAgm');

    const adj = (await loadFormSchema('adj'))!;
    expect(adj.validators.map((v) => v.check({ orderReceiptDate: '2026-09-01', filingDate: '2026-11-15' }, [], ledger)).find(Boolean)?.severity).toBe('error');

    const msc3 = (await loadFormSchema('msc-3'))!;
    expect(msc3.validators.map((v) => v.check({ companyClass: 'private', activeDirectorsCount: 2, consecutiveDormantYears: 5 }, [], ledger)).find(Boolean)?.severity).toBe('warning');

    const gnl4 = (await loadFormSchema('gnl-4'))!;
    expect(gnl4.validators.map((v) => v.check({ resubmissionAttempt: 3 }, [], ledger)).find(Boolean)?.fieldKey).toBe('resubmissionAttempt');
  });

  it('meets mandatory build standard for all 9 Batch 3 Annual, NFRA & IEPF e-Forms', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_3_EFORM_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.category).toBe('Annual');
      expect(entry?.mode).toBe('e-form');
      const schema = await loadFormSchema(id);
      expect(schema).toBeTruthy();
    }

    const aoc4Xbrl = (await loadFormSchema('aoc-4-xbrl'))!;
    const xbrlLate = aoc4Xbrl.computeFee({}, '2026-10-30', '2026-12-19', ledger);
    expect(xbrlLate.daysDelayed).toBe(50);
    expect(xbrlLate.additionalFee).toBe(5000);
    expect(aoc4Xbrl.validators.map((v) => v.check({ xbrlSector: 'nbfc', validationToolPassed: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('xbrlSector');

    const aoc4Nbfc = (await loadFormSchema('aoc-4-nbfc'))!;
    expect(aoc4Nbfc.validators.map((v) => v.check({ division3Compliant: false }, [], ledger)).find(Boolean)?.fieldKey).toBe('division3Compliant');

    const aoc5 = (await loadFormSchema('aoc-5'))!;
    expect(aoc5.validators.map((v) => v.check({ auditTrailEditLog: false, dailyIndiaBackup: true, boardResDate: '2026-12-01', filingDate: '2026-12-05' }, [], ledger)).find(Boolean)?.severity).toBe('error');
    expect(aoc5.validators.map((v) => v.check({ auditTrailEditLog: true, dailyIndiaBackup: true, boardResDate: '2026-12-01', filingDate: '2026-12-12' }, [], ledger)).find(Boolean)?.severity).toBe('warning');

    const nfra1 = (await loadFormSchema('nfra-1'))!;
    expect(nfra1.validators.map((v) => v.check({ nfraCategory: 'non_nfra' }, [], ledger)).find(Boolean)?.fieldKey).toBe('nfraCategory');

    const nfra2 = (await loadFormSchema('nfra-2'))!;
    expect(nfra2.validators.map((v) => v.check({ sec144NoProhibited: false, eqcrSq1Compliant: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('sec144NoProhibited');

    const iepf4 = (await loadFormSchema('iepf-4'))!;
    expect(iepf4.validators.map((v) => v.check({ sevenYrUnpaidVerified: false, notice3MonthsSent: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('sevenYrUnpaidVerified');
  });

  it('meets mandatory build standard for all 8 Batch 2 Directors & MR e-Forms', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_2_EFORM_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.category).toBe('Directors');
      expect(entry?.mode).toBe('e-form');
      const schema = await loadFormSchema(id);
      expect(schema).toBeTruthy();
    }

    const dir3Kyc = (await loadFormSchema('dir-3-kyc'))!;
    const kycLate = dir3Kyc.computeFee({}, '2026-09-30', '2026-11-15', ledger);
    expect(kycLate.additionalFee).toBe(5000);
    expect(dir3Kyc.validators.map((v) => v.check({ emailOrMobileChanged: true, filingMode: 'kyc_web', otpVerified: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('filingMode');

    const dir5 = (await loadFormSchema('dir-5'))!;
    expect(dir5.validators.map((v) => v.check({ activeDirectorshipsCount: 2, surrenderReason: 'never_appointed', affidavitAttached: true }, [], ledger)).find(Boolean)?.severity).toBe('error');

    const dir3c = (await loadFormSchema('dir-3c'))!;
    expect(dir3c.validators.map((v) => v.check({ dir3bReceiptDate: '2026-12-01', filingDate: '2026-12-25' }, [], ledger)).find(Boolean)?.severity).toBe('warning');

    const mr1 = (await loadFormSchema('mr-1'))!;
    expect(mr1.validators.map((v) => v.check({ ageYears: 72, specialResPassed: false, residentInIndia: true, schVNoDisqual: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('specialResPassed');
  });

  it('meets mandatory build standard for all 9 Batch 1 MCA V3 e-Forms (INC/RD/CRL)', async () => {
    const ledger = createSeedLedger();

    for (const id of BATCH_1_EFORM_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry?.hasBuilderSchema).toBe(true);
      expect(entry?.mode).toBe('e-form');
      const schema = await loadFormSchema(id);
      expect(schema).toBeTruthy();
    }

    const inc22a = (await loadFormSchema('inc-22a'))!;
    expect(inc22a.computeFee({}, '2019-06-15', '2026-12-26', ledger).totalFee).toBe(10000);

    const rdGnl5 = (await loadFormSchema('rd-gnl-5'))!;
    expect(rdGnl5.validators.map((val) => val.check({ resubmissionCount: 3, checklistVerified: true }, [], ledger)).find(Boolean)?.severity).toBe('error');

    const inc35 = (await loadFormSchema('inc-35'))!;
    expect(inc35.validators.map((val) => val.check({ registeredState: 'Maharashtra', applyProfessionTax: false, aadhaarSpecimenVerified: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('applyProfessionTax');
    expect(inc35.validators.map((val) => val.check({ registeredState: 'Delhi', applyShopsEst: false, aadhaarSpecimenVerified: true }, [], ledger)).find(Boolean)?.fieldKey).toBe('applyShopsEst');

    const crl1 = (await loadFormSchema('crl-1'))!;
    expect(crl1.validators.map((val) => val.check({ entityExemptionCategory: 'none', totalRawLayers: 4, includesOneWosLayer: true }, [], ledger)).find(Boolean)?.severity).toBe('warning');
  });

  it('includes all 34 newly added FC, CA Inter 2025-2026, and LLP forms with working rules', async () => {
    const ledger = createSeedLedger();
    for (const id of NEW_FORM_IDS) {
      const entry = FORM_CATALOGUE.find((e) => e.id === id);
      expect(entry, `Missing catalogue entry ${id}`).toBeTruthy();
      expect(entry?.hasBuilderSchema).toBe(true);

      const schema = await loadFormSchema(id);
      expect(schema, `Missing schema ${id}`).toBeTruthy();
      expect(schema?.filingPurpose({}, ledger).length).toBeGreaterThan(0);
    }

    expect(FORM_CATEGORIES).toContain('Foreign Companies');
    expect(FORM_CATEGORIES).toContain('LLP');
  });

  it('renders FormBuilderSkeleton cleanly while dynamic schema chunk loads', () => {
    render(<FormBuilderSkeleton formCode="NCLT-9" formTitle="Restoration Appeal" />);
    expect(screen.getByTestId('form-builder-skeleton')).toBeTruthy();
    expect(screen.getByText('NCLT-9')).toBeTruthy();
    expect(screen.getByText(/Loading form schema module/i)).toBeTruthy();
  });

  it('supports segmented filter pills, instant search by code/section/keyword, and collapsible 7-item legacy exam traps drawer', async () => {
    const ledger = { ...createSeedLedger(), primaryRole: 'CM' as const, roleLocked: true };
    const noop = vi.fn();

    render(
      <RoleContextProvider
        ledger={ledger}
        totalAssignmentsInDept={1}
        onSelectPrimaryRole={noop}
        onSwitchRoleReplay={noop}
      >
        <McaPortalDashboard
          ledger={ledger}
          onCommitMutations={noop}
          onBackToCommandCentre={noop}
        />
      </RoleContextProvider>
    );

    // Segmented filter bar present
    expect(screen.getByTestId('segment-filter-all')).toBeTruthy();
    expect(screen.getByTestId('segment-filter-e-forms')).toBeTruthy();
    expect(screen.getByTestId('segment-filter-physical')).toBeTruthy();
    expect(screen.getByTestId('segment-filter-restructuring')).toBeTruthy();
    expect(screen.getByTestId('segment-filter-tribunal')).toBeTruthy();

    // Filter to Tribunal (NCLT/NCLAT)
    fireEvent.click(screen.getByTestId('segment-filter-tribunal'));
    expect(screen.getAllByText(/NCLT-9/i).length).toBeGreaterThan(0);

    // Switch back to All and test instant search by code, section & keyword
    fireEvent.click(screen.getByTestId('segment-filter-all'));
    const searchInput = screen.getByTestId('filing-desk-search');

    fireEvent.change(searchInput, { target: { value: 'MSME-1' } });
    expect(screen.getAllByText(/MSME Form 1/i).length).toBeGreaterThan(0);

    fireEvent.change(searchInput, { target: { value: '248' } });
    expect(screen.getAllByText(/STK-2/i).length).toBeGreaterThan(0);

    fireEvent.change(searchInput, { target: { value: 'dormant' } });
    expect(screen.getAllByText(/MSC-1/i).length).toBeGreaterThan(0);

    fireEvent.change(searchInput, { target: { value: 'buyback' } });
    expect(screen.getAllByText(/SH-8/i).length).toBeGreaterThan(0);

    fireEvent.change(searchInput, { target: { value: '' } });

    // Open collapsible 7-item Legacy / Omitted Forms Drawer and jump to STK-2
    fireEvent.click(screen.getByTestId('legacy-forms-drawer-toggle'));
    expect(screen.getByTestId('legacy-forms-drawer-panel')).toBeTruthy();
    for (const key of [
      'legacy-inc-1',
      'legacy-inc-5',
      'legacy-inc-32',
      'legacy-mgt-9',
      'legacy-fte',
      'legacy-cost-xbrl',
      'legacy-jul-2025-upgrade',
    ]) {
      expect(screen.getByTestId(`legacy-item-${key}`)).toBeTruthy();
    }

    fireEvent.click(screen.getByRole('button', { name: /STK-2 \(Strike-Off\)/i }));
    expect((await screen.findAllByText(/STK-2/i)).length).toBeGreaterThan(0);
  });

  it.each([
    'fc-1',
    'adt-3',
    'ben-2',
    'sh-4',
    'llp-form-8',
    'llp-fillip',
    'aoc-2',
    'csr-2',
    'mgt-8',
    'cra-4',
    'llp-form-18',
    'llp-form-24',
    ...BATCH_1_EFORM_IDS,
    ...BATCH_2_EFORM_IDS,
    ...BATCH_3_EFORM_IDS,
    ...BATCH_4A_EFORM_IDS,
    ...BATCH_4B_EFORM_IDS,
    ...BATCH_5A_PHYSICAL_IDS,
    ...BATCH_5B_PHYSICAL_IDS,
    ...BATCH_6_RESTRUCTURING_IDS,
    ...BATCH_7_TRIBUNAL_IDS,
  ])(
    'opens FormBuilder cleanly via async initialFormId="%s"',
    async (formId) => {
      const ledger = { ...createSeedLedger(), primaryRole: 'CM' as const, roleLocked: true };
      const noop = vi.fn();
      const { unmount } = render(
        <RoleContextProvider
          ledger={ledger}
          totalAssignmentsInDept={1}
          onSelectPrimaryRole={noop}
          onSwitchRoleReplay={noop}
        >
          <McaPortalDashboard
            ledger={ledger}
            initialFormId={formId}
            onCommitMutations={noop}
            onBackToCommandCentre={noop}
          />
        </RoleContextProvider>
      );

      const schema = (await loadFormSchema(formId))!;
      const escapedCode = schema.formCode.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      expect((await screen.findAllByText(new RegExp(escapedCode, 'i'))).length).toBeGreaterThan(0);
      unmount();
    }
  );

  it('resolves module filing triggers across Pvt, Public, Instrument, and LLP modules', () => {
    const ledger = createSeedLedger();

    const cases: Array<[string, string[]]> = [
      ['inst-csr', ['csr-1', 'csr-2']],
      ['llp-conversion', ['llp-form-18', 'llp-fillip', 'llp-form-3']],
      ['llp-small', ['llp-form-8', 'llp-form-11', 'llp-form-24']],
      ['sec-opc', ['inc-3', 'inc-4', 'aoc-4', 'mgt-7a']],
      ['sec-137', ['aoc-4', 'aoc-1', 'aoc-2']],
      ['sec-139-146', ['adt-1', 'adt-2', 'adt-3', 'adt-4', 'cra-2', 'cra-4']],
      ['pc-1b.1', ['pas-2']],
      ['pc-1b.3', ['pas-3']],
      ['pc-1b.4', ['pas-6']],
      ['pc-3.4', ['iepf-2', 'iepf-1', 'iepf-1a', 'iepf-3', 'iepf-4', 'iepf-5', 'icp']],
      ['pc-3.5', ['chg-1', 'chg-9']],
      ['pc-3.6', ['chg-4', 'chg-8']],
      ['pc-4.1', ['mgt-7', 'mgt-8']],
      ['pc-5.2', ['aoc-4', 'aoc-2', 'aoc-4-xbrl', 'aoc-4-nbfc', 'aoc-5']],
      ['pc-5.3', ['csr-1', 'csr-2', 'cfi-csr']],
      ['pc-5.6', ['adt-4']],
      ['pc-5.7', ['adt-1', 'nfra-1', 'nfra-2']],
      ['pc-5.8', ['adt-2', 'adt-3', 'mgt-14']],
      ['pc-5.9', ['cra-2', 'cra-4']],
      ['pc-6.5', ['aoc-2', 'mgt-14']],
      ['inc-1-3', ['inc-35', 'inc-22a']],
      ['ch1ch2-g1-sec8', ['inc-12', 'inc-18', 'inc-20']],
      ['pc-1.1', ['inc-27', 'rd-1', 'rd-gnl-5', 'inc-28']],
      ['ca-final-ch15', ['rd-1', 'rd-gnl-5', 'inc-28', 'crl-1']],
      ['ca-final-ch11', ['dir-3', 'dir-3-kyc', 'dir-3c', 'dir-5', 'dir-6', 'dir-11']],
      ['ca-final-ch13', ['mr-1', 'mr-2']],
      ['ca-final-ch28', ['gnl-1', 'gnl-2', 'gnl-3', 'gnl-4', 'form-refund']],
      ['ca-final-ch29', ['stk-2', 'urc-1', 'adj', 'msc-1', 'msc-3', 'msc-4', 'cg-1']],
      ['ca-final-ch25', ['msme-form-1']],
      ['ca-final-ch26', ['ndh-1', 'ndh-2', 'ndh-3', 'ndh-4']],
    ];

    for (const [moduleId, expectedFormIds] of cases) {
      const resolved = resolveModuleTrigger(moduleId, ledger);
      expect(resolved, `Missing trigger for ${moduleId}`).toBeTruthy();
      const gotIds = resolved!.items.map((item) => item.suggestion.formId);
      for (const expectedId of expectedFormIds) {
        expect(gotIds, `${moduleId} missing form ${expectedId}`).toContain(expectedId);
      }
    }

    expect(resolveModuleTrigger('inst-posh', ledger)?.noFilingTeachingNote).toBeTruthy();
    expect(resolveModuleTrigger('inst-maternity', ledger)?.noFilingTeachingNote).toBeTruthy();
  });
});
