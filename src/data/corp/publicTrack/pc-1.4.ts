import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_4_MODULE: PublicSectionModule = {
  id: 'pc-1.4',
  chapter: 'II',
  section: 'Sec 4(1)(a)',
  title: 'MOA Name Convention ("Limited" Suffix)',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['pub-sec4-1-a'],
  scenario: {
    briefing:
      'Review Vindhya Tech Limited’s Memorandum of Association (MOA) name clause for compliance with Sec. 4(1)(a) and check ongoing name-reservation / alteration rules.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.4-cm-d1',
        prompt: 'How must Vindhya’s MOA name clause be drafted under Sec. 4(1)(a)?',
        caseContext: 'Public-company MOA name suffix rule',
        requiredCitations: ['Sec. 4(1)(a)'],
        hasVerify: true,
        verifyNote: 'Sec 4(1)(a) — public limited company name must end with "Limited".',
        options: [
          {
            id: 'a',
            label: 'End with "Private Limited" because it owns one private subsidiary.',
            isCorrect: false,
            citation: 'Sec. 4(1)(a)',
            feedback: '"Private Limited" is strictly for private companies; public companies use "Limited".',
          },
          {
            id: 'b',
            label: 'End with "Limited" u/s 4(1)(a); "Private Limited" is private.',
            isCorrect: true,
            citation: 'Sec. 4(1)(a)',
            feedback:
              'Correct. Sec. 4(1)(a) mandates that a public limited company’s name end with the word "Limited".',
          },
          {
            id: 'c',
            label: 'Omit any corporate suffix entirely once shares list on a recognised exchange.',
            isCorrect: false,
            citation: 'Sec. 4(1)(a)',
            feedback: 'Listing does not exempt a company from the "Limited" suffix mandate.',
          },
          {
            id: 'd',
            label: 'Use "LLP" as the suffix whenever a public company holds a private subsidiary.',
            isCorrect: false,
            citation: 'Sec. 4(1)(a)',
            feedback: '"LLP" is restricted to limited liability partnerships under the LLP Act.',
          },
        ],
      },
      {
        id: 'pc-1.4-cm-d2',
        prompt: 'What other MOA name requirements apply alongside the suffix rule?',
        caseContext: 'Name similarity check & voluntary alteration',
        requiredCitations: ['Sec. 4(2)', 'INC-24'],
        hasVerify: true,
        verifyNote: 'Rule 8A/8B name similarity check & Form INC-24 CG approval for name change.',
        options: [
          {
            id: 'a',
            label: 'Any name is allowed as long as it ends in "Limited".',
            isCorrect: false,
            citation: 'Sec. 4(2)',
            feedback: 'Names must not be identical or too nearly resemble existing companies or LLPs.',
          },
          {
            id: 'b',
            label: 'Not identical/similar to existing co/LLP; INC-24 CG change.',
            isCorrect: true,
            citation: 'Sec. 4(1)–(2) · INC-24',
            feedback:
              'Correct. The name cannot be identical or too nearly resembling an existing company or LLP, must end with "Limited", and voluntary name changes require CG approval via Form INC-24.',
          },
          {
            id: 'c',
            label: 'Name checks apply strictly to foreign companies under Sec. 379.',
            isCorrect: false,
            citation: 'Sec. 4(2)',
            feedback: 'Indian companies must pass Sec. 4(2) and Rule 8A/8B similarity checks.',
          },
          {
            id: 'd',
            label: 'Board alone can change names without any CG approval or INC-24.',
            isCorrect: false,
            citation: 'Sec. 13(2) / INC-24',
            feedback: 'Voluntary name changes require SR plus CG approval via Form INC-24.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'MOA Name Clause Draft and Checklist',
      content:
        'Draft Clause I (Name Clause): "The name of the Company is Vindhya Tech Limited." Verified: (1) Ends with "Limited" under Sec. 4(1)(a) (not "Private Limited"); (2) Screened against existing company/LLP registry and Rule 8A/8B; (3) Name reservation filed via SPICe+ Part A; (4) Future voluntary name change requires SR + CG approval in Form INC-24.',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.4-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "MOA Name Clause Draft and Checklist". Does it apply the correct convention?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 4(1)(a)'],
        hasVerify: true,
        verifyNote: 'Confirm "Limited" suffix u/s 4(1)(a).',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject draft; listed companies must use "Pvt Ltd" suffix.',
            isCorrect: false,
            citation: 'Sec. 4(1)(a)',
            feedback: '"Pvt Ltd" applies only to private companies, never listed public companies.',
          },
          {
            id: 'b',
            label: 'Confirm: name ends with "Limited" per Sec. 4(1)(a) rules.',
            isCorrect: true,
            citation: 'Sec. 4(1)(a)',
            feedback:
              'Correct. The CM properly applied Sec. 4(1)(a) and used the mandatory "Limited" suffix.',
          },
          {
            id: 'c',
            label: 'Defer approval until all 1,450 members change personal surnames to match.',
            isCorrect: false,
            citation: 'Sec. 4(1)(a)',
            feedback: 'Member surnames have no bearing on the statutory name convention.',
          },
          {
            id: 'd',
            label: 'Instruct CM to drop "Limited" because the word already appears in Alpha Tech’s name.',
            isCorrect: false,
            citation: 'Sec. 4(1)(a)',
            feedback: 'Each company’s MOA must independently satisfy Sec. 4(1)(a).',
          },
        ],
      },
      {
        id: 'pc-1.4-bm-d2',
        prompt: 'What Board action approves the name clause for filing?',
        caseContext: 'SPICe+ Part A & Rule 8A/8B approval',
        requiredCitations: ['Sec. 4(1)(a)', 'SPICe+ Part A'],
        hasVerify: true,
        verifyNote: 'Rule 8A/8B CG approval where applicable; SPICe+ Part A reservation.',
        options: [
          {
            id: 'a',
            label: 'Start issuing public equity shares before reserving any name.',
            isCorrect: false,
            citation: 'Sec. 4',
            feedback: 'Name reservation and incorporation must precede share issuance.',
          },
          {
            id: 'b',
            label: 'Approve name, check Rule 8A/8B, file SPICe+ Part A now.',
            isCorrect: true,
            citation: 'Sec. 4(1)(a) · SPICe+ Part A',
            feedback:
              'Correct. Board approves the name clause for incorporation, checks CG approval requirements under Rule 8A/8B if applicable, and CM files SPICe+ Part A for name reservation.',
          },
          {
            id: 'c',
            label: 'Skip SPICe+ Part A completely and publish a local newspaper advert instead.',
            isCorrect: false,
            citation: 'Rule 8 / SPICe+',
            feedback: 'Newspaper adverts do not replace MCA name reservation.',
          },
          {
            id: 'd',
            label: 'File Form FC-1 with the Registrar because Vindhya Tech is a listed Indian entity.',
            isCorrect: false,
            citation: 'Sec. 380',
            feedback: 'Form FC-1 applies solely to foreign companies incorporated outside India.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.4-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Which MOA name suffix is legally valid for Vindhya Tech Limited?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 4(1)(a)'],
      hasVerify: true,
      verifyNote: 'Sec 4(1)(a) — "Limited" suffix mandate.',
      options: [
        {
          id: 'a',
          label: '"Private Limited" suffix until member count hits 7.',
          isCorrect: false,
          citation: 'Sec. 4(1)(a)',
          feedback: 'A public company must use "Limited", never "Private Limited".',
        },
        {
          id: 'b',
          label: '"Limited" suffix mandatory under Sec. 4(1)(a) rules.',
          isCorrect: true,
          citation: 'Sec. 4(1)(a)',
          feedback: 'Correct. Sec. 4(1)(a) requires the suffix "Limited" for public companies.',
        },
        {
          id: 'c',
          label: 'Optional suffix left to promoter choice in the Articles.',
          isCorrect: false,
          citation: 'Sec. 4(1)(a)',
          feedback: 'The "Limited" suffix is mandatory, not optional.',
        },
        {
          id: 'd',
          label: '"OPC Private Limited" since one holding co owns all shares.',
          isCorrect: false,
          citation: 'Sec. 2(62)',
          feedback: 'OPC applies only to single-person private companies.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 4(1)(a)'],
  ledgerMutations: 'none',
};
