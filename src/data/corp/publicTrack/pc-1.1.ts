import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_1_MODULE: PublicSectionModule = {
  id: 'pc-1.1',
  chapter: 'I',
  section: 'Sec 2(71)',
  title: 'Public Company Definition & Deemed Public Subsidiary',
  effectiveFrom: '2013-09-12',
  lawRefIds: ['pub-sec2-71', 'pub-sec2-71-proviso'],
  scenario: {
    briefing:
      'Vindhya Tech Limited (a listed public company) holds 100% of Alpha Tech Pvt Ltd (3 directors, 2 members, private-company Articles). Assess Alpha Tech’s statutory classification and Board-level remediation.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.1-cm-d1',
        prompt:
          'Vindhya is a listed public company. Does its subsidiary Alpha Tech Pvt Ltd (100% held, 3 directors, 2 members) qualify as a public company?',
        caseContext: 'Subsidiary classification under Sec. 2(71) proviso',
        requiredCitations: ['Sec. 2(71)', 'Proviso to Sec. 2(71)'],
        hasVerify: true,
        verifyNote: 'Proviso to Sec 2(71) — deemed public status for private subsidiary of a public company.',
        options: [
          {
            id: 'a',
            label: 'No, private Articles alone permanently shield Alpha Tech from public law.',
            isCorrect: false,
            citation: 'Proviso to Sec. 2(71)',
            feedback: 'Article wording cannot override statutory deemed-public status under the proviso.',
          },
          {
            id: 'b',
            label: 'Yes, deemed public u/s 2(71) proviso even if private Articles stay.',
            isCorrect: true,
            citation: 'Proviso to Sec. 2(71)',
            feedback:
              'Correct. Under the proviso to Sec. 2(71), a private company that is a subsidiary of a public company is deemed to be a public company for the purposes of this Act, even where it continues to be a private company in its Articles.',
          },
          {
            id: 'c',
            label: 'Only if Alpha Tech itself lists equity shares on a recognised stock exchange.',
            isCorrect: false,
            citation: 'Sec. 2(71)',
            feedback: 'Listing is not required; being a subsidiary of a public company triggers deemed-public status.',
          },
          {
            id: 'd',
            label: 'No, wholly-owned private subsidiaries stay wholly exempt from deemed public status.',
            isCorrect: false,
            citation: 'Proviso to Sec. 2(71)',
            feedback: '100% ownership by a public company directly invokes the proviso to Sec. 2(71).',
          },
        ],
      },
      {
        id: 'pc-1.1-cm-d2',
        prompt: 'What does the deemed-public status require of Alpha Tech?',
        caseContext: 'Gap analysis and corrective action memo',
        requiredCitations: ['Sec. 2(71)', 'Sec. 149(3)'],
        hasVerify: true,
        verifyNote: 'Deemed public compliance scope — min. 3 directors, 7 members, resident director u/s 149(3).',
        options: [
          {
            id: 'a',
            label: 'Only adding the word "Limited" to stationery without board or member fixes.',
            isCorrect: false,
            citation: 'Proviso to Sec. 2(71)',
            feedback: 'Deemed-public status requires substantive public-company compliance, not just stationery edits.',
          },
          {
            id: 'b',
            label: 'Min 3 directors, 7 members & resident director u/s 149(3) gap fix.',
            isCorrect: true,
            citation: 'Sec. 2(71) & Sec. 149(3)',
            feedback:
              'Correct. Alpha Tech must meet public-company provisions — minimum 3 directors, minimum 7 members, resident director under Sec. 149(3), and full public-company compliance; CM must document the gap analysis and corrective plan.',
          },
          {
            id: 'c',
            label: 'Zero changes needed because it only has 2 members holding private share blocks.',
            isCorrect: false,
            citation: 'Sec. 3(1)(a) / Sec. 2(71)',
            feedback: 'Having only 2 members is itself a compliance gap once deemed public.',
          },
          {
            id: 'd',
            label: 'Immediate compulsory winding up unless converted inside 7 working days of incorporation.',
            isCorrect: false,
            citation: 'Proviso to Sec. 2(71)',
            feedback: 'Deemed-public status requires compliance remediation, not compulsory winding up.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Deemed-Public Subsidiary Assessment — Alpha Tech Pvt Ltd',
      content:
        'Alpha Tech Pvt Ltd (100% subsidiary of listed Vindhya Tech Limited) is a deemed public company under the proviso to Sec. 2(71) despite retaining private-company Articles. Gap analysis: (1) Directors: 3 (meets Sec. 149(1)(a)); (2) Members: 2 (5 below public threshold — remediation flagged); (3) Resident Director: None appointed (Sec. 149(3) breach — appoint immediately). Recommend Board resolution + DIR-12 (30 days) + PAS-3 for member allotment.',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.1-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "Deemed-Public Subsidiary Assessment — Alpha Tech Pvt Ltd". Is Alpha Tech correctly identified as deemed public?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Proviso to Sec. 2(71)'],
        hasVerify: true,
        verifyNote: 'Proviso to Sec 2(71) — verify CM flagged member-count and resident-director gaps.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject memo; private Articles exempt Alpha Tech from deemed-public rules.',
            isCorrect: false,
            citation: 'Proviso to Sec. 2(71)',
            feedback: 'Incorrect. The proviso applies even where the subsidiary retains private Articles.',
          },
          {
            id: 'b',
            label: 'Defer review until Alpha Tech lists debt securities on an Indian exchange.',
            isCorrect: false,
            citation: 'Sec. 2(71)',
            feedback: 'Listing is irrelevant to deemed-public status under the proviso to Sec. 2(71).',
          },
          {
            id: 'c',
            label: 'Confirm: Sec. 2(71) proviso applies; CM flagged member & RD gaps.',
            isCorrect: true,
            citation: 'Proviso to Sec. 2(71)',
            feedback:
              'Correct. The CM correctly applied the proviso to Sec. 2(71), classified Alpha Tech as deemed public, and flagged both the member-count and resident-director gaps.',
          },
          {
            id: 'd',
            label: 'Confirm deemed public only for tax filings while retaining private Companies Act rules.',
            isCorrect: false,
            citation: 'Proviso to Sec. 2(71)',
            feedback: 'Deemed-public status applies for the purposes of the Companies Act, 2013.',
          },
        ],
      },
      {
        id: 'pc-1.1-bm-d2',
        prompt: 'What Board action follows for Alpha Tech Pvt Ltd?',
        caseContext: 'Board resolution & ROC filing direction',
        requiredCitations: ['Sec. 149(3)', 'DIR-12', 'PAS-3'],
        hasVerify: true,
        verifyNote: 'DIR-12 within 30 days for resident director; PAS-3 for share allotment.',
        options: [
          {
            id: 'a',
            label: 'Note the memo orally without passing any resolution or filing forms.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'Formal Board approval and ROC filings (DIR-12 / PAS-3) are mandatory.',
          },
          {
            id: 'b',
            label: 'Induct members, appoint RD (149(3)), file DIR-12 (30d) & PAS-3.',
            isCorrect: true,
            citation: 'Sec. 149(3) · DIR-12 · PAS-3',
            feedback:
              'Correct. Board resolves to induct additional members (target 7) and appoint a resident director under Sec. 149(3), with DIR-12 filed within 30 days and PAS-3 for the share allotment.',
          },
          {
            id: 'c',
            label: 'Appoint a foreign non-resident advisor only and skip DIR-12 filing on MCA.',
            isCorrect: false,
            citation: 'Sec. 149(3)',
            feedback: 'Sec. 149(3) requires a resident director staying ≥182 days in India, plus DIR-12.',
          },
          {
            id: 'd',
            label: 'Dissolve Alpha Tech voluntarily so Vindhya avoids public-company subsidiary rules.',
            isCorrect: false,
            citation: 'Proviso to Sec. 2(71)',
            feedback: 'Routine compliance gaps call for remediation, not voluntary dissolution.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.1-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Alpha Tech Pvt Ltd is 100% owned by listed Vindhya Tech Limited. How should the Board classify it?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Proviso to Sec. 2(71)'],
      hasVerify: true,
      verifyNote: 'Proviso to Sec 2(71) — deemed public status for private subsidiary of a public company.',
      options: [
        {
          id: 'a',
          label: 'Private company exempt permanently because its Articles remain private.',
          isCorrect: false,
          citation: 'Proviso to Sec. 2(71)',
          feedback: 'The proviso overrides private Articles for Companies Act compliance.',
        },
        {
          id: 'b',
          label: 'Deemed public u/s 2(71) proviso; direct member & RD gap fixes.',
          isCorrect: true,
          citation: 'Proviso to Sec. 2(71)',
          feedback:
            'Correct. As a subsidiary of a public company, Alpha Tech is deemed public under the proviso to Sec. 2(71), requiring member-count and resident-director remediation.',
        },
        {
          id: 'c',
          label: 'Associates-only classification triggering no subsidiary rules whatsoever.',
          isCorrect: false,
          citation: 'Sec. 2(6) / Sec. 2(87)',
          feedback: '100% ownership makes it a wholly-owned subsidiary, not merely an associate.',
        },
        {
          id: 'd',
          label: 'Foreign-company branch governed exclusively by Chapter XXII compliance mandates.',
          isCorrect: false,
          citation: 'Sec. 379',
          feedback: 'Alpha Tech is incorporated in India, not outside India.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 2(71)', 'Proviso to Sec 2(71)'],
  ledgerMutations: 'none',
};
