import type { SecWiseLawReference } from '../secwise/types';

export const IBC_CH4_LAW_REFERENCES: SecWiseLawReference[] = [
  {
    id: 'ibc4-ref-sec21-coc',
    moduleId: 'ibc4-m1-sec21-coc',
    citation: 'IBC Sec. 21(1)–(2), Sec. 5(24), CIRP Reg. 16 & Phoenix ARC v. Spade (2021)',
    actOrRules: 'IBC, 2016, CIRP Regulations 2016 & Co. Act Sec. 188',
    title: 'CoC Constitution, Related-Party Exclusion & Operational-Creditor-Only CoC (Reg. 16)',
    summary:
      'Under Sec. 21(1), IRP constitutes the Committee of Creditors (CoC) after collating all claims. Under Sec. 21(2), CoC comprises ALL Financial Creditors EXCEPT related parties (Sec. 5(24) — cross-linked with Companies Act Sec. 188 RPTs). Under Phoenix ARC v. Spade Financial Services (SC 2021), even an entity that exits related-party status purely to gain CoC voting rights remains barred under the first proviso to Sec. 21(2) if done with collusive intent. Note: Financial Institutions regulated by a financial sector regulator are carved out u/s Sec. 21(2) second proviso where equity/related status arose solely from debt-to-equity conversion prior to ICD. Where CD has NO unrelated Financial Creditors, CIRP Reg. 16 constitutes an OC-only CoC: (a) 18 largest OCs by value, (b) 1 representative of all workmen, and (c) 1 representative of all employees. Suspended directors & OCs holding ≥10% of total debt may attend u/s Sec. 24(3) with NO voting right.',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 21(2), Phoenix ARC (SC 2021) & IBBI (CIRP) Reg. 16.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc4-ref-sec21-6a-ar',
    moduleId: 'ibc4-m2-sec21-6a-ar',
    citation: 'IBC Sec. 21(6A), Sec. 25A(3A), CIRP Reg. 16A & Co. Act Sec. 71',
    actOrRules: 'IBC, 2016, CIRP Regulations 2016, Co. Act Sec. 71 & RERA 2016',
    title: 'Authorised Representative (>10 Creditors in Class) & >50% Casting-Vote Rule',
    summary:
      'Under Sec. 21(6A)(a), where Financial Debt is in the form of securities/deposits (e.g., debentures), the existing Debenture Trustee (Co. Act Sec. 71) acts as Authorised Representative (AR). Under Sec. 21(6A)(b), for a class of creditors exceeding 10 (e.g., homebuyers / allottees u/s Sec. 5(8)(f)), creditors choose 1 IP from 3 names offered by IRP in Form A as AR. Under Sec. 25A(3A) (inserted w.e.f. 16 Aug 2019), the AR MUST cast the ENTIRE class vote strictly according to the decision taken by >50% of the voting share of financial creditors in that class WHO ACTUALLY CAST THEIR VOTE — EXCEPT for Sec. 12A withdrawal (which requires individual creditor-level tally toward the 90% CoC threshold!). Confirm latest IBBI Reg. 16A circulars on AR fee bands, replacement threshold & electronic voting facilitation.',
    effectiveFrom: '16 Aug 2019',
    sourceVerification:
      'Confirm latest IBBI CIRP Reg. 16A circulars on AR remuneration structure and class-replacement voting rules.',
    status: 'VERIFY',
  },
  {
    id: 'ibc4-ref-sec22-27-rp',
    moduleId: 'ibc4-m3-sec22-27-rp',
    citation: 'IBC Sec. 22, 23, 27 & CIRP Reg. 17 / 34B (Fee & Ethics)',
    actOrRules: 'IBC, 2016, IBBI Code of Conduct & Co. Act Sec. 140 Contrast',
    title: 'First CoC Within 7 Days, 66% RP Confirmation/Replacement & Fee Regulations',
    summary:
      'Under Sec. 22(1), the first CoC meeting MUST be held within 7 DAYS of filing the CoC constitution report (Reg. 17). At that meeting, CoC votes by ≥66% voting share to either (a) appoint the IRP as RP, OR (b) replace the IRP with another licensed IP (subject to written consent in Form AA & IBBI confirmation). Under Sec. 27, CoC may replace the RP at ANY time during CIRP by ≥66% voting share (no special "cause" or Central Govt approval needed — contrast Companies Act Sec. 140 auditor removal requiring SR + RD approval!). Under IBBI Reg. 34B (minimum fixed fee slabs) and First Schedule Code of Conduct, RP must maintain independence, disclose conflicts/related engagements, and never accept unilateral success fees from one creditor class. Check latest IBBI Reg. 34B fee slabs and performance-linked incentive guidelines.',
    effectiveFrom: '13 Sep 2022',
    sourceVerification:
      'Confirm latest IBBI CIRP Reg. 34B fixed-fee slabs and performance-linked incentive fee schedule.',
    status: 'VERIFY',
  },
  {
    id: 'ibc4-ref-sec24-meetings',
    moduleId: 'ibc4-m4-sec24-meetings',
    citation: 'IBC Sec. 24, CIRP Reg. 19, 22, 24–26 & Co. Act Sec. 101/103/108/118',
    actOrRules: 'IBC, 2016, CIRP Regulations 2016 & Secretarial Standards SS-1/SS-2',
    title: 'CoC Notice (5d / 48h–24h), 33% Quorum, Adjournment & E-Voting Minutes',
    summary:
      'Under CIRP Reg. 19, CoC meeting notice must be given at least 5 DAYS prior (reducible to not less than 24 HOURS by CoC decision, or 48 HOURS where there is an Authorised Representative). Under Reg. 22, QUORUM = members representing at least 33% of total voting share present in person or by video/audio conference (contrast Co. Act Sec. 103 headcount quorum for GMs!). If quorum fails, the meeting automatically stands ADJOURNED to the same time & place on the next day (Reg. 22(2)); if still no quorum on the adjourned day, members present constitute quorum! Routine decisions require ≥51% voting share (Sec. 21(8)), major decisions ≥66%, Sec. 12A withdrawal ≥90%. Under Reg. 24(7), draft minutes MUST be circulated electronically within 48 HOURS of meeting conclusion; e-voting window under Reg. 25(5) remains open at least 24 hours (unless modified).',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 24 and CIRP Reg. 19, 22, 24, 25 & 26.',
    status: 'VERIFIED',
  },
  {
    id: 'ibc4-ref-sec28-veto',
    moduleId: 'ibc4-m5-sec28-veto',
    citation: 'IBC Sec. 28(1)–(4), Co. Act Sec. 139 / 180 / 188',
    actOrRules: 'IBC, 2016 & Companies Act, 2013',
    title: '13 Restricted Actions Requiring Prior ≥66% CoC Approval & Voidness Rule',
    summary:
      'Under Sec. 28(1), RP shall NOT take ANY of the 13 restricted actions without PRIOR approval of CoC by ≥66% voting share (Sec. 28(3)): (a) raise interim finance exceeding CoC-notified limit, (b) create security interest over CD assets, (c) change capital structure (incl. issue of securities), (d) record change in ownership interest, (e) give instructions to financial institutions maintaining CD accounts to debit beyond limit, (f) undertake ANY Related-Party Transaction (Co. Act Sec. 188 parallel!), (g) amend constitutional documents (MOA/AOA), (h) delegate RP authority to any other person, (i) dispose/permit disposal of shares of any shareholder/their nominees, (j) change management of CD or its subsidiary, (k) transfer rights/financial debts/operational debts under material contracts outside ordinary course, (l) change statutory auditor or internal auditor (Co. Act Sec. 139/138 parallel!), and (m) alter terms of appointment of employees/key personnel or dispose of asset outside ordinary course. Under Sec. 28(4), any action taken WITHOUT prior approval is VOID and RP must be reported to IBBI for disciplinary action!',
    effectiveFrom: '01 Dec 2016',
    sourceVerification:
      'Verified against IBC Sec. 28(1)–(4) (clauses a–m) and Companies Act Sec. 139, 180 & 188.',
    status: 'VERIFIED',
  },
];
