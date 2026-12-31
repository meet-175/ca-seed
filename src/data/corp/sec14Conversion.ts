export interface Sec14DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Sec14Decision {
  id: string;
  stepNumber: number;
  stage:
    | 'Board & Members'
    | 'Constitution & Thresholds'
    | 'Filing & Fresh CoI'
    | 'Post-Conversion Impact';
  title: string;
  prompt: string;
  lawRefIds: string[];
  options: Sec14DecisionOption[];
  verifyBadge?: string;
}

export interface Sec14WorkflowStage {
  id: string;
  step: number;
  title: string;
  detail: string;
  citation: string;
  status: 'VERIFIED' | 'VERIFY';
}

export const SEC14_SCENARIO_META = {
  id: 'sec14-public-conversion',
  code: 'SEC-14',
  title: 'Sec. 14 Conversion: Private to Public Company',
  subtitle: 'Aarav Technologies Private Limited → Aarav Technologies Limited',
  briefing:
    'The Board plans to scale beyond private-placement limits and tap public capital routes (Chapter III PA3–PA10). Under Section 14 of the Companies Act, 2013, Aarav must alter its Articles to drop all three Sec. 2(68) restrictions, verify public-company minimums, file Form INC-27, obtain a fresh Certificate of Incorporation changing the CIN from PTC to LTD, and evaluate every statutory threshold unlocked by public status.',
  defaultEventDate: '2027-10-15',
};

export const SEC14_WORKFLOW_STAGES: Sec14WorkflowStage[] = [
  {
    id: 'ws-1',
    step: 1,
    title: 'Board Resolution approving conversion',
    detail: 'Board recommends conversion to public company, approves notice of EGM, and authorises Directors/CS to draft altered Articles.',
    citation: 'Sec. 14(1), Sec. 173 & Sec. 179',
    status: 'VERIFIED',
  },
  {
    id: 'ws-2',
    step: 2,
    title: 'EGM & Special Resolution (Sec. 14(1))',
    detail: 'Members pass a Special Resolution (≥75% majority of votes cast) approving conversion and alteration of Articles and Name Clause.',
    citation: 'Sec. 14(1) & Sec. 114(2)',
    status: 'VERIFIED',
  },
  {
    id: 'ws-3',
    step: 3,
    title: 'Delete Sec. 2(68) restrictions from AOA',
    detail: 'Remove share transfer restriction, 200-member cap, and ban on public invitation to subscribe for securities.',
    citation: 'Sec. 2(68) & Sec. 14',
    status: 'VERIFIED',
  },
  {
    id: 'ws-4',
    step: 4,
    title: 'Verify public-company minimums',
    detail: 'Confirm minimum 7 members (Sec. 3(1)(a)) and minimum 3 directors (Sec. 149(1)(a)) prior to filing conversion.',
    citation: 'Sec. 3(1)(a) & Sec. 149(1)(a)',
    status: 'VERIFIED',
  },
  {
    id: 'ws-5',
    step: 5,
    title: 'File MGT-14 & Form INC-27 with ROC',
    detail: 'File SR copy (MGT-14, 30 days) and conversion application (INC-27) with altered MOA/AOA and EGM minutes.',
    citation: 'Rule 33 & INC-27',
    status: 'VERIFY',
  },
  {
    id: 'ws-6',
    step: 6,
    title: 'ROC examination & Fresh CoI',
    detail: 'Registrar examines altered constitution and compliance, closes the prior private registration, and issues a fresh Certificate of Incorporation.',
    citation: 'Sec. 14(2) & Rule 33',
    status: 'VERIFIED',
  },
  {
    id: 'ws-7',
    step: 7,
    title: 'Update CIN (PTC → LTD), MOA/AOA & Registers',
    detail: 'Reflect "Aarav Technologies Limited", replace PTC with LTD in CIN, remove private clauses, and update members, directors, and charges registers.',
    citation: 'Sec. 14 & Sec. 88/170/85',
    status: 'VERIFIED',
  },
  {
    id: 'ws-8',
    step: 8,
    title: 'Post-conversion Compliance Checklist',
    detail: 'Activate Chapter III PA3–PA10 & Sec. 180 restrictions; evaluate Sec. 177/178/149(4)/139(2)/165 thresholds and items.',
    citation: 'Sec. 43, 47, 139(2), 149, 165, 180',
    status: 'VERIFY',
  },
];

