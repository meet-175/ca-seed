import type { SecWiseLawReference } from '../secwise/types';

export const INSTRUMENTS_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'inst-ref-posh',
    moduleId: 'inst-posh',
    citation: 'POSH Act, 2013 & Rule 8(5)(x)',
    actOrRules: 'POSH Act, 2013 / Companies (Accounts) Second Amendment Rules, 2025',
    title: 'Internal Committee constitution, inquiry deadlines & Board’s Report disclosure',
    summary: 'IC mandatory at 10+ employees; 90/10/60-day timelines; Sec. 16 confidentiality; expanded Rule 8(5)(x) Board’s Report complaint counts.',
    effectiveFrom: '2025-07-14',
    sourceVerification: 'Verify Companies (Accounts) Second Amendment Rules, 2025 notification date and exact Board’s Report wording.',
    status: 'VERIFY',
  },
  {
    id: 'inst-ref-maternity',
    moduleId: 'inst-maternity',
    citation: 'Maternity Benefit Act, 1961 (2017) & Rule 8(5)(xiii)',
    actOrRules: 'Maternity Benefit (Amendment) Act, 2017 / Companies (Accounts) Rules',
    title: 'Paid maternity leave, crèche mandate, WFH option & Board’s Report statement',
    summary: '26 weeks paid leave (first 2 children), 12 weeks adoptive/3rd+, crèche at 50+ staff (4 visits/day), Sec. 12 dismissal bar, affirmative Board compliance statement.',
    effectiveFrom: '2025-07-14',
    sourceVerification: 'Verify Companies (Accounts) Second Amendment Rules, 2025 clause number (Rule 8(5)(xiii)) and state crèche rules.',
    status: 'VERIFY',
  },
  {
    id: 'inst-ref-csr',
    moduleId: 'inst-csr',
    citation: 'Sec. 135 & CSR Policy Rules (incl. 2026 ZCZP Amendment)',
    actOrRules: 'Companies Act, 2013 / CSR Amendment Rules, 2021–2026',
    title: 'CSR thresholds, unspent CSR transfers, CSR-1/CSR-2, impact assessment & ZCZP (SSE)',
    summary: '₹500 Cr NW / ₹1,000 Cr turnover / ₹5 Cr NP; 6 mo Sch VII Fund vs 30d Unspent CSR A/c (3 FYs); CSR-1/CSR-2; Sec. 135(9) ≤ ₹50L committee waiver; eff. 27 May 2026, ZCZP instruments listed on Social Stock Exchange (SSE) eligible up to 10% of CSR obligation.',
    effectiveFrom: '2026-05-27',
    sourceVerification: 'Verify CSR Amendment Rules eff. 27 May 2026 permitting subscription to Zero Coupon Zero Principal (ZCZP) instruments on Social Stock Exchange up to 10% of mandatory CSR, plus CSR-2 deadline alignment with AOC-4 and 2022 impact-assessment cap (2% or ₹50L whichever higher).',
    status: 'VERIFY',
  },
];

export const INSTRUMENTS_VERIFY_ITEMS = INSTRUMENTS_LAW_REFERENCES.filter(
  (r) => r.status === 'VERIFY'
);
