import type { SpecializedClientId } from '../../../types/careerHub';
import type { FwCase } from '../types';
import { BANK_CASE } from './bank';
import { ESCROW_CASE } from './escrow';
import { PAYROLL_CASE } from './payroll';
import { PHANTOM_CASE } from './phantom';
import { STOCK_CASE } from './stock';
import { VOUCHING_CASE } from './vouching';

export const FIELDWORK_CASES: Partial<Record<SpecializedClientId, FwCase>> = {
  'fw-vouching': VOUCHING_CASE,
  'fw-stock': STOCK_CASE,
  'fw-bank': BANK_CASE,
  'fw-payroll': PAYROLL_CASE,
  'case-phantom-balance': PHANTOM_CASE,
  'case-escrow': ESCROW_CASE,
};

export {
  VOUCHING_CASE,
  STOCK_CASE,
  BANK_CASE,
  PAYROLL_CASE,
  PHANTOM_CASE,
  ESCROW_CASE,
};
