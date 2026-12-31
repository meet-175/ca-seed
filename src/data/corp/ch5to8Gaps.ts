import type { CompanyLedger, CorpRole, LedgerMutation } from '../../types/corp/companyLedger';

export interface Ch5to8DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface Ch5to8Decision {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  options: Ch5to8DecisionOption[];
}

export interface Ch5to8Scenario {
  id: string;
  code: 'CV1' | 'CV2' | 'CV3' | 'CV4' | 'CV5' | 'CV6';
  title: string;
  subtitle: string;
  briefing: string[];
  estimatedMinutes: number;
  lawRefIds: string[];
  mutationSummary: string;
  decisions: Ch5to8Decision[];
}

export const CH5TO8_SCENARIOS: Ch5to8Scenario[] = [
  {
    id: 'ch5to8-cv1-deposits',
    code: 'CV1',
    title: 'Eligible Public Company Deposits (Sec. 76)',
    subtitle: '₹100 Cr NW / ₹500 Cr turnover, rating, track record & optionality',
    briefing: [
      'Post-Sec. 14 conversion, Aarav Technologies Limited (Public) is evaluating whether it qualifies as an Eligible Public Company to accept public deposits under Sec. 76.',
      'Assess the statutory thresholds and confirm whether crossing them makes public deposits mandatory.',
    ],
    estimatedMinutes: 7,
    lawRefIds: ['sec76-1-eligible'],
    mutationSummary: 'Sets identity.eligibleForPublicDeposits (true/false); capital.shares untouched.',
    decisions: [
      {
        id: 'cv1-d1',
        prompt: 'What eligibility thresholds and preconditions must Aarav (Public) meet to accept public deposits under Sec. 76?',
        caseContext: 'Post-Sec. 14 Public Company assessing public deposit eligibility',
        requiredCitations: ['Sec. 76(1)', 'Deposit Rules'],
        hasVerify: true,
        verifyNote:
          'Sec 76(1) — Eligible Public Company thresholds (net worth ₹100 Cr / turnover ₹500 Cr / credit rating / 3-year track record).',
        options: [
          {
            id: 'a',
            label: 'NW ≥₹100 Cr or TO ≥₹500 Cr, 3-yr track record, AA- rating, no default & asset charge u/s 76.',
            isCorrect: true,
            citation: 'Sec. 76(1)',
            feedback:
              'Correct per review benchmark: Net worth ≥ ₹100 Cr OR turnover ≥ ₹500 Cr, investment-grade credit rating (verify agency minimums), no repayment defaults, and charge on assets for secured deposits. Verify 3-yr track record and rating wording.',
          },
          {
            id: 'b',
            label: 'NW ≥₹50 Cr or TO ≥₹200 Cr, zero credit rating needed & unsecured acceptance.',
            isCorrect: false,
            citation: 'Sec. 76(1)',
            feedback: 'Incorrect. Both the net worth (₹100 Cr) and turnover (₹500 Cr) thresholds are higher, and a credit rating is mandatory.',
          },
          {
            id: 'c',
            label: 'NW ≥₹100 Cr or TO ≥₹500 Cr with minimum A+ credit rating and no charge creation on assets.',
            isCorrect: false,
            citation: 'Sec. 76(1)',
            feedback: 'Incorrect. Secured deposits require asset charge creation; verify exact minimum rating grade under Deposit Rules.',
          },
          {
            id: 'd',
            label: 'NW ≥₹50 Cr or TO ≥₹200 Cr with Special Resolution filed alone and no default-history check whatsoever.',
            isCorrect: false,
            citation: 'Sec. 76(1)',
            feedback: 'Incorrect. ₹50 Cr / ₹200 Cr is insufficient, and absence of subsisting repayment default is mandatory.',
          },
        ],
      },
      {
        id: 'cv1-d2',
        prompt: 'If Aarav crosses the Sec. 76 thresholds, must it accept public deposits, or may it stick to member-only deposits?',
        caseContext: 'Board capital-raising strategy choice',
        requiredCitations: ['Sec. 76', 'Sec. 73'],
        options: [
          {
            id: 'a',
            label: 'Sec. 76 is permissive; Aarav may take public deposits or stay with Sec. 73 member deposits.',
            isCorrect: true,
            citation: 'Sec. 76 & Sec. 73',
            feedback:
              'Correct. Crossing the Sec. 76 thresholds grants eligibility, not compulsion. The company may accept public deposits subject to conditions or continue taking member-only deposits under Sec. 73.',
          },
          {
            id: 'b',
            label: 'Public deposits become mandatory once company net worth passes ₹100 Cr.',
            isCorrect: false,
            citation: 'Sec. 76',
            feedback: 'Incorrect. Accepting public deposits is always optional, never compulsory.',
          },
          {
            id: 'c',
            label: 'Sec. 73 member deposits are banned straight after crossing the Sec. 76 thresholds.',
            isCorrect: false,
            citation: 'Sec. 73',
            feedback: 'Incorrect. Eligible companies retain full freedom to accept deposits solely from members under Sec. 73.',
          },
          {
            id: 'd',
            label: 'Choosing member-only deposits over public deposits requires a prior Central Government order.',
            isCorrect: false,
            citation: 'Sec. 76',
            feedback: 'Incorrect. No CG approval is needed to decline public deposits or rely on Sec. 73.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch5to8-cv2-charges',
    code: 'CV2',
    title: 'Register of Charges & CHG-8 Condonation (Sec. 85 & 87)',
    subtitle: 'Registered office inspection rights & CG/RD condonation via CHG-8',
    briefing: [
      'A creditor requests inspection of Aarav’s Register of Charges, and your audit discovers a missed CHG-1 filing beyond the condonation window.',
      'Identify the statutory inspection rules under Sec. 85 and the condonation remedy under Sec. 87 + Rule 12.',
    ],
    estimatedMinutes: 7,
    lawRefIds: ['sec85-register-charges', 'sec87-rule12-chg8'],
    mutationSummary: 'Appends charge register note and resolves late_charge_filing flag if present.',
    decisions: [
      {
        id: 'cv2-d1',
        prompt: 'Where must the Register of Charges be maintained, and who has inspection rights under Sec. 85?',
        caseContext: 'Creditor inspection request received at company reception',
        requiredCitations: ['Sec. 85'],
        hasVerify: true,
        verifyNote: 'Sec 85 — Register of Charges inspection rights.',
        options: [
          {
            id: 'a',
            label: 'Kept at registered office; free to members/creditors, fee for others u/s 85.',
            isCorrect: true,
            citation: 'Sec. 85',
            feedback:
              'Correct. Form CHG-7 is maintained at the registered office. Members and creditors inspect free of charge during business hours; any other person may inspect on paying the prescribed fee.',
          },
          {
            id: 'b',
            label: 'Kept at the lender bank’s branch; open solely to sitting directors.',
            isCorrect: false,
            citation: 'Sec. 85',
            feedback: 'Incorrect. The company itself keeps the Register at its registered office, not at the lender’s branch.',
          },
          {
            id: 'c',
            label: 'Kept at registered office; inspectable only by ROC officers upon formal summons.',
            isCorrect: false,
            citation: 'Sec. 85',
            feedback: 'Incorrect. Members, creditors, and fee-paying outsiders all hold statutory inspection rights.',
          },
          {
            id: 'd',
            label: 'Kept at the charge holder’s office; inspectable only with prior Board resolution consent.',
            isCorrect: false,
            citation: 'Sec. 85',
            feedback: 'Incorrect. Statutory inspection rights do not depend on Board consent or lender custody.',
          },
        ],
      },
      {
        id: 'cv2-d2',
        prompt: 'The company missed the CHG-1 deadline and the 30 + 30 + 60 day outer window. What is the statutory remedy?',
        caseContext: 'Expired CHG-1 creation window discovered during due diligence',
        requiredCitations: ['Sec. 87', 'Rule 12', 'CHG-8'],
        hasVerify: true,
        verifyNote: 'Sec 87 + Rule 12 (CHG-8) — CG condonation of charge filing delay; fee and conditions.',
        options: [
          {
            id: 'a',
            label: 'Apply to CG/RD in CHG-8 u/s 87 & Rule 12 for condonation on sufficient cause.',
            isCorrect: true,
            citation: 'Sec. 87 & Rule 12 (CHG-8)',
            feedback:
              'Correct. File Form CHG-8 with the Central Government (Regional Director) seeking condonation of delay on sufficient cause; CG/RD may condone subject to fee and conditions.',
          },
          {
            id: 'b',
            label: 'Upload CHG-1 late directly with regular MCA fee and no order.',
            isCorrect: false,
            citation: 'Sec. 87',
            feedback: 'Incorrect. Once the outer statutory window expires, CHG-1 cannot be filed without CG/RD condonation.',
          },
          {
            id: 'c',
            label: 'File Form CHG-4 instead to disclose satisfaction and override missed creation.',
            isCorrect: false,
            citation: 'Sec. 82',
            feedback: 'Incorrect. CHG-4 is strictly for satisfaction of a registered charge, never for late creation.',
          },
          {
            id: 'd',
            label: 'No statutory remedy exists anywhere after 120 days; company must wind up the borrowing.',
            isCorrect: false,
            citation: 'Sec. 87',
            feedback: 'Incorrect. Sec. 87 specifically empowers CG/RD condonation via Form CHG-8 upon sufficient cause.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch5to8-cv3-registers',
    code: 'CV3',
    title: 'Registers & Beneficial Interest (Sec. 88 & 89)',
    subtitle: 'MGT-1 / MGT-2 permanent retention & Form MGT-5 30-day disclosure',
    briefing: [
      'Your secretarial team audits statutory registers under Sec. 88 and receives notice that a nominee holds shares for an undisclosed beneficial owner.',
      'Confirm the mandatory registers, retention rules, and Sec. 89 declaration workflow.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec88-1-registers', 'sec89-mgt5-beneficial'],
    mutationSummary: 'No ledger mutation (statutory register review only).',
    decisions: [
      {
        id: 'cv3-d1',
        prompt: 'Which registers must be kept under Sec. 88, where are they kept, and what is the retention requirement?',
        caseContext: 'Annual secretarial register audit checklist',
        requiredCitations: ['Sec. 88(1)', 'MGT-1', 'MGT-2'],
        hasVerify: true,
        verifyNote: 'Sec 88(1) — Register of Members retention — permanent, with lock-in.',
        options: [
          {
            id: 'a',
            label: 'MGT-1, MGT-2 & other security holders at reg. office; permanent retention u/s 88(1).',
            isCorrect: true,
            citation: 'Sec. 88(1)',
            feedback:
              'Correct. Maintain Register of Members (MGT-1), Debenture Holders (MGT-2), and other security holders at the registered office (or notified place u/s 94). Register of Members is preserved permanently (verify MGT-2 8-yr Rule 15 nuance).',
          },
          {
            id: 'b',
            label: 'Only Register of Members kept with CS, destroyed after 8 financial years.',
            isCorrect: false,
            citation: 'Sec. 88(1)',
            feedback: 'Incorrect. MGT-2 and other security holders’ registers are also mandatory, and MGT-1 is permanent.',
          },
          {
            id: 'c',
            label: 'Registers kept at the Company Secretary’s personal residence with 5-year retention only.',
            isCorrect: false,
            citation: 'Sec. 88(1)',
            feedback: 'Incorrect. Registers must be kept at the registered office (or u/s 94 notified location), not a residence.',
          },
          {
            id: 'd',
            label: 'Register of Members and Debenture Holders preserved for 8 years only, then shredded automatically.',
            isCorrect: false,
            citation: 'Rule 15',
            feedback: 'Incorrect. The Register of Members (MGT-1) must be preserved permanently under Rule 15.',
          },
        ],
      },
      {
        id: 'cv3-d2',
        prompt: 'Under Sec. 89, a person holding beneficial interest in shares (not in the register) must declare using which form and deadline?',
        caseContext: 'Beneficial owner acquires shares held in nominee’s name',
        requiredCitations: ['Sec. 89', 'MGT-5'],
        hasVerify: true,
        verifyNote: 'Sec 89 — Beneficial interest disclosure via MGT-5; ROC filing.',
        options: [
          {
            id: 'a',
            label: 'Form MGT-5 to company in 30 days u/s 89; company files ROC return in 30 days.',
            isCorrect: true,
            citation: 'Sec. 89 & MGT-5',
            feedback:
              'Correct. The beneficial owner files Form MGT-5 with the company within 30 days of acquiring beneficial interest (registered holder files MGT-4); the company then files Form MGT-6 with the ROC within 30 days of receipt.',
          },
          {
            id: 'b',
            label: 'No filing is needed whenever nominee and beneficial owner are relatives.',
            isCorrect: false,
            citation: 'Sec. 89',
            feedback: 'Incorrect. Sec. 89 applies to every split between legal and beneficial ownership regardless of relationship.',
          },
          {
            id: 'c',
            label: 'Declare only if beneficial shareholding exceeds 25% of paid-up equity capital.',
            isCorrect: false,
            citation: 'Sec. 89',
            feedback: 'Incorrect. Unlike Sec. 90 SBO thresholds, Sec. 89 applies even to a single share held beneficially.',
          },
          {
            id: 'd',
            label: 'Form MGT-5 filed within 60 days from year-end directly with the Ministry of Corporate Affairs.',
            isCorrect: false,
            citation: 'Sec. 89',
            feedback: 'Incorrect. MGT-5 goes to the company within 30 days of acquisition; the company then files MGT-6 with ROC.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch5to8-cv4-sbo',
    code: 'CV4',
    title: 'Significant Beneficial Owner — SBO (Sec. 90)',
    subtitle: 'Threshold & control prong, BEN-1/BEN-2 timelines & BEN-3 register',
    briefing: [
      'A holding trust controls shares in Aarav indirectly on behalf of an individual promoter.',
      'Resolve the SBO identification threshold, declaration filing sequence (BEN-1/BEN-2), and BEN-3 register obligation.',
    ],
    estimatedMinutes: 9,
    lawRefIds: ['sec90-1-rule2-sbo', 'sec90-2-ben3-register'],
    mutationSummary: 'Appends SBO record to registers.beneficialOwners[] with BEN-1/BEN-2 status.',
    decisions: [
      {
        id: 'cv4-d1',
        prompt: 'What threshold triggers Significant Beneficial Owner (SBO) status under Sec. 90(1) read with Rule 2?',
        caseContext: 'Indirect promoter holding through a corporate vehicle',
        requiredCitations: ['Sec. 90(1)', 'Rule 2'],
        hasVerify: true,
        verifyNote:
          'Sec 90(1) + Rule 2 — SBO threshold 25% voting rights; 10% in special cases — verify the "significant influence or control" prong.',
        options: [
          {
            id: 'a',
            label: '≥25% voting rights (or 10% Rule 2) or significant influence/control u/s 90(1).',
            isCorrect: true,
            citation: 'Sec. 90(1) & Rule 2',
            feedback:
              'Correct per review scope. Sec. 90(1) refers to ≥ 25% (or lower prescribed % — Rule 2(1)(h) sets 10% for indirect+direct holdings/voting/dividend rights), OR exercising significant influence or control. Verify exact Act vs Rule 2 wording.',
          },
          {
            id: 'b',
            label: 'Only individuals holding strictly ≥50% direct registered equity shares.',
            isCorrect: false,
            citation: 'Sec. 90(1)',
            feedback: 'Incorrect. SBO covers indirect holdings well below 50%, plus significant influence or control.',
          },
          {
            id: 'c',
            label: 'Flat 10% direct holding threshold in all cases with no control prong anywhere.',
            isCorrect: false,
            citation: 'Rule 2',
            feedback: 'Incorrect. Direct-only holdings do not create SBO status; indirect holding and control prongs matter.',
          },
          {
            id: 'd',
            label: 'Applies exclusively to foreign-citizen registered shareholders holding over 75% voting rights.',
            isCorrect: false,
            citation: 'Sec. 90(1)',
            feedback: 'Incorrect. Sec. 90 applies to resident and non-resident individuals alike.',
          },
        ],
      },
      {
        id: 'cv4-d2',
        prompt: 'Once an individual qualifies as an SBO, what declaration forms and deadlines apply?',
        caseContext: 'New SBO identified inside holding structure',
        requiredCitations: ['Sec. 90', 'BEN-1', 'BEN-2'],
        hasVerify: false,
        verifyNote: 'Rule 3(2), Companies (SBO) Rules, 2018 — BEN-1 strictly within 30 days of acquiring SBO status or any change (90d was the one-time 2019 transitional window).',
        options: [
          {
            id: 'a',
            label: 'SBO files BEN-1 in 30 days of trigger/change; company files BEN-2 in 30 days of receipt.',
            isCorrect: true,
            citation: 'BEN-1 & BEN-2',
            feedback:
              'Correct. Under Rule 3(2), Companies (SBO) Rules, 2018, an SBO submits Form BEN-1 within 30 days of acquiring SBO status or any change (90 days was only the one-time 2019 transitional window), and the company files Form BEN-2 with the ROC within 30 days of receiving BEN-1.',
          },
          {
            id: 'b',
            label: 'No BEN-1 is needed once annual return MGT-7 lists promoter names.',
            isCorrect: false,
            citation: 'Sec. 90',
            feedback: 'Incorrect. MGT-7 does not replace the dedicated BEN-1 / BEN-2 SBO declaration chain.',
          },
          {
            id: 'c',
            label: 'SBO uploads Form BEN-2 directly to ROC without notifying the reporting company first.',
            isCorrect: false,
            citation: 'Sec. 90(4)',
            feedback: 'Incorrect. The SBO notifies the company via BEN-1; the company files BEN-2 with the ROC.',
          },
          {
            id: 'd',
            label: 'Company files Form BEN-1 directly with ROC within 30 days from the end of the financial year.',
            isCorrect: false,
            citation: 'Sec. 90',
            feedback: 'Incorrect. BEN-1 is a declaration to the company, not a year-end ROC filing.',
          },
        ],
      },
      {
        id: 'cv4-d3',
        prompt: 'What register maintenance and inspection obligation does Sec. 90(2) impose on the company?',
        caseContext: 'Member asks to inspect the SBO register at Aarav’s office',
        requiredCitations: ['Sec. 90(2)', 'BEN-3'],
        hasVerify: true,
        verifyNote: 'Sec 90(2) + BEN-3 — Register of SBOs.',
        options: [
          {
            id: 'a',
            label: 'Keep SBO Register (BEN-3) at reg. office u/s 90(2); open to member inspection.',
            isCorrect: true,
            citation: 'Sec. 90(2) & BEN-3',
            feedback:
              'Correct. Under Sec. 90(2), the company must maintain the Register of SBOs in Form BEN-3 at its registered office, open to inspection by any member during business hours (subject to Rule 5 fee cap).',
          },
          {
            id: 'b',
            label: 'No separate SBO register is mandated for unlisted Indian companies.',
            isCorrect: false,
            citation: 'Sec. 90(2)',
            feedback: 'Incorrect. Every reporting company with SBOs must maintain Form BEN-3.',
          },
          {
            id: 'c',
            label: 'BEN-3 register is kept solely at the ROC office and remains unavailable locally.',
            isCorrect: false,
            citation: 'Sec. 90(2)',
            feedback: 'Incorrect. The company itself maintains BEN-3 at its registered office.',
          },
          {
            id: 'd',
            label: 'BEN-3 register is confidential and inspectable exclusively by independent directors on Board.',
            isCorrect: false,
            citation: 'Sec. 90(3)',
            feedback: 'Incorrect. Sec. 90(3) explicitly grants member inspection rights over BEN-3.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch5to8-cv5-annual-return',
    code: 'CV5',
    title: 'Annual Return & AGM Report (Sec. 92 & 121)',
    subtitle: 'MGT-7 60d & signatories, MGT-7A eligibility & listed-only MGT-15',
    briefing: [
      'Following the AGM, your compliance team prepares the Annual Return filing calendar and checks whether MGT-7A or MGT-15 applies.',
      'Verify the statutory due date, signatory rule, simplified form scope, and listed-company AGM report mandate.',
    ],
    estimatedMinutes: 9,
    lawRefIds: ['sec92-1-rule11-mgt7', 'sec121-mgt15'],
    mutationSummary: 'Adds MGT-7 (dueDate = AGM + 60d, status: due) to filings[] if Decision 1 is correct.',
    decisions: [
      {
        id: 'cv5-d1',
        prompt: 'What is the filing due date and signatory requirement for Annual Return Form MGT-7 under Sec. 92(1) & Rule 11?',
        caseContext: 'AGM concluded; scheduling MGT-7 filing on MCA V3',
        requiredCitations: ['Sec. 92(1)', 'Rule 11', 'MGT-7'],
        hasVerify: true,
        verifyNote: 'Sec 92(1) + Rule 11 — MGT-7 60-day window; 30 days from AGM as alternate; MGT-7A applicability.',
        options: [
          {
            id: 'a',
            label: 'File MGT-7 in 60d of AGM u/s 92(1); signed by director + CS (or PCS if no CS).',
            isCorrect: true,
            citation: 'Sec. 92(1) & Rule 11',
            feedback:
              'Correct. MGT-7 is due within 60 days of the AGM (or the date the AGM should have been held), signed by a director and the Company Secretary (or a CS in practice where no CS is appointed). Note AOC-4 is 30 days from AGM.',
          },
          {
            id: 'b',
            label: 'File within 30 days of AGM; signed solely by one director always.',
            isCorrect: false,
            citation: 'Sec. 92(1)',
            feedback: 'Incorrect. 30 days is the AOC-4 financial-statement window; MGT-7 has 60 days and needs CS/PCS co-signature.',
          },
          {
            id: 'c',
            label: 'File within 60 days from financial year-end regardless of when the AGM is held.',
            isCorrect: false,
            citation: 'Sec. 92(4)',
            feedback: 'Incorrect. The 60-day clock runs from the AGM (or last date AGM should have been held), not FY-end.',
          },
          {
            id: 'd',
            label: 'File within 90 days from Board approval of draft accounts; signed by statutory auditor only.',
            isCorrect: false,
            citation: 'Sec. 92(1)',
            feedback: 'Incorrect. MGT-7 is signed by director + CS/PCS (not auditor) within 60 days from AGM.',
          },
        ],
      },
      {
        id: 'cv5-d2',
        prompt: 'Which companies are eligible to file abridged Annual Return Form MGT-7A instead of MGT-7?',
        caseContext: 'Selecting the right MCA annual return e-form',
        requiredCitations: ['Sec. 92(1) Proviso', 'MGT-7A'],
        hasVerify: true,
        verifyNote: 'Confirm MGT-7A applicability wording under Rule 11.',
        options: [
          {
            id: 'a',
            label: 'MGT-7A applies only to OPCs and Small Companies u/s 92(1) proviso.',
            isCorrect: true,
            citation: 'Sec. 92(1) Proviso & MGT-7A',
            feedback:
              'Correct. Abridged Form MGT-7A is exclusively available to One Person Companies (OPCs) and Small Companies (as defined under Sec. 2(85)).',
          },
          {
            id: 'b',
            label: 'Any private limited company regardless of turnover or paid-up.',
            isCorrect: false,
            citation: 'Sec. 92(1)',
            feedback: 'Incorrect. Non-small private companies must file full Form MGT-7.',
          },
          {
            id: 'c',
            label: 'Any unlisted company with annual turnover below ₹100 Cr during the preceding year.',
            isCorrect: false,
            citation: 'Sec. 2(85)',
            feedback: 'Incorrect. Small-company thresholds are strictly lower than ₹100 Cr turnover, and public companies never qualify.',
          },
          {
            id: 'd',
            label: 'Only One Person Companies; Small Companies must still file full-length Form MGT-7.',
            isCorrect: false,
            citation: 'Rule 11',
            feedback: 'Incorrect. Both OPCs and Small Companies are eligible for MGT-7A.',
          },
        ],
      },
      {
        id: 'cv5-d3',
        prompt: 'Under Sec. 121, which companies must prepare and file the Report on AGM in Form MGT-15?',
        caseContext: 'Post-AGM ROC compliance check for Aarav (unlisted public)',
        requiredCitations: ['Sec. 121', 'MGT-15'],
        hasVerify: true,
        verifyNote: 'Sec 121 — MGT-15 for listed companies, 30 days from AGM.',
        options: [
          {
            id: 'a',
            label: 'Every listed company must file MGT-15 with ROC in 30 days of AGM u/s 121.',
            isCorrect: true,
            citation: 'Sec. 121 & MGT-15',
            feedback:
              'Correct. Only listed public companies must prepare a report on each AGM and file Form MGT-15 with the ROC within 30 days of the conclusion of the AGM.',
          },
          {
            id: 'b',
            label: 'All private limited companies holding physical AGMs in India.',
            isCorrect: false,
            citation: 'Sec. 121',
            feedback: 'Incorrect. Sec. 121 applies exclusively to listed public companies.',
          },
          {
            id: 'c',
            label: 'All public companies including unlisted entities with over 100 registered members.',
            isCorrect: false,
            citation: 'Sec. 121',
            feedback: 'Incorrect. Unlisted public companies are outside the Sec. 121 MGT-15 mandate.',
          },
          {
            id: 'd',
            label: 'No ROC filing is required; MGT-15 stays purely inside the internal AGM minutes file.',
            isCorrect: false,
            citation: 'Sec. 121(2)',
            feedback: 'Incorrect. Listed companies must file MGT-15 with the ROC within 30 days of the AGM.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch5to8-cv6-dividend',
    code: 'CV6',
    title: 'Dividend out of Free Reserves (Rule 3 & Sec. 124)',
    subtitle: '3-condition free-reserves cap & 7-day Unpaid Dividend Account rule',
    briefing: [
      'Facing inadequate current-year profits, the Board proposes paying a dividend out of accumulated free reserves.',
      'Test the proposal against Rule 3 of the Dividend Rules, 2014 and confirm Sec. 124 consequences if declared dividend remains unpaid after 30 days.',
    ],
    estimatedMinutes: 7,
    lawRefIds: ['rule3-dividend-free-reserves', 'sec124-1-unpaid-dividend'],
    mutationSummary:
      'Adds financials.dividends[] record if D1 correct; adds unpaid_dividend_no_transfer flag if D2 missed.',
    decisions: [
      {
        id: 'cv6-d1',
        prompt: 'Under Rule 3 of the Dividend Rules, 2014, what conditions govern declaring dividend out of free reserves when profits are inadequate?',
        caseContext: 'Proposed dividend drawal from accumulated free reserves',
        requiredCitations: ['Rule 3', 'Sec. 123(1)'],
        hasVerify: true,
        verifyNote:
          'Rule 3 (Dividend Rules, 2014) — 3-condition free-reserves formula; confirm whether average rate = 3-year average or 3-year average of the immediately preceding years.',
        options: [
          {
            id: 'a',
            label: 'Rate ≤3-yr avg, drawal ≤1/10th (paid-up+free res.) & set off losses first u/Rule 3.',
            isCorrect: true,
            citation: 'Rule 3 (Dividend Rules)',
            feedback:
              'Correct. Covers the 3 core conditions: (a) rate ≤ average of 3 immediately preceding years, (b) drawal ≤ 1/10th of paid-up capital + free reserves, (c) set off losses first (plus balance of reserves ≥ 15% of paid-up capital under Rule 3(4)).',
          },
          {
            id: 'b',
            label: 'Drawal capped at 1/10th of paid-up capital only, ignoring free reserves.',
            isCorrect: false,
            citation: 'Rule 3',
            feedback: 'Incorrect. The 1/10th cap applies to the *sum* of paid-up share capital and free reserves.',
          },
          {
            id: 'c',
            label: 'No rate or drawal cap applies whenever free reserves exceed ₹1 Cr on balance sheet.',
            isCorrect: false,
            citation: 'Rule 3',
            feedback: 'Incorrect. All Rule 3 caps apply regardless of how large free reserves are.',
          },
          {
            id: 'd',
            label: 'Requires prior Central Government order and unanimous consent of every trade creditor first.',
            isCorrect: false,
            citation: 'Rule 3',
            feedback: 'Incorrect. Rule 3 sets objective financial limits; CG approval is not required.',
          },
        ],
      },
      {
        id: 'cv6-d2',
        prompt: 'Dividend was declared but not paid within 30 days. What statutory transfer and consequence apply under Sec. 124?',
        caseContext: 'Unpaid dividend balance outstanding on Day 31 post-AGM',
        requiredCitations: ['Sec. 124(1)', 'Sec. 124(3)', 'Sec. 127'],
        hasVerify: false,
        verifyNote:
          'Sec. 124(1) — 7-day transfer to Unpaid Dividend Account; 12% p.a. simple interest u/s 124(3) on transfer delay (18% p.a. u/s 127 for delay in paying/posting dividend).',
        options: [
          {
            id: 'a',
            label: 'Transfer to UDA in 7d u/s 124(1); 12% p.a. u/s 124(3) (18% u/s 127 non-payment).',
            isCorrect: true,
            citation: 'Sec. 124(1)/(3) & Sec. 127',
            feedback:
              'Correct. Unpaid dividend must move to the Unpaid Dividend Account within 7 days after 30 days from declaration. Delay in transfer attracts 12% p.a. simple interest under Sec. 124(3) (whereas failure to pay/post dividend within 30 days attracts 18% p.a. under Sec. 127).',
          },
          {
            id: 'b',
            label: 'No transfer needed; unpaid funds stay inside the company bank account.',
            isCorrect: false,
            citation: 'Sec. 124(1)',
            feedback: 'Incorrect. Unpaid dividends must be segregated into a special Unpaid Dividend Account within 7 days.',
          },
          {
            id: 'c',
            label: 'Transfer straight to Investor Education and Protection Fund on Day 31 after AGM.',
            isCorrect: false,
            citation: 'Sec. 124(5)',
            feedback: 'Incorrect. IEPF transfer happens only after remaining unpaid for 7 *years* in the Unpaid Dividend Account.',
          },
          {
            id: 'd',
            label: 'Transfer straight back into the general reserves account after 30 days expire without notice.',
            isCorrect: false,
            citation: 'Sec. 124(1)',
            feedback: 'Incorrect. Unpaid dividend is a statutory liability to shareholders and cannot revert to free reserves.',
          },
        ],
      },
    ],
  },
];

export const CH5TO8_TOTAL_DECISIONS = CH5TO8_SCENARIOS.reduce(
  (sum, s) => sum + s.decisions.length,
  0
);

function addIsoDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export interface Ch5to8CompletionParams {
  scenarioId: Ch5to8Scenario['id'];
  role: CorpRole;
  eventDate: string;
  scoreTotal: number;
  passed: boolean;
  answers: Record<string, string>;
}

export function buildCh5to8LedgerMutations(
  ledger: CompanyLedger,
  params: Ch5to8CompletionParams
): LedgerMutation[] {
  const { scenarioId, role, eventDate, scoreTotal, passed, answers } = params;
  const rubricVal = Math.min(20, Math.round(scoreTotal * 0.2));

  const roleRecord = {
    assignmentId: scenarioId,
    role,
    completedAt: eventDate,
    score: {
      legalAccuracy: rubricVal,
      proceduralSequence: rubricVal,
      documentAccuracy: rubricVal,
      deadlineAccuracy: rubricVal,
      finalCompliance: rubricVal,
      total: scoreTotal,
      passed,
      notes: {
        legalAccuracy: 'Chapter V–VIII statutory citations evaluated.',
        proceduralSequence: 'Statutory sequence checked.',
        documentAccuracy: 'Compliance documentation criteria evaluated.',
        deadlineAccuracy: 'Statutory timelines checked.',
        finalCompliance: passed ? 'Passed 7/10 Honours benchmark.' : 'Below 65/100 or rubric minimum.',
      },
    },
    summary: `Completed ${scenarioId} (${scoreTotal}/100)`,
    outcome: (passed ? 'compliant' : 'failed') as 'compliant' | 'failed',
  };

  if (scenarioId === 'ch5to8-cv1-deposits') {
    const d1Correct = answers['cv1-d1'] === 'a';
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: d1Correct
          ? 'Sec. 76 Eligible Public Company Thresholds Met'
          : 'Sec. 76 Threshold Check — Not Eligible',
        detail: `Set identity.eligibleForPublicDeposits = ${String(d1Correct)}; capital.shares untouched.`,
        patch: (current) => ({
          identity: {
            ...current.identity,
            eligibleForPublicDeposits: d1Correct,
          },
          roleHistory: [roleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  if (scenarioId === 'ch5to8-cv2-charges') {
    const d2Correct = answers['cv2-d2'] === 'a';
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: 'CV2 Register of Charges / CHG-8 Review Logged',
        detail: d2Correct
          ? 'Appended Sec. 87 / CHG-8 note to registers.charges[] and cleared late_charge_filing flag if present.'
          : 'Appended charge register inspection note to registers.charges[].',
        patch: (current) => ({
          registers: {
            ...current.registers,
            charges: [
              {
                id: `chg-note-${eventDate}`,
                label: d2Correct ? 'Sec. 85 / CHG-8 Condonation Note' : 'Sec. 85 Register Review Note',
                date: eventDate,
                detail: d2Correct
                  ? 'Register verified at registered office (Sec. 85); CHG-8 condonation remedy noted under Sec. 87 & Rule 12.'
                  : 'Register inspection rights reviewed under Sec. 85; CHG-8 condonation pending confirmation.',
                status: d2Correct ? 'Current' : 'Flagged',
              },
              ...current.registers.charges,
            ],
          },
          complianceFlags: d2Correct
            ? current.complianceFlags.map((fl) =>
                fl.type === 'late_charge_filing' ? { ...fl, resolved: true } : fl
              )
            : current.complianceFlags,
          roleHistory: [roleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  // CV3 — strictly no ledger mutation per Part D
  if (scenarioId === 'ch5to8-cv3-registers') {
    return [];
  }

  if (scenarioId === 'ch5to8-cv4-sbo') {
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: 'SBO Register Entry Logged (BEN-1 / BEN-2 / BEN-3)',
        detail: 'Appended Significant Beneficial Owner entry to registers.beneficialOwners[].',
        patch: (current) => ({
          registers: {
            ...current.registers,
            beneficialOwners: [
              {
                id: `sbo-${eventDate}`,
                holderName: 'Promoter Holding Trust (Review Entry)',
                declaredAt: eventDate,
                votingRightsPct: 25,
                controlBasis: 'Sec. 90(1) / Rule 2 indirect holding & control prong',
                ben1Status: 'received',
                ben2Status: 'due',
                ben3EntryRef: 'BEN-3',
                notes: 'Logged from Ch V–VIII CV4 SBO workbench.',
              },
              ...(current.registers.beneficialOwners ?? []),
            ],
          },
          roleHistory: [roleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  if (scenarioId === 'ch5to8-cv5-annual-return') {
    const d1Correct = answers['cv5-d1'] === 'a';
    const agmDate = eventDate;
    const dueDate = addIsoDays(agmDate, 60);
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: d1Correct ? 'Queued MGT-7 Due Filing (AGM + 60d)' : 'Logged CV5 Annual Return Attempt',
        detail: d1Correct
          ? `Added MGT-7 (status: due, dueDate: ${dueDate}) to filings[]; not auto-filed.`
          : 'MGT-7 due date missed; filing entry not queued.',
        patch: (current) => {
          const exists = current.filings.some(
            (f) => f.relatedModuleId === 'ch5to8-cv5' && f.form === 'MGT-7'
          );
          const nextFilings =
            d1Correct && !exists
              ? [
                  {
                    id: `due-ch5to8-cv5-mgt7`,
                    form: 'MGT-7' as const,
                    purpose: 'Annual Return (Sec. 92(1) & Rule 11)',
                    eventDate: agmDate,
                    dueDate,
                    status: 'due' as const,
                    penalty: 0,
                    notes: 'Due within 60 days of AGM; signed by director + CS/PCS.',
                    linkedAssignment: 'ch5to8-cv5',
                    relatedModuleId: 'ch5to8-cv5',
                    dueDateSource: 'ACT' as const,
                  },
                  ...current.filings,
                ]
              : current.filings;
          return {
            filings: nextFilings,
            roleHistory: [roleRecord, ...current.roleHistory],
          };
        },
      },
    ];
  }

  if (scenarioId === 'ch5to8-cv6-dividend') {
    const d1Correct = answers['cv6-d1'] === 'a';
    const d2Correct = answers['cv6-d2'] === 'a';
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: 'CV6 Dividend Rule 3 & Sec. 124 Review Logged',
        detail: `${d1Correct ? 'Recorded Rule 3 dividend entry.' : 'Rule 3 entry skipped.'}${
          !d2Correct ? ' Flagged unpaid_dividend_no_transfer.' : ''
        }`,
        patch: (current) => {
          const nextDividends = d1Correct
            ? [
                {
                  id: `div-rule3-${eventDate}`,
                  fiscalYear: 'FY 2027-28',
                  ratePct: current.financials.dividend.proposedRatePct || 5,
                  source: 'free_reserves_rule3' as const,
                  declaredDate: eventDate,
                  paidWithin30Days: d2Correct,
                  notes: 'Declared under Rule 3 free-reserves cap.',
                },
                ...(current.financials.dividends ?? []),
              ]
            : current.financials.dividends;
          const flagExists = current.complianceFlags.some(
            (fl) => fl.type === 'unpaid_dividend_no_transfer' && !fl.resolved
          );
          const nextFlags =
            !d2Correct && !flagExists
              ? [
                  {
                    id: `flag-unpaid-div-${eventDate}`,
                    type: 'unpaid_dividend_no_transfer' as const,
                    severity: 'high' as const,
                    source: role,
                    title: 'Unpaid Dividend Not Transferred (Sec. 124)',
                    detail:
                      'Unpaid/unclaimed dividend must move to Unpaid Dividend Account within 7 days of expiry of 30 days from declaration.',
                    overdueDays: 1,
                    linkedAssignment: scenarioId,
                    sourceAssignment: scenarioId,
                    resolved: false,
                    createdAt: eventDate,
                  },
                  ...current.complianceFlags,
                ]
              : current.complianceFlags;
          return {
            financials: {
              ...current.financials,
              dividends: nextDividends,
            },
            complianceFlags: nextFlags,
            roleHistory: [roleRecord, ...current.roleHistory],
          };
        },
      },
    ];
  }

  void ledger;
  return [];
}
