import { makeDualRoleDecision, type LabDualRoleSpec } from './types';

export const SEC14_DUAL_ROLE_STORAGE_KEY = 'dualrole:sec14:v1';

export const SEC14_DUAL_ROLE_SPECS: LabDualRoleSpec[] = [
  {
    scenarioId: 'sec14-public-conversion',
    code: 'SEC-14',
    title: 'Private → Public Conversion (INC-27)',
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Sec. 14 Conversion Pack — EGM Notice, AOA Deletion & INC-27 / MGT-14',
      content:
        'Prepared by CM: Board resolution approving conversion of Aarav Technologies Private Limited → Aarav Technologies Limited; draft EGM notice (21 clear days) & explanatory statement (Sec. 102); Special Resolution deleting all 3 Sec. 2(68) private-company AOA clauses; filing queue: MGT-14 (30d u/s 117(3)) & INC-27 (15d Rule 33); post-conversion roadmap: ≥7 members, ≥3 directors, GSR 464(E) exemptions lost, Ch. III public-offer access unlocked.',
    },
    bmBriefing:
      'Board review of the Pvt → Public conversion mandate: justify strategic rationale, approve the EGM notice & AOA alteration, and plan the post-conversion 3-director / 7-member expansion.',
    bmDecisions: [
      makeDualRoleDecision({
        id: 'sec14-bm-d1',
        isHandoffCheck: true,
        prompt: 'Handoff Check — Review the CM’s Conversion Pack. Are EGM SR, Sec. 2(68) deletion, MGT-14 (30d), and INC-27 (15d) accurate?',
        requiredCitations: ['Sec. 14(1)–(2)', 'Rule 33 Inc.'],
        verifyNote: 'Cross-check Rule 33 INC-27 15-day window alongside Sec. 117(3) MGT-14 30-day deadline and automatic loss of GSR 464(E) exemptions upon fresh CoI.',
        correct: ['Approve pack: SR deletes 3 clauses; MGT-14 (30d) + INC-27 (15d).', 'Sec. 14 · R.33', 'Correct. All statutory elements align: delete Sec. 2(68) clauses via SR, file MGT-14 in 30d & INC-27 in 15d, and plan loss of private exemptions.'],
        distractors: [
          ['Approve Ordinary Resolution instead; SR applies only to listed cos.', 'Sec. 14(1)', 'Altering Articles to convert status strictly requires a Special Resolution.'],
          ['Keep all 3 Sec. 2(68) transfer restrictions intact post-conversion.', 'Sec. 14(1) · 58(2)', 'Public companies cannot retain private Sec. 2(68) restrictions.'],
          ['Skip Form MGT-14 because INC-27 replaces all resolution filings.', 'Sec. 117(3)', 'MGT-14 must still be filed within 30 days of passing the SR.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'sec14-bm-d2',
        prompt: 'To approve the EGM Notice for converting to Public, what commercial justification should the Board document in its minutes?',
        requiredCitations: ['Sec. 102', 'Sec. 14'],
        correct: ['Institutional capital access, wider equity liquidity & governance.', 'Sec. 102 · 14', 'Correct. Documenting clear growth/capital rationale alongside loss of private exemptions supports an informed shareholder vote u/s 102.'],
        distractors: [
          ['Claiming public status grants automatic exemption from Sec. 180.', 'Sec. 180', 'Conversion REMOVES the GSR 464(E) Sec. 180 private exemption.'],
          ['Withholding the Board’s rationale to prevent minority questions.', 'Sec. 102', 'Sec. 102 explanatory statement requires full material facts for SR.'],
          ['Stating conversion eliminates mandatory statutory audit requirements.', 'Sec. 139', 'Statutory audit and tighter rotation/committee rules apply post-conversion.'],
        ],
      }),
      makeDualRoleDecision({
        id: 'sec14-bm-d3',
        prompt: 'What immediate Board & member headcount expansion must the Board execute upon converting from Private to Public?',
        requiredCitations: ['Sec. 3(1)(a)', 'Sec. 149(1)(a)'],
        correct: ['Expand to ≥ 7 members and ≥ 3 directors (avoid Sec. 3A liability).', 'Sec. 3(1)(a) · 149(1)', 'Correct. Public companies require ≥7 members and ≥3 directors; operating below 7 members >6 months triggers personal liability u/s 3A.'],
        distractors: [
          ['Keep 2 founders and 2 directors permanently after receiving LTD CIN.', 'Sec. 3(1)(a) · 149', 'Keeping 2/2 violates statutory public-company minimums immediately.'],
          ['Expand immediately to 15 independent directors and 500 shareholders.', 'Sec. 149(1)', 'Statutory minimum is 7 members and 3 directors (15 is max w/o SR).'],
          ['Drop to 1 sole member to simplify future annual general meetings.', 'Sec. 3(1)(c)', '1 member defines an OPC, never a public company.'],
        ],
      }),
    ],
    standaloneDecision: makeDualRoleDecision({
      id: 'sec14-bm-standalone',
      prompt: 'Standalone Board Review — Which private-company exemption is LOST immediately upon converting to a Public company?',
      requiredCitations: ['GSR 464(E)', 'Sec. 180', 'Sec. 62'],
      correct: ['GSR 464(E) reliefs (e.g. ESOP OR, Sec. 180 & Sec. 185/188 nods).', 'GSR 464(E)', 'Correct. Converting to Public ends all GSR 464(E) private exemptions; ESOPs need SR, Sec. 180 borrowing needs SR, and Sec. 58(2) free transferability applies.'],
      distractors: [
        ['Loss of perpetual succession requiring annual company renewal.', 'Sec. 9', 'Perpetual succession continues seamlessly under the fresh LTD CIN.'],
        ['Cancellation of all existing customer contracts and bank loans.', 'Sec. 18(3)', 'Conversion does not affect existing debts, liabilities, or contracts.'],
        ['Mandatory delisting from MCA portal and liquidation inside 90 days.', 'Sec. 14', 'Conversion simply reclassifies the company to Public status.'],
      ],
    }),
  },
];
