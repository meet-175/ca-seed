import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_7_MODULE: PublicSectionModule = {
  id: 'pc-1.7',
  chapter: 'VII',
  section: 'Sec 96(1)',
  title: 'First AGM (9 Months) & 15-Month Gap Rule',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['pub-sec96-1'],
  scenario: {
    briefing:
      'Vindhya Tech Limited’s first FY ends 31-03-2028, and its first AGM is scheduled for 15-12-2028. Validate both the first-AGM deadline and ongoing 15-month gap compliance.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.7-cm-d1',
        prompt: 'Vindhya’s first FY ends 31-03-2028. When must the first AGM be held under Sec. 96(1)?',
        caseContext: 'First AGM statutory window check',
        requiredCitations: ['Sec. 96(1) first proviso'],
        hasVerify: true,
        verifyNote: 'Sec 96(1) — first AGM within 9 months of close of first FY (= 31-12-2028).',
        options: [
          {
            id: 'a',
            label: 'Within 6 months of FY close, strictly by 30-09-2028.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: '6 months applies to subsequent AGMs; the first AGM allows 9 months.',
          },
          {
            id: 'b',
            label: 'Within 9 months of FY close = by 31-12-2028 u/s 96(1).',
            isCorrect: true,
            citation: 'Sec. 96(1) first proviso',
            feedback:
              'Correct. Under the first proviso to Sec. 96(1), the first AGM must be held within 9 months from closing of the first FY — here by 31-12-2028 (so 15-12-2028 is compliant).',
          },
          {
            id: 'c',
            label: 'Within 15 months from incorporation date regardless of the FY close date.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'The first AGM window runs 9 months from closing of the first financial year.',
          },
          {
            id: 'd',
            label: 'Anytime within 24 months of FY close provided directors approve by circular.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'There is no 24-month first-AGM window.',
          },
        ],
      },
      {
        id: 'pc-1.7-cm-d2',
        prompt: 'After the first AGM, what is the ongoing AGM requirement?',
        caseContext: 'Subsequent AGM window & 15-month gap cap',
        requiredCitations: ['Sec. 96(1)'],
        hasVerify: true,
        verifyNote: 'Sec 96(1) — 6 months from FY close, max 15-month gap; verify breach escalation.',
        options: [
          {
            id: 'a',
            label: 'Hold AGMs once every 24 months without any gap ceiling.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'Subsequent AGMs must be yearly within 6 months and ≤15 months apart.',
          },
          {
            id: 'b',
            label: '6 mos of FY close & <=15 mos gap; extension via ROC.',
            isCorrect: true,
            citation: 'Sec. 96(1)',
            feedback:
              'Correct. Subsequent AGMs must be held within 6 months from FY close with not more than 15 months between two AGMs. Verify exact escalation procedure for 15-month gap breach vs Registrar 3-month extension order.',
          },
          {
            id: 'c',
            label: 'Skip subsequent AGMs whenever the Board passes an unanimous resolution.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'Board resolutions cannot waive mandatory annual general meetings.',
          },
          {
            id: 'd',
            label: 'Allow 18 months between AGMs automatically without requesting any ROC extension.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'Maximum gap between two AGMs is 15 months (Registrar can extend by up to 3 months for special reasons, not for the first AGM).',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'AGM Schedule and 15-Month Gap Compliance Plan',
      content:
        'First FY end: 31-03-2028. First AGM deadline (9 months u/s 96(1) first proviso): 31-12-2028. Scheduled date 15-12-2028: COMPLIANT. Subsequent FY 2028-29 AGM deadline: 30-09-2029 (6 months from FY close; ≤15 months from 15-12-2028). Dispatch 21 clear days’ notice (Sec. 101) to members, directors, and auditors (Sec. 146 right to be heard).',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.7-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "AGM Schedule and 15-Month Gap Compliance Plan". Are the dates correct?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 96(1)'],
        hasVerify: true,
        verifyNote: 'First AGM by 31-12-2028; subsequent by 30-09-2029; gap ≤ 15 months.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject schedule; first AGM must occur by 30-06-2028.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'First AGM enjoys a 9-month window ending 31-12-2028, not 3 months.',
          },
          {
            id: 'b',
            label: 'Confirm: 1st AGM 31-12-2028, next 30-09-2029, <=15m gap.',
            isCorrect: true,
            citation: 'Sec. 96(1)',
            feedback:
              'Correct. First AGM window ends 31-12-2028 (9 months); subsequent AGM due by 30-09-2029 (6 months), keeping the gap ≤ 15 months.',
          },
          {
            id: 'c',
            label: 'Allow the second AGM in January 2030 regardless of the 15-month limit.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'January 2030 exceeds both the 6-month FY-close limit and the 15-month gap cap.',
          },
          {
            id: 'd',
            label: 'Cancel the first AGM completely because no member requested one in writing.',
            isCorrect: false,
            citation: 'Sec. 96(1)',
            feedback: 'Holding the AGM is mandatory regardless of member requisition.',
          },
        ],
      },
      {
        id: 'pc-1.7-bm-d2',
        prompt: 'What Board action approves the AGM schedule?',
        caseContext: 'Notice period & auditor hearing right',
        requiredCitations: ['Sec. 101', 'Sec. 146'],
        hasVerify: true,
        verifyNote: '21 clear days notice; auditor right to be heard at AGM u/s 146.',
        options: [
          {
            id: 'a',
            label: 'Send 3 days’ notice to promoters only and omit auditors.',
            isCorrect: false,
            citation: 'Sec. 101 / Sec. 146',
            feedback: 'Notice requires 21 clear days to all members, directors, and auditors.',
          },
          {
            id: 'b',
            label: 'Approve date; 21 clear days notice; auditor u/s 146 heard.',
            isCorrect: true,
            citation: 'Sec. 101 · Sec. 146',
            feedback:
              'Correct. Board approves the AGM date; 21 clear days’ notice must go to all members, directors, and auditors, and the auditor has the right to be heard under Sec. 146.',
          },
          {
            id: 'c',
            label: 'Hold the AGM informally over WhatsApp without sending any written notice.',
            isCorrect: false,
            citation: 'Sec. 101',
            feedback: 'Formal written notice of 21 clear days is mandatory.',
          },
          {
            id: 'd',
            label: 'Bar the statutory auditor from attending the AGM unless a fraud occurs first.',
            isCorrect: false,
            citation: 'Sec. 146',
            feedback: 'Under Sec. 146, auditors must receive notice and have the right to attend and be heard.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.7-bm-standalone-d1',
      prompt:
        'Standalone Board Review — With first FY ending 31-03-2028, when is the first AGM due?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 96(1)'],
      hasVerify: true,
      verifyNote: 'Sec 96(1) — 9 months from 31-03-2028 = 31-12-2028.',
      options: [
        {
          id: 'a',
          label: '30-09-2028 (6 months applies to the very first AGM too).',
          isCorrect: false,
          citation: 'Sec. 96(1)',
          feedback: 'The first AGM receives 9 months, not 6 months.',
        },
        {
          id: 'b',
          label: '31-12-2028 (9 months from FY close u/s 96(1) proviso).',
          isCorrect: true,
          citation: 'Sec. 96(1) first proviso',
          feedback: 'Correct. 9 months from 31-03-2028 gives a first AGM deadline of 31-12-2028.',
        },
        {
          id: 'c',
          label: '31-03-2029 (12 months from close of the first FY overall).',
          isCorrect: false,
          citation: 'Sec. 96(1)',
          feedback: 'First AGM deadline is 9 months, not 12 months.',
        },
        {
          id: 'd',
          label: '30-06-2029 (15 months from FY close with ROC extension).',
          isCorrect: false,
          citation: 'Sec. 96(1)',
          feedback: 'Registrar cannot even grant an extension for the first AGM.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 96(1)'],
  ledgerMutations: 'none',
};
