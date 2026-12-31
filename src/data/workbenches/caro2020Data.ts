import { ClauseCase } from '../../types/clauseChecker';

export const caro2020Data: ClauseCase[] = [
  {
    id: 'caro-1',
    level: 'BOTH',
    title: 'Fixed Assets Verification',
    context: 'Audit of Zenith Manufacturing Ltd. for FY 2025-26.',
    snippets: [
      {
        id: 's1',
        text: 'The company has not conducted physical verification of its PPE during the year.',
      },
      {
        id: 's2',
        text: 'Management states it is too expensive and time-consuming to verify all machinery.',
      },
    ],
    verdictQuestion:
      'Based on the evidence, is this reportable under CARO 2020?',
    verdictOptions: [
      { id: 'v1', text: 'Reportable' },
      { id: 'v2', text: 'Not Reportable' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Select the exact CARO 2020 clause.',
    citationOptions: [
      { id: 'c1', text: 'Clause 3(i)(a)' },
      { id: 'c2', text: 'Clause 3(i)(b)' },
      { id: 'c3', text: 'Clause 3(i)(d)' },
    ],
    correctCitationId: 'c2',
    consequenceQuestion: "What is the auditor's required action?",
    consequenceOptions: [
      { id: 'a1', text: 'Issue a qualified opinion immediately.' },
      {
        id: 'a2',
        text: 'Report whether physical verification was conducted at reasonable intervals and note the lapse in CARO.',
      },
      { id: 'a3', text: 'Ignore it as it is a management decision.' },
    ],
    correctConsequenceId: 'a2',
    trapAlert:
      'Clause 3(i)(a) covers maintaining proper PPE records; Clause 3(i)(b) covers physical verification; Clause 3(i)(d) covers revaluation.',
    statutoryBasis:
      'CARO 2020 Clause 3(i)(b) requires reporting whether PPE has been physically verified by management at reasonable intervals and whether material discrepancies were dealt with.',
  },
  {
    id: 'caro-2',
    level: 'BOTH',
    title: 'Loans to Employees',
    context: 'Audit of Apex Tech Solutions Ltd.',
    snippets: [
      {
        id: 's1',
        text: 'The company granted a housing loan of ₹5 Lakhs to a non-KMP employee at 8% interest as per HR policy.',
      },
      {
        id: 's2',
        text: 'The loan is within Section 186 limits and repayments are regular.',
      },
    ],
    verdictQuestion: 'Is this reportable under CARO 2020 Clause 3(iii)?',
    verdictOptions: [
      { id: 'v1', text: 'Reportable' },
      { id: 'v2', text: 'Not Reportable' },
    ],
    correctVerdictId: 'v2',
    citationQuestion: 'Why is it not reportable under Clause 3(iii)?',
    citationOptions: [
      {
        id: 'c1',
        text: 'Routine employee loans (non-KMP/non-related party) in ordinary course are outside Clause 3(iii) reporting.',
      },
      { id: 'c2', text: 'All loans below ₹10 Lakhs are exempt from CARO.' },
      { id: 'c3', text: 'The interest rate is above 5%.' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What should you do?',
    consequenceOptions: [
      { id: 'a1', text: 'No adverse comment required in CARO.' },
      { id: 'a2', text: 'Report it as a related party transaction.' },
      { id: 'a3', text: 'Report it under Clause 3(iii).' },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'CARO 3(iii) covers loans/advances in the nature of loans to companies, firms, LLPs, or other parties—routine staff advances/loans under company HR policy are excluded per ICAI Guidance Note.',
    statutoryBasis:
      'CARO 2020 Clause 3(iii) read with ICAI Guidance Note on CARO 2020.',
  },
  {
    id: 'caro-3',
    level: 'BOTH',
    title: 'Statutory Dues',
    context: 'Audit of Global Logistics Ltd.',
    snippets: [
      {
        id: 's1',
        text: 'The company has undisputed TDS payable of ₹12 Lakhs outstanding for more than 6 months.',
      },
      {
        id: 's2',
        text: "The finance manager claims they are waiting for a tax consultant's approval.",
      },
    ],
    verdictQuestion: 'Is this reportable?',
    verdictOptions: [
      { id: 'v1', text: 'Reportable' },
      { id: 'v2', text: 'Not Reportable' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Select the relevant CARO clause.',
    citationOptions: [
      { id: 'c1', text: 'Clause 3(vii)(a)' },
      { id: 'c2', text: 'Clause 3(vii)(b)' },
      { id: 'c3', text: 'Clause 3(viii)' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What action must be taken?',
    consequenceOptions: [
      {
        id: 'a1',
        text: "Report the amount and the fact that it's outstanding > 6 months.",
      },
      { id: 'a2', text: 'Adjust the amount in the financial statements.' },
      {
        id: 'a3',
        text: 'Ask the CFO to sign a representation letter and ignore it.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Clause 3(vii)(a) is for undisputed statutory dues. Clause 3(vii)(b) is for disputed statutory dues.',
    statutoryBasis:
      'CARO 2020 Clause 3(vii)(a) requires reporting on undisputed statutory dues outstanding for more than six months from the date they became payable.',
  },
  {
    id: 'caro-4',
    level: 'BOTH',
    title: 'Cash Losses',
    context: 'Audit of Vintage Textiles Ltd.',
    snippets: [
      {
        id: 's1',
        text: 'After adding back depreciation and non-cash provisions, the company incurred a cash loss of ₹2.5 Crore in the current FY.',
      },
      {
        id: 's2',
        text: 'It had a cash profit of ₹1 Crore in the immediately preceding FY.',
      },
    ],
    verdictQuestion: 'Is this reportable under CARO 2020?',
    verdictOptions: [
      { id: 'v1', text: 'Reportable' },
      { id: 'v2', text: 'Not Reportable' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Select the relevant CARO clause.',
    citationOptions: [
      { id: 'c1', text: 'Clause 3(xvii)' },
      { id: 'c2', text: 'Clause 3(xviii)' },
      { id: 'c3', text: 'Clause 3(xix)' },
    ],
    correctCitationId: 'c1',
    consequenceQuestion: 'What is the reporting requirement?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Report that the company incurred cash losses of ₹2.5 Crore in the current FY and Nil in the preceding FY.',
      },
      {
        id: 'a2',
        text: 'Not reportable unless cash losses occurred in both consecutive years.',
      },
      {
        id: 'a3',
        text: 'Report the accounting net loss without adjusting depreciation.',
      },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Cash Losses is Clause 3(xvii)—not 3(xviii) [Auditor Resignation] or 3(xix) [Material Uncertainty on Liabilities]. Even if cash loss occurred in only one of the two years, report year-wise.',
    statutoryBasis:
      'CARO 2020 Clause 3(xvii) requires reporting whether the company incurred cash losses in the financial year and in the immediately preceding financial year, stating the amount.',
  },
  {
    id: 'caro-5',
    level: 'BOTH',
    title: 'Default in Loans',
    context: 'Audit of Skyline Infra Ltd.',
    snippets: [
      {
        id: 's1',
        text: 'The company defaulted in repayment of a term loan of ₹50 Lakhs from Deccan Commercial Bank.',
      },
      {
        id: 's2',
        text: 'The default period is 45 days as of the balance sheet date.',
      },
    ],
    verdictQuestion: 'Is this reportable?',
    verdictOptions: [
      { id: 'v1', text: 'Reportable' },
      { id: 'v2', text: 'Not Reportable' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Select the exact clause.',
    citationOptions: [
      { id: 'c1', text: 'Clause 3(iii)' },
      { id: 'c2', text: 'Clause 3(ix)(a)' },
      { id: 'c3', text: 'Clause 3(vii)' },
    ],
    correctCitationId: 'c2',
    consequenceQuestion: 'What details must be reported?',
    consequenceOptions: [
      {
        id: 'a1',
        text: 'Nature of borrowing, lender name, amount not paid on due date, and period of delay in the prescribed format.',
      },
      { id: 'a2', text: 'Only the aggregate amount of default.' },
      { id: 'a3', text: 'The name of the bank branch manager.' },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      'Under CARO 2020, Clause 3(ix)(a) covers defaults in repayment of loans/borrowings or interest to any lender (banks, FIs, government, debenture holders); Clause 3(ix)(b) covers whether the company is a declared wilful defaulter.',
    statutoryBasis:
      'CARO 2020 Clause 3(ix)(a) requires lender-wise reporting of defaults in repayment of loans or other borrowings or in payment of interest thereon to any lender.',
  },
  {
    id: 'caro-6',
    level: 'BOTH',
    title: 'Title Deeds of Property',
    context: 'Audit of Greenfield Estates Ltd.',
    snippets: [
      {
        id: 's1',
        text: 'The company has immovable property worth ₹10 Crore.',
      },
      {
        id: 's2',
        text: 'The title deeds for a factory building worth ₹2 Crore are still in the name of the promoter.',
      },
    ],
    verdictQuestion: 'Is this reportable?',
    verdictOptions: [
      { id: 'v1', text: 'Reportable' },
      { id: 'v2', text: 'Not Reportable' },
    ],
    correctVerdictId: 'v1',
    citationQuestion: 'Select the exact clause.',
    citationOptions: [
      { id: 'c1', text: 'Clause 3(i)(a)' },
      { id: 'c2', text: 'Clause 3(i)(c)' },
      { id: 'c3', text: 'Clause 3(xiv)' },
    ],
    correctCitationId: 'c2',
    consequenceQuestion: 'What is the required action?',
    consequenceOptions: [
      {
        id: 'a1',
        text: "Report the details of the property in the prescribed format and state that title deeds are not held in the company's name.",
      },
      { id: 'a2', text: 'Force the promoter to transfer the deed immediately.' },
      { id: 'a3', text: 'Report it as a fraud under SA 240.' },
    ],
    correctConsequenceId: 'a1',
    trapAlert:
      "This is a classic CARO 2020 Clause 3(i)(c) finding. The auditor reports the property particulars, carrying value, holder's name/relationship, period held, and reason—not transfer the deed.",
    statutoryBasis:
      'CARO 2020 Clause 3(i)(c) requires reporting whether title deeds of all immovable properties (other than leased properties where the company is lessee) are held in the name of the company.',
  },
];
