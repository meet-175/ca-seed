import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const CH9CH10_DUAL_ROLE_STORAGE_KEY = 'dualrole:ch9ch10:v1';

export const CH9CH10_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'ch9ch10-aa1-books',
    code: 'AA1',
    title: 'Books of Account & Audit Trail (Sec. 128)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Books of Account, India Backup & Audit Trail Memo (Sec. 128)',
      content:
        'Prepared by CM: Verified accrual & double-entry books at Registered Office (or alternate India place via AOC-5 in 7d), edit-log/audit trail feature enabled (Rule 3(1) Accounts), daily backup on servers physically located in India (Rule 3(5)), and 8-year preservation period.',
    },
    bmBriefing:
      'Review the IT/Finance proposal to move ERP accounting servers overseas without daily Indian backups. Safeguard Sec. 128 compliance and director liability.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa1-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Memo. May the Board keep cloud books solely on a foreign server with weekly backup?',
        requiredCitations: ['Rule 3(5) Accounts Rules'],
        correct: ['Reject: daily backup must reside on servers physically in India.', 'Rule 3(5) Accounts', 'Correct. Rule 3(5) requires backups of books maintained electronically to be kept on servers physically located in India on a DAILY basis.'],
        distractors: [
          ['Approve: quarterly backup on an offshore server suffices fully.', 'Rule 3(5) Accounts', 'Backups must be daily AND physically located inside India.'],
          ['Approve: only listed companies need Indian servers under Rule 3.', 'Rule 3(5) Accounts', 'Rule 3(5) applies to all companies keeping electronic books.'],
          ['Switch off audit trail logs to reduce annual cloud storage fees.', 'Rule 3(1) Accounts', 'Edit-log/audit trail cannot be disabled and must stay preserved.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa1-bm-d2',
        prompt: 'If the Board opts to store books at a branch office outside the Registered Office, what filing is due?',
        requiredCitations: ['Sec. 128(1) proviso', 'Rule 2A'],
        correct: ['Pass Board resolution and file Form AOC-5 within 7 days.', 'Sec. 128(1) · AOC-5', 'Correct. Keeping books at any other place in India requires a Board decision plus ROC notice in Form AOC-5 within 7 days.'],
        distractors: [
          ['Pass Special Resolution and wait for Regional Director approval.', 'Sec. 128(1)', 'Board resolution plus Form AOC-5 (7d) suffices; no SR or RD needed.'],
          ['File Form INC-22 within 30 days as a registered-office relocation.', 'Sec. 12', 'INC-22 shifts the Registered Office; AOC-5 reports alternate book storage.'],
          ['Send a polite email to the auditor without any MCA portal filing.', 'Sec. 128(1)', 'Form AOC-5 filing within 7 days is strictly mandatory.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa1-bm-standalone',
      prompt: 'Standalone Board Review — What minimum preservation period applies to books of account u/s 128(5)?',
      requiredCitations: ['Sec. 128(5)'],
      correct: ['At least 8 FYs immediately preceding (longer if CG investigates).', 'Sec. 128(5)', 'Correct. Books and vouchers must remain in good order for ≥8 preceding FYs, or longer where Central Govt directs during investigation.'],
      distractors: [
        ['Only 3 financial years following completion of statutory audit.', 'Sec. 128(5)', 'Destroying books after 3 years breaches the 8-year mandate.'],
        ['5 calendar years unless shareholders vote to keep longer.', 'Sec. 128(5)', 'Statutory minimum is 8 preceding financial years.'],
        ['1 year after filing Form AOC-4 and Form MGT-7 on MCA portal.', 'Sec. 128(5)', 'ROC filing never replaces the 8-year retention duty.'],
      ],
    }),
  },
  {
    scenarioId: 'ch9ch10-aa2-fs-nfra',
    code: 'AA2',
    title: 'Financial Statements, CFS & NFRA (Sec. 129–132)',
    handoffArtifact: {
      type: 'filing',
      title: 'FS Approval, Linked e-Form AOC-1/AOC-2 & NFRA Brief (Sec. 129–132)',
      content:
        'Prepared by CM: Confirmed true-and-fair Schedule III financial statements, CFS + linked e-form AOC-1 / AOC-2 (eff. 14 Jul 2025), mandatory Sec. 131 voluntary revision conditions (NCLT approval + 3 preceding FYs max), and NFRA oversight check (Rule 3 NFRA Rules).',
    },
    bmBriefing:
      'Review consolidated statements and a proposal to quietly restate last year’s approved accounts without NCLT approval. Protect FS integrity.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa2-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Brief. May the Board revise signed FY financial statements unilaterally?',
        requiredCitations: ['Sec. 131(1)'],
        correct: ['Reject: voluntary revision needs prior NCLT order (max 3 FYs).', 'Sec. 131(1)', 'Correct. Sec. 131 allows voluntary revision of FS or Board’s Report for up to 3 preceding FYs only with prior NCLT approval (once in an FY).'],
        distractors: [
          ['Approve: replace last year’s AOC-4 PDF silently on company site.', 'Sec. 131(1)', 'Unapproved replacement of statutory statements violates Sec. 131.'],
          ['Approve: revise past 10 financial years via Board resolution alone.', 'Sec. 131(1)', 'Revision covers max 3 preceding FYs and needs NCLT approval.'],
          ['Approve: omit e-form AOC-1 / AOC-2 after shifting to digital portal.', 'Sec. 129(3)', 'Linked e-forms AOC-1 / AOC-2 remain mandatory eff. 14 Jul 2025.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa2-bm-d2',
        prompt: 'What transition took effect from 14 July 2025 for Forms AOC-1 and AOC-2 filed alongside AOC-4?',
        requiredCitations: ['Accounts Second Amendment Rules, 2025'],
        verifyNote: 'Effective 14 Jul 2025: Forms AOC-1 and AOC-2 transitioned to mandatory linked e-forms submitted with AOC-4 / AOC-4 CFS.',
        correct: ['Both moved to linked e-forms filed with AOC-4 / AOC-4 CFS.', 'Accounts Rules 2025', 'Correct. Effective 14 Jul 2025, AOC-1 (subsidiaries/associates/JVs) and AOC-2 (RPTs) are filed as structured linked e-forms with AOC-4.'],
        distractors: [
          ['Both forms were permanently repealed for all Indian companies.', 'Accounts Rules 2025', 'They were digitised as linked e-forms, not repealed.'],
          ['Both are now submitted strictly in hardcopy paper to the ROC.', 'Accounts Rules 2025', 'The 2025 update moved them to electronic linked forms.'],
          ['Only Form AOC-4 XBRL survived; AOC-1 applies solely to LLPs.', 'Sec. 129(3)', 'LLPs file Form 8 / 11; companies file AOC-1/AOC-2 with AOC-4.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa2-bm-standalone',
      prompt: 'Standalone Board Review — Which statutory authority regulates audit quality of listed and large public companies (Sec. 132)?',
      requiredCitations: ['Sec. 132', 'Rule 3 NFRA'],
      correct: ['NFRA — can fine up to 10× fees and debar for 6 mo to 10 yrs.', 'Sec. 132(4)', 'Correct. National Financial Reporting Authority monitors covered entities, sets standards, and exercises independent disciplinary powers.'],
      distractors: [
        ['Regional Director exercising routine name-reservation powers.', 'Sec. 16', 'RD does not hold Sec. 132 audit-oversight disciplinary power.'],
        ['Company Law Board dissolved prior to the Companies Act, 2013.', 'Sec. 132', 'CLB no longer exists; NFRA handles audit oversight u/s 132.'],
        ['Local municipal tax commissioner overseeing shop-act licences.', 'Sec. 132', 'Municipal officials have zero jurisdiction over statutory audits.'],
      ],
    }),
  },
  {
    scenarioId: 'ch9ch10-aa3-board-report',
    code: 'AA3',
    title: 'FS Authentication & Board’s Report (Sec. 134)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Board’s Report Approval Pack & Rule 8(5) Update (Eff. 14 Jul 2025)',
      content:
        'Prepared by CM: Assembled FS signing matrix u/s 134(1) (Chairperson or 2 directors incl. MD + CEO, CFO, CS), Directors’ Responsibility Statement u/s 134(5), CSR ZCZP note (up to 10% SSE eff. 27 May 2026), and updated Rule 8(5)(x) POSH complaint counts & Rule 8(5)(xiii) Maternity Benefit compliance statement (eff. 14 Jul 2025).',
    },
    bmBriefing:
      'Authenticate the Financial Statements and approve the Board’s Report — verify mandatory July 2025 POSH & Maternity Benefit disclosures and signing authority.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa3-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Board’s Report Pack. Are the July 2025 Rule 8(5) POSH & Maternity disclosures compliant?',
        requiredCitations: ['Rule 8(5)(x)', 'Rule 8(5)(xiii)'],
        verifyNote: 'Effective 14 Jul 2025: Rule 8(5)(x) requires POSH complaints received/disposed/pending >90d (without identities); Rule 8(5)(xiii) requires Maternity Benefit compliance statement.',
        correct: ['Approve: POSH counts (no names) & Maternity compliance statement.', 'Rule 8(5)(x) & (xiii)', 'Correct. Both disclosures are mandatory eff. 14 Jul 2025 while protecting complainant confidentiality under Sec. 16 POSH Act.'],
        distractors: [
          ['Reject: print full complainant names inside the public report.', 'Sec. 16 POSH Act', 'Publishing complainant identities violates Sec. 16 POSH confidentiality.'],
          ['Delete both clauses: neither applies until financial year 2030.', 'Accounts Rules 2025', 'Both took effect on 14 July 2025 under the Second Amendment Rules.'],
          ['Replace both with a single generic CSR donation summary paragraph.', 'Rule 8(5)', 'CSR disclosures never substitute for POSH or Maternity statements.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa3-bm-d2',
        prompt: 'Before submitting FS to the statutory auditor, who MUST authenticate them u/s 134(1)?',
        requiredCitations: ['Sec. 134(1)'],
        correct: ['Chair (or 2 directors incl. MD) + CEO, CFO & CS (if appointed).', 'Sec. 134(1)', 'Correct. Sec. 134(1) mandates Board-side authentication PLUS signatures of CEO, CFO, and Company Secretary wherever appointed.'],
        distractors: [
          ['Statutory auditor signs first, then sends blank copy to CFO.', 'Sec. 134(1)', 'Board and KMP MUST approve and sign BEFORE auditor reports on FS.'],
          ['Single independent director alone even though MD and CS exist.', 'Sec. 134(1)', 'If Chairperson is unauthorised, 2 directors (1 MD) + KMP must sign.'],
          ['Founding promoter holding 60% shares without holding Board seat.', 'Sec. 134(1)', 'Only directors and KMP — never non-director promoters — sign FS.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa3-bm-d3',
        prompt: 'Which CSR investment avenue was opened up to 10% of mandatory CSR obligation eff. 27 May 2026?',
        requiredCitations: ['Sec. 135', 'CSR Rules 2026'],
        correct: ['ZCZP instruments listed on Social Stock Exchange (up to 10%).', 'CSR Rules 2026', 'Correct. Effective 27 May 2026, Zero Coupon Zero Principal (ZCZP) instruments listed on SSE qualify up to 10% of mandatory CSR.'],
        distractors: [
          ['Short-term equity trading in listed commercial bank stocks.', 'CSR Rules', 'Commercial equity investments never qualify as CSR spend.'],
          ['Unsecured working-capital loans granted to promoter relatives.', 'CSR Rules', 'Promoter-group loans violate Schedule VII and CSR Rules.'],
          ['Donations to registered political parties during election years.', 'Rule 2(1)(d) CSR', 'Political contributions are expressly excluded from CSR.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa3-bm-standalone',
      prompt: 'Standalone Board Review — What monetary penalty applies u/s 134(8) for non-compliant FS or Board’s Report?',
      requiredCitations: ['Sec. 134(8)'],
      correct: ['₹3 lakh on the company and ₹50,000 on each defaulting officer.', 'Sec. 134(8)', 'Correct. Post-2020 decriminalisation, Sec. 134(8) sets fixed monetary penalties of ₹3L (company) and ₹50,000 (officer in default).'],
      distractors: [
        ['5 years rigorous imprisonment for every independent director.', 'Sec. 134(8)', 'Sec. 134(8) was decriminalised to monetary penalties in 2020.'],
        ['Flat ₹1,000 reminder notice with zero personal officer liability.', 'Sec. 134(8)', 'Every officer in default faces ₹50,000 penalty u/s 134(8).'],
        ['Automatic winding up of the company within 30 calendar days.', 'Sec. 134(8)', 'Non-compliance carries monetary penalties, not automatic winding up.'],
      ],
    }),
  },
  {
    scenarioId: 'ch9ch10-aa4-internal-audit',
    code: 'AA4',
    title: 'Mandatory Internal Audit (Sec. 138)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 138 Internal Audit Applicability & Scope Charter',
      content:
        'Prepared by CM: Tested Rule 13 triggers — listed (every co.), unlisted public (PU ≥ ₹50 Cr / TO ≥ ₹200 Cr / loans > ₹100 Cr / deposits ≥ ₹25 Cr), private (TO ≥ ₹200 Cr / loans > ₹100 Cr). Confirmed statutory auditor cannot perform internal audit (Sec. 144(b)).',
    },
    bmBriefing:
      'Approve the internal audit charter and decide whether an in-house CA employee or the external statutory audit firm should perform internal audit.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa4-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Charter. Can the Board save money by appointing its statutory auditor as internal auditor?',
        requiredCitations: ['Sec. 144(b)'],
        correct: ['Reject: Sec. 144(b) bars statutory auditor from internal audit.', 'Sec. 144(b)', 'Correct. Rendering internal audit impairs statutory independence and is expressly prohibited u/s 144(b) for the company, holding, or subsidiary.'],
        distractors: [
          ['Approve: bundle both audits into one discounted annual contract.', 'Sec. 144(b)', 'Combining statutory and internal audit violates Sec. 144(b).'],
          ['Approve if the Audit Committee waives independence by majority.', 'Sec. 144(b)', 'Neither Board nor Audit Committee can waive Sec. 144 bans.'],
          ['Approve for a separate fee paid to the same partner’s spouse.', 'Sec. 144(b)', 'Indirect rendering by related entities also breaches Sec. 144.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa4-bm-d2',
        prompt: 'Can the Board appoint a qualified salaried in-house CA employee as the Sec. 138 Internal Auditor?',
        requiredCitations: ['Sec. 138(1)'],
        correct: ['Yes: CA, Cost Accountant, or other professional (incl. employee).', 'Sec. 138(1)', 'Correct. Sec. 138(1) expressly allows the Board to appoint an in-house employee who is a CA, Cost Accountant, or other suitable professional.'],
        distractors: [
          ['No: internal auditor must always be an overseas Big-4 network.', 'Sec. 138(1)', 'No foreign-firm mandate exists under Sec. 138.'],
          ['No: employees are completely barred from serving u/s 138.', 'Sec. 138(1)', 'The Act expressly states the internal auditor may be an employee.'],
          ['Only if approved previously by Central Government via Form ADT-2.', 'Sec. 138(1)', 'Board (with Audit Committee) appoints internal auditor directly.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa4-bm-standalone',
      prompt: 'Standalone Board Review — Which two tests trigger Sec. 138 internal audit for a PRIVATE company?',
      requiredCitations: ['Rule 13(1)(c) Accounts'],
      correct: ['Turnover ≥ ₹200 Cr OR bank/PFI borrowings > ₹100 Cr in prior FY.', 'Rule 13(1)(c)', 'Correct. Private companies test only turnover (≥₹200 Cr) and peak bank/PFI borrowings (>₹100 Cr at any point in prior FY).'],
      distractors: [
        ['Paid-up capital ≥ ₹10 Cr OR net profit ≥ ₹5 Cr during last FY.', 'Rule 13(1)(c)', 'Those relate to MGT-8 / CSR, not private internal audit.'],
        ['Employee headcount above 50 permanent full-time staff members.', 'Rule 13(1)(c)', 'Headcount triggers crèche (MB Act), not Sec. 138 internal audit.'],
        ['Public deposits exceeding ₹5 Cr held strictly on 31 March date.', 'Rule 13(1)(c)', 'Deposits test (≥₹25 Cr) applies only to unlisted public companies.'],
      ],
    }),
  },
  {
    scenarioId: 'ch9ch10-aa5-removal',
    code: 'AA5',
    title: 'Removal & Resignation of Auditor (Sec. 140)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Auditor Removal Sequence & Form ADT-2 Brief (Sec. 140(1))',
      content:
        'Prepared by CM: Outlined mandatory sequence for removing statutory auditor before expiry of term — (1) Board Resolution, (2) Form ADT-2 to Regional Director (CG) within 30 days, (3) Opportunity of being heard, (4) GM Special Resolution within 60 days of RD approval + MGT-14. For resignation: auditor files ADT-3 in 30d.',
    },
    bmBriefing:
      'Management wants to replace the statutory auditor mid-term after a disagreement over revenue-recognition policy. Scrutinise the legal rationale and sequence.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa5-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s ADT-2 Brief. May the Board pass SR at an EGM FIRST and file ADT-2 afterward?',
        requiredCitations: ['Sec. 140(1)', 'Rule 7 Audit'],
        correct: ['Reject: BR → ADT-2 to RD (30d) → RD nod → SR within 60 days.', 'Sec. 140(1)', 'Correct. Prior Central Govt (RD) approval in ADT-2 is mandatory BEFORE passing the Special Resolution, plus giving auditor opportunity to be heard.'],
        distractors: [
          ['Approve: remove auditor via simple Board resolution same evening.', 'Sec. 140(1)', 'Board cannot unilaterally remove a statutory auditor mid-term.'],
          ['Approve: skip RD approval when management disagrees on Ind AS.', 'Sec. 140(1)', 'Technical accounting disagreements never bypass RD oversight.'],
          ['Approve: deny auditor any hearing rights to speed up replacement.', 'Sec. 140(1) proviso', 'Reasonable opportunity of being heard is strictly mandatory.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa5-bm-d2',
        prompt: 'If the auditor instead resigns mid-term, who files Form ADT-3 and how is the casual vacancy filled?',
        requiredCitations: ['Sec. 140(2)', 'Sec. 139(8)'],
        correct: ['Auditor files ADT-3 (30d); Board fills (30d) + GM approves (3 mo).', 'Sec. 140(2) · 139(8)', 'Correct. Resigning auditor files ADT-3 within 30d; unlike normal casual vacancy, resignation requires GM approval within 3 months of Board recommendation.'],
        distractors: [
          ['Company files ADT-3 (60d); Board fills permanently without GM.', 'Sec. 139(8)', 'Auditor files ADT-3, and resignation vacancy requires GM nod in 3 mo.'],
          ['CFO assumes interim statutory audit role until next annual AGM.', 'Sec. 141', 'Employees/officers are strictly disqualified as statutory auditors.'],
          ['Zero filing needed when resignation occurs inside first 6 months.', 'Sec. 140(2)', 'ADT-3 is mandatory for every resignation before term expiry.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa5-bm-standalone',
      prompt: 'Standalone Board Review — What penalty hits an auditor who fails to file ADT-3 within 30 days (Sec. 140(3))?',
      requiredCitations: ['Sec. 140(3)'],
      correct: ['Lower of ₹50,000 or remuneration + ₹500/day capped at ₹2 lakh.', 'Sec. 140(3)', 'Correct. Post-2020 amendment, default carries lower of ₹50k or audit fee, plus ₹500/day continuing penalty capped at ₹2 lakh.'],
      distractors: [
        ['Flat ₹1 crore fine with automatic dissolution of audit firm.', 'Sec. 140(3)', 'Statutory cap for continuing default is ₹2 lakh u/s 140(3).'],
        ['No penalty applies; ADT-3 is a voluntary courtesy intimation.', 'Sec. 140(2)–(3)', 'ADT-3 is mandatory under Sec. 140(2) with penalty u/s 140(3).'],
        ['Penalty falls entirely on the company’s independent directors.', 'Sec. 140(3)', 'Liability under Sec. 140(3) attaches personally to the auditor.'],
      ],
    }),
  },
  {
    scenarioId: 'ch9ch10-aa6-eligibility',
    code: 'AA6',
    title: 'Auditor Eligibility & Disqualifications (Sec. 141)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Sec. 141(3) Auditor Independence & Eligibility Certificate Check',
      content:
        'Prepared by CM: Screened incoming audit firm against Sec. 141(3) bars — body corporate (except LLP), officer/employee, holding security >₹1L (relative), indebtedness >₹5L, guarantee >₹1L, business relationship, 20-company audit ceiling (excl. OPC/dormant/small/pvt <₹100 Cr PU), and fraud conviction <10 yrs.',
    },
    bmBriefing:
      'Review a proposed statutory auditor partner whose spouse holds ₹1.5L face-value equity and whose firm received a ₹6L company loan.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa6-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Screening Sheet. Are ₹1.5L spouse shares and ₹6L firm debt disqualifications?',
        requiredCitations: ['Sec. 141(3)(d)(i)–(ii)'],
        correct: ['Reject: both >₹1L relative holding and >₹5L debt disqualify.', 'Sec. 141(3)(d)', 'Correct. Relative equity exceeds ₹1L face value (corrective 60d window post-acquisition, not pre-existing!) and indebtedness exceeds ₹5L.'],
        distractors: [
          ['Approve: relatives may hold up to ₹50 lakh equity freely.', 'Sec. 141(3)(d)(i)', 'Relative holding ceiling is ₹1,00,000 face value (Rule 10).'],
          ['Approve: firm debt up to ₹25 lakh is allowed under Rule 10.', 'Sec. 141(3)(d)(ii)', 'Indebtedness disqualification triggers strictly above ₹5,00,000.'],
          ['Approve if partner verbally promises to skip signing the report.', 'Sec. 141(3)', 'Disqualification of any partner taints the entire audit firm.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa6-bm-d2',
        prompt: 'What happens if an already-appointed auditor later incurs a Sec. 141(3) disqualification mid-year?',
        requiredCitations: ['Sec. 141(4)'],
        correct: ['Office vacated automatically; deemed casual vacancy u/s 139(8).', 'Sec. 141(4)', 'Correct. Subsequent disqualification triggers automatic vacation without needing ADT-2; Board fills casual vacancy within 30 days.'],
        distractors: [
          ['Auditor finishes the entire 5-year term ignoring disqualification.', 'Sec. 141(4)', 'Office stands automatically vacated on incurring disqualification.'],
          ['File Form ADT-2 with Regional Director to dismiss them forcibly.', 'Sec. 141(4)', 'Automatic vacation u/s 141(4) does not require Sec. 140(1) removal.'],
          ['No vacancy arises until shareholders vote at next annual AGM.', 'Sec. 141(4)', 'Vacation is immediate and automatic by operation of law.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa6-bm-standalone',
      prompt: 'Standalone Board Review — Which entity is EXCLUDED from the 20-company per-partner audit ceiling (Sec. 141(3)(g))?',
      requiredCitations: ['Sec. 141(3)(g)'],
      correct: ['OPC, dormant, small, and private cos with paid-up < ₹100 crore.', 'Sec. 141(3)(g)', 'Correct. Post-2015 exemption excludes OPCs, dormant, small companies, and private companies having paid-up share capital less than ₹100 Cr.'],
      distractors: [
        ['Listed public companies with turnover below ₹500 crore annually.', 'Sec. 141(3)(g)', 'Every listed company counts toward the 20-company ceiling.'],
        ['Foreign parent companies operating branch offices inside India.', 'Sec. 141(3)(g)', 'Excluded classes are strictly OPC, dormant, small, pvt < ₹100 Cr PU.'],
        ['Public infrastructure companies holding >₹100 Cr bank debt.', 'Sec. 141(3)(g)', 'Public companies always count toward the 20-company ceiling.'],
      ],
    }),
  },
  {
    scenarioId: 'ch9ch10-aa7-fraud',
    code: 'AA7',
    title: 'Fraud Reporting & 45-Day Reply (Sec. 143(12) · ADT-4)',
    handoffArtifact: {
      type: 'filing',
      title: 'Sec. 143(12) Fraud Notice & Electronic ADT-4 Timeline Brief',
      content:
        'Prepared by CM: Received statutory auditor’s fraud notice estimating ₹1.2 Cr inventory diversion (≥₹1 Cr trigger). Timeline logged: Day 2 (auditor → Board/AC), Day 47 (45-day Board reply/observations deadline), Day 62 (auditor → Central Govt in electronic Form ADT-4, eff. 14 Jul 2025).',
    },
    bmBriefing:
      'An auditor just served a Sec. 143(12) fraud notice estimating ₹1.2 Cr diversion. Manage the Board’s 45-day written reply, forensic inquiry, and ADT-4 escalation.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa7-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Brief. What must the Board deliver within the 45-day reply window?',
        requiredCitations: ['Rule 13(1) Audit Rules'],
        verifyNote: 'Effective 14 Jul 2025: Form ADT-4 transitioned to mandatory electronic filing on MCA V3. Rule 13 clock: 2d Board/AC + 45d reply + 15d CG (= max 62d).',
        correct: ['Written factual observations & remedial steps within 45 days.', 'Rule 13(1) Audit', 'Correct. Board/Audit Committee submits written observations/reply within 45 days; auditor forwards electronic ADT-4 + reply (or note if silent) within next 15 days.'],
        distractors: [
          ['Delay reply for 6 months to block auditor from filing ADT-4.', 'Rule 13(1) Audit', 'Silence never blocks ADT-4; auditor files within 15 days of expiry anyway.'],
          ['Demand auditor delete notice because no cash left the bank.', 'Sec. 143(12)', 'Estimated inventory diversion ≥₹1 Cr still triggers Rule 13 reporting.'],
          ['Replace the statutory auditor silently via email before Day 45.', 'Sec. 140(1)', 'Removing an auditor mid-inquiry needs RD approval and risks prosecution.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa7-bm-d2',
        prompt: 'If the forensic review proves the fraud was actually ₹45 lakh (< ₹1 Cr), what happens to ADT-4 and Board’s Report?',
        requiredCitations: ['Rule 13(3)–(4) Audit'],
        correct: ['No ADT-4 to CG; disclose nature, amount, parties & action taken.', 'Rule 13(3)–(4)', 'Correct. Frauds below ₹1 Cr are reported to the Board/AC in 2 days only and disclosed transparently in the Board’s Report (nature, sum, parties, steps).'],
        distractors: [
          ['Keep the ₹45L fraud completely confidential from Board’s Report.', 'Rule 13(4)', 'Rule 13(4) mandates transparent disclosure in the Board’s Report.'],
          ['File Form ADT-4 directly with RBI instead of the Audit Committee.', 'Rule 13(3)', 'Rule 13(3) routes <₹1 Cr frauds to the Board/AC, never RBI.'],
          ['Reclassify the ₹45L theft as routine staff welfare expenditure.', 'Sec. 447', 'Falsifying accounts to hide fraud attracts Sec. 447 liability.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa7-bm-standalone',
      prompt: 'Standalone Board Review — What total maximum window spans knowledge to electronic ADT-4 filing (Rule 13)?',
      requiredCitations: ['Sec. 143(12)', 'Rule 13(1)'],
      correct: ['62 days total (2d Board/AC + 45d reply + 15d electronic ADT-4).', 'Rule 13(1) Audit', 'Correct. 2 days to Board/AC + 45 days for observations + 15 days to Central Govt (electronic ADT-4 eff. 14 Jul 2025) = max 62 days.'],
      distractors: [
        ['180 days total spaced evenly across two consecutive quarters.', 'Rule 13(1)', 'Statutory max window is 62 days, never 180 days.'],
        ['90 days total (30d Board + 30d reply + 30d Central Government).', 'Rule 13(1)', 'Exact Rule 13 split is 2 + 45 + 15 days, not 30 + 30 + 30.'],
        ['10 days total bypassing Board observations and Audit Committee.', 'Rule 13(1)', 'Board/AC must always be notified first with 45 days to reply.'],
      ],
    }),
  },
  {
    scenarioId: 'ch9ch10-aa8-prohibited-cost',
    code: 'AA8',
    title: 'Prohibited Services & Cost Audit (Sec. 144 & 148)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 144 Non-Audit Services Ban & Sec. 148 Cost Audit Memo',
      content:
        'Prepared by CM: Listed all 8 prohibited services u/s 144 (accounting/bookkeeping, internal audit, financial IT design, actuarial, investment advisory/banking, outsourced financial services, management services, others) + Sec. 148 Cost Audit CRA-2 (30d/180d) & CRA-4 (30d from CRA-3).',
    },
    bmBriefing:
      'Finance proposes hiring the statutory audit firm to deploy a new ERP financial-reporting system and run actuarial pension valuations. Approve or reject.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch9ch10-aa8-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Memo. Can the Board engage the statutory auditor for ERP design & actuarial services?',
        requiredCitations: ['Sec. 144(c)–(d)'],
        correct: ['Reject: ERP financial-system design & actuarial work are barred.', 'Sec. 144(c)–(d)', 'Correct. Sec. 144 explicitly prohibits auditors (directly or via network/associate) from rendering financial IT design or actuarial services.'],
        distractors: [
          ['Approve: Audit Committee nod lifts all Sec. 144 restrictions.', 'Sec. 144', 'Audit Committee only approves PERMITTED non-audit services, never barred ones.'],
          ['Approve: billing via a wholly-owned consulting arm skips Sec. 144.', 'Sec. 144 Expl.', 'Indirect rendering through associate/network entities is also barred.'],
          ['Approve: Sec. 144 bars only bookkeeping, not IT or actuarial work.', 'Sec. 144(c)–(d)', 'All 8 listed services — incl. IT design & actuarial — are banned.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch9ch10-aa8-bm-d2',
        prompt: 'If Cost Audit applies u/s 148, who appoints the Cost Auditor and in what form is Central Govt notified?',
        requiredCitations: ['Sec. 148(3)', 'Rule 6 Cost Rules'],
        correct: ['Board appoints (Audit Comm. rec.); file Form CRA-2 in 30d/180d.', 'Sec. 148 · CRA-2', 'Correct. Board appoints Cost Auditor within 180d of FY start and files Form CRA-2 within 30d of BM (or 180d of FY start, whichever earlier).'],
        distractors: [
          ['Shareholders appoint at AGM; file Form ADT-1 within 15 days.', 'Sec. 148(3)', 'Board appoints Cost Auditor (remuneration ratified by members); form is CRA-2.'],
          ['Statutory auditor performs Cost Audit and skips CRA-2 filing.', 'Sec. 148(3) proviso', 'Statutory auditor is expressly BARRED from acting as Cost Auditor.'],
          ['CEO appoints verbally and discloses solely inside website FAQ.', 'Sec. 148(3)', 'Formal Board appointment and Form CRA-2 filing are mandatory.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch9ch10-aa8-bm-standalone',
      prompt: 'Standalone Board Review — Which professional MAY be appointed Cost Auditor u/s 148(3)?',
      requiredCitations: ['Sec. 148(3)'],
      correct: ['Cost Accountant in practice (or firm of Cost Accountants).', 'Sec. 148(3)', 'Correct. Only a Cost Accountant in practice (CMA) or firm thereof may conduct Cost Audit; statutory auditor cannot hold this role.'],
      distractors: [
        ['Same Chartered Accountant firm conducting the statutory audit.', 'Sec. 148(3) proviso', 'Proviso explicitly bars the company’s Sec. 139 statutory auditor.'],
        ['Any Company Secretary in practice holding a valid COP number.', 'Sec. 148(3)', 'PCS handles secretarial audit (Sec. 204), not Cost Audit.'],
        ['Company CFO holding an MBA finance degree with 10 yrs tenure.', 'Sec. 148(3)', 'Employees are disqualified from conducting independent Cost Audit.'],
      ],
    }),
  },
];
