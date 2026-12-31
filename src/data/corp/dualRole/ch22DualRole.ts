import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const CH22_DUAL_ROLE_STORAGE_KEY = 'dualrole:ch22:v1';

export const CH22_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'ch22-fc1-definition',
    code: 'FC1',
    title: 'Foreign Company Definition (Sec. 2(42) & 379)',
    handoffArtifact: {
      type: 'note',
      title: 'India Entry Governance & Sec. 2(42) / 379 Applicability Memo',
      content:
        'Prepared by CM: Assessed overseas parent’s India presence — (1) place of business in India (physical OR electronic mode, Rule 2(1)(c)), AND (2) conducting business activity in India. Flagged Sec. 379(2) deemed Indian-company compliance if ≥50% paid-up held by Indian citizens/entities.',
    },
    bmBriefing:
      'Advise the foreign parent’s Board on India entry governance: electronic SaaS presence vs liaison office vs subsidiary, and the 50% Indian-ownership trigger.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch22-fc1-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Memo. If an overseas company sells purely via servers/web portal in India, is it a Foreign Company?',
        requiredCitations: ['Sec. 2(42)', 'Rule 2(1)(c)'],
        correct: ['Confirm: yes, electronic mode + India business meets Sec. 2(42).', 'Sec. 2(42) · R.2(1)(c)', 'Correct. Physical brick-and-mortar offices are not required; conducting business via electronic mode suffices under Sec. 2(42).'],
        distractors: [
          ['Reject: only entities owning physical factories trigger Sec. 2(42).', 'Sec. 2(42)', 'Electronic mode expressly satisfies "place of business in India".'],
          ['Reject: IT SaaS businesses are completely exempt from Chapter XXII.', 'Sec. 2(42)', 'Rule 2(1)(c) explicitly covers B2B/B2C electronic services.'],
          ['Ignore: Chapter XXII applies strictly to oil & gas multinationals.', 'Sec. 2(42)', 'Applies across all sectors meeting both statutory limbs.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch22-fc1-bm-d2',
        prompt: 'If Indian residents/companies hold ≥50% of the foreign company’s paid-up capital, what governance rule hits u/s 379(2)?',
        requiredCitations: ['Sec. 379(2)'],
        correct: ['Comply with Ch. XXII AND Act provisions as if Indian company.', 'Sec. 379(2)', 'Correct. Crossing ≥50% Indian ownership requires complying with Chapter XXII plus notified Companies Act duties as if incorporated in India.'],
        distractors: [
          ['Receive automatic tax exemption and zero ROC reporting mandates.', 'Sec. 379(2)', 'Sec. 379(2) expands compliance rather than granting exemptions.'],
          ['Forced immediate liquidation of all Indian shareholdings in 30d.', 'Sec. 379(2)', 'Ownership remains lawful subject to expanded statutory compliance.'],
          ['Reclassification as a domestic OPC registered in New Delhi.', 'Sec. 379(2)', 'It remains a foreign-incorporated entity with heightened duties.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch22-fc1-bm-standalone',
      prompt: 'Standalone Board Review — Which two cumulative tests define a "Foreign Company" u/s 2(42)?',
      requiredCitations: ['Sec. 2(42)'],
      correct: ['Incorporated outside India + place of business & activity in India.', 'Sec. 2(42)', 'Correct. Must be incorporated outside India AND have a place of business in India (physical/electronic) AND conduct business activity.'],
      distractors: [
        ['Incorporated inside India with at least one foreign shareholder.', 'Sec. 2(42)', 'An Indian-incorporated firm is a domestic company, not foreign.'],
        ['Foreign brand trademark advertised online with zero India activity.', 'Sec. 2(42)', 'Mere passive advertising without business activity falls short.'],
        ['Only foreign banks licensed exclusively by Reserve Bank of India.', 'Sec. 2(42)', 'Covers all qualifying corporate bodies incorporated outside India.'],
      ],
    }),
  },
  {
    scenarioId: 'ch22-fc2-registration',
    code: 'FC2',
    title: 'Registration & Changes (Sec. 380 · FC-1 & FC-2)',
    handoffArtifact: {
      type: 'filing',
      title: 'Form FC-1 / FC-2 Registration & Authorised Representative Mandate',
      content:
        'Prepared by CM: Assembled charter documents (certified English translation), principal office address, list of directors/secretary, AND named Indian-resident authorised representative(s) to accept service of process/notices (Form FC-1 due 30d of setting up; FC-2 for changes within 30d).',
    },
    bmBriefing:
      'Approve the Board resolution appointing the parent’s authorised representative in India and ensure timely Form FC-1 / FC-2 filings.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch22-fc2-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s FC-1 Pack. Must the authorised representative for legal notices reside in India?',
        requiredCitations: ['Sec. 380(1)(d)'],
        correct: ['Confirm: ≥1 person resident in India named for process service.', 'Sec. 380(1)(d)', 'Correct. Sec. 380(1)(d) mandates declaring name & address of ≥1 person resident in India authorised to accept notices/process on company’s behalf.'],
        distractors: [
          ['Reject: appointing the overseas CEO living in London suffices.', 'Sec. 380(1)(d)', 'Notice recipient must be a person resident in India.'],
          ['Skip naming anyone until revenue in India exceeds ₹100 crore.', 'Sec. 380(1)(d)', 'Required upfront in Form FC-1 within 30 days of establishment.'],
          ['Appoint an anonymous post-box address without any named person.', 'Sec. 380(1)(d)', 'Specific named Indian-resident individual(s) must be disclosed.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch22-fc2-bm-d2',
        prompt: 'When the foreign parent alters its charter or replaces its Indian representative, which form and clock apply?',
        requiredCitations: ['Sec. 380(3)', 'Rule 3(4)'],
        correct: ['File Form FC-2 with Registrar within 30 days of the alteration.', 'Sec. 380(3) · FC-2', 'Correct. Any change in charter, directors, office, or authorised representative must be reported in Form FC-2 within 30 days.'],
        distractors: [
          ['Wait until next year’s annual return FC-4 to mention changes.', 'Sec. 380(3)', 'Alterations are event-based 30-day filings in Form FC-2.'],
          ['File Form DIR-12 strictly reserved for domestic companies.', 'Sec. 170', 'Foreign companies report director/rep updates in Form FC-2.'],
          ['File Form INC-22 within 15 days along with stamp duty affidavit.', 'Sec. 12', 'INC-22 applies to domestic companies, not foreign branches.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch22-fc2-bm-standalone',
      prompt: 'Standalone Board Review — Within how many days of setting up a place of business in India is Form FC-1 due?',
      requiredCitations: ['Sec. 380(1)'],
      correct: ['Within 30 days of establishing the place of business in India.', 'Sec. 380(1) · FC-1', 'Correct. Form FC-1 (with charter, director list, and resident rep) must reach ROC (Delhi) within 30 days of establishing place of business.'],
      distractors: [
        ['Within 6 months of opening the first Indian commercial bank account.', 'Sec. 380(1)', 'Statutory registration window is strictly 30 days, not 6 months.'],
        ['Within 90 days only after hiring twenty Indian full-time employees.', 'Sec. 380(1)', 'Triggered by place of business, irrespective of staff count.'],
        ['No ROC deadline applies; register voluntarily before year five.', 'Sec. 380(1)', 'Delay attracts Sec. 392 penalties and blocks legal enforcement.'],
      ],
    }),
  },
  {
    scenarioId: 'ch22-fc3-fc4-return',
    code: 'FC3',
    title: 'Annual Return & Places of Business (FC-3 & FC-4)',
    handoffArtifact: {
      type: 'filing',
      title: 'Annual Filing Calendar — Form FC-3 & Form FC-4',
      content:
        'Prepared by CM: Mapped recurring foreign-company annual filings — Form FC-3 (financial statements + list of ALL places of business in India, due 6 months from FY-end) and Form FC-4 (Annual Return, due 60 days from FY-end).',
    },
    bmBriefing:
      'Approve the foreign parent’s global-to-India reporting calendar so branch offices never miss FC-3 or FC-4 filing deadlines.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch22-fc3-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Calendar. What is the exact deadline for Form FC-4 (Annual Return)?',
        requiredCitations: ['Rule 7 FC Rules'],
        correct: ['Confirm: within 60 days from the close of the financial year.', 'Rule 7 FC Rules', 'Correct. Foreign companies file Annual Return in Form FC-4 within 60 days from close of the financial year (NOT 60 days from AGM!).'],
        distractors: [
          ['Approve: within 6 months of FY-end matching Form FC-3 accounts.', 'Rule 7 FC Rules', '6 months applies to FC-3 accounts; FC-4 is due in 60 days.'],
          ['Approve: within 60 days of holding an Indian AGM under Sec. 96.', 'Sec. 96', 'Foreign companies do not anchor FC-4 to an Indian AGM.'],
          ['Skip FC-4 if the overseas parent already files US SEC 10-K reports.', 'Rule 7 FC Rules', 'Overseas filings never waive Form FC-4 obligations in India.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch22-fc3-bm-d2',
        prompt: 'Which schedule must accompany Form FC-3 under Sec. 381(3)?',
        requiredCitations: ['Sec. 381(3)'],
        correct: ['List of all places of business in India as at balance sheet date.', 'Sec. 381(3) · FC-3', 'Correct. Every foreign company must submit Form FC-3 containing audited India accounts plus a complete list of places of business in India.'],
        distractors: [
          ['Passport photocopies of every foreign retail customer worldwide.', 'Sec. 381(3)', 'Customer passports are never filed in Form FC-3.'],
          ['Global marketing budget forecasts for the next five fiscal years.', 'Sec. 381(3)', 'Only historical accounts & Indian places-of-business list apply.'],
          ['Signed employee resignation letters collected across Europe.', 'Sec. 381(3)', 'Irrelevant to Indian statutory filing Form FC-3.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch22-fc3-bm-standalone',
      prompt: 'Standalone Board Review — What filing window governs Form FC-3 (Financial Statements & Places of Business)?',
      requiredCitations: ['Rule 4(2) FC Rules'],
      correct: ['Within 6 months from close of the FY (extensible +3 mo by ROC).', 'Rule 4(2) FC Rules', 'Correct. FC-3 is due within 6 months of FY-end; Registrar may grant up to 3 months extension on written application for special reasons.'],
      distractors: [
        ['Within 30 days from holding the parent board meeting overseas.', 'Rule 4(2)', 'Window is 6 months from close of FY, not 30 days from BM.'],
        ['Within 15 days of receiving foreign tax clearance certificates.', 'Rule 4(2)', 'Independent of foreign tax clearance timing.'],
        ['Once every three financial years matching triennial renewals.', 'Rule 4(2)', 'FC-3 is a mandatory annual filing.'],
      ],
    }),
  },
  {
    scenarioId: 'ch22-fc4-accounts-audit',
    code: 'FC4',
    title: 'Accounts, Audit & Signboards (Sec. 381–382)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Indian Branch Audit & Sec. 382 Mandatory Display Checklist',
      content:
        'Prepared by CM: Confirmed Indian-operations Balance Sheet/P&L audited by a practising Indian CA (Rule 5 FC Rules), English translation of parent accounts attached, and Sec. 382 signboard/letterhead display (company name + country of incorporation + limited-liability status).',
    },
    bmBriefing:
      'Review a foreign parent’s plan to skip an Indian CA audit and omit its country of incorporation from local Mumbai office signboards.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch22-fc4-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Checklist. Must Indian business accounts be audited by a practising Indian CA?',
        requiredCitations: ['Rule 5(1) FC Rules'],
        correct: ['Confirm: practising CA in India must audit Indian accounts.', 'Rule 5(1) FC Rules', 'Correct. Rule 5 requires accounts of Indian business operations to be audited by a practising Chartered Accountant (or firm) in India.'],
        distractors: [
          ['Approve: parent’s overseas auditor report covers India alone.', 'Rule 5(1) FC Rules', 'Foreign audit alone does not satisfy Rule 5 India-audit rules.'],
          ['Waive audit whenever Indian branch turnover stays below ₹5 Cr.', 'Rule 5(1) FC Rules', 'No turnover exemption waives India-operations audit.'],
          ['Let the branch sales manager certify accounts on plain letterhead.', 'Rule 5(1) FC Rules', 'Must be audited by a qualified practising Indian CA.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch22-fc4-bm-d2',
        prompt: 'What details MUST appear conspicuously outside every Indian office and on all invoices u/s 382?',
        requiredCitations: ['Sec. 382'],
        correct: ['Name, country of incorporation, and limited-liability notice.', 'Sec. 382', 'Correct. Sec. 382 requires name + country of incorporation (English + local language outside offices) and notice if members’ liability is limited.'],
        distractors: [
          ['Only the local marketing tagline and customer support phone line.', 'Sec. 382', 'Omitting legal name/country/liability status violates Sec. 382.'],
          ['Annual global CEO salary breakdown and top 10 shareholders list.', 'Sec. 382', 'Executive compensation is never mandated on office signboards.'],
          ['Zero display needed if the parent operates in a leased co-working hub.', 'Sec. 382', 'Every place of business in India must comply with Sec. 382.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch22-fc4-bm-standalone',
      prompt: 'Standalone Board Review — If parent company accounts are in Japanese/German, what must accompany Form FC-3?',
      requiredCitations: ['Sec. 381(2)'],
      correct: ['A certified translation in English language filed alongside FC-3.', 'Sec. 381(2)', 'Correct. Whenever original documents are not in English, a certified English translation must be attached to the filing.'],
      distractors: [
        ['Only the original foreign-language PDF with zero translation.', 'Sec. 381(2)', 'Un-translated foreign filings are rejected as non-compliant.'],
        ['A brief two-line bullet summary emailed informally by sales staff.', 'Sec. 381(2)', 'A formally certified English translation is required.'],
        ['A waiver form requesting the Registrar to hire a translator.', 'Sec. 381(2)', 'The company itself bears responsibility for certified translation.'],
      ],
    }),
  },
  {
    scenarioId: 'ch22-fc5-application-penalty',
    code: 'FC5',
    title: 'Charges, Books & Penalties (Sec. 384 & 392)',
    handoffArtifact: {
      type: 'note',
      title: 'Sec. 384 Cross-Applied Provisions & Sec. 392 Penalty Exposure Brief',
      content:
        'Prepared by CM: Mapped domestic provisions applied mutatis mutandis to foreign companies u/s 384 (charges Ch. VI, books Sec. 128, CSR Sec. 135, inspection/investigation, Sec. 71 debentures) plus Sec. 392 fine (₹1L–₹3L + ₹50k/day continuing; officers ₹25k–₹5L).',
    },
    bmBriefing:
      'An Indian lender demands a charge over the foreign branch’s Indian inventory. Assess Sec. 384 applicability and Sec. 392 continuing-default risks.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch22-fc5-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Exposure Brief. Do domestic charge registration rules (Ch. VI) apply to foreign companies?',
        requiredCitations: ['Sec. 384(4)'],
        correct: ['Confirm: Ch. VI applies to charges on properties situated in India.', 'Sec. 384(4)', 'Correct. Sec. 384(4) applies Chapter VI charge rules mutatis mutandis to charges on properties in India (created/acquired by a foreign co.).'],
        distractors: [
          ['Reject: foreign companies never register charges with Indian ROC.', 'Sec. 384(4)', 'Indian-situated property charges must be registered under Ch. VI.'],
          ['Apply charge registration solely to properties held back in Tokyo.', 'Sec. 384(4)', 'Only charges on properties in India fall under Sec. 384(4).'],
          ['File charge deeds exclusively inside the Indian Supreme Court.', 'Sec. 384(4)', 'Charges are filed with the Registrar (Form FC-1/CHG-1 as applicable).'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch22-fc5-bm-d2',
        prompt: 'What continuing daily penalty exposes the foreign parent u/s 392 if Chapter XXII defaults persist unresolved?',
        requiredCitations: ['Sec. 392'],
        correct: ['₹1L–₹3L fine plus ₹50,000/day continuing (officer ₹25k–₹5L).', 'Sec. 392', 'Correct. Post-2020 decriminalisation, Sec. 392 imposes ₹1L–₹3L + ₹50,000/day on the company and ₹25,000–₹5L on officers in default.'],
        distractors: [
          ['Flat ₹2,000 warning letter with zero daily escalating fine.', 'Sec. 392', 'Continuing penalty escalates sharply at ₹50,000 every single day.'],
          ['Complete sovereign immunity because entity is incorporated abroad.', 'Sec. 392', 'Foreign companies doing business in India enjoy zero immunity.'],
          ['Maximum ₹10,000 total fine capped permanently over five years.', 'Sec. 392', 'There is no ₹10k cap; daily penalty runs ₹50,000/day.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch22-fc5-bm-standalone',
      prompt: 'Standalone Board Review — Which major governance section applies mutatis mutandis to foreign companies u/s 384?',
      requiredCitations: ['Sec. 384(2)–(4)'],
      correct: ['Books of account (Sec. 128), CSR (Sec. 135) & charges (Ch. VI).', 'Sec. 384', 'Correct. Sec. 384 cross-applies Sec. 128 books, Sec. 135 CSR (when India branch crosses triggers), and Ch. VI Indian-asset charges.'],
      distractors: [
        ['Mandatory renaming to end strictly with "Private Limited".', 'Sec. 384', 'Foreign companies retain their overseas legal name with country notice.'],
        ['Compulsory election of Indian-citizen minority directors globally.', 'Sec. 384', 'Foreign-parent global Board composition follows home-country law.'],
        ['Mandatory conversion into a One Person Company within 180 days.', 'Sec. 384', 'Foreign companies are corporate bodies, never OPCs.'],
      ],
    }),
  },
  {
    scenarioId: 'ch22-fc6-exemptions-continuing',
    code: 'FC6',
    title: 'Default Impact & Exemptions (Sec. 393 & 393A)',
    handoffArtifact: {
      type: 'checklist',
      title: 'Sec. 393 Default Remediation & Contract-Enforcement Plan',
      content:
        'Prepared by CM: Audited legal consequence of late FC-1/FC-3 filings — Sec. 393 keeps contracts VALID and enforceable AGAINST the company, but BARS the defaulting foreign company from suing or claiming set-off on those contracts until compliance is cured. Remediation queued immediately.',
    },
    bmBriefing:
      'A non-compliant foreign branch wants to sue an Indian customer for ₹4 Cr unpaid invoices despite missing FC-1 and FC-3 filings. Direct remediation first.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'ch22-fc6-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Remediation Plan. Can the defaulting foreign company sue to recover ₹4 Cr BEFORE curing defaults?',
        requiredCitations: ['Sec. 393'],
        correct: ['Hold suit & cure filings first: Sec. 393 bars suing until cured.', 'Sec. 393', 'Correct. Under Sec. 393, contracts remain valid and enforceable AGAINST the company, but the company cannot bring suit/set-off until it complies.'],
        distractors: [
          ['File suit immediately: unpaid filings never affect civil lawsuits.', 'Sec. 393', 'Sec. 393 explicitly disables the defaulting company’s right to sue.'],
          ['Abandon ₹4 Cr: default permanently voids every executed contract.', 'Sec. 393', 'Default does NOT void contracts; curing filings restores suit rights.'],
          ['Ask customer to sign waiver excusing missing MCA Portal forms.', 'Sec. 393', 'Private waivers cannot bypass statutory compliance u/s 393.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'ch22-fc6-bm-d2',
        prompt: 'To stop ₹50,000/day continuing default penalties and restore enforcement rights, what sequence should the Board fund?',
        requiredCitations: ['Sec. 392', 'Sec. 393'],
        correct: ['File pending FC-1/FC-2/FC-3/FC-4 + fees & seek compounding.', 'Sec. 392 · 393 · 441', 'Correct. Completing all overdue filings with additional fees halts daily defaults, unlocks Sec. 393 suit rights, and positions for Sec. 441 compounding.'],
        distractors: [
          ['Shut down the website overnight leaving all filings unpaid.', 'Sec. 392', 'Closure without filing cessation/returns leaves liability open.'],
          ['Incorporate a fresh shell entity to sue on old company’s bills.', 'Sec. 393', 'A new entity lacks privity of contract and does not cure prior default.'],
          ['Ignore notices for seven years until default expires silently.', 'Sec. 392', 'Continuing defaults accumulate daily penalties until cured.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'ch22-fc6-bm-standalone',
      prompt: 'Standalone Board Review — Who may exempt specific classes of foreign companies from Chapter XXII provisions (Sec. 393A)?',
      requiredCitations: ['Sec. 393A'],
      correct: ['Central Government via notification laid before both Houses.', 'Sec. 393A', 'Correct. Sec. 393A empowers the Central Government (via parliamentary-laid notification) to exempt specified foreign-company classes.'],
      distractors: [
        ['Board of Directors passing a unanimous resolution at headquarters.', 'Sec. 393A', 'Boards hold zero authority to self-exempt from Chapter XXII.'],
        ['Any practising Chartered Accountant issuing a comfort letter.', 'Sec. 393A', 'Practising CAs cannot grant statutory exemptions.'],
        ['State municipal corporations hosting branch software offices.', 'Sec. 393A', 'Exemption power sits strictly with the Central Government.'],
      ],
    }),
  },
];
