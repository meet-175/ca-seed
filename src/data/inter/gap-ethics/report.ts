import type {
  DebriefFollowUpQuestion,
  DebriefIssueRecord,
  InterSupportConfig,
  WrittenQuestion,
} from '../types';

export const GAP_ETHICS_INTER_SUPPORT: InterSupportConfig = {
  hintLevelPenalties: [1, 1, 2],
  conceptRefresher: {
    title: 'Quick Concept Refresher — CA Act, 1949 (First & Second Schedules)',
    penaltyPoints: 3,
    summary:
      'Review how situations map across First Schedule (Board of Discipline), Second Schedule (Disciplinary Committee), Regulation 192 exemptions, Website Pull-Model rules, and Section 141/144 bars.',
    keyPoints: [
      'First Schedule Part I (Heard by Board of Discipline — reprimand / fine up to ₹1,00,000 / removal up to 3 months): Cl. (6) unsolicited solicitation; Cl. (7) advertising/client logos (except compliant Pull-Model website); Cl. (8) accepting audit without written communication & positive proof of delivery; Cl. (10) percentage fees (EXCEPT Reg. 192 Proviso such as Liquidator/Receiver % of assets realised).',
      'Second Schedule Part I (Heard by Disciplinary Committee — reprimand / fine up to ₹5,00,000 / permanent or specified-period removal): Cl. (2) certifying statement without examination; Cl. (7) gross negligence / failure to obtain sufficient information.',
      'Second Schedule Part II Clause (1) (Disciplinary Committee): Contravention of CA Act, Regulations, Companies Act 2013, or Council General Guidelines — covering Sec. 144 prohibited Internal Audit alongside Statutory Audit, >₹5.00 L audit-client indebtedness (even at market rate), and Chapter IX 40% single-client-group fee cap.',
    ],
    references: [
      'Chartered Accountants Act, 1949 — First & Second Schedules & Sec. 21A / 21B',
      'CA Regulations, 1988 — Regulation 192 Proviso (Liquidator / Receiver Exception)',
      'Companies Act, 2013 — Sec. 141(3)(d)(ii) & Sec. 144 (Prohibited Non-Audit Services)',
      'ICAI Council General Guidelines (Indebtedness ₹5 L & 40% Fee Dependence)',
    ],
  },
  stageHints: {
    'exhibit-room': {
      level1:
        'Separate clean admin files (CPE register & unrelated stationery voucher) from the Practice Fee Ledger, Partner Emails, Engagement Letters, Website Capture, Rebuttals, and Schedules Guide.',
      level2:
        'Cross-check EX-01 Fee Ledger entries for SIT-01 (Sahyadri) and SIT-02 (Vindhya) against the actual contract clauses in EX-03 Engagement Letters.',
      level3:
        'Flag EX-01 through EX-06 as key evidence. Leave EX-07 (CPE log) and EX-08 (Stationery ₹0.45 L) unflagged.',
    },
    'risk-materiality': {
      level1:
        'Compute Sahyadri’s liquidator fee (1.50% × ₹200.00 L) and check which contract role makes it permitted while Vindhya Ceramics is prohibited.',
      level2:
        'Check EX-06 for Reg. 192 Proviso (Liquidator % fee allowed), Pull-Model Website rules (SIT-04), and Sec. 144 Internal Audit prohibition (SIT-02).',
      level3:
        'Sahyadri Fee = ₹3.00 Lakhs (Permitted under Reg. 192); Narmada Pull-Website = Permitted; Vindhya Internal Audit = Misconduct (Sec. 144 / Second Sch. Pt II Cl. 1).',
    },
    testing: {
      level1:
        'Compute Konkan Infra’s % of total ₹160.00 L firm revenue and sum total fees across the 6 non-compliant situations (excluding SIT-01, SIT-04 & ₹35 L clean retainers).',
      level2:
        'Group SIT-03 & SIT-05 into First Schedule (Board of Discipline) and SIT-02, SIT-06, SIT-07 & SIT-08 into Second Schedule (Disciplinary Committee).',
      level3:
        'Konkan Infra Share = 45.00% (72 / 160); Total Misconduct Billing = ₹116.00 Lakhs (160 − 3 − 6 − 35).',
    },
    confrontation: {
      level1:
        'Evaluate both partner emails in EX-05: CA Kulkarni’s loan/WhatsApp excuses and CA Mehta’s CFO-Excel/dual-letter excuses plus Reg. 192 query.',
      level2:
        'Commercial 9.25% interest never cures > ₹5 L audit-client debt; WhatsApp lacks delivery proof; CFO Excel never excuses Clause (2)&(7); only SIT-01 is cleared.',
      level3:
        'Reject Kulkarni (uphold SIT-06 & SIT-03), reject Mehta on SIT-07 & SIT-02, and drop ONLY SIT-01 under Regulation 192 Proviso.',
    },
    'written-report': {
      level1:
        'Structure your Decision Register systematically from SIT-01 through SIT-08—one concise verdict block per situation.',
      level2:
        'For EACH of the 8 situations state: (a) Misconduct Yes/No, (b) Exact Schedule, Part & Clause (or Sec. 144 / Reg. 192), and (c) Forum & Consequence (Board of Discipline vs Disciplinary Committee).',
      level3:
        'Double-check that SIT-01 & SIT-04 say "No Misconduct (Permitted)", SIT-03 & SIT-05 cite First Schedule Pt I, and SIT-02, 06, 07, 08 cite Second Schedule plus exact ₹3 L / 45% / ₹116 L numbers.',
    },
  },
};

