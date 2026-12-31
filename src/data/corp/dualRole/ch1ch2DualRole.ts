import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const CH1CH2_DUAL_ROLE_STORAGE_KEY = 'dualrole:ch1ch2:v1';

export const CH1CH2_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'ch1-1a-entity-triage',
    code: '1A',
    title: 'Entity Type Triage',
    handoffArtifact: {
      type: 'note',
      title: 'Entity Classification & Exemption Matrix (Sec. 2)',
      content:
        'Prepared by CM: Classified group entities under Sec. 2(6), 2(45), 2(62), 2(68), 2(85), and 2(87) — confirming holding/subsidiary chains, Associate (≥20% voting power), Government company (≥51% paid-up), and Small Company exclusions (holding/subsidiary, Sec. 8, special Act).',
    },
    bmBriefing:
      'Review the CM’s Entity Classification Matrix before approving group-structure governance policies and annual compliance budgets.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch1-1a-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Entity Matrix. Can a wholly-owned subsidiary claim Small Company exemptions?',
        requiredCitations: ['Sec. 2(85) proviso'],
        correct: ['Reject: holding and subsidiary companies are barred from small-company status.', 'Sec. 2(85) proviso', 'Correct. Even below ₹10 Cr paid-up and ₹100 Cr turnover, a holding or subsidiary company can never be classified as a Small Company.'],
        distractors: [
          ['Approve: any subsidiary below ₹10 Cr capital automatically gets exemptions.', 'Sec. 2(85)', 'Holding and subsidiary companies are expressly excluded from Sec. 2(85).'],
          ['Approve: exemption applies whenever the parent holds 100% equity capital.', 'Sec. 2(85)', 'Ownership percentage does not waive the statutory subsidiary exclusion.'],
          ['Defer: let statutory auditors decide entity class privately every quarter.', 'Sec. 2(85)', 'Classification is strictly statutory under Sec. 2(85), not discretionary.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch1-1a-bm-d2',
        prompt: 'A proposed JV gives Aarav 22% voting power plus one Board seat. How should the Board treat it in governance reporting?',
        requiredCitations: ['Sec. 2(6)', 'Sec. 129(3)'],
        correct: ['Classify as Associate Company; prepare CFS and AOC-1 Part B disclosures.', 'Sec. 2(6) · 129(3)', 'Correct. Controlling at least 20% voting power creates an Associate Company, triggering Consolidated Financial Statements and AOC-1 Part B.'],
        distractors: [
          ['Treat as an unrelated vendor investment with zero consolidation mandate.', 'Sec. 2(6)', '22% voting power crosses the 20% significant-influence threshold.'],
          ['Treat as a subsidiary requiring majority board control and Part A filing.', 'Sec. 2(87)', 'Subsidiary requires >50% voting power or majority board-composition control.'],
          ['Disclose only if annual dividend income from the JV crosses ₹50 lakh.', 'Sec. 2(6)', 'Associate classification is driven by voting power, not dividend size.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch1-1a-bm-standalone',
      prompt: 'Standalone Board Review — Which company type can NEVER invoke Small Company status u/s 2(85)?',
      requiredCitations: ['Sec. 2(85) proviso'],
      correct: ['Public, holding/subsidiary, Sec. 8, and special-Act governed companies.', 'Sec. 2(85) proviso', 'Correct. Sec. 2(85) applies only to private companies and excludes holding/subsidiary, Sec. 8, and special-Act entities.'],
      distractors: [
        ['Any private company incorporated with paid-up capital below ₹1 crore.', 'Sec. 2(85)', 'Small private companies below ₹10 Cr / ₹100 Cr qualify if not excluded.'],
        ['Private IT exporters earning over 50% of revenue in foreign exchange.', 'Sec. 2(85)', 'Export mix does not bar small-company qualification.'],
        ['Private startups employing fewer than twenty full-time staff members.', 'Sec. 2(85)', 'Headcount is not a disqualifier under Sec. 2(85).'],
      ],
    }),
  },
  {
    scenarioId: 'ch1-1b-kmp-oid',
    code: '1B',
    title: 'KMP & Officer in Default',
    handoffArtifact: {
      type: 'checklist',
      title: 'KMP Role & Officer-in-Default Allocation Register (Sec. 2(51) & 2(60))',
      content:
        'Prepared by CM: Mapped statutory KMP roles (MD/CEO/Manager, CS, WTD, CFO) and allocated compliance ownership under Sec. 2(60)(iii) Board-authorised officer designations to shield non-executive directors from strict default exposure.',
    },
    bmBriefing:
      'Review the CM’s KMP & Officer-in-Default Register and confirm non-executive director safeguards and Board delegation boundaries.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch1-1b-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s KMP Register. When can a non-executive director be held Officer in Default u/s 2(60)?',
        requiredCitations: ['Sec. 2(60)(vi)'],
        correct: ['Confirm: only if aware via Board process without objecting or consenting.', 'Sec. 2(60)(vi)', 'Correct. Non-executive/independent directors are liable u/s 2(60)(vi) only for contraventions with their knowledge/consent or failure to act diligently.'],
        distractors: [
          ['Approve: every director faces automatic strict liability regardless of role.', 'Sec. 2(60)', 'Sec. 2(60)(vi) explicitly protects diligent non-executive directors.'],
          ['Reject: directors are never liable once a CS signs the compliance email.', 'Sec. 2(60)', 'Delegating duties never excuses active consent or willful silence.'],
          ['Approve: liability falls solely on external legal advisors and auditors.', 'Sec. 2(60)', 'Statutory default attaches to officers in default u/s 2(60).'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch1-1b-bm-d2',
        prompt: 'Should the Board designate a single named CFO via written consent to handle tax/accounts filings u/s 2(60)(iii)?',
        requiredCitations: ['Sec. 2(60)(iii)'],
        correct: ['Yes, charge a specified person with written consent & Board intimation.', 'Sec. 2(60)(iii)', 'Correct. Assigning responsibility requires Board charge, written consent, and ROC intimation (Form GNL-3) for Sec. 2(60)(iii) accountability.'],
        distractors: [
          ['No, verbal hallway instructions to junior accountants are sufficient.', 'Sec. 2(60)(iii)', 'Informal instructions do not satisfy written-consent statutory delegation.'],
          ['Yes, appoint an external vendor firm without obtaining signed consent.', 'Sec. 2(60)(iii)', 'Sec. 2(60)(iii) requires explicit consent of the specified individual.'],
          ['No, the Board should leave compliance ownership completely unassigned.', 'Sec. 2(60)(ii)', 'Without a designated officer, every whole-time director faces default risk.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch1-1b-bm-standalone',
      prompt: 'Standalone Board Review — Which executive is NOT listed as KMP u/s 2(51)?',
      requiredCitations: ['Sec. 2(51)'],
      correct: ['Head of Marketing without Board appointment as WTD, CEO, or Manager.', 'Sec. 2(51)', 'Correct. KMP comprises CEO/MD/Manager, Company Secretary, Whole-Time Director, CFO, and such other officer designated by the Board.'],
      distractors: [
        ['Company Secretary appointed in full-time employment by the Board.', 'Sec. 2(51)(ii)', 'CS is explicitly enumerated as KMP under Sec. 2(51).'],
        ['Chief Financial Officer leading accounts and statutory treasury reporting.', 'Sec. 2(51)(iv)', 'CFO is explicitly enumerated as KMP under Sec. 2(51).'],
        ['Managing Director entrusted with substantial powers of management.', 'Sec. 2(51)(i)', 'MD is explicitly enumerated as KMP under Sec. 2(51).'],
      ],
    }),
  },
  {
    scenarioId: 'ch1-1c-small-company',
    code: '1C',
    title: 'Small Company Thresholds',
    handoffArtifact: {
      type: 'note',
      title: 'Small Company Eligibility Memo — Sec. 2(85) (Eff. 1 Dec 2025)',
      content:
        'Prepared by CM: Evaluated entity against revised Sec. 2(85) cumulative thresholds (eff. 1 Dec 2025): paid-up share capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr, plus Rule 9B demat deadline (30 Jun 2025 + 18-month rolling rule), MGT-7A eligibility, and 2-BM/year relaxation.',
    },
    bmBriefing:
      'Review the CM’s Small Company Eligibility Memo before deciding on Board meeting cadence, abridged annual return (MGT-7A), and capital-raise planning.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch1-1c-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Verify the CM’s memo thresholds effective 1 December 2025. Are both caps stated accurately?',
        requiredCitations: ['Sec. 2(85)'],
        verifyNote: 'Effective 1 Dec 2025: paid-up capital ≤ ₹10 Cr AND turnover ≤ ₹100 Cr (cumulative AND test).',
        correct: ['Confirm: paid-up ≤ ₹10 Cr AND turnover ≤ ₹100 Cr (both must hold).', 'Sec. 2(85)', 'Correct. Effective 1 Dec 2025, both thresholds must be satisfied cumulatively alongside non-exclusion from the proviso.'],
        distractors: [
          ['Revise: old ₹4 Cr paid-up and ₹40 Cr turnover caps still govern.', 'Sec. 2(85)', 'Those older thresholds were superseded eff. 1 Dec 2025.'],
          ['Revise: meeting either ₹10 Cr OR ₹100 Cr alone qualifies as small.', 'Sec. 2(85)', 'The statutory test is cumulative (AND), never disjunctive (OR).'],
          ['Approve: cash-flow statement exemption applies even at ₹120 Cr sales.', 'Sec. 2(85)', 'Crossing ₹100 Cr turnover exits Small Company status immediately.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch1-1c-bm-d2',
        prompt: 'A new equity round will lift paid-up capital to ₹12 Cr. What governance impact should the Board plan for next FY?',
        requiredCitations: ['Sec. 92', 'Rule 9B PAS'],
        verifyNote: 'Rule 9B grants 18 months from FY-end in which small-company status ceases (18-month rolling rule).',
        correct: ['Plan exit from small status: full MGT-7, 4 BMs, and Rule 9B demat.', 'Sec. 92 · R.9B', 'Correct. Breaching ₹10 Cr ends MGT-7A and 2-BM privileges and starts the 18-month rolling Rule 9B demat clock from FY-end.'],
        distractors: [
          ['Ignore impact: small status remains locked permanently post-incorporation.', 'Sec. 2(85)', 'Small-company status is tested annually against preceding FY numbers.'],
          ['Split equity silently across fake names to stay beneath ₹10 Cr capital.', 'Sec. 447', 'Artificial splitting to evade statutory compliance constitutes fraud.'],
          ['Request permanent waiver from mandatory ROC filings via Board email.', 'Sec. 92', 'ROC has no authority to waive statutory annual-return filings.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch1-1c-bm-standalone',
      prompt: 'Standalone Board Review — Which filing privilege belongs to a qualifying Small Company?',
      requiredCitations: ['Sec. 92(1) proviso', 'Sec. 173(5)'],
      correct: ['Abridged Form MGT-7A, 2 Board meetings/yr (≥90d gap), no CFS cashflow.', 'Sec. 92 · 173(5)', 'Correct. Small companies file abridged MGT-7A, hold 1 BM per half-year (≥90d gap), and skip the Cash Flow Statement.'],
      distractors: [
        ['Complete exemption from appointing a statutory auditor u/s 139.', 'Sec. 139', 'Every company including Small Companies must appoint a statutory auditor.'],
        ['Complete exemption from holding an Annual General Meeting each year.', 'Sec. 96', 'Only OPCs are exempt from holding AGMs, not Small Companies.'],
        ['Unrestricted right to invite the general public to buy shares.', 'Sec. 2(68)', 'Small Companies are private companies barred from public invitations.'],
      ],
    }),
  },
  {
    scenarioId: 'ch2-2a-sec8',
    code: '2A',
    title: 'Section 8 Not-for-Profit Company',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Sec. 8 Governance & Licence Compliance Note (SPICe+ / INC-12)',
      content:
        'Prepared by CM: Drafted Sec. 8 licence declarations — new Sec. 8 companies incorporate directly via SPICe+ (INC-32) since Feb 2020 (G.S.R. 128(E)), while Form INC-12 applies only to existing companies converting into Sec. 8 u/s 8(5) & Rule 20. Objects strictly charitable (Sec. 8(1)(a)), zero dividend distribution to members, profits applied solely to objects.',
    },
    bmBriefing:
      'Review the CM’s Section 8 Governance Note and decide on member-dividend bans, Board remuneration guardrails, and amalgamation limits.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch2-2a-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Sec. 8 note. May the Board propose a modest 2% dividend to founding members?',
        requiredCitations: ['Sec. 8(1)(c)'],
        correct: ['Reject dividend proposal: Sec. 8 strictly prohibits any member dividend.', 'Sec. 8(1)(c)', 'Correct. Any surplus in a Section 8 company must be reinvested exclusively to promote its charitable objects; zero dividends allowed.'],
        distractors: [
          ['Approve dividend if funded purely from annual CSR grants received.', 'Sec. 8(1)(c)', 'Sec. 8 bars paying dividends from any source or surplus whatsoever.'],
          ['Approve up to 5% dividend once all 10 founding members consent.', 'Sec. 8(1)(c)', 'Even unanimous member consent cannot override the statutory dividend ban.'],
          ['Distribute surplus via bonus shares redeemable into cash next month.', 'Sec. 8(1)(c)', 'Indirect extraction of profits violates the licence conditions.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch2-2a-bm-d2',
        prompt: 'If the Board wants to convert a Section 8 company into a normal profit-making company later, what approval is needed?',
        requiredCitations: ['Sec. 8(4)(ii)', 'Rule 21–22 Inc.'],
        correct: ['Special Resolution + Regional Director (CG) approval in Form INC-18.', 'Sec. 8(4)(ii)', 'Correct. Converting out of Sec. 8 requires a Special Resolution, RD approval (Form INC-18), public notice, and strict asset conditions.'],
        distractors: [
          ['Simple Board resolution uploaded informally along with Form MGT-7.', 'Sec. 8(4)(ii)', 'Unilateral conversion without RD approval is void and revokes licence.'],
          ['Unilateral letter from the founder removing "Foundation" from name.', 'Sec. 8(4)(ii)', 'Name and status changes require prior Central Govt/RD approval.'],
          ['Conversion is completely impossible under the Companies Act, 2013.', 'Sec. 8(4)(ii)', 'Sec. 8(4)(ii) expressly permits conversion with RD approval.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch2-2a-bm-standalone',
      prompt: 'Standalone Board Review — Which statutory rule governs a Section 8 company Board?',
      requiredCitations: ['Sec. 8(3)', 'Sec. 173(5)'],
      correct: ['At least 1 BM every 6 months; firm may be a member; no min capital.', 'Sec. 8(3) · 173(5)', 'Correct. Sec. 8 permits partnership firms as members and relaxes BM cadence to 1 meeting every 6 calendar months.'],
      distractors: [
        ['Only natural persons may become members; mandatory "Limited" suffix.', 'Sec. 8(1) & (3)', 'Sec. 8 omits Limited/Pvt Limited and allows firms to become members.'],
        ['Mandatory ₹10 crore minimum paid-up capital before licence approval.', 'Sec. 8', 'No minimum paid-up capital requirement applies to Sec. 8 companies.'],
        ['Quarterly dividends permitted whenever educational grants show surplus.', 'Sec. 8(1)(c)', 'All profits must strictly promote the stated objects.'],
      ],
    }),
  },
  {
    scenarioId: 'ch2-2b-sec12',
    code: '2B',
    title: 'Registered Office Shifting (Sec. 12)',
    handoffArtifact: {
      type: 'checklist',
      title: 'RO Shifting Strategy & Form INC-22 / INC-23 Checklist (Sec. 12)',
      content:
        'Prepared by CM: Mapped 4 RO shift tiers — (1) Same city: BR + INC-22 (30d); (2) Same state, diff. city: SR + INC-22 (30d); (3) Same state, diff. ROC: SR + RD (INC-23) + INC-28 + INC-22; (4) Inter-state: SR + RD (INC-23, newspaper ad + creditor notice) + MOA alteration + INC-28 + INC-22.',
    },
    bmBriefing:
      'Evaluate the Board’s strategy for shifting Aarav’s registered office to a lower-cost commercial hub across state lines versus within the same city.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch2-2b-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s RO Checklist. If shifting to another State, can the Board sign the lease and file INC-22 alone?',
        requiredCitations: ['Sec. 12(4)', 'Sec. 13(4)'],
        correct: ['Reject: inter-state shift needs SR, RD approval (INC-23) & MOA change.', 'Sec. 12 · 13(4)', 'Correct. Inter-state shifting alters the MOA situation clause and strictly mandates SR + Central Govt (RD) approval prior to filing INC-22.'],
        distractors: [
          ['Approve: a Board resolution and Form INC-22 suffice for all moves.', 'Sec. 12(4)', 'Only moves within local city limits use BR + INC-22 alone.'],
          ['Approve: merely update letterhead and inform GST portal informally.', 'Sec. 12(3)', 'MOA clause and ROC records must be formally altered first.'],
          ['Skip RD approval since the company has zero secured bank loans.', 'Sec. 13(4)', 'RD approval in INC-23 is mandatory even with zero debt.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch2-2b-bm-d2',
        prompt: 'From a commercial-risk angle, what should the Board secure BEFORE passing the inter-state RO shift SR?',
        requiredCitations: ['Rule 30 Inc. Rules'],
        correct: ['Updated creditor list, employee transfer plan & 6-mo lease proof.', 'Rule 30 Inc. Rules', 'Correct. RD checks employee interests and creditor objections; preparing accurate creditor lists and title/NOC proofs avoids INC-23 delays.'],
        distractors: [
          ['Zero advance prep; draft employee and creditor notices only next year.', 'Rule 30 Inc. Rules', 'Incomplete Rule 30 disclosures lead to RD objections and rejection.'],
          ['Close existing bank accounts immediately before RD hears objections.', 'Rule 30 Inc. Rules', 'Premature closure disrupts operations while shift remains unapproved.'],
          ['Hide pending vendor disputes from the INC-23 creditor schedule.', 'Sec. 447', 'Suppressing creditors inside an RD petition violates statutory truth duties.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch2-2b-bm-standalone',
      prompt: 'Standalone Board Review — Within how many days of verification/change must Form INC-22 be filed?',
      requiredCitations: ['Sec. 12(2) & (4)'],
      correct: ['Within 30 days of incorporation or any change in registered office.', 'Sec. 12(2) & (4)', 'Correct. Sec. 12 requires notifying the Registrar in Form INC-22 within 30 days (default penalty: ₹1,000/day capped at ₹1 lakh).'],
      distractors: [
        ['Within 90 days of passing the Board resolution or signing the lease.', 'Sec. 12(4)', 'Statutory filing clock is 30 days, not 90 days.'],
        ['Within 6 months along with the company’s annual return Form MGT-7.', 'Sec. 12(4)', 'RO change cannot wait for annual filing cycles.'],
        ['No filing deadline exists as long as the website footer is updated.', 'Sec. 12(4)', 'Website updates never substitute for Form INC-22.'],
      ],
    }),
  },
  {
    scenarioId: 'ch2-2c-sec13',
    code: '2C',
    title: 'MOA Alteration (Sec. 13)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Draft Board Note & EGM Notice — MOA Alteration (Sec. 13)',
      content:
        'Prepared by CM: Recommended Special Resolution u/s 13(1) for name/object clause change, INC-24 approval for name change (Central Govt), MGT-14 within 30 days of SR, and Sec. 13(8) exit opportunity for dissenting shareholders if unutilised public-issue proceeds exist.',
    },
    bmBriefing:
      'Approve the Board’s commercial rationale for expanding into EV software via MOA Objects Clause alteration and ensure dissenting shareholder fairness.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch2-2c-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Draft Note. For adding a new business line to the Objects Clause, is a Special Resolution enough?',
        requiredCitations: ['Sec. 13(1) & (9)'],
        correct: ['Confirm SR + MGT-14 (30d); check Sec. 13(8) if unspent IPO funds.', 'Sec. 13(1), (8), (9)', 'Correct. Private cos pass SR + MGT-14; companies holding unspent public-issue cash must also run postal ballot + promoter exit offer u/s 13(8).'],
        distractors: [
          ['Approve BR alone: expanding business scope never needs member vote.', 'Sec. 13(1)', 'Altering MOA objects strictly requires a Special Resolution.'],
          ['Mandate RD petition even for simple domestic object-clause edits.', 'Sec. 13(1)', 'RD approval applies to inter-state RO shift, not normal object edits.'],
          ['Wait until after signing EV contracts before altering the MOA text.', 'Sec. 13(1)', 'Ultra vires contracts signed before MOA alteration lack valid authority.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch2-2c-bm-d2',
        prompt: 'For changing the company’s name clause (non-conversion), what Central Government filing completes the legal rename?',
        requiredCitations: ['Sec. 13(2)–(3)'],
        correct: ['Reserve name (RUN), pass SR + MGT-14, then file Form INC-24.', 'Sec. 13(2)–(3)', 'Correct. Name change takes legal effect only upon Central Govt (ROC) approval in Form INC-24 and issuance of a fresh Certificate of Incorporation.'],
        distractors: [
          ['Pass SR and start billing customers under the new name same day.', 'Sec. 13(3)', 'The new name is ineffective until the fresh CoI is issued via INC-24.'],
          ['File Form SH-7 with the state stamp office within 15 working days.', 'Sec. 64', 'SH-7 covers capital alterations, not company name changes.'],
          ['Submit Form ADT-1 signed by the statutory auditor and CFO jointly.', 'Sec. 139', 'ADT-1 reports auditor appointment, not MOA name alteration.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch2-2c-bm-standalone',
      prompt: 'Standalone Board Review — Which MOA clause may be altered by Ordinary Resolution u/s 61 instead of SR?',
      requiredCitations: ['Sec. 13(1)', 'Sec. 61(1)'],
      correct: ['Capital Clause increase/alteration u/s 61 (if AoA permits via OR).', 'Sec. 13(1) · 61', 'Correct. Sec. 13(1) expressly carves out Section 61 capital-clause alterations, which require an Ordinary Resolution (if authorised by AoA).'],
      distractors: [
        ['Name Clause renaming from private brand to global holding identity.', 'Sec. 13(2)', 'Name change always requires SR + Central Govt (INC-24).'],
        ['Objects Clause pivot from textile manufacturing into digital banking.', 'Sec. 13(1)', 'Objects Clause alteration requires a Special Resolution.'],
        ['Registered Office shifting across state borders to Karnataka.', 'Sec. 13(4)', 'Inter-state shift requires SR + RD approval (INC-23).'],
      ],
    }),
  },
  {
    scenarioId: 'ch2-2d-sec16',
    code: '2D',
    title: 'Name Rectification (Sec. 16)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 16 Trademark & Name Rectification Response Plan',
      content:
        'Prepared by CM: Outlined mandatory rectification windows — 3 months from Regional Director direction (identical/resembling company or registered trademark); trademark-owner application window = 3 years from incorporation; post-default auto-allotment of ORDNC prefix name by CG (Sec. 16(3)).',
    },
    bmBriefing:
      'A registered trademark holder threatens a Sec. 16 petition. Decide the Board’s rectification strategy, rebranding cost containment, and compliance deadline.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch2-2d-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Plan. What happens if the Board ignores an RD name-rectification order past 3 months?',
        requiredCitations: ['Sec. 16(3)'],
        correct: ['Reject delay: CG allots an ORDNC name automatically on non-compliance.', 'Sec. 16(3)', 'Correct. Post-2020 amendment, failing to comply in 3 months lets Central Govt unilaterally assign a new name (ORDNC + year + CIN) and fresh CoI.'],
        distractors: [
          ['Delay safely: RD orders lapse automatically after six calendar months.', 'Sec. 16(3)', 'RD orders remain enforceable and trigger auto-renaming under Sec. 16(3).'],
          ['Ignore order: trademark owners can never challenge company names.', 'Sec. 16(1)(b)', 'Trademark owners may apply within 3 years of incorporation/registration.'],
          ['Pay ₹500 late fee once and retain the infringing brand permanently.', 'Sec. 16(3)', 'A late fee never cures an RD rectification direction.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch2-2d-bm-d2',
        prompt: 'To protect enterprise brand value voluntarily before RD orders hit, what resolution type does Sec. 16(1) permit for rectification?',
        requiredCitations: ['Sec. 16(1)(a)–(b)'],
        correct: ['Ordinary Resolution suffices under Sec. 16 (plus CG approval INC-24).', 'Sec. 16(1)', 'Correct. Unlike voluntary Sec. 13 renames (requiring SR), rectification u/s 16 requires only an Ordinary Resolution plus fresh CoI via INC-24.'],
        distractors: [
          ['Unanimous 100% consent of all creditors and trade vendors in writing.', 'Sec. 16(1)', 'Creditor unanimity is never mandated for Sec. 16 rectification.'],
          ['Two separate Special Resolutions spaced twelve months apart.', 'Sec. 16(1)', 'An Ordinary Resolution within 3 months suffices under Sec. 16(1).'],
          ['Formal liquidation and re-incorporation from zero under SPICe+.', 'Sec. 16(1)', 'Company keeps its CIN and contracts intact; only name changes.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch2-2d-bm-standalone',
      prompt: 'Standalone Board Review — Within what window may a registered trademark proprietor petition CG u/s 16(1)(b)?',
      requiredCitations: ['Sec. 16(1)(b)'],
      correct: ['Within 3 years of incorporation or registration of the company name.', 'Sec. 16(1)(b)', 'Correct. The proprietor of a registered trademark may apply to Central Govt (delegated to RD) within 3 years of incorporation/change.'],
      distractors: [
        ['Within 30 days of publication of the first annual financial statements.', 'Sec. 16(1)(b)', 'Window is 3 years from incorporation/registration, not 30 days.'],
        ['Indefinitely at any point over the next one hundred operating years.', 'Sec. 16(1)(b)', 'Statutory trademark application window u/s 16(1)(b) is 3 years.'],
        ['Only after the company applies for an initial public offering on MSE.', 'Sec. 16(1)(b)', 'Applies immediately to private and public companies alike.'],
      ],
    }),
  },
  {
    scenarioId: 'ch2-2e-sec19-20',
    code: '2E',
    title: 'Subsidiary Holding & Service (Sec. 19–20)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 19 Cross-Holding Guardrail & Sec. 20 Service Policy',
      content:
        'Prepared by CM: Confirmed subsidiary cannot hold shares in its holding company u/s 19(1) (save 3 narrow exceptions: legal representative, trustee, pre-existing holder — voting rights apply only to LR and trustee holdings, not pre-existing holdings u/s 19(2)), plus Sec. 20 approved document service modes (registered/speed post, courier, electronic).',
    },
    bmBriefing:
      'Review a proposed treasury swap where Aarav’s subsidiary wants to buy 5% equity in Aarav, and approve the shareholder electronic-service policy.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch2-2e-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Sec. 19 memo. Can Aarav’s subsidiary buy newly allotted 5% equity in Aarav?',
        requiredCitations: ['Sec. 19(1)'],
        correct: ['Reject swap: subsidiary buying holding shares is void u/s 19(1).', 'Sec. 19(1)', 'Correct. Any allotment or transfer of shares in a holding company to its subsidiary is void unless one of the 3 statutory exceptions applies.'],
        distractors: [
          ['Approve swap: cross-holdings up to 10% are freely allowed anytime.', 'Sec. 19(1)', 'No 10% safe harbour exists under Sec. 19(1).'],
          ['Approve swap: only public listed subsidiaries face Sec. 19(1) bars.', 'Sec. 19(1)', 'Sec. 19 applies to both private and public holding-subsidiary pairs.'],
          ['Approve swap by renaming the shares as non-voting preference units.', 'Sec. 19(1)', 'Sec. 19 covers any shares of the holding company.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch2-2e-bm-d2',
        prompt: 'A shareholder demands all AGM notices exclusively by physical speed post (offering to deposit advance courier fees). Board decision?',
        requiredCitations: ['Sec. 20(2) proviso'],
        correct: ['Honour request: member may specify delivery mode by advance fee.', 'Sec. 20(2) proviso', 'Correct. Under Sec. 20(2) proviso, a member may request delivery through a particular mode on paying fees determined in the AGM.'],
        distractors: [
          ['Refuse request: companies may force email-only notices unconditionally.', 'Sec. 20(2) proviso', 'The proviso preserves member choice when advance fees are paid.'],
          ['Terminate the member’s shareholding for requesting physical service.', 'Sec. 20(2)', 'Requesting statutory notice format never forfeits membership.'],
          ['Charge ₹50,000 fixed penalty surcharge per individual postal envelope.', 'Sec. 20(2) proviso', 'Only actual fee determined in AGM may be collected.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch2-2e-bm-standalone',
      prompt: 'Standalone Board Review — Which Sec. 19(1) exception allows a subsidiary to retain shares in its holding company?',
      requiredCitations: ['Sec. 19(1) proviso'],
      correct: ['Legal rep of deceased, trustee, or held before becoming subsidiary.', 'Sec. 19(1) proviso', 'Correct. Only those three exceptions exist; voting rights apply to LR and trustee holdings, NOT pre-relationship holdings.'],
      distractors: [
        ['Treasury investment made purely to support holding company share price.', 'Sec. 19(1)', 'Price-support treasury swaps violate Sec. 19(1) and are void.'],
        ['Buying shares during a rights issue to preserve founder group control.', 'Sec. 19(1)', 'No rights-issue exception allows new acquisitions by a subsidiary.'],
        ['Holding shares through a wholly-owned nominee shell entity instead.', 'Sec. 19(1)', 'Sec. 19(1) bars indirect holdings through nominees as well.'],
      ],
    }),
  },
];
