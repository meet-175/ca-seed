import { makePublicDecision, makePublicModule } from './pcModuleHelper';
import type { PublicSectionModule } from './types';

export const PUBLIC_PC5_MODULES: PublicSectionModule[] = [
  // PC-5.1 — Sec 129(3) — Consolidated Financial Statements (AOC-1)
  makePublicModule({
    id: 'pc-5.1',
    chapter: 'IX',
    section: 'Sec 129(3)',
    title: 'Consolidated Financial Statements (e-Form AOC-1 / AOC-2)',
    effectiveFrom: '2025-07-14',
    lawRefIds: ['pub-sec129-3'],
    briefing:
      'Vindhya Tech Limited holds 100% of Alpha Tech Pvt Ltd (subsidiary) and 25% of an associate entity. Check CFS mandates, linked e-forms AOC-1 / AOC-2 (eff. 14 Jul 2025), and AOC-4 CFS filing deadline.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.1-cm-d1',
        prompt: 'Must Vindhya prepare Consolidated Financial Statements (CFS) and Form AOC-1 u/s 129(3)?',
        caseContext: 'Subsidiary + Associate triggers mandatory CFS',
        requiredCitations: ['Sec. 129(3)', 'Rule 5 Accounts'],
        correct: ['Yes, CFS + AOC-1 (Part A subsidiaries, Part B associates) required.', 'Sec. 129(3) · R.5', 'Correct. Having one or more subsidiaries, associate companies, or JVs requires BOTH laying Consolidated Financial Statements before the AGM AND attaching Form AOC-1 (Part A & B) to standalone statements.'],
        distractors: [
          ['No, CFS applies only if Vindhya holds 5 or more subsidiaries.', 'Sec. 129(3)', 'Even a single subsidiary, associate, or JV triggers CFS and AOC-1.'],
          ['No, only unlisted private holding companies must prepare CFS.', 'Sec. 129(3)', 'Listed public holding companies must prepare CFS and AOC-4 CFS.'],
          ['Optional whenever Alpha Tech prepares separate standalone statements.', 'Sec. 129(3)', 'Standalone subsidiary accounts never replace parent CFS.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.1-cm-d2',
        prompt: 'Which ROC form and timeline apply to filing the Consolidated Financial Statements?',
        caseContext: 'Form AOC-4 CFS — 30 days from AGM',
        requiredCitations: ['Sec. 137(1)', 'AOC-4 CFS'],
        correct: ['Form AOC-4 CFS within 30 days of AGM (with AOC-1 attached).', 'Sec. 137 · AOC-4 CFS', 'Correct. Listed/public companies file standalone financials in AOC-4 and consolidated financials in AOC-4 CFS (or XBRL as applicable) within 30 days of the AGM.'],
        distractors: [
          ['Form AOC-4 CFS within 60 days matching Form MGT-7 timing.', 'Sec. 137', 'Both AOC-4 and AOC-4 CFS are due within 30 days of AGM.'],
          ['Form FC-3 within 6 months of financial year close for all groups.', 'Sec. 381', 'FC-3 is exclusively for foreign companies operating in India.'],
          ['No filing needed once standalone AOC-4 is uploaded with MCA.', 'Sec. 137', 'Consolidated statements require separate AOC-4 CFS filing.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'CFS & AOC-1 Consolidation Checklist — Sec. 129(3)',
      content:
        'Vindhya Tech Limited (Alpha Tech 100% subsidiary + 25% associate): (1) Prepare CFS in same form/manner as standalone FS (Schedule III / Ind AS); (2) File AOC-1 Part A/B and AOC-2 as structured MCA V3 e-forms (not just PDF attachments) alongside e-form extracts of the Board’s Report and Auditor’s Report (eff. 14 Jul 2025); (3) Sign AOC-1 by same signatories as FS (Sec. 134(1)); (4) Rule 6 exemption is unavailable since Vindhya is listed; (5) File AOC-4 + AOC-4 CFS within 30 days of AGM.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.1-bm-d1',
        prompt: 'Handoff Check — Review the CM’s CFS Checklist. Is Rule 6 exemption properly ruled out?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 129(3)', 'Rule 6 Accounts'],
        isHandoffCheck: true,
        correct: ['Confirm: listed Vindhya cannot claim Rule 6 CFS exemption.', 'Sec. 129(3) · R.6', 'Correct. Rule 6 intermediate-holding-company CFS exemption applies only if the entity is NOT listed (and not in process of listing) and meets all notice/consent conditions.'],
        distractors: [
          ['Claim Rule 6 exemption simply by emailing Alpha Tech’s 2 members.', 'Rule 6 Accounts', 'Listed companies are expressly barred from the Rule 6 CFS exemption.'],
          ['Skip AOC-1 Part B because Vindhya holds only 25% in the associate.', 'Rule 5 Accounts', 'Associate threshold is ≥20%; 25% requires Part B disclosure in AOC-1.'],
          ['Delay AOC-4 CFS until the subsidiary finishes its AGM next year.', 'Sec. 137', 'Parent must lay CFS at its own AGM and file within 30 days.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.1-bm-d2',
        prompt: 'Under Sec. 129(3), is a separate CFS audit report by Vindhya’s statutory auditor required?',
        caseContext: 'Sec. 129(4) — mutatis mutandis audit applicability',
        requiredCitations: ['Sec. 129(4)'],
        correct: ['Yes, Sec. 129(4) applies preparation, adoption & audit rules to CFS.', 'Sec. 129(4)', 'Correct. Provisions relating to preparation, adoption, and audit of standalone financial statements apply mutatis mutandis to Consolidated Financial Statements.'],
        distractors: [
          ['No, standalone audit report automatically covers consolidated totals.', 'Sec. 129(4)', 'A separate audit report on CFS is legally mandatory.'],
          ['Only if consolidated turnover crosses ₹1,000 crore in the FY.', 'Sec. 129(4)', 'No turnover threshold waives CFS audit.'],
          ['Optional unless requested in writing by SEBI or stock exchange.', 'Sec. 129(4)', 'Mandatory by statute regardless of regulator request.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.1-bm-standalone-d1',
      prompt: 'Standalone Board Review — What share ownership threshold triggers "Associate Company" for AOC-1 Part B?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 2(6)'],
      correct: ['At least 20% of total voting power (or business decisions).', 'Sec. 2(6)', 'Correct. Post-2017 amendment, "significant influence" means control of at least 20% of total voting power, or control of/participation in business decisions under an agreement.'],
      distractors: [
        ['Strictly more than 50% of total equity voting power.', 'Sec. 2(87)', 'More than 50% defines a subsidiary, not an associate.'],
        ['Minimum 10% indirect equity holding by natural persons only.', 'Sec. 90', '10% defines Significant Beneficial Owner (SBO), not associate.'],
        ['Minimum 5% share holding in any listed competitor entity.', 'Sec. 2(6)', 'Statutory threshold is 20% voting power, not 5%.'],
      ],
    }),
    verifyFlags: ['Sec 129(3)', 'AOC-1', 'AOC-4 CFS'],
  }),

  // PC-5.2 — Sec 134 — Board's Report & Annual Evaluation
  makePublicModule({
    id: 'pc-5.2',
    chapter: 'IX',
    section: 'Sec 134',
    title: 'Board’s Report & Annual Evaluation Disclosures',
    effectiveFrom: '2025-07-14',
    lawRefIds: ['pub-sec134'],
    briefing:
      'Vindhya Tech Limited is finalising its annual Financial Statements and Board’s Report. Verify Sec. 134(1) signing rules, Directors’ Responsibility Statement, annual Board evaluation, and updated Rule 8(5) POSH & Maternity Benefit disclosures (eff. 14 Jul 2025).',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.2-cm-d1',
        prompt: 'Who must sign the Financial Statements under Sec. 134(1) after Board approval?',
        caseContext: 'Sec. 134(1) statutory signing mandate',
        requiredCitations: ['Sec. 134(1)'],
        correct: ['Chairperson (or 2 directors incl. MD) + CEO, CFO & CS (if appointed).', 'Sec. 134(1)', 'Correct. Signed on behalf of the Board by the Chairperson (if authorised) or 2 directors (one being MD, if any), AND by the CEO, CFO, and Company Secretary wherever appointed.'],
        distractors: [
          ['Single independent director alone even when MD, CFO & CS exist.', 'Sec. 134(1)', 'Multiple officers (MD/2 directors + CEO, CFO, CS) must sign where appointed.'],
          ['Only the statutory auditor and Audit Committee external advisor.', 'Sec. 134(1)', 'Auditors sign the Audit Report, not the Financial Statements u/s 134(1).'],
          ['Promoter holding ≥51% equity even without holding director office.', 'Sec. 134(1)', 'Non-director promoters cannot sign Financial Statements.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.2-cm-d2',
        prompt: 'Does Vindhya have to disclose formal annual performance evaluation of the Board in its Board’s Report?',
        caseContext: 'Sec. 134(3)(p) & Rule 8(4) Accounts Rules',
        requiredCitations: ['Sec. 134(3)(p)', 'Rule 8(4) Accounts'],
        correct: ['Yes, listed cos (and public ≥ ₹25 Cr PU) must disclose evaluation.', 'Sec. 134(3)(p) · R.8(4)', 'Correct. Every listed company — and every other public company with paid-up capital ≥ ₹25 Cr — must include a statement indicating the manner of formal annual evaluation of the Board, committees, and individual directors.'],
        distractors: [
          ['No, evaluation applies only to public companies with ≥ ₹25 Cr PU.', 'Sec. 134(3)(p)', 'Listed companies MUST disclose regardless of paid-up capital (₹8 Cr here).'],
          ['No, annual evaluation is voluntary best practice without disclosure.', 'Sec. 134(3)(p)', 'It is a mandatory statutory disclosure in the Board’s Report.'],
          ['Only if shareholders pass a Special Resolution demanding evaluation.', 'Sec. 134(3)(p)', 'No shareholder request is needed; it applies every year.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.2-cm-d3',
        prompt: 'Which additional Board’s Report disclosures took effect from 14 July 2025 under Rule 8(5)?',
        caseContext: 'Companies (Accounts) Second Amendment Rules, 2025',
        requiredCitations: ['Rule 8(5)(x)', 'Rule 8(5)(xiii)'],
        verifyNote: 'Effective 14 Jul 2025: Rule 8(5)(x) expanded POSH complaint counts and Rule 8(5)(xiii) Maternity Benefit Act compliance statement.',
        correct: ['POSH complaint counts (Rule 8(5)(x)) and Maternity Benefit compliance.', 'Rule 8(5)(x) & (xiii)', 'Correct. Effective 14 Jul 2025, Board’s Reports must state POSH complaints received/disposed/pending >90 days (no identities) and confirm compliance with the Maternity Benefit Act, 1961.'],
        distractors: [
          ['Full complainant names and home addresses appended to Board’s Report.', 'Sec. 16 POSH Act', 'Publishing complainant or respondent identities violates Sec. 16 of POSH Act.'],
          ['Mandatory quarterly dividend payout forecasts signed by all auditors.', 'Rule 8(5)', 'Rule 8(5) does not mandate quarterly dividend forecasts.'],
          ['Individual employee medical certificates filed publicly on MCA portal.', 'Rule 8(5)(xiii)', 'Only an affirmative compliance statement is required, never private medical files.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Board’s Report & Signing Checklist — Sec. 134',
      content:
        'Vindhya Tech Limited (listed, ₹8 Cr PU): (1) FS signing u/s 134(1) — Chairperson (or 2 directors incl. MD) + CEO + CFO + CS; (2) Mandatory Directors’ Responsibility Statement u/s 134(5) (6 confirmations incl. IFC for listed co.!); (3) Formal annual Board/committee/director evaluation statement u/s 134(3)(p) (listed trigger); (4) Web-link to MGT-7 (not full MGT-9); (5) Rule 8(5)(x) POSH counts (received, disposed, pending >90 days) & Rule 8(5)(xiii) Maternity Benefit Act compliance statement (eff. 14 Jul 2025); (6) Auditor qualification responses u/s 134(3)(f); (7) Signed by Chairperson (or ≥2 directors incl. MD) u/s 134(6).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.2-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Sec. 134 Checklist. Are IFC and evaluation disclosures properly included?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 134(3)(p)', 'Sec. 134(5)(e)'],
        isHandoffCheck: true,
        correct: ['Confirm: IFC in DRS (listed), Board evaluation & proper sign-offs.', 'Sec. 134', 'Correct. Sec. 134(5)(e) Internal Financial Controls (IFC) confirmation inside the DRS applies specifically to listed companies, alongside formal Board evaluation u/s 134(3)(p).'],
        distractors: [
          ['Delete IFC statement from DRS; IFC applies strictly to banks only.', 'Sec. 134(5)(e)', 'Sec. 134(5)(e) IFC confirmation is mandatory for ALL listed companies.'],
          ['Allow the Board’s Report to omit comments on auditor qualifications.', 'Sec. 134(3)(f)', 'Board must give explanations/comments on every auditor qualification.'],
          ['Approve unsigned PDF Financial Statements to meet filing deadline.', 'Sec. 134(1)', 'FS must be signed by Board + KMP before going to the auditor & filing.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.2-bm-d2',
        prompt: 'Which Sec. 134(5) Directors’ Responsibility Statement item applies uniquely to listed companies?',
        caseContext: 'Clause (e) — Internal Financial Controls (IFC)',
        requiredCitations: ['Sec. 134(5)(e)'],
        correct: ['That adequate internal financial controls (IFC) were laid down & effective.', 'Sec. 134(5)(e)', 'Correct. Clause (e) confirming that directors had laid down adequate internal financial controls which are operating effectively applies specifically to listed companies.'],
        distractors: [
          ['Confirming that applicable accounting standards were followed cleanly.', 'Sec. 134(5)(a)', 'Accounting standards compliance applies to ALL companies.'],
          ['Confirming preparation of accounts on a going concern basis.', 'Sec. 134(5)(d)', 'Going concern assumption applies to ALL companies.'],
          ['Confirming proper care for safeguarding assets and preventing fraud.', 'Sec. 134(5)(c)', 'Asset safeguarding applies to ALL companies, not just listed.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.2-bm-standalone-d1',
      prompt: 'Standalone Board Review — What statutory penalty applies to the company u/s 134(8) for non-compliance?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 134(8)'],
      verifyNote: 'Post-2020 amendment: ₹3 lakh on company; ₹50,000 on every officer in default.',
      correct: ['₹3 lakh on the company and ₹50,000 on each officer in default.', 'Sec. 134(8)', 'Correct. Post-2020 decriminalisation, Sec. 134(8) imposes a penalty of ₹3 lakh on the company and ₹50,000 on every officer who is in default.'],
      distractors: [
        ['Up to 7 years imprisonment with ₹10 crore minimum company fine.', 'Sec. 134(8)', 'That resembles Sec. 76A deposit defaults, not Sec. 134(8).'],
        ['₹10,000 warning notice only with zero officer-level penalties.', 'Sec. 134(8)', 'Penalty is ₹3L company and ₹50k per defaulting officer.'],
        ['Mandatory suspension of stock exchange trading for 6 months.', 'Sec. 134(8)', 'Sec. 134(8) prescribes fixed monetary penalties.'],
      ],
    }),
    verifyFlags: ['Sec 134', 'Rule 8(4)'],
  }),

  // PC-5.3 — Sec 135 — CSR Applicability, Committee & 2% Spend
  makePublicModule({
    id: 'pc-5.3',
    chapter: 'IX',
    section: 'Sec 135',
    title: 'CSR Applicability, Committee & 2% Spend Mandate',
    effectiveFrom: '2026-05-27',
    lawRefIds: ['pub-sec135'],
    briefing:
      'Vindhya Tech Limited earned ₹6.2 Cr net profit last FY (net worth ₹65 Cr, turnover ₹220 Cr), with average 3-year net profits of ₹5 Cr. Assess CSR applicability, CSR Committee need, unspent-amount rules, and the 27 May 2026 ZCZP Social Stock Exchange cap.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.3-cm-d1',
        prompt: 'Is CSR applicable to Vindhya (NP ₹6.2 Cr), and how much must it spend this FY?',
        caseContext: 'Sec. 135(1) & 135(5) — ≥ ₹5 Cr NP trigger, 2% spend',
        requiredCitations: ['Sec. 135(1)', 'Sec. 135(5)'],
        correct: ['Yes (NP ≥ ₹5 Cr); spend ≥ 2% of 3-yr avg NP = ₹10 lakh.', 'Sec. 135(1) & (5)', 'Correct. CSR triggers if net worth ≥ ₹500 Cr OR turnover ≥ ₹1,000 Cr OR net profit ≥ ₹5 Cr during immediately preceding FY. Mandatory spend = 2% × ₹5 Cr = ₹10 lakh.'],
        distractors: [
          ['No, CSR triggers strictly only when net worth crosses ₹500 Cr.', 'Sec. 135(1)', 'Any ONE of the three triggers (₹500 Cr NW / ₹1,000 Cr TO / ₹5 Cr NP) suffices.'],
          ['Yes; spend ≥ 5% of preceding FY net profit (₹31 lakh total).', 'Sec. 135(5)', 'Statutory minimum is 2% of average 3-yr net profit, not 5%.'],
          ['No, listed companies below ₹10 Cr paid-up capital stay exempt.', 'Sec. 135(1)', 'Paid-up capital is not one of the CSR criteria.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.3-cm-d2',
        prompt: 'With ₹10 lakh CSR obligation (≤ ₹50 lakh), must Vindhya constitute a separate CSR Committee?',
        caseContext: 'Sec. 135(9) post-2021 relaxation',
        requiredCitations: ['Sec. 135(9)'],
        correct: ['No, u/s 135(9) the Board discharges CSR functions when ≤ ₹50 lakh.', 'Sec. 135(9)', 'Correct. Under Sec. 135(9) (eff. 22-01-2021), where the amount required to be spent does NOT exceed ₹50 lakh, a separate CSR Committee is not required and the Board performs its functions directly.'],
        distractors: [
          ['Yes, every CSR company needs 3 directors incl. 2 IDs always.', 'Sec. 135(9)', 'Sec. 135(9) waives the separate committee up to ₹50 lakh obligation.'],
          ['Yes, must form a 5-member committee headed by external NGO lead.', 'Sec. 135(9)', 'No external NGO committee requirement exists.'],
          ['No, CSR obligation itself is completely waived below ₹50 lakh.', 'Sec. 135(9)', 'Only the COMMITTEE is waived; the ₹10 lakh spend remains mandatory!'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.3-cm-d3',
        prompt: 'Effective 27 May 2026, which Social Stock Exchange instrument qualifies as eligible CSR spend (and cap)?',
        caseContext: 'CSR Amendment Rules, 2026 — ZCZP up to 10%',
        requiredCitations: ['Sec. 135', 'CSR Rules (2026)'],
        verifyNote: 'Effective 27 May 2026: subscription to Zero Coupon Zero Principal (ZCZP) instruments listed on Social Stock Exchange (SSE) eligible up to 10% of mandatory CSR obligation under the updated Schedule VII entry.',
        correct: ['ZCZP instruments on Social Stock Exchange up to 10% of CSR obligation.', 'CSR Rules (2026)', 'Correct. Effective 27 May 2026, companies may deploy up to 10% of their mandatory CSR obligation into Zero Coupon Zero Principal (ZCZP) instruments issued by eligible NPOs on the Social Stock Exchange under the updated Schedule VII entry.'],
        distractors: [
          ['Unsecured promoter debentures up to 50% of preceding year net profit.', 'CSR Rules', 'Promoter debentures do not qualify as CSR expenditure.'],
          ['Listed equity shares of any blue-chip PSU company without any limit.', 'CSR Rules', 'Equity shares are profit-seeking investments, not eligible CSR.'],
          ['Social Stock Exchange instruments remain strictly barred for CSR use.', 'CSR Rules (2026)', 'Eff. 27 May 2026, ZCZP instruments on SSE are allowed up to 10%.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'CSR Compliance & Unspent Fund Plan — Sec. 135',
      content:
        'Vindhya Tech Limited (preceding FY NP ₹6.2 Cr; 3-yr avg ₹5 Cr): (1) CSR MANDATORY — target spend = ₹10 lakh (2%); (2) Separate CSR Committee waived u/s 135(9) since obligation ≤ ₹50 lakh (Board handles directly); (3) Unspent OTHER than ongoing project → transfer to Schedule VII fund within 6 months of FY end; (4) Unspent ONGOING project → transfer to Unspent CSR Account within 30 days of FY end & spend in 3 FYs (else Sch VII fund in 30d); (5) Excess spend set-off allowed for 3 succeeding FYs; (6) ZCZP on Social Stock Exchange eligible up to 10% under updated Schedule VII entry (eff. 27 May 2026).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.3-bm-d1',
        prompt: 'Handoff Check — Review the CM’s CSR Plan. Are the 30-day and 6-month unspent rules accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 135(5)–(6)'],
        isHandoffCheck: true,
        correct: ['Confirm: ₹10L spend, ongoing 30d / 3-yr, other 6m to Sch VII.', 'Sec. 135(5)–(6)', 'Correct. Ongoing project unspent money moves in 30 days (3-yr window); non-ongoing moves to a Schedule VII fund within 6 months of FY end.'],
        distractors: [
          ['Carry forward all unspent non-ongoing CSR cash indefinitely.', 'Sec. 135(5)', 'Unspent non-ongoing CSR amounts MUST go to a Schedule VII fund within 6 months.'],
          ['Eliminate the ₹10 lakh spend since committee is waived u/s 135(9).', 'Sec. 135(9)', 'Waiving the committee never waives the 2% spend obligation.'],
          ['Report CSR purely as general charity donations to political parties.', 'Rule 2(1)(d) CSR', 'Political party contributions do NOT qualify as CSR expenditure.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.3-bm-d2',
        prompt: 'What penalty applies u/s 135(7) if Vindhya fails to spend OR transfer ₹10 lakh on time?',
        caseContext: '2× unspent amount or ₹1 Cr (whichever less)',
        requiredCitations: ['Sec. 135(7)'],
        correct: ['Company: lower of 2× unspent or ₹1 Cr; Officer: 1/10th or ₹2L.', 'Sec. 135(7)', 'Correct. Company pays twice the transfer-default amount or ₹1 Cr (whichever less); defaulting officers pay 1/10th of the default amount or ₹2 lakh (whichever less).'],
        distractors: [
          ['Up to 3 years imprisonment for Board members and ₹5 Cr fine.', 'Sec. 135(7)', 'CSR default u/s 135(7) was decriminalised to monetary penalty only.'],
          ['Explaining reasons in Board’s Report removes all transfer duties.', 'Sec. 135(5)–(7)', 'Post-2021 amendment, merely explaining no longer avoids mandatory transfer.'],
          ['Flat ₹25,000 fee irrespective of total unspent CSR balance.', 'Sec. 135(7)', 'Penalty scales at 2× unspent amount (capped at ₹1 Cr).'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.3-bm-standalone-d1',
      prompt: 'Standalone Board Review — When is independent CSR Impact Assessment mandatory?',
      caseContext: 'Rule 8(3) CSR Policy Rules, 2014',
      requiredCitations: ['Rule 8(3) CSR Rules'],
      correct: ['Avg CSR obligation ≥ ₹10 Cr (last 3 FYs) on projects ≥ ₹1 Cr.', 'Rule 8(3) CSR', 'Correct. Companies with average CSR obligation of ₹10 Cr or more in the 3 immediately preceding FYs must undertake impact assessment of projects having outlays ≥ ₹1 Cr (completed ≥1 yr earlier).'],
      distractors: [
        ['For every single company crossing ₹50 lakh net profit threshold.', 'Rule 8(3) CSR', 'Only ≥₹10 Cr avg CSR obligation triggers mandatory impact assessment.'],
        ['Whenever the CSR Committee is replaced by the Board u/s 135(9).', 'Sec. 135(9)', '≤₹50L companies are far below the ₹10 Cr impact assessment trigger.'],
        ['Only for foreign branch offices operating inside India u/s 380.', 'Rule 8(3) CSR', 'Impact assessment applies based on the ₹10 Cr CSR obligation threshold.'],
      ],
    }),
    verifyFlags: ['Sec 135', 'CSR Rules'],
  }),

  // PC-5.4 — Sec 138 — Mandatory Internal Audit
  makePublicModule({
    id: 'pc-5.4',
    chapter: 'IX',
    section: 'Sec 138',
    title: 'Mandatory Internal Audit for Listed/Public Companies',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec138'],
    briefing:
      'Verify whether Internal Audit u/s 138 applies to listed Vindhya Tech Limited (paid-up ₹8 Cr, turnover ₹220 Cr) AND check unlisted public thresholds and eligible internal auditors.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.4-cm-d1',
        prompt: 'Does Sec. 138 internal audit apply to Vindhya Tech Limited (listed, ₹8 Cr paid-up)?',
        caseContext: 'Rule 13(1)(a) Accounts Rules — every listed company',
        requiredCitations: ['Sec. 138', 'Rule 13(1)(a)'],
        correct: ['Yes, EVERY listed company must appoint an internal auditor.', 'Rule 13(1)(a)', 'Correct. Internal audit is mandatory for EVERY listed company regardless of paid-up capital, turnover, loans, or deposits.'],
        distractors: [
          ['No, paid-up capital must exceed ₹50 Cr for listed companies too.', 'Rule 13(1)(b)', 'The ₹50 Cr PU / ₹200 Cr TO / ₹100 Cr loan / ₹25 Cr deposit tests apply to UNLISTED public companies.'],
          ['No, internal audit applies strictly to banks and NBFC entities.', 'Rule 13(1)', 'Applies to all listed cos and qualifying unlisted public/private cos.'],
          ['Optional if the company already maintains a statutory auditor.', 'Sec. 138', 'Statutory audit never replaces mandatory internal audit.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.4-cm-d2',
        prompt: 'Who may be appointed as internal auditor under Sec. 138(1)?',
        caseContext: 'Employee allowed; statutory auditor independence rule',
        requiredCitations: ['Sec. 138(1)', 'Sec. 144'],
        correct: ['CA, Cost Accountant, or other professional (may be an employee).', 'Sec. 138(1)', 'Correct. Internal auditor may be a CA (practising or not), Cost Accountant, or other professional decided by the Board — and MAY be an employee, though the statutory auditor CANNOT provide internal audit (Sec. 144(b)).'],
        distractors: [
          ['The same statutory audit firm performing the annual audit.', 'Sec. 144(b)', 'Sec. 144(b) strictly prohibits statutory auditors from rendering internal audit.'],
          ['Only an external practising CA firm empanelled with the C&AG.', 'Sec. 138(1)', 'Even a qualified in-house employee can be appointed internal auditor.'],
          ['Any non-graduate shareholder holding 10% voting equity stake.', 'Sec. 138(1)', 'Must be a CA, Cost Accountant, or other Board-approved professional.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'note',
      title: 'Internal Audit Mandate & Threshold Sheet — Sec. 138',
      content:
        'Vindhya Tech Limited (listed): Internal Audit MANDATORY u/s 138 / Rule 13(1)(a). For unlisted public subsidiary comparison — triggers if ANY met in preceding FY: Paid-up ≥ ₹50 Cr, OR Turnover ≥ ₹200 Cr, OR Outstanding loans/borrowings from banks/PFIs > ₹100 Cr at any point, OR Outstanding deposits ≥ ₹25 Cr at any point. Note: Statutory auditor barred from acting as internal auditor (Sec. 144(b)). Board + Audit Committee define scope/periodicity.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.4-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Internal Audit Sheet. Are Sec. 138 triggers and Sec. 144(b) ban accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 138', 'Sec. 144(b)'],
        isHandoffCheck: true,
        correct: ['Confirm: mandatory for listed; statutory auditor barred u/s 144(b).', 'Sec. 138 · 144(b)', 'Correct. Listed status automatically mandates internal audit, and Sec. 144(b) prohibits the statutory auditor from simultaneously rendering internal audit services.'],
        distractors: [
          ['Save cost by assigning internal audit to Vindhya’s statutory auditor.', 'Sec. 144(b)', 'Direct violation of Sec. 144(b) auditor independence prohibition.'],
          ['Waive internal audit since Alpha Tech is only a small subsidiary.', 'Rule 13(1)(a)', 'Parent’s listed status mandates internal audit unconditionally.'],
          ['Fix ₹200 Cr turnover as the threshold for private subsidiaries too.', 'Rule 13(1)(c)', 'Private companies have two tests only: TO ≥ ₹200 Cr OR loans > ₹100 Cr.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.4-bm-d2',
        prompt: 'Which unlisted public company threshold checks "at any point of time" during the preceding FY?',
        caseContext: 'Rule 13(1)(b)(iii)–(iv) peak-balance test',
        requiredCitations: ['Rule 13(1)(b) Accounts'],
        correct: ['Loans/borrowings > ₹100 Cr OR deposits ≥ ₹25 Cr at any point.', 'Rule 13(1)(b)', 'Correct. Unlike paid-up capital and turnover, outstanding bank/PFI loans (> ₹100 Cr) and deposits (≥ ₹25 Cr) are tested at ANY point of time during the preceding FY.'],
        distractors: [
          ['Strictly year-end balances as on 31 March midnight only.', 'Rule 13(1)(b)', 'Mid-year peak exceeding ₹100 Cr loans or ₹25 Cr deposits triggers internal audit.'],
          ['Only unpaid trade creditor invoices aged over 180 calendar days.', 'Rule 13(1)(b)', 'Rule 13 covers bank/PFI loans and deposits, not trade creditors.'],
          ['Aggregate authorised share capital ceiling printed in the MOA.', 'Rule 13(1)(b)', 'Threshold is paid-up share capital (≥₹50 Cr), not authorised.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.4-bm-standalone-d1',
      prompt: 'Standalone Board Review — Which two tests trigger internal audit for a private company?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Rule 13(1)(c) Accounts'],
      correct: ['Turnover ≥ ₹200 Cr OR bank/PFI loans > ₹100 Cr at any point.', 'Rule 13(1)(c)', 'Correct. Private companies trigger Sec. 138 only on turnover ≥ ₹200 Cr or loans/borrowings from banks/PFIs > ₹100 Cr (paid-up capital and deposits do not apply to private companies).'],
      distractors: [
        ['Paid-up capital ≥ ₹10 Cr OR net profit ≥ ₹5 Cr during last FY.', 'Rule 13(1)(c)', 'Those relate to MGT-8 and CSR, not private-company internal audit.'],
        ['Every single private company having more than 20 employees.', 'Rule 13(1)(c)', 'Employee count does not trigger Sec. 138 internal audit.'],
        ['Any private company holding a wholly-owned subsidiary in India.', 'Rule 13(1)(c)', 'Holding structure alone does not trigger internal audit for private companies.'],
      ],
    }),
    verifyFlags: ['Sec 138', 'Rule 13 Accounts', 'Sec 144(b)'],
  }),

  // PC-5.5 — Sec 139(2) — Mandatory Auditor Rotation
  makePublicModule({
    id: 'pc-5.5',
    chapter: 'X',
    section: 'Sec 139(2)',
    title: 'Mandatory Auditor Rotation (5-Year / 10-Year Term)',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec139-2'],
    briefing:
      'Vindhya Tech Limited’s current statutory audit firm (M/s Shah & Mehta, CA) is completing its second consecutive 5-year term (10 years total). Evaluate cooling-off and common-partner restrictions.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.5-cm-d1',
        prompt: 'What are the maximum consecutive terms and cooling-off period u/s 139(2)?',
        caseContext: 'Individual (1×5) vs Firm (2×5) + 5-yr cooling off',
        requiredCitations: ['Sec. 139(2)'],
        correct: ['Individual: 1×5 yrs; Firm: 2×5 yrs; both face 5-yr cooling-off.', 'Sec. 139(2)', 'Correct. Listed and prescribed companies cannot appoint/reappoint an individual auditor for >1 term of 5 consecutive years, or an audit firm for >2 terms of 5 consecutive years (10 yrs). Cooling-off period = 5 years.'],
        distractors: [
          ['Individual: 2×5 yrs; Firm: 3×5 yrs; 2-year cooling-off period.', 'Sec. 139(2)', 'Statutory caps are 1×5 (individual), 2×5 (firm), and 5-year cooling-off.'],
          ['Rotation applies only to sole practitioners, never partnership firms.', 'Sec. 139(2)', 'Both individual auditors and audit firms are subject to rotation.'],
          ['Audit firms may be reappointed forever with a Special Resolution.', 'Sec. 139(2)', 'Even a Special Resolution cannot bypass Sec. 139(2) rotation limits.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.5-cm-d2',
        prompt: 'Can Vindhya appoint a new firm "M/s Mehta & Kapoor" if partner CA Mehta is common to both firms?',
        caseContext: 'Sec. 139(2) second proviso — common partner bar',
        requiredCitations: ['Sec. 139(2) proviso'],
        correct: ['No, a firm sharing a common partner is barred for 5 years.', 'Sec. 139(2) proviso', 'Correct. On the date of appointment, no audit firm having a common partner(s) to the outgoing audit firm whose tenure expired shall be eligible for appointment for 5 years.'],
        distractors: [
          ['Yes, because the new firm holds a distinct ICAI registration number.', 'Sec. 139(2) proviso', 'Changing FRN does not cure having a common partner with the retiring firm.'],
          ['Yes, if CA Mehta signs strictly under a different partner’s name.', 'Sec. 139(2) proviso', 'Any common partner disqualifies the entire new firm during cooling-off.'],
          ['Yes, whenever the Audit Committee passes a unanimous vote.', 'Sec. 139(2) proviso', 'Committee approval cannot override the statutory common-partner bar.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Auditor Rotation & Selection Checklist — Sec. 139(2)',
      content:
        'Vindhya Tech Limited (listed): M/s Shah & Mehta completing 2×5 = 10 consecutive years → MANDATORY ROTATION. (1) 5-year cooling-off applies to outgoing firm & any firm with a common partner (or same network — Rule 6(3)); (2) Audit Committee recommends incoming eligible firm to Board → GM appointment (Sec. 139(1)); (3) Obtain written consent + Sec. 141 eligibility cert before appointment; (4) File Form ADT-1 within 15 days of AGM.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.5-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Rotation Checklist. Are cooling-off, network rule, and ADT-1 accurate?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 139(1)–(2)', 'Rule 6(3)'],
        isHandoffCheck: true,
        correct: ['Confirm: 5-yr cooling-off, no common partner/network, ADT-1 in 15d.', 'Sec. 139 · R.6(3)', 'Correct. Outgoing firm, common-partner firms, and same-network firms are disqualified for 5 years; file ADT-1 within 15 days of AGM.'],
        distractors: [
          ['Reappoint M/s Shah & Mehta for a third 5-year term via SR.', 'Sec. 139(2)', 'Firm cap is strictly 2 consecutive terms of 5 years (10 yrs).'],
          ['File Form ADT-1 within 30 days instead of 15 days of AGM.', 'Sec. 139(1) · R.4(2)', 'ADT-1 deadline is 15 days from the meeting appointing the auditor.'],
          ['Allow network affiliate firm under same brand to take over audit.', 'Rule 6(3) Audit', 'Same-network firms fall within the 5-year cooling-off bar.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.5-bm-d2',
        prompt: 'Which unlisted public company class must also follow Sec. 139(2) mandatory auditor rotation?',
        caseContext: 'Rule 5 Audit & Auditors Rules, 2014',
        requiredCitations: ['Rule 5 Audit Rules'],
        correct: ['Paid-up ≥ ₹10 Cr, or borrowings/deposits from banks/PFIs ≥ ₹50 Cr.', 'Rule 5 Audit Rules', 'Correct. Rule 5 covers: all listed cos; unlisted public cos with PU ≥ ₹10 Cr; private cos with PU ≥ ₹50 Cr; and ALL cos with public borrowings from banks/PFIs or public deposits ≥ ₹50 Cr.'],
        distractors: [
          ['Only unlisted public companies with paid-up capital ≥ ₹500 Cr.', 'Rule 5', 'Unlisted public threshold is ₹10 Cr PU (or ≥₹50 Cr borrowings/deposits).'],
          ['Every unlisted private company with turnover above ₹10 Cr.', 'Rule 5', 'Private threshold is ₹50 Cr PU (or ≥₹50 Cr borrowings/deposits).'],
          ['One Person Companies and Small Companies regardless of debt.', 'Sec. 139(2)', 'OPCs and Small Companies are expressly excluded from rotation.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.5-bm-standalone-d1',
      prompt: 'Standalone Board Review — Within how many days of AGM must Form ADT-1 be filed for the new auditor?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 139(1) proviso', 'Rule 4(2)'],
      correct: ['Within 15 days of the meeting in which the auditor is appointed.', 'Rule 4(2) Audit', 'Correct. Form ADT-1 must be filed by the company within 15 days of the meeting in which the auditor is appointed.'],
      distractors: [
        ['Within 30 days matching Form AOC-4 and Form MGT-15 deadlines.', 'Rule 4(2)', 'ADT-1 is a strict 15-day filing, not 30 days.'],
        ['Within 60 days matching annual return Form MGT-7 deadlines.', 'Rule 4(2)', 'Statutory filing window is 15 days from appointment meeting.'],
        ['Only after the new auditor completes their first annual audit.', 'Rule 4(2)', 'ADT-1 must be filed within 15 days of appointment, well before audit starts.'],
      ],
    }),
    verifyFlags: ['Sec 139(2)', 'ADT-1'],
  }),

  // PC-5.6 — Sec 143(12) & 132 — Fraud Reporting (ADT-4) & NFRA Oversight
  makePublicModule({
    id: 'pc-5.6',
    chapter: 'X',
    section: 'Sec 143(12) & 132',
    title: 'Fraud Reporting (ADT-4) & NFRA Oversight',
    effectiveFrom: '2025-07-14',
    lawRefIds: ['pub-sec143-12', 'pub-sec132'],
    briefing:
      'During audit of Vindhya Tech Limited (listed — falls under NFRA oversight!), the statutory auditor detected a suspected ₹1.4 Cr procurement fraud by two employees. Trace the exact 2 + 45 + 15 day electronic ADT-4 timeline (eff. 14 Jul 2025) and NFRA authority.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.6-cm-d1',
        prompt: 'What is the exact Sec. 143(12) / Rule 13 reporting timeline for a suspected ₹1.4 Cr fraud?',
        caseContext: '≥ ₹1 Cr threshold: 2d + 45d + 15d = max 62 days',
        requiredCitations: ['Sec. 143(12)', 'Rule 13 Audit'],
        correct: ['2d to Board/AC, wait 45d for reply, then 15d to CG in ADT-4.', 'Sec. 143(12) · R.13', 'Correct. Eff. 14 Jul 2025, for fraud ≥ ₹1 Cr: auditor reports to Board/Audit Committee within 2 days, seeks reply within 45 days, and files electronic Form ADT-4 on MCA V3 (replaces sealed cover/post) within 15 days (max 62 days total).'],
        distractors: [
          ['Report to CG directly inside 7 days without informing the Board.', 'Rule 13 Audit', 'Auditor must notify Board/AC first (2 days) and allow 45 days for reply.'],
          ['30 days to Board, 30 days for reply, and 30 days to CG (90d).', 'Rule 13 Audit', 'Exact Rule 13 timeline is 2 + 45 + 15 days (= max 62 days).'],
          ['Disclose solely inside Board’s Report without filing Form ADT-4.', 'Rule 13 Audit', 'Below ₹1 Cr goes to Board/AC only; ≥₹1 Cr requires ADT-4 to CG!'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.6-cm-d2',
        prompt: 'Does Vindhya Tech Limited (listed) fall under NFRA oversight u/s 132 & NFRA Rules, 2018?',
        caseContext: 'Rule 3 NFRA Rules — all listed entities',
        requiredCitations: ['Sec. 132(2)', 'Rule 3 NFRA Rules'],
        correct: ['Yes, ALL listed companies fall under NFRA oversight & NFRA-1.', 'Rule 3 NFRA Rules', 'Correct. NFRA governs ALL companies whose securities are listed in India or outside India, plus prescribed unlisted public cos (PU ≥ ₹500 Cr, TO ≥ ₹1,000 Cr, or loans/deposits ≥ ₹500 Cr), banks, insurance & electricity cos.'],
        distractors: [
          ['No, NFRA covers only companies with paid-up capital ≥ ₹500 Cr.', 'Rule 3 NFRA', 'The ₹500 Cr PU / ₹1,000 Cr TO threshold applies to UNLISTED public companies.'],
          ['No, NFRA monitors only statutory auditors of Govt PSUs exclusively.', 'Rule 3 NFRA', 'NFRA covers all listed companies, banks, insurance, and large unlisted public cos.'],
          ['Optional unless requested by the Institute of Chartered Accountants.', 'Sec. 132', 'NFRA exercises independent statutory oversight over its covered classes.'],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'Fraud Escalation & NFRA Oversight Brief — Sec. 143(12) & 132',
      content:
        'Suspected ₹1.4 Cr procurement fraud (≥ ₹1 Cr threshold): (1) Auditor notifies Board / Audit Committee within 2 days of knowledge; (2) Board / AC must submit written observations within 45 days; (3) Auditor submits electronic Form ADT-4 on MCA V3 (eff. 14 Jul 2025 — replaces sealed cover/post) + observations (or note if no reply) to Secretary, MCA within 15 days (max 62 days total); (4) Note: if fraud were < ₹1 Cr, report to Board/AC in 2 days only + disclose in Board’s Report (no ADT-4); (5) Listed Vindhya is under NFRA oversight (auditor files annual NFRA-2).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.6-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Fraud Brief. Are 2 + 45 + 15 day ADT-4 and NFRA oversight exact?',
        caseContext: 'Cross-role verification of CM handoff artifact',
        requiredCitations: ['Sec. 143(12)', 'Sec. 132'],
        isHandoffCheck: true,
        correct: ['Confirm: 2d Board/AC, 45d reply, 15d ADT-4 (max 62d); NFRA applies.', 'Sec. 143(12) · 132', 'Correct. Every milestone (2d, 45d, 15d = 62d max) and NFRA jurisdiction over listed companies are properly verified.'],
        distractors: [
          ['Withhold Board reply for 90 days so ADT-4 filing gets delayed.', 'Rule 13 Audit', 'Even with zero reply after 45 days, auditor MUST file ADT-4 within 15 days.'],
          ['Suppress the fraud report since two junior employees caused it.', 'Sec. 143(12)', 'Fraud by officers OR employees ≥ ₹1 Cr triggers mandatory ADT-4.'],
          ['Instruct auditor to report fraud solely to stock exchange email.', 'Sec. 143(12)', 'Statutory filing must go to Central Government (MCA) in Form ADT-4.'],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.6-bm-d2',
        prompt: 'If a second fraud of ₹35 lakh (< ₹1 Cr) is found, what reporting rule applies?',
        caseContext: 'Rule 13(3) — below ₹1 Cr threshold',
        requiredCitations: ['Rule 13(3)–(4) Audit'],
        correct: ['Auditor reports to Board/AC in 2d; disclose in Board’s Report.', 'Rule 13(3)–(4)', 'Correct. For fraud involving less than ₹1 Cr, the auditor reports to the Board/Audit Committee within 2 days (no ADT-4 to CG), and details must be disclosed in the Board’s Report.'],
        distractors: [
          ['File Form ADT-4 with Central Government inside 24 hours flat.', 'Rule 13(1)', 'ADT-4 to CG applies only when suspected fraud is ≥ ₹1 Cr.'],
          ['Take zero reporting action since amounts below ₹50L are immaterial.', 'Rule 13(3)', 'Every suspected fraud by officers/employees must be reported to Board/AC.'],
          ['Report solely to NCLT within 60 days via registered petition.', 'Rule 13(3)', 'Report goes to Board/Audit Committee, not NCLT.'],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.6-bm-standalone-d1',
      prompt: 'Standalone Board Review — What debarment range can NFRA impose u/s 132(4) for professional misconduct?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 132(4)(c)'],
      correct: ['Debarment from ICAI practice for 6 months up to 10 years.', 'Sec. 132(4)(c)', 'Correct. NFRA may impose penalties (₹1L–5× fees for individuals; ₹5L–10× fees for firms) AND debar the member/firm from being appointed as auditor/internal auditor for 6 months to 10 years.'],
      distractors: [
        ['Maximum 30-day advisory caution with zero monetary penalty.', 'Sec. 132(4)', 'NFRA holds power to fine up to 10× fees and debar up to 10 years.'],
        ['Debarment capped strictly at 1 fiscal year across all firms.', 'Sec. 132(4)', 'Statutory debarment spans 6 months to 10 years.'],
        ['NFRA lacks disciplinary power and must refer all cases to MCA.', 'Sec. 132(4)', 'Sec. 132(4) gives NFRA exclusive powers over covered entities.'],
      ],
    }),
    verifyFlags: ['Sec 143(12)', 'ADT-4', 'Sec 132 NFRA'],
  }),

  // PC-5.7 — Sec 139(1)/(6)/(8) — First Auditor, Subsequent Term & Casual Vacancy
  makePublicModule({
    id: 'pc-5.7',
    chapter: 'X',
    section: 'Sec 139(1)/(6)/(8)',
    title: 'First Auditor, 5-Year Term & Casual Vacancy',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec139-1-6-8'],
    briefing:
      'Vindhya Tech Limited (non-Government public company) must track three appointment clocks: first auditor post-incorporation (30d/90d), subsequent 5-year appointment at 1st AGM, and a mid-term casual vacancy triggered by auditor resignation.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.7-cm-d1',
        prompt: 'For a non-Government public company, who appoints the FIRST auditor and within what timelines u/s 139(6)?',
        caseContext: 'Board 30 days → Members in EGM 90 days',
        requiredCitations: ['Sec. 139(6)'],
        correct: [
          'Board within 30 days of regn; else members in EGM within 90 days.',
          'Sec. 139(6)',
          'Correct. In a non-Government company, the Board appoints the first auditor within 30 days of registration; failing which, the Board informs members who must appoint at an EGM within 90 days (holds office till conclusion of 1st AGM).',
        ],
        distractors: [
          [
            'C&AG within 60 days; else Board within 30 days (Govt co timeline).',
            'Sec. 139(7)',
            '60d/30d/60d applies to Government companies u/s 139(7), not Vindhya.',
          ],
          [
            'Audit Committee alone within 15 days of first share allotment.',
            'Sec. 139(6)',
            'The Board (or members in EGM on failure) appoints the first auditor.',
          ],
          [
            'Members directly at the first AGM held nine months after year-end.',
            'Sec. 139(6)',
            'Waiting until 1st AGM violates Sec. 139(6); first auditor precedes 1st AGM.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.7-cm-d2',
        prompt: 'When a mid-term casual vacancy arises from the auditor’s RESIGNATION (non-Govt co), what extra approval is required u/s 139(8)?',
        caseContext: 'Death/disqualification vs Resignation casual vacancy',
        requiredCitations: ['Sec. 139(8)(i)'],
        correct: [
          'Board fills in 30 days + GM approval within 3 months of Board rec.',
          'Sec. 139(8)(i)',
          'Correct. While normal casual vacancies (e.g. death) are filled by the Board within 30 days, a vacancy caused by RESIGNATION must ALSO be approved by the company at a General Meeting within 3 months of the Board’s recommendation.',
        ],
        distractors: [
          [
            'Board fills within 30 days with zero General Meeting approval.',
            'Sec. 139(8)(i)',
            'Resignation uniquely requires member approval in GM within 3 months.',
          ],
          [
            'Regional Director approval in Form ADT-2 before any replacement.',
            'Sec. 140(1)',
            'ADT-2 applies to REMOVAL of auditor before expiry, not resignation.',
          ],
          [
            'Audit Committee holds full vacancy open until the next annual AGM.',
            'Sec. 139(8)(i)',
            'Board must act within 30 days and GM approve within 3 months.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'checklist',
      title: 'Auditor Appointment & Casual Vacancy Matrix — Sec. 139',
      content:
        'Vindhya Tech Limited (non-Govt public co): (1) First Auditor (Sec. 139(6)): Board within 30 days of incorporation (fails → inform members → EGM within 90 days); holds till 1st AGM; (2) Subsequent Auditor (Sec. 139(1)): 5-year term from 1st AGM to 6th AGM (no annual ratification post-2017); ADT-1 within 15 days; (3) Casual Vacancy (Sec. 139(8)(i)): Board fills within 30 days; if resignation → ALSO GM approval within 3 months of Board recommendation; holds till next AGM. (Contrast Govt co: C&AG 60d/30d).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.7-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Appointment Matrix. Does annual shareholder ratification still apply every AGM post-2017?',
        caseContext: 'Cross-role verification — Companies (Amendment) Act, 2017',
        requiredCitations: ['Sec. 139(1)'],
        isHandoffCheck: true,
        correct: [
          'Confirm: annual ratification was abolished by the 2017 Amendment.',
          'Sec. 139(1)',
          'Correct. Post-Companies (Amendment) Act, 2017 (eff. 7 May 2018), the proviso requiring annual ratification of the auditor’s appointment at every AGM was omitted.',
        ],
        distractors: [
          [
            'Restore mandatory annual ratification vote at every single AGM.',
            'Sec. 139(1)',
            'Annual ratification is no longer required after the 2017 Amendment.',
          ],
          [
            'Extend every individual auditor’s term to 10 consecutive years.',
            'Sec. 139(1)–(2)',
            'Statutory term is 5 years (1×5 individual; 2×5 firm under rotation).',
          ],
          [
            'Skip filing Form ADT-1 when replacing a resigned auditor mid-year.',
            'Rule 4(2) Audit',
            'Form ADT-1 must be filed within 15 days of casual vacancy appointment too.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.7-bm-d2',
        prompt: 'For how long does an auditor appointed to fill a casual vacancy u/s 139(8) hold office?',
        caseContext: 'Tenure ends at conclusion of next AGM',
        requiredCitations: ['Sec. 139(8)(i)'],
        correct: [
          'Until the conclusion of the next Annual General Meeting (AGM).',
          'Sec. 139(8)(i)',
          'Correct. Any auditor appointed to fill a casual vacancy holds office until the conclusion of the next Annual General Meeting, at which members appoint/reappoint an auditor for a fresh 5-year term.',
        ],
        distractors: [
          [
            'Automatically for the entire remaining five-year rotated term.',
            'Sec. 139(8)(i)',
            'Casual vacancy tenure stops strictly at the conclusion of the next AGM.',
          ],
          [
            'For exactly 90 calendar days until a fresh Board meeting meets.',
            'Sec. 139(8)(i)',
            'Casual vacancy appointees serve until conclusion of the next AGM.',
          ],
          [
            'Indefinitely until the Regional Director issues a recall order.',
            'Sec. 139(8)(i)',
            'Office expires automatically at the conclusion of the next AGM.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.7-bm-standalone-d1',
      prompt: 'Standalone Board Review — If no auditor is appointed or reappointed at an AGM, what happens u/s 139(10)?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 139(10)'],
      correct: [
        'The existing auditor continues to be the auditor of the company.',
        'Sec. 139(10)',
        'Correct. Under Sec. 139(10), where at any AGM no auditor is appointed or reappointed, the existing auditor continues in office as the company’s auditor (subject to eligibility & rotation limits).',
      ],
      distractors: [
        [
          'The office automatically falls vacant and C&AG appoints a firm.',
          'Sec. 139(10)',
          'C&AG appoints only for Government companies, not general Sec. 139(10) cases.',
        ],
        [
          'The company may legally skip statutory audit for that fiscal year.',
          'Sec. 139(10)',
          'Audit is compulsory every year; the existing auditor continues instead.',
        ],
        [
          'The Managing Director signs the statutory Audit Report personally.',
          'Sec. 141(1)',
          'Only a qualified practising CA may sign the statutory Audit Report.',
        ],
      ],
    }),
    verifyFlags: ['Sec 139(6)', 'Sec 139(8)', 'ADT-1'],
  }),

  // PC-5.8 — Sec 140–141 — Removal (ADT-2), Resignation (ADT-3) & Disqualifications
  makePublicModule({
    id: 'pc-5.8',
    chapter: 'X',
    section: 'Sec 140–141',
    title: 'Auditor Removal (ADT-2), Disqualifications & 20-Co Ceiling',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec140-141'],
    briefing:
      'Vindhya’s Board wants to remove its statutory auditor before term expiry due to repeated delays, and must also screen a candidate partner’s Sec. 141(3) disqualifications and 20-company audit ceiling.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.8-cm-d1',
        prompt: 'What is the exact statutory sequence to REMOVE an auditor before expiry of term u/s 140(1)?',
        caseContext: 'Board → ADT-2 to RD (30d) → RD Order → SR (60d)',
        requiredCitations: ['Sec. 140(1)', 'Rule 7 Audit Rules'],
        correct: [
          'BR → ADT-2 to RD in 30d → RD approval → SR within 60d of order.',
          'Sec. 140(1) · ADT-2',
          'Correct. Removal before expiry requires: (1) Board Resolution; (2) Form ADT-2 to Central Govt (delegated to RD) within 30 days; (3) RD approval after hearing auditor; (4) Special Resolution at GM within 60 days of receipt of RD approval.',
        ],
        distractors: [
          [
            'Ordinary Resolution at EGM first, followed by ADT-3 within 30d.',
            'Sec. 140(1)',
            'Needs Special Resolution (not OR) and PRIOR RD approval via ADT-2 (not ADT-3).',
          ],
          [
            'Board Resolution alone with email notice to the outgoing auditor.',
            'Sec. 140(1)',
            'Board cannot unilaterally remove a statutory auditor without RD + SR.',
          ],
          [
            'Special Resolution first, then inform ROC inside Form MGT-7.',
            'Sec. 140(1)',
            'Prior approval of Central Govt (RD) MUST precede the Special Resolution.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.8-cm-d2',
        prompt: 'Under Sec. 141(3)(g), which audits are EXCLUDED when counting the 20-company statutory audit ceiling per partner?',
        caseContext: 'OPC, Dormant, Small & Pvt cos < ₹100 Cr PU',
        requiredCitations: ['Sec. 141(3)(g)'],
        correct: [
          'OPC, dormant, small cos, and private cos with PU under ₹100 Cr.',
          'Sec. 141(3)(g)',
          'Correct. Under Sec. 141(3)(g) (MCA exemption notification), One Person Companies, Dormant Companies, Small Companies (≤₹10 Cr PU & ≤₹100 Cr TO eff. 1 Dec 2025), and Private Companies with paid-up capital < ₹100 Cr are excluded from the 20-company cap.',
        ],
        distractors: [
          [
            'All listed companies and banks having turnover above ₹500 crore.',
            'Sec. 141(3)(g)',
            'Listed companies and banks COUNT toward the 20-company ceiling.',
          ],
          [
            'Only wholly-owned foreign subsidiaries registered outside India.',
            'Sec. 141(3)(g)',
            'Indian OPC, dormant, small, and pvt cos (<₹100 Cr PU) are the excluded classes.',
          ],
          [
            'Zero exclusions exist; every single registered company counts 1.',
            'Sec. 141(3)(g)',
            'OPC, dormant, small, and private cos (<₹100 Cr PU) are expressly excluded.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'Auditor Removal & Sec. 141 Eligibility Checklist',
      content:
        'Vindhya Tech Limited — Removal u/s 140(1): (1) Pass Board Resolution; (2) File Form ADT-2 with Regional Director within 30 days (with grounds & fees); (3) Ensure auditor receives reasonable opportunity of being heard; (4) Hold GM & pass Special Resolution within 60 days of RD approval (file MGT-14 in 30d). Note: if auditor RESIGNS instead → auditor files Form ADT-3 within 30 days (Sec. 140(2); penalty lower of ₹50k or remuneration u/s 140(3)). Incoming candidate check u/s 141(3): relative security holding cap ₹1 lakh FV (Rule 10), indebtedness cap ₹5 lakh, guarantee cap ₹1 lakh, no conviction for fraud <10 yrs, and ≤20-co ceiling.',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.8-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Checklist. A candidate’s spouse holds ₹90,000 face value shares in Vindhya. Is the candidate disqualified?',
        caseContext: 'Cross-role verification — Sec. 141(3)(d)(i) & Rule 10',
        requiredCitations: ['Sec. 141(3)(d)(i)', 'Rule 10 Audit'],
        isHandoffCheck: true,
        correct: [
          'Not disqualified: relative may hold up to ₹1 lakh face value.',
          'Sec. 141(3)(d) · R.10',
          'Correct. While the auditor/partner personally cannot hold even ₹1 of securities, a RELATIVE may hold securities of face value up to ₹1 lakh (60-day corrective window if exceeded). ₹90,000 FV ≤ ₹1,00,000 FV.',
        ],
        distractors: [
          [
            'Disqualified immediately: relative cannot hold even ₹1 equity.',
            'Rule 10 Audit',
            'Zero-rupee bar applies to the auditor/partner; relatives have a ₹1L FV limit.',
          ],
          [
            'Disqualified because market value probably exceeds ₹1 lakh.',
            'Rule 10 Audit',
            'The statutory test under Rule 10 uses FACE VALUE, not market value.',
          ],
          [
            'Only disqualified if spouse holds over 5% voting power in entity.',
            'Rule 10 Audit',
            'The statutory relative cap is ₹1 lakh face value, not 5% voting power.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.8-bm-d2',
        prompt: 'If the existing auditor resigns today instead of being removed, which form must the AUDITOR file and within how many days?',
        caseContext: 'Sec. 140(2) — Form ADT-3 filing obligation',
        requiredCitations: ['Sec. 140(2)', 'Form ADT-3'],
        correct: [
          'Form ADT-3 with company & ROC within 30 days of resignation.',
          'Sec. 140(2) · ADT-3',
          'Correct. Under Sec. 140(2), a resigning auditor must file a statement in Form ADT-3 indicating reasons and relevant facts with the company AND ROC (plus C&AG if Govt co) within 30 days of resignation.',
        ],
        distractors: [
          [
            'Form ADT-2 with Regional Director within 60 days of resignation.',
            'Sec. 140(1)',
            'ADT-2 is the company’s application for REMOVAL, not auditor resignation.',
          ],
          [
            'Form ADT-1 with ROC within 15 days of handing over workpapers.',
            'Sec. 139(1)',
            'ADT-1 reports appointment of auditor, not resignation.',
          ],
          [
            'Form DIR-11 within 30 days, matching resigning director rule.',
            'Sec. 168(1)',
            'DIR-11 applies to resigning directors; auditors file Form ADT-3.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.8-bm-standalone-d1',
      prompt: 'Standalone Board Review — What monetary ceiling triggers disqualification for auditor/relative indebtedness or third-party guarantee u/s 141(3)(d)?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Sec. 141(3)(d)(ii)–(iii)', 'Rule 10'],
      correct: [
        'Indebtedness exceeding ₹5 lakh, or guarantee exceeding ₹1 lakh.',
        'Sec. 141(3)(d) · R.10',
        'Correct. Rule 10 prescribes disqualification if the person, relative, or partner is indebted to the company/group for > ₹5 lakh OR has given a guarantee/security for third-party indebtedness exceeding ₹1 lakh.',
      ],
      distractors: [
        [
          'Indebtedness exceeding ₹1 lakh, or guarantee exceeding ₹5 lakh.',
          'Rule 10 Audit',
          'The caps are the other way around: indebtedness > ₹5L; guarantee > ₹1L.',
        ],
        [
          'Indebtedness exceeding ₹50 lakh, or guarantee exceeding ₹10 lakh.',
          'Rule 10 Audit',
          'Statutory Rule 10 limits are ₹5 lakh indebtedness and ₹1 lakh guarantee.',
        ],
        [
          'Zero indebtedness allowed even for ₹100 routine credit purchases.',
          'Rule 10 Audit',
          'Up to ₹5 lakh indebtedness (and ₹1 lakh guarantee) does not disqualify.',
        ],
      ],
    }),
    verifyFlags: ['Sec 140', 'ADT-2', 'ADT-3', 'Sec 141'],
  }),

  // PC-5.9 — Sec 144 & 148 — Prohibited Non-Audit Services & Cost Audit (CRA-2 / CRA-4)
  makePublicModule({
    id: 'pc-5.9',
    chapter: 'X',
    section: 'Sec 144 & 148',
    title: 'Prohibited Non-Audit Services & Cost Audit (CRA-2 / CRA-4)',
    effectiveFrom: '2014-04-01',
    lawRefIds: ['pub-sec144-148'],
    briefing:
      'Vindhya Tech Limited (listed, manufacturing division turnover ₹220 Cr) wants its statutory auditor to also run actuarial valuation and internal audit, and must appoint a Cost Auditor u/s 148. Apply Sec. 144 bans and CRA-2 / CRA-3 / CRA-4 timelines.',
    cmDecisions: [
      makePublicDecision({
        id: 'pc-5.9-cm-d1',
        prompt: 'Can Vindhya’s statutory auditor provide internal audit, actuarial, or management services if approved by the Audit Committee?',
        caseContext: 'Sec. 144 — 8 strictly prohibited non-audit services',
        requiredCitations: ['Sec. 144(a)–(i)'],
        correct: [
          'No, Sec. 144 absolutely bars all 8 services (even via affiliate).',
          'Sec. 144(a)–(i)',
          'Correct. Statutory auditors CANNOT render (directly or indirectly via firm/holding/subsidiary/network) any of the 8 banned services u/s 144: accounting/bookkeeping, internal audit, financial info system design, actuarial, investment advisory, investment banking, outsourced financial services, or management services.',
        ],
        distractors: [
          [
            'Yes, Audit Committee approval waives every Sec. 144 restriction.',
            'Sec. 144',
            'Audit Committee can approve ONLY non-prohibited services; it cannot waive Sec. 144 bans.',
          ],
          [
            'Yes, provided services are routed through the firm’s sister LLP.',
            'Sec. 144 Expl.',
            'Sec. 144 expressly prohibits indirect rendering through affiliates/associates.',
          ],
          [
            'Only internal audit is banned; actuarial and bookkeeping are fine.',
            'Sec. 144(a)–(d)',
            'Accounting/bookkeeping, actuarial, and internal audit are ALL banned u/s 144.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.9-cm-d2',
        prompt: 'Under Sec. 148 & Rule 6 Cost Audit Rules, when must the Cost Auditor be appointed and Form CRA-2 filed?',
        caseContext: 'Cost Auditor appointment & CRA-2 deadline',
        requiredCitations: ['Sec. 148(3)', 'Rule 6 Cost Audit'],
        correct: [
          'Appoint in 180d of FY; CRA-2 earlier of 30d of BM or 180d of FY.',
          'Rule 6 · Form CRA-2',
          'Correct. Board appoints the Cost Auditor (a practising Cost Accountant) within 180 days of FY commencement, and files Form CRA-2 with CG within 30 days of that BM OR 180 days of FY commencement, whichever is EARLIER.',
        ],
        distractors: [
          [
            'Appoint at AGM; file Form ADT-1 within 15 days of AGM date.',
            'Rule 6 Cost Audit',
            'Cost Auditor is appointed by the Board (not AGM) and reported in CRA-2 (not ADT-1).',
          ],
          [
            'Appoint within 30 days of FY close; file CRA-2 in 60 days later.',
            'Rule 6 Cost Audit',
            'Appointment must occur inside 180 days of FY COMMENCEMENT, not after close.',
          ],
          [
            'Appoint every 5 years; CRA-2 filed once at time of incorporation.',
            'Rule 6 Cost Audit',
            'Cost Auditor is appointed annually for each applicable financial year.',
          ],
        ],
      }),
    ],
    handoffArtifact: {
      type: 'filing',
      title: 'Sec. 144 Independence & Cost Audit Schedule — CRA-2 / CRA-4',
      content:
        'Vindhya Tech Limited: (1) Sec. 144 Prohibition — reject statutory auditor rendering internal audit, actuarial, bookkeeping, FIS design, investment advisory/banking, outsourced financial, or management services (directly or via network/affiliate); (2) Sec. 148 Cost Audit (assuming regulated/non-regulated thresholds met — check ₹50/25 Cr or ₹100/35 Cr): Board appoints practising Cost Accountant within 180 days of FY start (AC recommends); (3) File CRA-2 within earlier of 30d of BM or 180d of FY start; (4) Cost Auditor submits CRA-3 within 180d of FY close; (5) Company files XBRL Form CRA-4 with CG within 30d of receiving CRA-3 (with Board explanations for reservations).',
    },
    bmDecisions: [
      makePublicDecision({
        id: 'pc-5.9-bm-d1',
        prompt: 'Handoff Check — Review the CM’s Schedule. After receiving Cost Audit Report CRA-3, by when must Vindhya file Form CRA-4?',
        caseContext: 'Cross-role verification — Rule 6(6) XBRL filing',
        requiredCitations: ['Sec. 148(6)', 'Rule 6(6) Cost Audit'],
        isHandoffCheck: true,
        correct: [
          'Confirm: file CRA-4 in XBRL within 30 days of receiving CRA-3.',
          'Sec. 148(6) · CRA-4',
          'Correct. Under Sec. 148(6) & Rule 6(6), the company must furnish the Cost Audit Report (CRA-3) together with full explanations on every reservation/qualification to the Central Govt in Form CRA-4 (XBRL) within 30 days of receipt.',
        ],
        distractors: [
          [
            'Attach CRA-3 as PDF inside annual Form MGT-7 within 60 days.',
            'Rule 6(6)',
            'Cost Audit Report goes in Form CRA-4 (XBRL) within 30 days, not MGT-7.',
          ],
          [
            'Hold CRA-3 internally and file CRA-4 only if turnover tops ₹500 Cr.',
            'Sec. 148(6)',
            'Whenever Cost Audit applies, CRA-4 filing within 30 days is mandatory.',
          ],
          [
            'Delay CRA-4 until 180 days after the conclusion of the next AGM.',
            'Rule 6(6)',
            '180 days is the Cost Auditor’s CRA-3 deadline; CRA-4 is due 30 days from receipt.',
          ],
        ],
      }),
      makePublicDecision({
        id: 'pc-5.9-bm-d2',
        prompt: 'Who fixes the remuneration of the Cost Auditor appointed under Sec. 148?',
        caseContext: 'Rule 14 Audit & Auditors Rules — Board + shareholder ratification',
        requiredCitations: ['Sec. 148(3) proviso', 'Rule 14'],
        correct: [
          'Board fixes (on AC recommendation), ratified by members at GM.',
          'Rule 14 Audit Rules',
          'Correct. Where the company has an Audit Committee, it recommends the Cost Auditor and remuneration; the Board considers and approves, and members subsequently ratify the remuneration at the General Meeting.',
        ],
        distractors: [
          [
            'Fixed exclusively by the Institute of Cost Accountants of India.',
            'Rule 14 Audit Rules',
            'ICMAI does not fix individual company Cost Auditor remuneration.',
          ],
          [
            'Fixed unilaterally by the Managing Director with zero ratification.',
            'Rule 14 Audit Rules',
            'Shareholder ratification of Cost Auditor remuneration at GM is mandatory.',
          ],
          [
            'Fixed by Central Government via an order passed on Form CRA-2.',
            'Rule 14 Audit Rules',
            'CG receives CRA-2 notice but does not fix the commercial audit fee.',
          ],
        ],
      }),
    ],
    standaloneDecision: makePublicDecision({
      id: 'pc-5.9-bm-standalone-d1',
      prompt: 'Standalone Board Review — What are the overall & product turnover thresholds triggering Cost Audit for non-regulated sectors (Rule 4)?',
      caseContext: 'Direct Board review (CM path not yet completed)',
      requiredCitations: ['Rule 4(2) Cost Rules'],
      correct: [
        'Overall turnover ≥ ₹100 Cr AND product turnover ≥ ₹35 Cr last FY.',
        'Rule 4(2) Cost Rules',
        'Correct. Non-regulated sectors trigger Cost Audit at overall turnover ≥ ₹100 Cr AND aggregate individual-product turnover ≥ ₹35 Cr in preceding FY. (Regulated sectors like telecom/power/pharma: ≥ ₹50 Cr overall AND ≥ ₹25 Cr product.)',
      ],
      distractors: [
        [
          'Overall turnover ≥ ₹50 Cr AND product turnover ≥ ₹25 Cr last FY.',
          'Rule 4(1) Cost Rules',
          '₹50 Cr / ₹25 Cr applies to REGULATED sectors (Table A); non-regulated (Table B) is ₹100 Cr / ₹35 Cr.',
        ],
        [
          'Overall turnover ≥ ₹500 Cr OR net profit ≥ ₹5 Cr during last FY.',
          'Rule 4 Cost Rules',
          'Those figures mix up CSR/eligibility thresholds with Cost Audit rules.',
        ],
        [
          'Every single listed company regardless of manufacturing turnover.',
          'Rule 4 Cost Rules',
          'Cost Audit triggers only when Table A/B inclusion AND turnover thresholds are met.',
        ],
      ],
    }),
    verifyFlags: ['Sec 144', 'Sec 148', 'CRA-2', 'CRA-4'],
  }),
];

