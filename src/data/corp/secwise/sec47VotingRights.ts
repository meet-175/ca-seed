import type { SecWiseModule } from './types';

export const SEC_47_MODULE: SecWiseModule = {
  id: 'sec-47',
  section: 'Sec 47',
  title: 'Voting Rights',
  chapter: 'IV',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['sw-sec47', 'sw-sec48'],
  entityContext: 'Aarav Technologies Private Limited · Preference shareholder voting on capital reduction',
  cmPath: {
    briefing:
      'At the AGM, a preference shareholder wants to vote on a resolution to reduce share capital. Advise on voting rights.',
    decisions: [
      {
        id: 'sec-47-cm-d1',
        prompt: 'Can a preference shareholder vote on every resolution at the AGM?',
        caseContext: 'Scope of preference shareholder voting under Sec. 47(2)',
        requiredCitations: ['Sec. 47(2)'],
        hasVerify: true,
        verifyNote: 'Sec 47(2) preference voting scope & 2-year unpaid dividend proviso.',
        options: [
          {
            id: 'a',
            label: 'Yes, preference shareholders vote on every ordinary and special resolution.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Unlike equity holders, preference shareholders have restricted voting rights.',
          },
          {
            id: 'b',
            label: 'No: Sec. 47(2) limits votes to rights, winding up & capital cut.',
            isCorrect: true,
            citation: 'Sec. 47(2)',
            feedback:
              'Correct. Under Sec. 47(2), a preference shareholder votes only on resolutions directly affecting their rights, winding up, or repayment/reduction of equity or preference share capital (plus all resolutions if dividend is unpaid for ≥2 years).',
          },
          {
            id: 'c',
            label: 'No, preference shareholders are barred from voting even on winding up items.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Preference shareholders may vote on winding up and capital reduction/repayment.',
          },
          {
            id: 'd',
            label: 'Yes, provided they hold at least 10% of authorised preference share capital.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Holding 10% does not convert restricted voting into general voting rights.',
          },
        ],
      },
      {
        id: 'sec-47-cm-d2',
        prompt: 'How are voting rights weighted on a poll?',
        caseContext: 'Paid-up share capital weighting under Sec. 47(2)',
        requiredCitations: ['Sec. 47(2)'],
        hasVerify: true,
        verifyNote: 'Sec 47(2) proportionate to paid-up capital.',
        options: [
          {
            id: 'a',
            label: 'One vote per shareholder regardless of total capital contributed by them.',
            isCorrect: false,
            citation: 'Sec. 47(1)–(2)',
            feedback: 'One vote per member applies on a show of hands, not proportionate weighting on a poll.',
          },
          {
            id: 'b',
            label: 'Sec. 47(2): weighted by paid-up preference or equity capital.',
            isCorrect: true,
            citation: 'Sec. 47(2)',
            feedback:
              'Correct. Voting weight on a poll is proportionate to each preference shareholder’s paid-up preference capital (and for equity, proportionate to paid-up equity capital).',
          },
          {
            id: 'c',
            label: 'Weighted strictly by authorised capital rather than actual paid-up value.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Weighting uses paid-up share capital, never authorised or unpaid capital.',
          },
          {
            id: 'd',
            label: 'Weighted double for preference shares compared to ordinary equity shares.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Sec. 47(2) sets proportionate weighting based on paid-up capital, not double votes.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Preference Shareholder Voting Rights Note — Sec 47(2)',
      content:
        'Capital reduction affects preference shareholder rights — hence under Sec. 47(2), the preference shareholder MAY vote on this resolution, weighted in proportion to their paid-up preference share capital. General voting rights remain restricted to resolutions directly affecting preference rights, winding up, or repayment/reduction of equity or preference capital.',
    },
  },
  bmPath: {
    briefing:
      "Review the CM's voting-rights advice for the capital reduction AGM agenda and verify class-meeting obligations.",
    decisions: [
      {
        id: 'sec-47-bm-d1',
        prompt:
          "Handoff Check — Review the CM's Voting Rights Note. Did CM correctly state the Sec. 47(2) restriction?",
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 47(2)'],
        hasVerify: true,
        verifyNote: 'Confirm Sec. 47(2) restricted voting applies to capital reduction.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject note; bar preference holders from voting on capital reduction.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Capital reduction explicitly allows preference shareholders to vote under Sec. 47(2).',
          },
          {
            id: 'b',
            label: 'Accept CM note: Sec. 47(2) permits vote weighted on paid-up.',
            isCorrect: true,
            citation: 'Sec. 47(2)',
            feedback:
              'Correct. The CM properly applied Sec. 47(2) allowing the preference shareholder to vote on capital reduction with paid-up capital weighting.',
          },
          {
            id: 'c',
            label: 'Amend note to grant full general voting on every AGM agenda item.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Preference shareholders do not receive unrestricted voting unless dividends remain unpaid ≥2 years.',
          },
          {
            id: 'd',
            label: 'Defer the AGM vote until external auditors count shareholder proxies.',
            isCorrect: false,
            citation: 'Sec. 47(2)',
            feedback: 'Auditors do not adjudicate statutory voting entitlements.',
          },
        ],
      },
      {
        id: 'sec-47-bm-d2',
        prompt: 'If the resolution varies preference share rights, must there also be a separate class meeting?',
        caseContext: 'Cross-section link to Sec. 48 variation of class rights',
        requiredCitations: ['Sec. 48'],
        hasVerify: true,
        verifyNote: 'Sec 48 class meeting SR (or 3/4th written consent).',
        options: [
          {
            id: 'a',
            label: 'No, a simple majority at the combined AGM overrides class rights alone.',
            isCorrect: false,
            citation: 'Sec. 48',
            feedback: 'Sec. 48 protects class rights via separate class consent or Special Resolution.',
          },
          {
            id: 'b',
            label: 'Yes: Sec. 48 needs separate class meeting SR (or 3/4 consent).',
            isCorrect: true,
            citation: 'Sec. 48',
            feedback:
              'Correct. Under Sec. 48, varying rights of preference shareholders requires a separate class meeting passing a Special Resolution (or written consent of 3/4th issued shares of that class).',
          },
          {
            id: 'c',
            label: 'No, only the Board of Directors needs to ratify the variation by mail.',
            isCorrect: false,
            citation: 'Sec. 48',
            feedback: 'Board ratification cannot substitute for class-holder consent under Sec. 48.',
          },
          {
            id: 'd',
            label: 'Yes, but only an ordinary resolution of equity holders is required.',
            isCorrect: false,
            citation: 'Sec. 48',
            feedback: 'Consent must come from the affected class itself via SR (or 3/4th written consent).',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'sec-47-bm-standalone-d1',
      prompt:
        'Standalone Board Review — When may a preference shareholder vote on AGM resolutions under Sec. 47(2)?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 47(2)'],
      hasVerify: true,
      verifyNote: 'Sec 47(2) preference voting scope.',
      options: [
        {
          id: 'a',
          label: 'On every routine business item including statutory auditor appointment.',
          isCorrect: false,
          citation: 'Sec. 47(2)',
          feedback: 'Routine items are outside preference shareholders’ normal voting scope.',
        },
        {
          id: 'b',
          label: 'Sec. 47(2): rights affected, winding up & capital reduction.',
          isCorrect: true,
          citation: 'Sec. 47(2)',
          feedback:
            'Correct. Sec. 47(2) limits preference voting to resolutions affecting their rights, winding up, or repayment/reduction of equity or preference capital.',
        },
        {
          id: 'c',
          label: 'Never under any circumstance, even when capital is being cancelled.',
          isCorrect: false,
          citation: 'Sec. 47(2)',
          feedback: 'They expressly have the right to vote on winding up and capital reduction.',
        },
        {
          id: 'd',
          label: 'Strictly on director remuneration and related-party board contracts.',
          isCorrect: false,
          citation: 'Sec. 47(2)',
          feedback: 'Those matters do not ordinarily trigger preference shareholder voting rights.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 47(2)', 'Sec 48'],
  ledgerMutations: 'none',
};
