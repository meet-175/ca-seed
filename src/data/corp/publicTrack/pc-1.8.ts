import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_8_MODULE: PublicSectionModule = {
  id: 'pc-1.8',
  chapter: 'XII',
  section: 'Sec 173(1)',
  title: 'First Board Meeting (30 Days) & 120-Day Gap',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['pub-sec173-1'],
  scenario: {
    briefing:
      'Vindhya Tech Limited was incorporated on 01-04-2027, with its first Board Meeting scheduled for 20-04-2027. Verify the 30-day first BM deadline and ongoing 4/year + 120-day gap rules.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.8-cm-d1',
        prompt: 'Vindhya was incorporated 01-04-2027. When must the first Board meeting be held?',
        caseContext: 'First Board meeting statutory deadline',
        requiredCitations: ['Sec. 173(1)'],
        hasVerify: true,
        verifyNote: 'Sec 173(1) — first BM within 30 days of incorporation (= 30-04-2027).',
        options: [
          {
            id: 'a',
            label: 'Within 120 days of incorporation, i.e., by 30-07-2027.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: '120 days is the max gap between consecutive BMs; first BM is 30 days.',
          },
          {
            id: 'b',
            label: 'Within 30 days of incorporation = by 30-04-2027 u/s 173(1).',
            isCorrect: true,
            citation: 'Sec. 173(1)',
            feedback:
              'Correct. Under Sec. 173(1), the first Board meeting must be held within 30 days of incorporation (by 30-04-2027; 20-04-2027 is compliant).',
          },
          {
            id: 'c',
            label: 'Within 180 days of incorporation bundled alongside Form INC-20A filing.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: '180 days is for Form INC-20A (Sec. 10A), not the first Board meeting.',
          },
          {
            id: 'd',
            label: 'Anytime before closing of the first financial year ending 31-03-2028 overall.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: 'Sec. 173(1) strictly requires the first BM within 30 days.',
          },
        ],
      },
      {
        id: 'pc-1.8-cm-d2',
        prompt: 'After the first Board meeting, what is the ongoing requirement?',
        caseContext: 'Annual Board meeting frequency & gap cap',
        requiredCitations: ['Sec. 173(1)', 'Sec. 173(5)'],
        hasVerify: true,
        verifyNote: '4 BMs/year, max 120-day gap; Sec. 173(5) small-co relief excludes public cos.',
        options: [
          {
            id: 'a',
            label: 'Only 2 meetings per year using the small-company exemption.',
            isCorrect: false,
            citation: 'Sec. 173(5)',
            feedback: 'Sec. 173(5) relaxation (OPC/small/dormant) does NOT apply to public companies.',
          },
          {
            id: 'b',
            label: '4 BMs/yr, <=120d gap; no Sec. 173(5) small-co relief.',
            isCorrect: true,
            citation: 'Sec. 173(1) & Sec. 173(5)',
            feedback:
              'Correct. Public companies must hold at least 4 Board meetings every year with not more than 120 days between consecutive meetings; the small-company exemption under Sec. 173(5) does NOT apply.',
          },
          {
            id: 'c',
            label: 'At least 1 meeting per quarter with zero day-gap ceiling.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: 'Both 4 meetings/year AND the ≤120-day gap rule must be satisfied.',
          },
          {
            id: 'd',
            label: 'Only 1 annual meeting held right before each statutory AGM.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: 'A minimum of 4 meetings/year is mandatory for public companies.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Board Meeting Schedule — First Meeting + Annual Cycle',
      content:
        'Incorporation date: 01-04-2027. First BM deadline (30 days u/s 173(1)): 30-04-2027 (scheduled 20-04-2027: COMPLIANT). Ongoing cycle: minimum 4 BMs/year, max 120-day gap between consecutive meetings. Small-company exemption (Sec. 173(5)) NOT applicable to listed public companies. Notice: 7 days to every director (Sec. 173(3)); shorter notice requires at least 1 independent director present (if appointed).',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.8-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "Board Meeting Schedule — First Meeting + Annual Cycle". Are all rules accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 173(1)', 'Sec. 173(5)'],
        hasVerify: true,
        verifyNote: 'First BM 30 days, 4/year, 120-day gap, no small-co relief.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject schedule; public companies need only 2 BMs per year.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: '2 BMs/year applies only to exempt OPC/small/dormant entities under Sec. 173(5).',
          },
          {
            id: 'b',
            label: 'Confirm: 1st BM 30-04-2027, 4/yr, <=120d gap, no relief.',
            isCorrect: true,
            citation: 'Sec. 173(1) & Sec. 173(5)',
            feedback:
              'Correct. First BM deadline is 30-04-2027, followed by 4 meetings/year with ≤120-day gap and no small-company exemption.',
          },
          {
            id: 'c',
            label: 'Extend the gap cap to 180 days since Vindhya holds a private subsidiary.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: 'Subsidiary ownership does not alter the 120-day Board meeting gap rule.',
          },
          {
            id: 'd',
            label: 'Waive all Board meetings during the first year while setting up ERP systems.',
            isCorrect: false,
            citation: 'Sec. 173(1)',
            feedback: 'Board meetings cannot be waived during year 1.',
          },
        ],
      },
      {
        id: 'pc-1.8-bm-d2',
        prompt: 'What Board action approves the annual Board meeting calendar?',
        caseContext: '7-day notice & shorter-notice ID proviso',
        requiredCitations: ['Sec. 173(3)'],
        hasVerify: true,
        verifyNote: '7-day notice; shorter notice requires ≥1 ID present (Sec. 173(3) proviso).',
        options: [
          {
            id: 'a',
            label: 'Issue 1-day verbal notice anytime with no director attendance rules.',
            isCorrect: false,
            citation: 'Sec. 173(3)',
            feedback: 'Standard notice is 7 days in writing to every director at their registered address.',
          },
          {
            id: 'b',
            label: 'Approve calendar; 7d notice; ID rule on urgent call u/s 173(3).',
            isCorrect: true,
            citation: 'Sec. 173(3)',
            feedback:
              'Correct. Board approves the calendar; 7 days’ notice goes to every director at their registered address, and shorter notice for urgent business requires ≥1 independent director present (Sec. 173(3) proviso).',
          },
          {
            id: 'c',
            label: 'Send notices solely to the Chairman and skip non-executive board members.',
            isCorrect: false,
            citation: 'Sec. 173(3)',
            feedback: 'Every director must receive notice of Board meetings.',
          },
          {
            id: 'd',
            label: 'Obtain prior Central Government approval before fixing quarterly Board meeting dates.',
            isCorrect: false,
            citation: 'Sec. 173',
            feedback: 'CG approval is not needed to approve the Board meeting calendar.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.8-bm-standalone-d1',
      prompt:
        'Standalone Board Review — What Board meeting cadence governs Vindhya Tech Limited after incorporation on 01-04-2027?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 173(1)'],
      hasVerify: true,
      verifyNote: 'Sec 173(1) — first BM 30 days, 4/year, 120-day gap.',
      options: [
        {
          id: 'a',
          label: 'First BM within 90 days; 2 meetings per calendar year.',
          isCorrect: false,
          citation: 'Sec. 173(1)',
          feedback: 'First BM is 30 days, and public companies must hold 4 meetings/year.',
        },
        {
          id: 'b',
          label: '1st BM by 30-04-2027; 4/yr with <=120d gap u/s 173(1).',
          isCorrect: true,
          citation: 'Sec. 173(1)',
          feedback: 'Correct. First BM within 30 days (30-04-2027), then ≥4/year with ≤120-day gap.',
        },
        {
          id: 'c',
          label: 'First BM in 180 days; 6 meetings strictly after listing.',
          isCorrect: false,
          citation: 'Sec. 173(1)',
          feedback: 'First BM is strictly 30 days from incorporation.',
        },
        {
          id: 'd',
          label: 'Optional schedule fixed solely by promoters every year.',
          isCorrect: false,
          citation: 'Sec. 173(1)',
          feedback: 'Sec. 173(1) sets mandatory statutory frequency and gap limits.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 173(1)'],
  ledgerMutations: 'none',
};
