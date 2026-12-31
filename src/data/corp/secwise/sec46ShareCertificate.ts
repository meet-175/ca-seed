import type { SecWiseModule } from './types';

export const SEC_46_MODULE: SecWiseModule = {
  id: 'sec-46',
  section: 'Sec 46',
  title: 'Certificate of Shares',
  chapter: 'IV',
  effectiveFrom: '2014-04-01',
  lawRefIds: ['sw-sec46'],
  entityContext: 'Aarav Technologies Private Limited · Issue of 5,000 equity shares to a new investor',
  cmPath: {
    briefing:
      'Aarav Technologies issued 5,000 shares to a new investor. Prepare the share certificate and confirm delivery timing.',
    decisions: [
      {
        id: 'sec-46-cm-d1',
        prompt: 'When must the share certificate be delivered after allotment?',
        caseContext: 'Statutory delivery timeline — allotment vs transfer',
        requiredCitations: ['Sec. 46(1)'],
        hasVerify: true,
        verifyNote: 'Sec 46(1) & Sec 56(4): 2 months (allotment) / 1 month (transfer).',
        options: [
          {
            id: 'a',
            label: 'Within 6 months from allotment and 3 months from receipt of share transfer deed.',
            isCorrect: false,
            citation: 'Sec. 46(1)',
            feedback: '6 months is incorrect; Sec. 46(1) / Sec. 56(4) mandates 2 months for allotment and 1 month for transfer.',
          },
          {
            id: 'b',
            label: 'Sec. 46(1): 2 months from allotment; 1 month from receipt of transfer.',
            isCorrect: true,
            citation: 'Sec. 46(1)',
            feedback:
              'Correct. Under Sec. 46(1) (read with Sec. 56(4)), certificates must be delivered within 2 months of allotment and within 1 month of receipt of transfer instrument.',
          },
          {
            id: 'c',
            label: 'Within 30 days for all allotments, transfers, bonus issues, and transmissions.',
            isCorrect: false,
            citation: 'Sec. 46(1)',
            feedback: 'A blanket 30-day deadline does not match the 2-month allotment and 1-month transfer rules.',
          },
          {
            id: 'd',
            label: 'No statutory deadline exists once shares are credited in the member register.',
            isCorrect: false,
            citation: 'Sec. 46(1)',
            feedback: 'Statutory delivery timelines are mandatory regardless of Register of Members updates.',
          },
        ],
      },
      {
        id: 'sec-46-cm-d2',
        prompt: 'Can a share certificate be issued without a common seal?',
        caseContext: 'Execution & signing rules under Sec. 46(1) proviso + Sec. 22',
        requiredCitations: ['Sec. 46(1) proviso', 'Sec. 22'],
        hasVerify: true,
        verifyNote: 'Common seal optional since 2015 amendment; verify Sec. 22 execution rule.',
        options: [
          {
            id: 'a',
            label: 'No, every company must permanently maintain and affix a physical common seal.',
            isCorrect: false,
            citation: 'Sec. 46(1) / Sec. 22',
            feedback: 'Since the 2015 Amendment Act, a common seal is optional for companies.',
          },
          {
            id: 'b',
            label: 'Yes: 2 directors or 1 director + CS sign; seal only if company has one.',
            isCorrect: true,
            citation: 'Sec. 46(1) proviso · Sec. 22',
            feedback:
              'Correct. Under Sec. 46(1) proviso read with Sec. 22, sign by 2 directors or 1 director and CS; affix the common seal if the company has one, otherwise sign without it.',
          },
          {
            id: 'c',
            label: 'Yes, a single executive director may sign alone even when a seal is adopted.',
            isCorrect: false,
            citation: 'Sec. 46(1) proviso',
            feedback: 'Two directors (or one director plus CS) must sign; one director alone is insufficient.',
          },
          {
            id: 'd',
            label: 'No, an external statutory auditor must countersign each share certificate first.',
            isCorrect: false,
            citation: 'Sec. 46(1)',
            feedback: 'Auditors do not sign share certificates; execution rests with directors and CS.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Share Certificate Preparation Checklist — Sec 46',
      content:
        'Allotment of 5,000 equity shares: Deliver certificate within 2 months of allotment (transfers: 1 month from receipt of transfer instrument). Execute by 2 directors or 1 director + CS; affix common seal only if Aarav maintains one (Sec. 46(1) proviso + Sec. 22). Maintain Form SH-1 and Register of Renewed/Duplicate Certificates (SH-2).',
    },
  },
  bmPath: {
    briefing:
      "Review the CM's share certificate preparation; approve board resolution authorising the issuance.",
    decisions: [
      {
        id: 'sec-46-bm-d1',
        prompt:
          "Handoff Check — Review the CM's Share Certificate Preparation Checklist. Is the 2-month / 1-month rule accurate?",
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 46(1)'],
        hasVerify: true,
        verifyNote: 'Confirm 2 months (allotment) / 1 month (transfer) & signing rule.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject note; certificates for allotments have a 15-day statutory deadline.',
            isCorrect: false,
            citation: 'Sec. 46(1)',
            feedback: '15 days is incorrect; allotments carry a 2-month delivery window.',
          },
          {
            id: 'b',
            label: 'Accept CM finding (2m allotment / 1m transfer) & approve issue BR.',
            isCorrect: true,
            citation: 'Sec. 46(1)',
            feedback:
              'Correct. The CM accurately applied the 2-month allotment and 1-month transfer delivery timelines; the Board may approve the issuance resolution.',
          },
          {
            id: 'c',
            label: 'Defer approval until the Registrar inspects each printed share certificate.',
            isCorrect: false,
            citation: 'Sec. 46(1)',
            feedback: 'Prior ROC inspection is not required before issuing share certificates.',
          },
          {
            id: 'd',
            label: 'Reject note; waive certificate delivery completely for private investors.',
            isCorrect: false,
            citation: 'Sec. 46(1)',
            feedback: 'Private-company investors holding physical shares are entitled to certificates.',
          },
        ],
      },
      {
        id: 'sec-46-bm-d2',
        prompt: 'What is the penalty if a certificate is issued without complying with Sec. 46 or with a false statement?',
        caseContext: 'Liability & penal consequences under Sec. 46(4)',
        requiredCitations: ['Sec. 46(4)'],
        hasVerify: true,
        verifyNote: 'Sec 46(4) fine bands — verify current wording post-2020 amendments.',
        options: [
          {
            id: 'a',
            label: 'No fine applies unless the affected investor obtains an NCLT winding-up order.',
            isCorrect: false,
            citation: 'Sec. 46(4)',
            feedback: 'Statutory penalties apply automatically for non-compliant certificate issuance.',
          },
          {
            id: 'b',
            label: 'Sec. 46(4): co ₹10k–₹1L (+₹1k/d); officer ₹1k–₹5k/d continuing.',
            isCorrect: true,
            citation: 'Sec. 46(4)',
            feedback:
              'Correct. Verify exact current statutory penalty wording under Sec. 46(4)/(5): company fine ₹10,000 to ₹1 lakh plus ₹1,000/day continuing, and officers liable ₹1,000–₹5,000/day continuing (and Sec. 447 fraud liability if issued with intent to defraud).',
          },
          {
            id: 'c',
            label: 'A flat warning letter from ROC with zero monetary penalty on any officer.',
            isCorrect: false,
            citation: 'Sec. 46(4)',
            feedback: 'Both the company and defaulting officers face statutory fines.',
          },
          {
            id: 'd',
            label: 'Automatic cancellation of incorporation certificate with no grace remedy.',
            isCorrect: false,
            citation: 'Sec. 46(4)',
            feedback: 'Non-compliance triggers fines (and fraud provisions where intent exists), not automatic strike-off.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'sec-46-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Which delivery rule must the Board enforce for the 5,000 allotted shares?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 46(1)'],
      hasVerify: true,
      verifyNote: 'Sec 46(1): 2 months allotment / 1 month transfer.',
      options: [
        {
          id: 'a',
          label: 'Deliver share certificates within 6 months of passing the Board allotment.',
          isCorrect: false,
          citation: 'Sec. 46(1)',
          feedback: 'The statutory allotment delivery window is 2 months, not 6 months.',
        },
        {
          id: 'b',
          label: 'Sec. 46(1): 2 months from allotment; 1 month from transfer receipt.',
          isCorrect: true,
          citation: 'Sec. 46(1)',
          feedback: 'Correct. Enforce 2 months for allotments and 1 month for transfers.',
        },
        {
          id: 'c',
          label: 'Deliver certificates solely after the next annual general meeting concludes.',
          isCorrect: false,
          citation: 'Sec. 46(1)',
          feedback: 'Delivery cannot wait until the next AGM.',
        },
        {
          id: 'd',
          label: 'Deliver within 30 days for allotments and 90 days for all share transfers.',
          isCorrect: false,
          citation: 'Sec. 46(1)',
          feedback: 'Those timelines reverse and distort the statutory 2-month / 1-month rule.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 46(1)–(4)'],
  ledgerMutations: 'none',
};