export const GAP_ETHICS_WRITTEN_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'wq-01',
    title: 'Peer Review Decision Register — Clause, Verdict & Consequence Across All 8 Situations',
    prompt:
      'As Practice Reviewer for M/s Kulkarni, Verma & Co. (FY 2025–26 billing ₹160.00 Lakhs), write your final decision on each of the 8 charges/situations (SIT-01 to SIT-08): state whether Misconduct occurred, the exact governing Schedule/Part/Clause (or statutory exemption), and the likely disciplinary consequence.',
    guidanceNote:
      'Address ALL 8 situations sequentially (SIT-01 to SIT-08). Clearly identify the two permitted situations (SIT-01 Reg. 192 Proviso ₹3.00 L Liquidator fee & SIT-04 Pull-Model Website), the two First Schedule charges before Board of Discipline (SIT-03 Cl. 8 & SIT-05 Cl. 6/7), and the four Second Schedule charges before Disciplinary Committee (SIT-02 Sec. 144, SIT-06 ₹6.50 L loan > ₹5 L, SIT-07 Cl. 2/7 unexamined ₹84 Cr cert, & SIT-08 45.00% > 40% cap; ₹116.00 L total tainted fees).',
    recommendedWords: '260–360 words',
    minWordCount: 182,
    modelAnswer: [
      'PEER REVIEW ETHICS DECISION REGISTER — M/S KULKARNI, VERMA & CO. (TOTAL FEES ₹160.00 L; TAINTED ENGAGEMENTS ₹116.00 L)',
      '1. SIT-01 (Sahyadri Plastics — ₹3.00 L / 1.50% × ₹200 L): NOT MISCONDUCT (Permitted). Although listed as a percentage fee, EL-SP-LIQ confirms CA Mehta served strictly as Voluntary Liquidator (non-audit), exempt from First Sch. Pt I Cl. (10) under Reg. 192 Proviso. Consequence: Zero disciplinary action.',
      '2. SIT-02 (Vindhya Ceramics — ₹15.00 L): MISCONDUCT — Second Schedule, Part II, Clause (1) read with Companies Act Sec. 144 & Sec. 141(3)(i). Concurrent Internal Audit ("Process Review") during Statutory Audit violates Sec. 144 regardless of separate letters. Consequence: Disciplinary Committee (reprimand / fine up to ₹5 L / removal) + statutory disqualification.',
      '3. SIT-03 (Malwa Forge — ₹8.00 L): MISCONDUCT — First Schedule, Part I, Clause (8). Unanswered call and unconfirmed WhatsApp fail positive written delivery proof to outgoing auditor Joshi & Co. Consequence: Board of Discipline (reprimand / fine up to ₹1 L / removal up to 3 months).',
      '4. SIT-04 (Narmada Agro — ₹6.00 L): NOT MISCONDUCT (Permitted). Sober Pull-Model website complies with First Sch. Pt I Cl. (6) & (7) ICAI Website Guidelines. Consequence: Zero action.',
      '5. SIT-05 (Tejas Logistics — ₹5.00 L): MISCONDUCT — First Schedule, Part I, Clauses (6) & (7). Cold unsolicited pitch email and Press Page client logos / "No. 1 Guaranteed" claims violate solicitation & publicity bans. Consequence: Board of Discipline.',
      '6. SIT-06 (Kaveri FinServe — ₹12.00 L): MISCONDUCT — Second Schedule, Part II, Clause (1) & Sec. 141(3)(d)(ii). Partner’s ₹6.50 L personal car loan exceeds the ₹5.00 L indebtedness ceiling despite 9.25% market rate. Consequence: Disciplinary Committee + vacation of office.',
      '7. SIT-07 (Suryavanshi Exports — ₹4.00 L): MISCONDUCT — Second Schedule, Part I, Clauses (2) & (7). Certifying ₹84.00 Cr turnover/net worth solely on CFO Excel without examining books constitutes certification without examination and gross negligence. Consequence: Disciplinary Committee.',
      '8. SIT-08 (Konkan Infra Group — ₹72.00 L / 45.00% of ₹160 L): MISCONDUCT — Second Schedule, Part II, Clause (1) (Council Guidelines Chapter IX). Exceeding the 40% single-group fee cap (45.00% = ₹8.00 L excess) triggers Disciplinary Committee proceedings.',
    ],
    keyTerms: [
      { term: 'SIT-01', aliases: ['Reg. 192', 'Regulation 192', 'Liquidator'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'SIT-02', aliases: ['Section 144', 'Sec. 144', 'Internal Audit'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'SIT-03', aliases: ['Clause (8)', 'Malwa Forge'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'SIT-04', aliases: ['Pull-Model', 'Narmada'], rubricPointId: 'r-01', minOccurrences: 1 },
      { term: 'SIT-05', aliases: ['Clause (6)', 'Clause (7)', 'Tejas'], rubricPointId: 'r-02', minOccurrences: 1 },
      { term: 'SIT-06', aliases: ['6.50', '141(3)(d)', 'Kaveri'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'SIT-07', aliases: ['Clause (2)', 'gross negligence', 'Suryavanshi'], rubricPointId: 'r-03', minOccurrences: 1 },
      { term: 'SIT-08', aliases: ['45.00%', '40%', 'Konkan Infra'], rubricPointId: 'r-04', minOccurrences: 1 },
    ],
    rubric: [
      {
        id: 'r-01',
        criterion: 'Correctly Clears Both Permitted Acts (SIT-01 & SIT-04)',
        detail:
          'Clears SIT-01 (₹3.00 L Liquidator fee under Reg. 192 Proviso) and SIT-04 (Pull-Model website under Clauses 6/7) with zero penalty.',
        maxPoints: 2,
      },
      {
        id: 'r-02',
        criterion: 'First Schedule Verdicts & Consequences (SIT-03 & SIT-05)',
        detail:
          'Assigns SIT-03 to First Sch. Pt I Cl. (8) and SIT-05 to Cl. (6)&(7), identifying Board of Discipline jurisdiction.',
        maxPoints: 2,
      },
      {
        id: 'r-03',
        criterion: 'Second Schedule Verdicts & Consequences (SIT-02, 06, 07, 08)',
        detail:
          'Correctly cites Sec. 144 / Pt II Cl. (1) for SIT-02, >₹5 L debt for SIT-06, Pt I Cl. (2)&(7) for SIT-07, and 45%>40% cap for SIT-08 under Disciplinary Committee.',
        maxPoints: 4,
      },
      {
        id: 'r-04',
        criterion: 'Reconciled Figures & Discipline',
        detail:
          'Accurately references ₹3.00 L, 45.00%, ₹116.00 L tainted billing (of ₹160.00 L), and flags evolving limits/penalties with.',
        maxPoints: 2,
      },
    ],
    hints: {
      level1:
        'List SIT-01 through SIT-08 in numbered order so not a single situation is skipped.',
      level2:
        'Confirm your verdicts cover: 2 Permitted (SIT-01, SIT-04), 2 First Schedule (SIT-03, SIT-05), and 4 Second Schedule (SIT-02, SIT-06, SIT-07, SIT-08).',
      level3:
        'Add Board of Discipline (First Sch.) vs Disciplinary Committee (Second Sch.) consequences, ₹3.00 L / 45.00% / ₹116.00 L figures, and tags.',
    },
  },
];

export const GAP_ETHICS_DEBRIEF_ISSUES: DebriefIssueRecord[] = [
  {
    id: 'iss-01',
    title: 'Hidden Twist — Clearing SIT-01 (Reg. 192 Liquidator) vs Charging SIT-02 (Sec. 144 Internal Audit)',
    summary:
      'Cross-referencing EX-01 Fee Ledger with EX-03 Engagement Letters resolved both traps: SIT-01’s ₹3.00 L (1.50% × ₹200 L) is permitted for a Voluntary Liquidator under Reg. 192 Proviso, whereas SIT-02’s innocent-looking "Process Review" is prohibited Internal Audit for statutory audit client Vindhya Ceramics (Sec. 144 / Second Sch. Pt II Cl. 1).',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    standardReference: 'First Sch. Pt I Cl. (10), Reg. 192 Proviso & Sec. 144 / Second Sch. Pt II Cl. (1)',
    detectionCalculationIds: ['calc-01'],
    detectionDecisionIds: ['dec-01', 'dec-04'],
    detectionRequiredExhibitIds: ['ex-01', 'ex-03'],
    detectionSampleIds: ['smp-01', 'smp-02'],
  },
  {
    id: 'iss-02',
    title: 'First Schedule Breaches & Website Pull-Model Boundary (SIT-03, SIT-04, SIT-05)',
    summary:
      'Distinguished permitted Pull-Model website publicity (SIT-04: ₹6.00 L) from First Schedule Part I misconduct before the Board of Discipline: SIT-03 Clause (8) missing delivery proof (unconfirmed WhatsApp) and SIT-05 Clauses (6)&(7) cold unsolicited pitch + client logos / "No. 1 Guaranteed" banner.',
    provingExhibitIds: ['ex-02', 'ex-04', 'ex-06'],
    standardReference: 'First Sch. Pt I Cl. (6), (7) & (8) · Board of Discipline',
    detectionDecisionIds: ['dec-02', 'dec-03'],
    detectionSampleIds: ['smp-03', 'smp-04', 'smp-05'],
  },
  {
    id: 'iss-03',
    title: 'Second Schedule Indebtedness & Unexamined Certification (SIT-06 & SIT-07)',
    summary:
      'Refuted CA Kulkarni’s 9.25% market-rate car loan defense (₹6.50 L > ₹5.00 L threshold) and CA Mehta’s CFO-Excel excuse (signing ₹84.00 Cr cert with zero audit of books breaches Second Sch. Pt I Cl. 2 & 7).',
    provingExhibitIds: ['ex-02', 'ex-05', 'ex-06'],
    standardReference: 'Second Sch. Pt I Cl. (2)&(7), Pt II Cl. (1) & Sec. 141(3)(d)(ii)',
    detectionDecisionIds: ['dec-03', 'dec-04'],
    detectionSampleIds: ['smp-06', 'smp-07'],
  },
  {
    id: 'iss-04',
    title: '45.00% Single-Group Fee Concentration & ₹116.00 L Tainted Billing (SIT-08)',
    summary:
      'Quantified Konkan Infra Group’s 45.00% billing share (₹72.00 L / ₹160.00 L > 40% Chapter IX cap) and aggregated ₹116.00 Lakhs across all six misconduct engagements.',
    provingExhibitIds: ['ex-01', 'ex-03', 'ex-06'],
    standardReference: 'Second Sch. Pt II Cl. (1) — Council Fee Dependence Guidelines',
    detectionCalculationIds: ['calc-02', 'calc-03'],
    detectionSampleIds: ['smp-08'],
  },
];

export const GAP_ETHICS_FOLLOW_UP_QUESTIONS: DebriefFollowUpQuestion[] = [
  {
    id: 'fu-01',
    question:
      'Explain why a 1.50% asset-realisation fee for a Voluntary Liquidator (SIT-01) is permitted under the CA Act, 1949 even though First Schedule Part I Clause (10) restricts percentage-based fees.',
    standardReference: 'First Schedule Part I Clause (10) & Regulation 192 Proviso',
    suggestedAnswer:
      'While First Schedule Part I Clause (10) prohibits charging fees based on a percentage of profits or contingent findings, Regulation 192 Proviso of the CA Regulations, 1988 expressly permits percentage-based fees in specified roles—including acting as a Receiver or Liquidator based on assets realised or distributed (here ₹3.00 L = 1.50% × ₹200 L).',
  },
  {
    id: 'fu-02',
    question:
      'Contrast the disciplinary forum and maximum monetary penalty range under First Schedule misconduct (SIT-03, SIT-05) versus Second Schedule misconduct (SIT-02, SIT-06, SIT-07, SIT-08).',
    standardReference: 'CA Act, 1949 Sec. 21A & Sec. 21B',
    suggestedAnswer:
      'First Schedule breaches are heard by the Board of Discipline, which may reprimand, remove from the Register up to 3 months, or impose a fine up to ₹1,00,000. Second Schedule breaches go to the Disciplinary Committee, which may reprimand, remove from the Register permanently or for any specified period, or impose a fine up to ₹5,00,000.',
  },
  {
    id: 'fu-03',
    question:
      'Why did both CA Kulkarni’s 9.25% market-rate NBFC car loan (₹6.50 L) and CA Mehta’s separate Vindhya Internal Audit engagement letter still result in misconduct?',
    standardReference: 'Companies Act Sec. 141(3)(d)(ii), Sec. 144 & Second Schedule Part II Clause (1)',
    suggestedAnswer:
      'Under Sec. 141(3)(d)(ii) and ICAI Council Indebtedness Guidelines, indebtedness exceeding ₹5.00 Lakhs to an audit client triggers statutory disqualification and Second Schedule Part II Clause (1) misconduct even at normal commercial interest rates. Likewise, Sec. 144 strictly bars a statutory auditor from providing Internal Audit services—using separate engagement letters or separate staff teams cannot bypass that prohibition.',
  },
];
