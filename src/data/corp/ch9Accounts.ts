import type { CompanyLedger, CorpRole, LedgerMutation } from '../../types/corp/companyLedger';

export interface Ch9Ch10DecisionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  citation: string;
  feedback: string;
}

export interface Ch9Ch10Decision {
  id: string;
  prompt: string;
  caseContext?: string;
  requiredCitations: string[];
  hasVerify?: boolean;
  verifyNote?: string;
  options: Ch9Ch10DecisionOption[];
}

export interface Ch9Ch10Scenario {
  id: string;
  code: 'AA1' | 'AA2' | 'AA3' | 'AA4' | 'AA5' | 'AA6' | 'AA7' | 'AA8';
  chapter: 'Ch IX' | 'Ch X';
  title: string;
  subtitle: string;
  briefing: string[];
  estimatedMinutes: number;
  lawRefIds: string[];
  mutationSummary: string;
  decisions: Ch9Ch10Decision[];
}

export const CH9_SCENARIOS: Ch9Ch10Scenario[] = [
  {
    id: 'ch9ch10-aa1-books',
    code: 'AA1',
    chapter: 'Ch IX',
    title: 'Books of Account (Sec. 128)',
    subtitle: '8-year retention, electronic audit trail (Rule 3) & inspection rights',
    briefing: [
      'Aarav is migrating its accounting vouchers to cloud ERP software and asks how long old books must be preserved and who may inspect them.',
      'Check Sec. 128(1), the Rule 3 electronic audit trail mandate, and Sec. 128(3) inspection rights.',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec128-1-books', 'sec128-3-inspection'],
    mutationSummary: 'No ledger mutation (teaching only).',
    decisions: [
      {
        id: 'aa1-d1',
        prompt: 'Which books of account must be maintained, where are they kept, and for how long under Sec. 128(1)?',
        caseContext: 'Annual archival and registered-office custody review',
        requiredCitations: ['Sec. 128(1)'],
        hasVerify: true,
        verifyNote: 'Sec 128(1) — 8-year book retention; electronic mode + audit trail (Rule 3).',
        options: [
          {
            id: 'a',
            label: 'Receipts/payments, assets/liabilities at reg. office; keep 8 yrs u/s 128(1).',
            isCorrect: true,
            citation: 'Sec. 128(1)',
            feedback:
              'Correct. Keep books of account showing all receipts/expenses, assets, and liabilities at the registered office (or notified place) for at least 8 preceding financial years.',
          },
          {
            id: 'b',
            label: 'Keep basic bank ledgers anywhere in India for 5 financial years.',
            isCorrect: false,
            citation: 'Sec. 128(1)',
            feedback: 'Incorrect. Retention is 8 preceding financial years (not 5) and custody defaults to the registered office.',
          },
          {
            id: 'c',
            label: 'Store vouchers solely at external CA office for 5 financial years from filing.',
            isCorrect: false,
            citation: 'Sec. 128(1)',
            feedback: 'Incorrect. External CA custody without Board notice does not satisfy Sec. 128(1).',
          },
          {
            id: 'd',
            label: 'Store cash books anywhere outside India with zero minimum statutory retention period set.',
            isCorrect: false,
            citation: 'Sec. 128(5)',
            feedback: 'Incorrect. Minimum retention is 8 financial years and books must be kept in India.',
          },
        ],
      },
      {
        id: 'aa1-d2',
        prompt: 'Can Aarav maintain books in electronic mode? What safeguard does Rule 3 require?',
        caseContext: 'Cloud accounting ERP rollout proposed by CFO',
        requiredCitations: ['Sec. 128(1) Proviso', 'Rule 3 (Accounts Rules)'],
        hasVerify: true,
        verifyNote: 'Rule 3 of Companies (Accounts) Rules, 2014 — audit trail / tamper-proof edit log.',
        options: [
          {
            id: 'a',
            label: 'Yes — legible access in India + tamper-proof Rule 3 audit trail u/s 128.',
            isCorrect: true,
            citation: 'Sec. 128(1) & Rule 3',
            feedback:
              'Correct. Electronic books are permitted provided they stay accessible in India in legible form and comply with Rule 3 (audit trail recording every transaction and tamper-proof edit log).',
          },
          {
            id: 'b',
            label: 'No — electronic accounting books are fully barred under Indian law.',
            isCorrect: false,
            citation: 'Sec. 128(1)',
            feedback: 'Incorrect. Sec. 128(1) proviso explicitly permits keeping books in electronic mode.',
          },
          {
            id: 'c',
            label: 'Yes — electronic books allowed freely with zero audit trail or backup needed.',
            isCorrect: false,
            citation: 'Rule 3',
            feedback: 'Incorrect. Rule 3 requires an unalterable audit trail/edit log and daily backup on servers located in India.',
          },
          {
            id: 'd',
            label: 'Yes — only after receiving prior written ROC order approving each ERP software.',
            isCorrect: false,
            citation: 'Sec. 128(1)',
            feedback: 'Incorrect. No prior ROC approval is needed; statutory Rule 3 compliance applies automatically.',
          },
        ],
      },
      {
        id: 'aa1-d3',
        prompt: 'Who has statutory inspection rights over books of account under Sec. 128(3)?',
        caseContext: 'Director and stakeholder request for inspection during business hours',
        requiredCitations: ['Sec. 128(3)'],
        hasVerify: true,
        verifyNote: 'Sec 128(3) — inspection rights for directors, members, debenture holders.',
        options: [
          {
            id: 'a',
            label: 'Directors anytime in business hrs; members/deb. holders w/ advance notice u/s 128(3).',
            isCorrect: true,
            citation: 'Sec. 128(3)',
            feedback:
              'Correct per review scope. Directors inspect freely during business hours; members/debenture holders inspect with advance intimation (confirm bare Act scope for members vs directors under Sec. 128(3)).',
          },
          {
            id: 'b',
            label: 'Only ROC officers carrying a court warrant may inspect company books.',
            isCorrect: false,
            citation: 'Sec. 128(3)',
            feedback: 'Incorrect. Every director has an unfettered statutory right to inspect during business hours.',
          },
          {
            id: 'c',
            label: 'Only the sitting statutory auditor may review books during the annual audit week period.',
            isCorrect: false,
            citation: 'Sec. 128(3)',
            feedback: 'Incorrect. Directors’ inspection right exists year-round, not solely during annual audit.',
          },
          {
            id: 'd',
            label: 'Only directors and KMP; non-executive independent directors are barred from physical books here.',
            isCorrect: false,
            citation: 'Sec. 128(3)',
            feedback: 'Incorrect. Sec. 128(3) covers *any* director, including non-executive and independent directors.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch9ch10-aa2-fs-nfra',
    code: 'AA2',
    chapter: 'Ch IX',
    title: 'Financial Statements, Re-opening & NFRA (Sec. 129–132)',
    subtitle: 'True & fair view, NCLT-only re-opening vs voluntary revision & NFRA',
    briefing: [
      'A prior-year error surfaces after the AGM. One director suggests simply re-opening last year’s signed accounts inside a Board meeting.',
      'Resolve Sec. 129 compliance, the Sec. 130/131 restriction, and NFRA’s oversight jurisdiction under Sec. 132.',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec129-1-fs', 'sec130-reopening', 'sec131-voluntary-revision', 'sec132-nfra'],
    mutationSummary: 'Resolves fs_reopen_attempt flag (if present) when D2 is correct; accounts untouched.',
    decisions: [
      {
        id: 'aa2-d1',
        prompt: 'What core mandate does Sec. 129(1) impose on a company’s financial statements?',
        caseContext: 'Annual accounts finalisation prior to AGM',
        requiredCitations: ['Sec. 129(1)', 'Sec. 133'],
        hasVerify: true,
        verifyNote: 'Sec 129(1) — true and fair view; Ind AS / AS applicability.',
        options: [
          {
            id: 'a',
            label: 'True & fair view, Ind AS/AS compliance & lay full FS (BS, P&L, CFS) at AGM u/s 129.',
            isCorrect: true,
            citation: 'Sec. 129(1)',
            feedback:
              'Correct. Financial statements (Balance Sheet, P&L, Cash Flow where applicable, notes, and CFS if required) must present a true and fair view, comply with applicable AS/Ind AS, and be laid before the AGM.',
          },
          {
            id: 'b',
            label: 'Balance Sheet alone is sufficient with no AS compliance required.',
            isCorrect: false,
            citation: 'Sec. 129(1)',
            feedback: 'Incorrect. P&L, notes, Cash Flow (unless exempt), and AS/Ind AS compliance are mandatory.',
          },
          {
            id: 'c',
            label: 'Only public listed companies must comply with Accounting Standards under Sec. 129(1).',
            isCorrect: false,
            citation: 'Sec. 129(1)',
            feedback: 'Incorrect. Private and unlisted companies must also comply with notified AS/Ind AS.',
          },
          {
            id: 'd',
            label: 'Private limited companies are exempt from laying signed accounts before the AGM altogether here.',
            isCorrect: false,
            citation: 'Sec. 129(2)',
            feedback: 'Incorrect. Sec. 129(2) applies to all companies including private companies.',
          },
        ],
      },
      {
        id: 'aa2-d2',
        prompt: 'Can last year’s audited financial statements be re-opened after they were laid before the AGM?',
        caseContext: 'Director proposes Board-only re-opening of FY 2026-27 accounts',
        requiredCitations: ['Sec. 130', 'Sec. 131'],
        hasVerify: true,
        verifyNote: 'Sec 130 — re-opening only via Court/NCLT; Sec 131 — voluntary revision.',
        options: [
          {
            id: 'a',
            label: 'Sec. 130: Court/NCLT order only; Sec. 131: voluntary revision w/ NCLT nod.',
            isCorrect: true,
            citation: 'Sec. 130 & Sec. 131',
            feedback:
              'Correct. Sec. 130 prohibits voluntary re-opening (requires Court/NCLT order on regulator application). Sec. 131 allows voluntary revision for Sec. 129/134 non-compliance only with prior NCLT approval.',
          },
          {
            id: 'b',
            label: 'Board may re-open any past accounts anytime by passing resolution.',
            isCorrect: false,
            citation: 'Sec. 130',
            feedback: 'Incorrect. Directors have no power to re-open adopted accounts without Court/NCLT order.',
          },
          {
            id: 'c',
            label: 'Only routine ROC clerk approval is needed to re-cast adopted audited accounts.',
            isCorrect: false,
            citation: 'Sec. 130',
            feedback: 'Incorrect. Tribunal/Court approval—not mere ROC consent—is legally required.',
          },
          {
            id: 'd',
            label: 'Sec. 130 and Sec. 131 are identical clauses letting CFO re-issue accounts at any time.',
            isCorrect: false,
            citation: 'Sec. 131',
            feedback: 'Incorrect. Sec. 130 is regulator-triggered re-opening; Sec. 131 is director-initiated revision via NCLT.',
          },
        ],
      },
      {
        id: 'aa2-d3',
        prompt: 'Whose auditors fall under NFRA’s oversight and investigation jurisdiction under Sec. 132?',
        caseContext: 'Compliance briefing on audit quality oversight',
        requiredCitations: ['Sec. 132(2)'],
        hasVerify: true,
        verifyNote: 'Sec 132 — NFRA jurisdiction.',
        options: [
          {
            id: 'a',
            label: 'Auditors of listed & large unlisted companies u/s 132 (not LLPs or co-ops).',
            isCorrect: true,
            citation: 'Sec. 132(2)',
            feedback:
              'Correct. NFRA regulates auditors of prescribed companies (listed, large unlisted public, banks, insurers, etc.) and can investigate professional misconduct — not LLPs or cooperative societies.',
          },
          {
            id: 'b',
            label: 'Every practising CA in India handling small proprietorship tax returns.',
            isCorrect: false,
            citation: 'Sec. 132(2)',
            feedback: 'Incorrect. ICAI retains jurisdiction over non-NFRA audits and sole proprietorships.',
          },
          {
            id: 'c',
            label: 'Only statutory auditors of equity-listed companies; large unlisted excluded.',
            isCorrect: false,
            citation: 'Sec. 132',
            feedback: 'Incorrect. Rule 3 of NFRA Rules includes large unlisted public companies meeting prescribed thresholds.',
          },
          {
            id: 'd',
            label: 'Exclusively auditors of commercial banks, LLPs, and state cooperative societies.',
            isCorrect: false,
            citation: 'Sec. 132',
            feedback: 'Incorrect. LLPs and cooperative societies fall outside NFRA’s jurisdiction.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch9ch10-aa3-board-report',
    code: 'AA3',
    chapter: 'Ch IX',
    title: 'Board’s Report & Right to Copies (Sec. 134 & 136)',
    subtitle: 'Sec. 134(3) contents, Rule 8(5) POSH & Maternity, V3 e-forms & 21d dispatch',
    briefing: [
      'Aarav’s draft Board’s Report omits several mandatory disclosures (incl. July 2025 Rule 8(5) POSH & Maternity statements) and management proposes emailing copies just 7 days before the AGM.',
      'Check Sec. 134(3), July 2025 MCA V3 e-form extracts (AOC-1/AOC-2, Board’s & Auditor’s Report), Sec. 136(1), and Sec. 134(6) signing authority.',
    ],
    estimatedMinutes: 8,
    lawRefIds: ['sec134-board-report', 'sec136-right-to-copies'],
    mutationSummary: 'No new filing mutations (existing AOC-4 note preserved).',
    decisions: [
      {
        id: 'aa3-d1',
        prompt: 'Which set reflects the mandatory minimum contents of the Board’s Report under Sec. 134(3)?',
        caseContext: 'Pre-AGM secretarial review of Board’s Report draft',
        requiredCitations: ['Sec. 134(3)'],
        hasVerify: true,
        verifyNote: 'Sec 134(3) — Board’s Report contents.',
        options: [
          {
            id: 'a',
            label: 'BM count, DRS, dividend, reserves, CSR, risk, IFC & auditor replies u/s 134(3).',
            isCorrect: true,
            citation: 'Sec. 134(3)',
            feedback:
              'Correct. Must include annual return extract/link, Board meetings, Directors’ Responsibility Statement, reserves, dividend, material changes, energy/tech/forex, CSR, risk management, IFC, and explanations on auditor qualifications.',
          },
          {
            id: 'b',
            label: 'Only the Directors’ Responsibility Statement with no other disclosures.',
            isCorrect: false,
            citation: 'Sec. 134(3)',
            feedback: 'Incorrect. DRS is only one of more than a dozen mandatory clauses under Sec. 134(3).',
          },
          {
            id: 'c',
            label: 'Only a one-page financial summary table prepared by the branch accounts clerk.',
            isCorrect: false,
            citation: 'Sec. 134(3)',
            feedback: 'Incorrect. Non-financial governance, CSR, risk, and IFC disclosures are mandatory.',
          },
          {
            id: 'd',
            label: 'Only CSR spending numbers whenever net profit exceeds ₹5 Cr during the previous year period.',
            isCorrect: false,
            citation: 'Sec. 134(3)',
            feedback: 'Incorrect. All applicable Sec. 134(3) clauses must appear, not solely CSR.',
          },
        ],
      },
      {
        id: 'aa3-d2',
        prompt: 'By when must the company send the Board’s Report & financial statements to every member under Sec. 136?',
        caseContext: 'AGM dispatch calendar for annual report packet',
        requiredCitations: ['Sec. 136(1)', 'Sec. 134(3)'],
        hasVerify: true,
        verifyNote: 'Sec 136 — 21 clear days notice; member inspection.',
        options: [
          {
            id: 'a',
            label: 'At least 21 clear days before AGM u/s 136(1); inspectable at reg. office.',
            isCorrect: true,
            citation: 'Sec. 136(1)',
            feedback:
              'Correct. Copies of audited financial statements, Board’s Report, and auditor’s report must be sent at least 21 clear days before the AGM and made available for inspection at the registered office.',
          },
          {
            id: 'b',
            label: 'Send copies 7 calendar days before the AGM to save courier cost.',
            isCorrect: false,
            citation: 'Sec. 136(1)',
            feedback: 'Incorrect. Standard dispatch deadline is 21 clear days prior to the AGM.',
          },
          {
            id: 'c',
            label: 'Send only if a shareholder submits a notarised written request before AGM.',
            isCorrect: false,
            citation: 'Sec. 136(1)',
            feedback: 'Incorrect. Proactive dispatch to every member is mandatory without waiting for a request.',
          },
          {
            id: 'd',
            label: 'Members hold zero right to inspect copies prior to the formal AGM hall proceedings.',
            isCorrect: false,
            citation: 'Sec. 136(1)',
            feedback: 'Incorrect. Sec. 136 explicitly grants both advance copy delivery and office inspection rights.',
          },
        ],
      },
      {
        id: 'aa3-d3',
        prompt: 'Who must sign the Board’s Report under Sec. 134(6)?',
        caseContext: 'Final execution block on Board’s Report PDF',
        requiredCitations: ['Sec. 134(6)'],
        hasVerify: true,
        verifyNote: 'Confirm Sec 134(6) signing block (Chairperson if authorised, else 2 directors incl. MD).',
        options: [
          {
            id: 'a',
            label: 'Authorised Chairperson + CEO/MD (or director in charge) & CS u/s 134(6).',
            isCorrect: true,
            citation: 'Sec. 134(6)',
            feedback:
              'Correct per review scope. Note bare Act wording carefully: Chairperson if authorised by Board, otherwise at least 2 directors (one MD if any) — verify CEO/CS signing note.',
          },
          {
            id: 'b',
            label: 'Signed solely by the CFO with zero director or Chairperson attestation.',
            isCorrect: false,
            citation: 'Sec. 134(6)',
            feedback: 'Incorrect. The CFO alone cannot sign the Board’s Report under Sec. 134(6).',
          },
          {
            id: 'c',
            label: 'Signed solely by the statutory auditor after closing the annual audit.',
            isCorrect: false,
            citation: 'Sec. 134(6)',
            feedback: 'Incorrect. Auditors sign the Audit Report, not the Board’s Report.',
          },
          {
            id: 'd',
            label: 'Signed solely by an unauthorised non-executive Chairperson without Board resolution.',
            isCorrect: false,
            citation: 'Sec. 134(6)',
            feedback: 'Incorrect. Solo Chairperson signing requires specific Board authorisation.',
          },
        ],
      },
      {
        id: 'aa3-d4',
        prompt: 'Which Rule 8(5) Board’s Report disclosures became mandatory effective 14 July 2025?',
        caseContext: 'Companies (Accounts) Second Amendment Rules, 2025',
        requiredCitations: ['Rule 8(5)(x)', 'Rule 8(5)(xiii)'],
        hasVerify: true,
        verifyNote: 'Effective 14 Jul 2025: Rule 8(5)(x) POSH stats (received, disposed, pending >90 days) & Rule 8(5)(xiii) Maternity Benefit Act compliance.',
        options: [
          {
            id: 'a',
            label: 'POSH stats (received/disposed/>90d) & Maternity Benefit compliance note.',
            isCorrect: true,
            citation: 'Rule 8(5)(x) & (xiii)',
            feedback:
              'Correct. Effective 14 Jul 2025, Board’s Reports must state POSH complaints received, disposed, and pending >90 days (no complainant names) plus compliance with the Maternity Benefit Act, 1961.',
          },
          {
            id: 'b',
            label: 'Full names, emails, and addresses of every POSH complainant employee.',
            isCorrect: false,
            citation: 'Sec. 16 POSH Act',
            feedback: 'Incorrect. Sec. 16 of POSH Act strictly prohibits publishing complainant identities.',
          },
          {
            id: 'c',
            label: 'Only listed entities over ₹1,000 Cr report Maternity Benefit compliance.',
            isCorrect: false,
            citation: 'Rule 8(5)(xiii)',
            feedback: 'Incorrect. The Maternity Benefit Act compliance statement applies broadly under Rule 8(5)(xiii).',
          },
          {
            id: 'd',
            label: 'Both disclosures are waived whenever zero complaints arose all year.',
            isCorrect: false,
            citation: 'Rule 8(5)(x)',
            feedback: 'Incorrect. Nil complaint counts must still be disclosed affirmatively.',
          },
        ],
      },
      {
        id: 'aa3-d5',
        prompt: 'Effective 14 July 2025 on MCA V3, how are AOC-1, AOC-2, and Board’s/Auditor’s Report extracts filed with AOC-4?',
        caseContext: 'MCA V3 structured e-form filing upgrade (eff. 14 Jul 2025)',
        requiredCitations: ['Rule 12 Accounts Rules', 'AOC-4 V3'],
        hasVerify: true,
        verifyNote: 'Eff. 14 Jul 2025: AOC-1 & AOC-2 are structured linked e-forms (not PDFs only), with e-form extracts of Board’s & Auditor’s Reports.',
        options: [
          {
            id: 'a',
            label: 'Structured e-forms AOC-1/AOC-2 + e-form Board’s & Auditor’s extracts.',
            isCorrect: true,
            citation: 'Accounts Rules (Jul 2025)',
            feedback:
              'Correct. Effective 14 Jul 2025, MCA V3 requires AOC-1 and AOC-2 as structured e-forms (not merely PDF attachments) alongside structured e-form extracts of the Board’s Report and Auditor’s Report.',
          },
          {
            id: 'b',
            label: 'Scanned PDF attachments alone suffice; MCA V3 dropped all e-forms.',
            isCorrect: false,
            citation: 'Accounts Rules (Jul 2025)',
            feedback: 'Incorrect. MCA V3 specifically replaced static PDF-only filing with structured linked e-forms.',
          },
          {
            id: 'c',
            label: 'Filed solely inside Form DPT-3 before the 30 June annual deadline.',
            isCorrect: false,
            citation: 'Rule 16 DPT Rules',
            feedback: 'Incorrect. Form DPT-3 covers deposits and exempted receipts, not AOC-1/AOC-2.',
          },
          {
            id: 'd',
            label: 'Mailed in physical sealed cover to the Regional Director every year.',
            isCorrect: false,
            citation: 'Rule 12 Accounts Rules',
            feedback: 'Incorrect. All filings are submitted electronically on MCA V3.',
          },
        ],
      },
    ],
  },
  {
    id: 'ch9ch10-aa4-internal-audit',
    code: 'AA4',
    chapter: 'Ch IX',
    title: 'Internal Audit (Sec. 138)',
    subtitle: 'Rule 13 applicability thresholds & who can act as internal auditor',
    briefing: [
      'Aarav’s turnover and borrowings are expanding rapidly. Check whether Sec. 138 internal audit applies and whether the statutory auditor may take the engagement.',
      'Thresholds are evaluated dynamically against the live Company Ledger on submission.',
    ],
    estimatedMinutes: 6,
    lawRefIds: ['sec138-1-internal-audit'],
    mutationSummary: 'Sets identity.internalAuditApplicable from live ledger thresholds.',
    decisions: [
      {
        id: 'aa4-d1',
        prompt: 'Which companies must appoint an internal auditor under Sec. 138(1) read with Accounts Rules?',
        caseContext: 'Evaluating internal audit trigger thresholds for Aarav',
        requiredCitations: ['Sec. 138(1)', 'Rule 13 (Accounts Rules)'],
        hasVerify: false,
        verifyNote:
          'Sec. 138(1) + Rule 13, Companies (Accounts) Rules, 2014 — internal audit thresholds (₹50 Cr paid-up / ₹200 Cr TO / ₹100 Cr loans / ₹25 Cr deposits public; ₹200 Cr / ₹100 Cr private).',
        options: [
          {
            id: 'a',
            label: 'Listed; unlisted pub. (₹50C PU/₹200C TO/₹100C loan/₹25C dep.); pvt (₹200C/₹100C).',
            isCorrect: true,
            citation: 'Sec. 138(1)',
            feedback:
              'Correct. Every listed company; unlisted public meeting ₹50 Cr paid-up, ₹200 Cr turnover, ₹100 Cr borrowings, or ₹25 Cr deposits; private meeting ₹200 Cr turnover or ₹100 Cr borrowings.',
          },
          {
            id: 'b',
            label: 'Every single registered company in India regardless of turnover or loans.',
            isCorrect: false,
            citation: 'Sec. 138(1)',
            feedback: 'Incorrect. Unlisted companies below the prescribed financial thresholds are exempt.',
          },
          {
            id: 'c',
            label: 'Only equity-listed public companies; all unlisted entities remain fully exempt.',
            isCorrect: false,
            citation: 'Sec. 138(1)',
            feedback: 'Incorrect. Large unlisted public and private companies crossing thresholds are also covered.',
          },
          {
            id: 'd',
            label: 'Only private companies having paid-up share capital ≥₹50 Cr without checking turnover.',
            isCorrect: false,
            citation: 'Sec. 138(1)',
            feedback: 'Incorrect. Private company triggers are turnover (₹200 Cr) and borrowings (₹100 Cr), not paid-up capital.',
          },
        ],
      },
      {
        id: 'aa4-d2',
        prompt: 'Who is eligible to be appointed as internal auditor under Sec. 138?',
        caseContext: 'Audit Committee shortlisting candidates for internal audit',
        requiredCitations: ['Sec. 138(1)'],
        hasVerify: true,
        verifyNote: 'Confirm whether internal auditor may be an employee of the company.',
        options: [
          {
            id: 'a',
            label: 'CA, Cost Accountant, or qualified professional u/s 138; not statutory auditor.',
            isCorrect: true,
            citation: 'Sec. 138 & Sec. 144',
            feedback:
              'Correct. Internal auditor may be a CA, Cost Accountant, or other professional decided by the Board (employee allowed), while the statutory auditor is strictly barred under Sec. 144(b).',
          },
          {
            id: 'b',
            label: 'The sitting statutory auditor firm may handle internal audit concurrently.',
            isCorrect: false,
            citation: 'Sec. 144(b)',
            feedback: 'Incorrect. Sec. 144(b) strictly prohibits statutory auditors from performing internal audit.',
          },
          {
            id: 'c',
            label: 'Only a practising Company Secretary can hold internal auditor appointments u/s 138.',
            isCorrect: false,
            citation: 'Sec. 138',
            feedback: 'Incorrect. CAs, Cost Accountants, and other Board-approved professionals are eligible.',
          },
          {
            id: 'd',
            label: 'Only a Cost Accountant in practice; Chartered Accountants are excluded under Sec. 138.',
            isCorrect: false,
            citation: 'Sec. 138',
            feedback: 'Incorrect. Both Chartered Accountants and Cost Accountants are explicitly eligible.',
          },
        ],
      },
    ],
  },
];

export const CH9_TOTAL_DECISIONS = CH9_SCENARIOS.reduce((sum, s) => sum + s.decisions.length, 0);

export function evaluateInternalAuditApplicability(ledger: CompanyLedger): boolean {
  if (ledger.identity.listed) return true;
  const paidUp = ledger.constitution.paidUpCapital ?? 0;
  const turnover = ledger.financials.pnl.revenue ?? 0;
  const chargeSum = (ledger.registers.chargeRecords ?? []).reduce((s, c) => s + (c.amount ?? 0), 0);
  const debSum = (ledger.capital.debentures ?? []).reduce((s, d) => s + (d.amount ?? 0), 0);
  const borrowings = (ledger.capital.unsecuredPromoterLoan ?? 0) + chargeSum + debSum;
  const deposits = (ledger.registers.deposits ?? []).reduce((s, d) => s + (d.amount ?? 0), 0);

  const CR = 1_00_00_000;
  if (ledger.identity.type === 'Public') {
    return (
      paidUp >= 50 * CR ||
      turnover >= 200 * CR ||
      borrowings >= 100 * CR ||
      deposits >= 25 * CR
    );
  }
  return turnover >= 200 * CR || borrowings >= 100 * CR;
}

export interface Ch9CompletionParams {
  scenarioId: Ch9Ch10Scenario['id'];
  role: CorpRole;
  eventDate: string;
  scoreTotal: number;
  passed: boolean;
  answers: Record<string, string>;
}

export function buildCh9LedgerMutations(
  ledger: CompanyLedger,
  params: Ch9CompletionParams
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
        legalAccuracy: 'Chapter IX statutory citations evaluated.',
        proceduralSequence: 'Statutory sequence checked.',
        documentAccuracy: 'Compliance documentation criteria evaluated.',
        deadlineAccuracy: 'Statutory timelines checked.',
        finalCompliance: passed ? 'Passed 7/10 Honours benchmark.' : 'Below 65/100 or rubric minimum.',
      },
    },
    summary: `Completed ${scenarioId} (${scoreTotal}/100)`,
    outcome: (passed ? 'compliant' : 'failed') as 'compliant' | 'failed',
  };

  // AA1 — strictly no ledger mutation
  if (scenarioId === 'ch9ch10-aa1-books') {
    return [];
  }

  // AA2 — clear fs_reopen_attempt flag if present when re-opening rule mastered
  if (scenarioId === 'ch9ch10-aa2-fs-nfra') {
    const d2Correct = answers['aa2-d2'] === 'a';
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: d2Correct
          ? 'AA2 Accounts Re-opening Check Cleared'
          : 'AA2 Accounts Re-opening Attempt Logged',
        detail: d2Correct
          ? 'Resolved fs_reopen_attempt flag if present; financial accounts untouched.'
          : 'Logged review attempt; financial accounts untouched.',
        patch: (current) => ({
          complianceFlags: d2Correct
            ? current.complianceFlags.map((fl) =>
                fl.type === 'fs_reopen_attempt' ? { ...fl, resolved: true } : fl
              )
            : current.complianceFlags,
          roleHistory: [roleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  // AA3 — no new filing mutations
  if (scenarioId === 'ch9ch10-aa3-board-report') {
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: 'AA3 Board Report & Sec. 136 Review Logged',
        detail: 'Existing AOC-4 filing preserved; no new filing mutations added.',
        patch: (current) => ({
          roleHistory: [roleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  // AA4 — dynamically evaluate identity.internalAuditApplicable
  if (scenarioId === 'ch9ch10-aa4-internal-audit') {
    const applicable = evaluateInternalAuditApplicability(ledger);
    return [
      {
        actorRole: role,
        assignmentId: scenarioId,
        action: `Sec. 138 Internal Audit Applicability Evaluated (${applicable ? 'Applicable' : 'Exempt'})`,
        detail: `Set identity.internalAuditApplicable = ${String(applicable)} from live ledger thresholds.`,
        patch: (current) => ({
          identity: {
            ...current.identity,
            internalAuditApplicable: evaluateInternalAuditApplicability(current),
          },
          roleHistory: [roleRecord, ...current.roleHistory],
        }),
      },
    ];
  }

  return [];
}