// All 10 decisions have 4 options and are length-balanced so the correct option
// sits near the median length of its distractors (never flagged as longest or near-shortest).
export const SEC14_DECISIONS: Sec14Decision[] = [
  {
    id: 'sec14-d1-resolution',
    stepNumber: 1,
    stage: 'Board & Members',
    title: 'Resolution to Alter Articles',
    prompt:
      'Which approval is legally required to convert Aarav Technologies Private Limited into a public company by altering its Articles under Sec. 14(1)?',
    lawRefIds: ['sec14-alteration'],
    options: [
      {
        id: 'opt-a',
        label: 'Ordinary resolution passed at annual meeting',
        isCorrect: false,
        feedback: 'An ordinary resolution cannot alter the Articles under Sec. 14(1); a special resolution is mandatory.',
      },
      {
        id: 'opt-b',
        label: 'Special resolution under Sec. 14(1) passed by the members',
        isCorrect: true,
        feedback: 'Correct. Altering Articles to remove private-company restrictions requires a Special Resolution (≥75%) at a general meeting.',
      },
      {
        id: 'opt-c',
        label: 'Board resolution passed with unanimous director consent',
        isCorrect: false,
        feedback: 'The Board can only recommend conversion; members must approve the alteration by Special Resolution.',
      },
      {
        id: 'opt-d',
        label: 'Written confirmation signed solely by the statutory firm auditor',
        isCorrect: false,
        feedback: 'Auditor confirmation does not replace shareholder approval under Sec. 14(1).',
      },
    ],
  },
  {
    id: 'sec14-d2-min-members',
    stepNumber: 2,
    stage: 'Board & Members',
    title: 'Minimum Members Check (Sec. 3)',
    prompt:
      'Aarav currently has fewer than seven shareholders on its Register of Members. What minimum membership must be met for a public company?',
    lawRefIds: ['sec3-min-members'],
    options: [
      {
        id: 'opt-a',
        label: 'Two members matching the private floor',
        isCorrect: false,
        feedback: 'Two members is the minimum for a private company only, not a public company.',
      },
      {
        id: 'opt-b',
        label: 'At least seven members as required by Sec. 3(1)(a)',
        isCorrect: true,
        feedback: 'Correct. Sec. 3(1)(a) mandates at least 7 members for a public company; Sec. 3A liability triggers if it stays below 7 beyond 6 months.',
      },
      {
        id: 'opt-c',
        label: 'At least fifteen members before filing with ROC',
        isCorrect: false,
        feedback: 'Fifteen is the default maximum number of directors, not the minimum member count.',
      },
      {
        id: 'opt-d',
        label: 'At least fifty members including institutional bodies',
        isCorrect: false,
        feedback: 'No fifty-member floor exists under the Companies Act, 2013 for unlisted public companies.',
      },
    ],
  },
  {
    id: 'sec14-d3-min-directors',
    stepNumber: 3,
    stage: 'Board & Members',
    title: 'Minimum Directors Check (Sec. 149)',
    prompt:
      'What minimum Board strength must Aarav achieve under Sec. 149(1)(a) to operate lawfully as a public company?',
    lawRefIds: ['sec149-min-directors'],
    options: [
      {
        id: 'opt-a',
        label: 'Two resident directors plus one company secretary',
        isCorrect: false,
        feedback: 'A company secretary is a KMP, not counted toward the Sec. 149(1)(a) director minimum.',
      },
      {
        id: 'opt-b',
        label: 'At least three directors on the Board under Sec. 149(1)(a)',
        isCorrect: true,
        feedback: 'Correct. Every public company must maintain at least 3 directors (maximum 15 unless increased by Special Resolution).',
      },
      {
        id: 'opt-c',
        label: 'At least five directors, including two independent ones',
        isCorrect: false,
        feedback: 'Five directors is not a blanket statutory minimum, and Independent Directors depend on Rule 4 thresholds.',
      },
      {
        id: 'opt-d',
        label: 'Seven directors to mirror the minimum subscriber headcount requirement',
        isCorrect: false,
        feedback: 'Member count (7) and minimum director count (3) are separate statutory requirements.',
      },
    ],
  },
  {
    id: 'sec14-d4-aoa-deletion',
    stepNumber: 4,
    stage: 'Constitution & Thresholds',
    title: 'Removing Sec. 2(68) AOA Clauses',
    prompt:
      'Which Articles provisions must be deleted so that Aarav ceases to be defined as a private company under Sec. 2(68)?',
    lawRefIds: ['sec2-68-private', 'sec14-alteration'],
    options: [
      {
        id: 'opt-a',
        label: 'Delete the registered office and common seal clauses only',
        isCorrect: false,
        feedback: 'Neither clause defines private company status under Sec. 2(68).',
      },
      {
        id: 'opt-b',
        label: 'Delete share transfer restriction, 200-member limit, and public-offer ban',
        isCorrect: true,
        feedback: 'Correct. All three Sec. 2(68) restrictions—transfer restriction, 200-member cap, and ban on public invitation—must be deleted.',
      },
      {
        id: 'opt-c',
        label: 'Delete the 200-member cap while keeping the public invitation ban intact',
        isCorrect: false,
        feedback: 'Retaining any of the three Sec. 2(68) clauses keeps the Articles inconsistent with public company status.',
      },
      {
        id: 'opt-d',
        label: 'Delete the objects clause and replace it with a universal trading authority',
        isCorrect: false,
        feedback: 'Conversion does not require replacing the main objects clause of the MOA.',
      },
    ],
  },
  {
    id: 'sec14-d5-form-timing',
    stepNumber: 5,
    stage: 'Filing & Fresh CoI',
    title: 'ROC Filing & Rule 33 Window',
    prompt:
      'After passing the Special Resolution, which ROC filing converts the company under Rule 33 (noting the deadline requires verification)?',
    lawRefIds: ['rule33-inc27', 'form-inc27'],
    verifyBadge: 'VERIFY: Rule 33 15-day timing & INC-27 V3 version',
    options: [
      {
        id: 'opt-a',
        label: 'File Form PAS-3 within 30 days for public equity',
        isCorrect: false,
        feedback: 'PAS-3 is the return of allotment, not the private-to-public conversion form.',
      },
      {
        id: 'opt-b',
        label: 'File Form INC-27 within 15 days of SR with altered AOA',
        isCorrect: true,
        feedback: 'Correct. Rule 33 uses Form INC-27 (plus MGT-14 for the SR under Sec. 117). Both the 15-day SR window and MCA V3 INC-27 version remain marked.',
      },
      {
        id: 'opt-c',
        label: 'File Form SH-7 within 60 days after shareholder ordinary approval',
        isCorrect: false,
        feedback: 'SH-7 records authorised share capital changes, not company-type conversion.',
      },
      {
        id: 'opt-d',
        label: 'File Form INC-20A again within 180 days from the conversion meeting',
        isCorrect: false,
        feedback: 'INC-20A is the one-time commencement of business declaration under Sec. 10A.',
      },
    ],
  },
  {
    id: 'sec14-d6-name-clause',
    stepNumber: 6,
    stage: 'Filing & Fresh CoI',
    title: 'Name Clause & CIN Update',
    prompt:
      'Once the Registrar approves INC-27 and issues a fresh Certificate of Incorporation, how must Aarav’s identity be updated?',
    lawRefIds: ['sec14-alteration', 'form-inc27'],
    options: [
      {
        id: 'opt-a',
        label: 'Retain "Private Limited" until the first AGM concludes',
        isCorrect: false,
        feedback: 'After conversion and fresh CoI, the company must drop "Private" and reflect "Limited" immediately.',
      },
      {
        id: 'opt-b',
        label: 'Update name to "Limited" and change CIN entity code from PTC to LTD',
        isCorrect: true,
        feedback: 'Correct. Dropping "Private" from the MOA name clause and shifting CIN from PTC to LTD reflects public status across all statutory records.',
      },
      {
        id: 'opt-c',
        label: 'Append "Public Listed" and change the state code in the CIN',
        isCorrect: false,
        feedback: 'Conversion makes Aarav an unlisted public company; state code does not change.',
      },
      {
        id: 'opt-d',
        label: 'Keep the exact PTC CIN forever since incorporation date remains unchanged',
        isCorrect: false,
        feedback: 'The fresh CoI issues an updated CIN with the LTD classification code.',
      },
    ],
  },
  {
    id: 'sec14-d7-gsr-464e',
    stepNumber: 7,
    stage: 'Post-Conversion Impact',
    title: 'Loss of GSR 464(E) Exemptions',
    prompt:
      'Which effect occurs immediately to Sec. 43, Sec. 47, and Sec. 180 once Aarav converts from private to public?',
    lawRefIds: ['sec43-share-capital', 'sec47-voting-rights', 'sec180-board-powers'],
    options: [
      {
        id: 'opt-a',
        label: 'All private exemptions continue for five financial years',
        isCorrect: false,
        feedback: 'There is no five-year grandfathering period for GSR 464(E) private exemptions.',
      },
      {
        id: 'opt-b',
        label: 'Private exemptions cease; Sec. 43, Sec. 47, and Sec. 180 apply in full',
        isCorrect: true,
        feedback: 'Correct. GSR 464(E) only protects private companies. On conversion, Sec. 43 capital rules, Sec. 47 voting rights, and Sec. 180 SR limits apply immediately.',
      },
      {
        id: 'opt-c',
        label: 'Sec. 180 borrowing limits apply only after listing on an exchange',
        isCorrect: false,
        feedback: 'Sec. 180 applies unconditionally to every public company, whether listed or unlisted.',
      },
      {
        id: 'opt-d',
        label: 'Only Sec. 43 ceases while Sec. 47 voting opt-outs remain valid indefinitely',
        isCorrect: false,
        feedback: 'Private-company opt-outs under both Sec. 43 and Sec. 47 cease together on conversion.',
      },
    ],
  },
  {
    id: 'sec14-d8-id-woman',
    stepNumber: 8,
    stage: 'Post-Conversion Impact',
    title: 'Woman & Independent Directors',
    prompt:
      'How should the CS assess woman director (Sec. 149(1)) and Independent Director (Sec. 149(4)) duties for a newly converted unlisted public company?',
    lawRefIds: ['sec149-1-woman', 'sec149-4-id'],
    verifyBadge: 'VERIFY: Sec. 149(1) & 149(4) unlisted public thresholds',
    options: [
      {
        id: 'opt-a',
        label: 'Assume both roles are waived permanently for unlisted entities',
        isCorrect: false,
        feedback: 'Unlisted public companies crossing Rule 3/Rule 4 thresholds must appoint woman and independent directors.',
      },
      {
        id: 'opt-b',
        label: 'Test paid-up, turnover, and borrowing limits under Rules 3 & 4',
        isCorrect: true,
        feedback: 'Correct. Check live paid-up capital, turnover, and borrowing metrics against Rule 3 (woman director) and Rule 4 (ID) thresholds; below-threshold treatment is flagged.',
      },
      {
        id: 'opt-c',
        label: 'Appoint five independent directors regardless of capital or debt',
        isCorrect: false,
        feedback: 'No blanket rule mandates five independent directors for small unlisted public companies.',
      },
      {
        id: 'opt-d',
        label: 'Defer the threshold check until the company completes its first buy-back',
        isCorrect: false,
        feedback: 'Board composition thresholds are tracked continuously and at conversion, not tied to buy-back.',
      },
    ],
  },
  {
    id: 'sec14-d9-auditor-rotation',
    stepNumber: 9,
    stage: 'Post-Conversion Impact',
    title: 'Auditor Rotation Check (Sec. 139(2))',
    prompt:
      'How does Sec. 139(2) auditor rotation affect Aarav immediately upon converting to an unlisted public company?',
    lawRefIds: ['sec139-2-rotation'],
    verifyBadge: 'VERIFY: Sec. 139(2) paid-up ≥ ₹10 Cr threshold',
    options: [
      {
        id: 'opt-a',
        label: 'Mandatory removal of the existing auditor within seven days',
        isCorrect: false,
        feedback: 'Conversion does not cause immediate removal of the statutory auditor within seven days.',
      },
      {
        id: 'opt-b',
        label: 'Check if paid-up capital ≥ ₹10 Cr or borrowings ≥ ₹50 Cr',
        isCorrect: true,
        feedback: 'Correct. Sec. 139(2) read with Rule 5 applies to unlisted public companies meeting prescribed capital/borrowing thresholds (flagged).',
      },
      {
        id: 'opt-c',
        label: 'Auditor rotation applies exclusively to government undertakings',
        isCorrect: false,
        feedback: 'Listed companies and specified classes of private/public companies are covered under Sec. 139(2).',
      },
      {
        id: 'opt-d',
        label: 'Replace the statutory auditor with an internal auditor after conversion',
        isCorrect: false,
        feedback: 'Internal audit (Sec. 138) is distinct from statutory audit rotation (Sec. 139(2)).',
      },
    ],
  },
  {
    id: 'sec14-d10-statutory-meeting',
    stepNumber: 10,
    stage: 'Post-Conversion Impact',
    title: 'Sec. 165 Applicability & Directorships',
    prompt:
      'What must be flagged for review regarding Sec. 165 immediately after Aarav converts to a public company?',
    lawRefIds: ['sec165-statutory-verify'],
    verifyBadge: 'VERIFY: Sec. 165 statutory meeting retroactive check',
    options: [
      {
        id: 'opt-a',
        label: 'Ignore Sec. 165 because directors may hold unlimited seats',
        isCorrect: false,
        feedback: 'Under the 2013 Act, Sec. 165 strictly caps total directorships at 20 and public company seats at 10.',
      },
      {
        id: 'opt-b',
        label: 'Check 10-public directorship cap and flag statutory-meeting date',
        isCorrect: true,
        feedback: 'Correct. Verify each director stays within the 10-public-company limit (2013 Act Sec. 165) and flag the legacy statutory-meeting commencement-date question (INC-20A vs conversion date) as.',
      },
      {
        id: 'opt-c',
        label: 'Automatically cancel the original INC-20A and pause all operations',
        isCorrect: false,
        feedback: 'Conversion does not void the company’s original Sec. 10A commencement filing.',
      },
      {
        id: 'opt-d',
        label: 'Dissolve all standing Board committees before holding a general meeting',
        isCorrect: false,
        feedback: 'Standing committees continue and may even expand post-conversion under Sec. 177/178.',
      },
    ],
  },
];
