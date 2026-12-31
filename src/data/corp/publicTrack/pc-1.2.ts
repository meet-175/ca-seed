import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_2_MODULE: PublicSectionModule = {
  id: 'pc-1.2',
  chapter: 'II',
  section: 'Sec 3(1)(a)',
  title: 'Minimum 7 Members (Continuing Requirement)',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['pub-sec3-1-a'],
  scenario: {
    briefing:
      'While listed Vindhya Tech Limited has 1,450 members, its newly acquired unlisted public subsidiary Narmada Components Limited dropped to 6 members after an exit — one below the statutory floor. Assess compliance and direct immediate remediation via share allotment.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.2-cm-d1',
        prompt: 'Narmada Components Ltd (unlisted public subsidiary) has 6 members. Is it compliant under Sec. 3(1)(a)?',
        caseContext: 'Statutory member-count threshold review (Vindhya itself has 1,450 members)',
        requiredCitations: ['Sec. 3(1)(a)'],
        hasVerify: true,
        verifyNote: 'Sec 3(1)(a) — minimum 7 members for a public company.',
        options: [
          {
            id: 'a',
            label: 'Yes, listed companies need only 2 members once incorporated.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'The 2-member floor applies to private companies, not public companies.',
          },
          {
            id: 'b',
            label: 'No, Sec. 3(1)(a) requires 7 members; flag gap & induct 7th.',
            isCorrect: true,
            citation: 'Sec. 3(1)(a)',
            feedback:
              'Correct. Sec. 3(1)(a) mandates a minimum of 7 members for a public company. Narmada Components Ltd is one short and must immediately induct a 7th member.',
          },
          {
            id: 'c',
            label: 'Yes, counting its 3 directors automatically brings the member count to nine.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Directors are not automatically counted as separate additional members unless shareholders.',
          },
          {
            id: 'd',
            label: 'Yes, temporary shortfalls are exempt whenever paid-up capital exceeds ₹5 Cr.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Paid-up capital size never waives the 7-member statutory floor.',
          },
        ],
      },
      {
        id: 'pc-1.2-cm-d2',
        prompt: 'Can Narmada Components Ltd continue operating with 6 members while it looks for a 7th?',
        caseContext: 'Continuing breach & escalation assessment',
        requiredCitations: ['Sec. 3(1)(a)', 'Sec. 3A'],
        hasVerify: true,
        verifyNote: 'Sec 3(1)(a) — continuing requirement; verify interplay with Sec. 3A 6-month rule.',
        options: [
          {
            id: 'a',
            label: 'Yes, minimum count applies only on the incorporation date.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Maintaining minimum members is a continuing requirement, not a one-time check.',
          },
          {
            id: 'b',
            label: 'No, Sec. 3(1)(a) is continuing; escalate breach to Board now.',
            isCorrect: true,
            citation: 'Sec. 3(1)(a)',
            feedback:
              'Correct. Sec. 3(1)(a) is a continuing requirement — operating below 7 members is a compliance breach, and the CM must escalate immediately to the Board.',
          },
          {
            id: 'c',
            label: 'Yes, waiting calmly until the next AGM cures the member deficit automatically.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Waiting until the AGM leaves the company in continuing statutory default.',
          },
          {
            id: 'd',
            label: 'Yes, provided all 6 existing members sign a private annual indemnity declaration.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Member indemnities cannot override mandatory statutory minimums.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Member-Count Compliance Note — Sec 3(1)(a)',
      content:
        'Listed Vindhya Tech Limited itself complies with 1,450 members, but its unlisted public subsidiary Narmada Components Limited has 6 members — 1 below the Sec. 3(1)(a) minimum of 7 for a public company. This is a continuing statutory requirement (watch Sec. 3A 6-month several-liability trigger). Recommend urgent Board resolution approving share allotment to a 7th member, PAS-3 filing within 30 days (Sec. 39(4)), Register of Members update (MGT-1), and Board Report disclosure.',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.2-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "Member-Count Compliance Note — Sec 3(1)(a)". Are the member count and breach accurately stated?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 3(1)(a)'],
        hasVerify: true,
        verifyNote: 'Sec 3(1)(a) — confirm 6 members is below the 7-member floor.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject note; public companies require only 5 members.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: '5 is the quorum threshold for small public AGMs, not the minimum member count (7).',
          },
          {
            id: 'b',
            label: 'Confirm: 6 members is below Sec. 3(1)(a) min 7; breach flagged.',
            isCorrect: true,
            citation: 'Sec. 3(1)(a)',
            feedback:
              'Correct. The CM accurately reported 6 members against the Sec. 3(1)(a) minimum of 7 and properly flagged the continuing breach.',
          },
          {
            id: 'c',
            label: 'Defer action until the Registrar issues a formal show-cause penalty notice.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Directors must remediate immediately rather than waiting for regulatory action.',
          },
          {
            id: 'd',
            label: 'Amend note to state the minimum member floor applies strictly to unlisted companies.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Listed public companies must also maintain at least 7 members.',
          },
        ],
      },
      {
        id: 'pc-1.2-bm-d2',
        prompt: 'What Board action follows to cure the Sec. 3(1)(a) breach?',
        caseContext: 'Share allotment, PAS-3 & register update',
        requiredCitations: ['Sec. 3(1)(a)', 'Sec. 39(4)', 'PAS-3'],
        hasVerify: true,
        verifyNote: 'PAS-3 within 30 days of allotment; update Register of Members & Board Report.',
        options: [
          {
            id: 'a',
            label: 'Convert back to private via email without shareholder vote.',
            isCorrect: false,
            citation: 'Sec. 14',
            feedback: 'Conversion requires SR + CG/RD approval (INC-27), not an email.',
          },
          {
            id: 'b',
            label: 'Allot share to 7th member, file PAS-3 (30d), update MGT-1.',
            isCorrect: true,
            citation: 'Sec. 39(4) · PAS-3 · MGT-1',
            feedback:
              'Correct. Board resolves to induct a 7th member via share allotment, files PAS-3 within 30 days under Sec. 39(4), updates the Register of Members, and discloses compliance history in the Board’s Report.',
          },
          {
            id: 'c',
            label: 'Record a 7th dummy nominee on paper without share allotment.',
            isCorrect: false,
            citation: 'Sec. 88',
            feedback: 'Fictitious entries in the Register of Members violate the Act.',
          },
          {
            id: 'd',
            label: 'Delay allotment until FY 2029-30 so paid-up stays at ₹8 Cr.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a)',
            feedback: 'Delaying remediation keeps the company in continuous breach.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.2-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Unlisted public subsidiary Narmada Components Limited has 6 members. How must the Board classify this status?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 3(1)(a)'],
      hasVerify: true,
      verifyNote: 'Sec 3(1)(a) — minimum 7 members for a public company.',
      options: [
        {
          id: 'a',
          label: 'Compliant because 6 exceeds the 2-member private company floor.',
          isCorrect: false,
          citation: 'Sec. 3(1)(a)',
          feedback: 'Public companies must maintain at least 7 members.',
        },
        {
          id: 'b',
          label: 'Non-compliant: 6 is below Sec. 3(1)(a) min 7; induct 7th now.',
          isCorrect: true,
          citation: 'Sec. 3(1)(a)',
          feedback: 'Correct. Narmada Components Ltd is 1 member short of the continuing Sec. 3(1)(a) minimum of 7.',
        },
        {
          id: 'c',
          label: 'Exempt because listed companies are governed exclusively by SEBI LODR rules.',
          isCorrect: false,
          citation: 'Sec. 3(1)(a)',
          feedback: 'SEBI LODR does not waive the Companies Act minimum-member rule.',
        },
        {
          id: 'd',
          label: 'Compliant provided shareholder equity remains above the ₹12 Cr authorised ceiling.',
          isCorrect: false,
          citation: 'Sec. 3(1)(a)',
          feedback: 'Authorised capital limits do not alter the 7-member requirement.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 3(1)(a)'],
  ledgerMutations: 'none',
};
