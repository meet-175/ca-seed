import { VINDHYA_ANCHOR_FACTS, type PublicSectionModule } from './types';

export const PC_1_5_MODULE: PublicSectionModule = {
  id: 'pc-1.5',
  chapter: 'I',
  section: 'Sec 2(68)',
  title: 'Private-Company Restrictions Removal (AOA)',
  effectiveFrom: '2013-09-12',
  lawRefIds: ['pub-sec2-68'],
  scenario: {
    briefing:
      'External counsel sent an AOA draft for Vindhya Tech Limited that accidentally carried over all three Sec. 2(68) private-company restrictions. Clean up the Articles and approve the revised draft.',
    vindhyaFacts: VINDHYA_ANCHOR_FACTS,
  },
  cmPath: {
    decisions: [
      {
        id: 'pc-1.5-cm-d1',
        prompt:
          'External counsel’s AOA draft for Vindhya (a public company) contains private-company restrictions. What must the CM do?',
        caseContext: 'AOA drafting review — public vs private status',
        requiredCitations: ['Sec. 2(68)'],
        hasVerify: true,
        verifyNote: 'Sec 2(68) — private-company restrictions must be omitted for public companies.',
        options: [
          {
            id: 'a',
            label: 'Retain all three private restrictions inside Vindhya’s AOA.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'Public companies cannot retain Sec. 2(68) private-company restrictions.',
          },
          {
            id: 'b',
            label: 'Remove all Sec. 2(68) clauses; allow free transfer & public offer.',
            isCorrect: true,
            citation: 'Sec. 2(68)',
            feedback:
              'Correct. All Sec. 2(68) private-company restrictions must be removed so shares are freely transferable, there is no member cap, and public invitations are permitted.',
          },
          {
            id: 'c',
            label: 'Retain only the 200-member cap until paid-up capital crosses ₹10 Cr.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'The 200-member cap is incompatible with public-company status regardless of capital.',
          },
          {
            id: 'd',
            label: 'File the erroneous draft unchanged and wait for SEBI to edit it after listing.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'Defective Articles must be corrected before filing with the Registrar.',
          },
        ],
      },
      {
        id: 'pc-1.5-cm-d2',
        prompt: 'What are the three Sec. 2(68) restrictions that must be removed?',
        caseContext: 'Checklist of private-company AOA clauses',
        requiredCitations: ['Sec. 2(68)(i)–(iii)'],
        hasVerify: true,
        verifyNote: 'Sec 2(68) — transfer restriction, 200-member cap, public invitation ban.',
        options: [
          {
            id: 'a',
            label: 'Board size limit, statutory audit clause, and registered office.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'Those are general governance clauses, not the three Sec. 2(68) restrictions.',
          },
          {
            id: 'b',
            label: 'Transfer restriction, 200-member cap & public offer ban.',
            isCorrect: true,
            citation: 'Sec. 2(68)(i)–(iii)',
            feedback:
              'Correct. The three Sec. 2(68) restrictions are: (i) restriction on right to transfer shares, (ii) limit on members to 200, and (iii) prohibition on inviting the public to subscribe to securities.',
          },
          {
            id: 'c',
            label: 'Dividend limit, debt cap, and foreign director voting ban.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'None of those are the statutory Sec. 2(68) defining restrictions.',
          },
          {
            id: 'd',
            label: 'Annual return waiver, board quorum cut, and proxy ban rule.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'Those are unrelated procedural provisions, not Sec. 2(68) clauses.',
          },
        ],
      },
    ],
    handoffArtifact: {
      type: 'draftResolution',
      title: 'Revised AOA — Private-Company Restrictions Removed',
      content:
        'Clean AOA markup prepared for Vindhya Tech Limited. Deleted all three Sec. 2(68) clauses: (1) Restriction on share transfer (replaced with free transferability u/s 58(2)); (2) 200-member ceiling; (3) Prohibition on public invitation to subscribe to securities. Ready for Board approval and filing via INC-34 / SPICe+ Part B (SR required if altered post-incorporation).',
    },
  },
  bmPath: {
    decisions: [
      {
        id: 'pc-1.5-bm-d1',
        prompt:
          'Handoff Check — Review the CM’s "Revised AOA — Private-Company Restrictions Removed". Were all three restrictions removed?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 2(68)'],
        hasVerify: true,
        verifyNote: 'Confirm transfer, 200-cap, and public-invitation clauses removed.',
        isHandoffCheck: true,
        options: [
          {
            id: 'a',
            label: 'Reject markup; keep the 200-member cap for tighter control.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'A 200-member cap is prohibited in a public company’s AOA.',
          },
          {
            id: 'b',
            label: 'Confirm: all 3 Sec. 2(68) clauses removed; public AOA OK.',
            isCorrect: true,
            citation: 'Sec. 2(68)',
            feedback:
              'Correct. All three Sec. 2(68) restrictions have been removed, reflecting freely transferable shares, unlimited members (subject to authorised capital), and public invitation rights.',
          },
          {
            id: 'c',
            label: 'Restore the ban on inviting the public until the company reaches year 5.',
            isCorrect: false,
            citation: 'Sec. 2(68)',
            feedback: 'Public companies cannot retain a Sec. 2(68)(iii) public-invitation ban.',
          },
          {
            id: 'd',
            label: 'Leave share-transfer veto rights untouched inside a confidential promoter schedule.',
            isCorrect: false,
            citation: 'Sec. 58(2)',
            feedback: 'Public company shares must remain freely transferable.',
          },
        ],
      },
      {
        id: 'pc-1.5-bm-d2',
        prompt: 'What Board action approves the revised AOA?',
        caseContext: 'INC-34 / SPICe+ Part B & SR rule',
        requiredCitations: ['Sec. 14', 'INC-34', 'SPICe+ Part B'],
        hasVerify: true,
        verifyNote: 'File via INC-34 / SPICe+ Part B; post-incorporation alteration requires SR.',
        options: [
          {
            id: 'a',
            label: 'Publish the AOA privately without filing any form with ROC.',
            isCorrect: false,
            citation: 'Sec. 14 / INC-34',
            feedback: 'The revised AOA must be filed with the Registrar via INC-34 / SPICe+ Part B.',
          },
          {
            id: 'b',
            label: 'Approve AOA, file INC-34 / SPICe+ B; SR if post-incorp.',
            isCorrect: true,
            citation: 'Sec. 14 · INC-34 · SPICe+ Part B',
            feedback:
              'Correct. Board approves the revised AOA for filing via INC-34 (or SPICe+ Part B); any alteration of AOA after incorporation requires a Special Resolution.',
          },
          {
            id: 'c',
            label: 'File only an unsigned Word draft on the stock exchange portal and skip ROC.',
            isCorrect: false,
            citation: 'INC-34',
            feedback: 'MCA filing via INC-34 / SPICe+ Part B is mandatory.',
          },
          {
            id: 'd',
            label: 'Pass an Ordinary Resolution only for all future post-incorporation AOA alterations.',
            isCorrect: false,
            citation: 'Sec. 14(1)',
            feedback: 'Altering AOA after incorporation requires a Special Resolution, not an Ordinary Resolution.',
          },
        ],
      },
    ],
    standaloneDecision: {
      id: 'pc-1.5-bm-standalone-d1',
      prompt:
        'Standalone Board Review — Which restriction set must NOT appear in Vindhya’s public-company AOA?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 2(68)'],
      hasVerify: true,
      verifyNote: 'Sec 2(68) — private-company restrictions.',
      options: [
        {
          id: 'a',
          label: 'Notice of AGM rules and statutory auditor rotation clauses.',
          isCorrect: false,
          citation: 'Sec. 101 / Sec. 139',
          feedback: 'Those belong in public-company governance, not Sec. 2(68) private bans.',
        },
        {
          id: 'b',
          label: 'Sec. 2(68) transfer bar, 200-cap & public-offer ban.',
          isCorrect: true,
          citation: 'Sec. 2(68)',
          feedback:
            'Correct. A public company’s AOA must omit all three Sec. 2(68) private-company restrictions.',
        },
        {
          id: 'c',
          label: 'Board quorum rules and director conflict disclosures.',
          isCorrect: false,
          citation: 'Sec. 174 / Sec. 184',
          feedback: 'Board quorum and disclosure rules apply to public companies.',
        },
        {
          id: 'd',
          label: 'Dividend procedures and reserve capitalisation clauses.',
          isCorrect: false,
          citation: 'Sec. 123 / Sec. 63',
          feedback: 'Standard capital/dividend rules are fully permissible in public AOAs.',
        },
      ],
    },
  },
  verifyFlags: ['Sec 2(68)'],
  ledgerMutations: 'none',
};
