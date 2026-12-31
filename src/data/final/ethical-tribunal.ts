import type { FinalCaseDefinition } from './types';

/**
 * CA Final Case: Professional Ethics & Liabilities — The Disciplinary Tribunal
 * Case ID: ethical-tribunal | ClientId: ethics-tribunal | Route: /audit-lab/ethics-tribunal
 *
 * Designed for 30-40 minutes of realistic CA Final adjudicatory work.
 * Incorporates the mandatory correction under ICAI Guidelines on Ethical Issues, 2026
 * (effective 1 April 2026): indebtedness limit raised to ₹5,00,000 (earlier ₹1,00,000).
 * All entities and respondents are strictly fictional. Uncertain statutory references are marked "VERIFY".
 */
export const ETHICAL_TRIBUNAL_CASE: FinalCaseDefinition = {
  id: 'ethical-tribunal',
  clientId: 'ethics-tribunal',
  caseCode: 'FINAL-B4 · Professional Ethics & Liabilities',
  title: 'The Disciplinary Tribunal',
  subtitle:
    'ICAI Disciplinary Committee Adjudication — First & Second Schedules, 2026 Ethical Guidelines & Sec. 21B(3) Sanctions',
  auditType: 'Professional Ethics & Liabilities (CA Act, 1949 & ICAI Guidelines, 2026)',
  stageTimePlanMinutes: {
    briefing: 3,
    'exhibit-room': 8,
    'risk-materiality': 5,
    testing: 10,
    confrontation: 4,
    'written-report': 8,
    debrief: 4,
  },
  briefing: {
    clientName: 'ICAI Disciplinary Committee — August 2026 Sitting',
    entityProfile: 'Quasi-Judicial Disciplinary Bench under the Chartered Accountants Act, 1949',
    roleTitle: 'Chairperson — ICAI Disciplinary Committee',
    reportingPeriod: 'Disciplinary Sitting · August 2026 (Post-1 April 2026 Guidelines)',
    applicableStandards: [
      'Chartered Accountants Act, 1949 — First Schedule, Part I, Clauses (6) & (8)',
      'Chartered Accountants Act, 1949 — Second Schedule, Part I, Clause (1)',
      'Chartered Accountants Act, 1949 — Second Schedule, Part II, Clause (1)',
      'Chartered Accountants Act, 1949 — Sections 21A & 21B(3)',
      'ICAI Guidelines on Ethical Issues, 2026 (Effective 1 April 2026 — ₹5,00,000 indebtedness limit; earlier ₹1,00,000)',
      'Companies Act, 2013 — Section 141(3)(d)(ii) (₹5,00,000 statutory indebtedness disqualification)',
    ],
    background: [
      'You preside as Chairperson of the ICAI Disciplinary Committee at its August 2026 sitting. Four separate professional misconduct complaints (Dockets DC/2026/101 to DC/2026/104) have been referred by the Directorate of Discipline against four Chartered Accountants in practice: Engagement Partner Anil Kulkarni, Engagement Partner Priya Natarajan, Engagement Partner Ramesh Deshpande, and Engagement Partner Meera Krishnan.',
      'Each respondent has filed a formal Written Statement of Defense denying professional misconduct. The Directorate has compiled independent documentary records—including lender loan statements, multi-firm fee and acceptance ledgers, postal dispatch records from outgoing auditors, digital outreach archives, and securities surveillance extracts.',
      'Your mandate is to test every respondent’s defense rigorously against the underlying documentary exhibits, apply the current statutory thresholds in force as of August 2026 (including the ICAI Guidelines on Ethical Issues, 2026 effective 1 April 2026), handle counsel pushback during hearings, and draft a reasoned Disciplinary Order citing the exact Schedule, Part, and Clause.',
    ],
    objectives: [
      'Inspect all exhibits in the Exhibit Room, reconcile each respondent’s written defense against primary documentary evidence, flag material exhibits, and record private bench notes.',
      'Verify applicable statutory and ethical thresholds—including effective dates—and calculate exact monetary and timeline variances.',
      'Select inspection samples, record structured Condition / Criteria / Effect findings, and classify each docket under the correct Schedule, Part, and Clause.',
      'Address two rounds of counsel pushback during Confrontation, then draft a reasoned Disciplinary Order citing Schedule, Part, Clause, and statutory sanctions.',
    ],
    financialSnapshot: [
      {
        label: 'Active Dockets Listed',
        value: '4 Cases',
        sublabel: 'DC/2026/101 through DC/2026/104',
      },
      {
        label: 'ICAI Indebtedness Limit',
        value: '₹5,00,000',
        sublabel: 'Effective 1 Apr 2026 (earlier ₹1,00,000)',
      },
      {
        label: 'Sec. 21B(3) Fine Ceiling',
        value: '₹5,00,000',
        sublabel: 'Plus removal up to 5 yrs / permanent',
      },
      {
        label: 'Aggregate Fees / Trades',
        value: '₹147.50 L',
        sublabel: 'Peak securities sale linked to Docket 104',
      },
    ],
    partnerMemo:
      'Judicial Bench Note: Never accept a respondent’s written defense statement at face value. Cross-verify dates, rupee amounts, and statutory effective dates across primary third-party records before pronouncing any finding of guilt or acquittal.',
  },
  exhibits: [
    {
      id: 'ex-01-defenses',
      kind: 'document',
      code: 'EX-01',
      title: 'Consolidated Written Statements of Defense (Dockets DC/2026/101–104)',
      category: 'Respondent Pleadings',
      date: '24 Jul 2026',
      issuer: 'Filed by Counsel for Respondents before the ICAI Disciplinary Committee',
      referenceNo: 'ICAI/DC/2026/PLEAD-01',
      summary:
        'Summarizes the sworn written defense submissions of Engagement Partner Anil Kulkarni, Engagement Partner Priya Natarajan, Engagement Partner Ramesh Deshpande, and Engagement Partner Meera Krishnan.',
      isKeyEvidence: true,
      evidenceRationale:
        'Essential baseline exhibit containing each respondent’s factual claims—crucial for testing Engagement Partner Anil’s post-1 April 2026 loan defense and for exposing the factual contradiction in Engagement Partner Priya’s claimed acceptance and RPAD dates when cross-checked against EX-03 and EX-04.',
      sections: [
        {
          heading: 'Docket DC/2026/101 — Engagement Partner Anil Kulkarni (M. No. DEMOMEM123457 · Kulkarni & Associates)',
          paragraphs: [
            'Charge Referred: Indebtedness to statutory audit client Narmada FinServe Ltd. (a listed NBFC) exceeding legacy ICAI ethical limits.',
            'Written Defense: "On 18 April 2026, I availed a personal loan of ₹3,80,000 from Narmada FinServe Ltd. Including accrued interest of ₹12,000 up to 30 June 2026, my total indebtedness stands at ₹3,92,000. Under the ICAI Guidelines on Ethical Issues, 2026 effective from 1 April 2026, the permissible indebtedness ceiling was raised from ₹1,00,000 to ₹5,00,000, matching Section 141(3)(d)(ii) of the Companies Act, 2013. My acceptance of the FY 2026–27 audit on 5 May 2026 violates neither the 2026 Guidelines nor the Companies Act."',
          ],
        },
        {
          heading: 'Docket DC/2026/102 — Engagement Partner Priya Natarajan (M. No. DEMOMEM123458 · Natarajan & Co.)',
          paragraphs: [
            'Charge Referred: Accepting statutory audit of Deccan Textiles Ltd. without prior written communication with outgoing auditor Engagement Partner Suresh Menon.',
            'Written Defense: "I strictly complied with First Schedule, Part I, Clause (8). After telephoning outgoing auditor Engagement Partner Suresh Menon on 11 June 2026, I dispatched a formal written letter via Registered Post (RPAD) on 14 June 2026 and waited eight full days before signing the audit acceptance letter for Deccan Textiles Ltd. on 22 June 2026. No undisputed audit fees were brought to my notice."',
          ],
        },
        {
          heading: 'Docket DC/2026/103 — Engagement Partner Ramesh Deshpande (M. No. DEMOMEM123459 · Deshpande & Associates)',
          paragraphs: [
            'Charge Referred: Soliciting professional work and making comparative / guaranteed-result advertising claims.',
            'Written Defense: "My 15 May 2026 LinkedIn video (\'Ranked #1 Tax CA in Pune — Guaranteed 100% Tax Penalty Elimination\') and accompanying introductory emails sent to 45 corporate CFOs offering a 30% fee reduction were routine educational and digital outreach efforts to help businesses lower compliance costs."',
          ],
        },
        {
          heading: 'Docket DC/2026/104 — Engagement Partner Meera Krishnan (M. No. DEMOMEM123460 · Krishnan & Co.)',
          paragraphs: [
            'Charge Referred: Disclosing confidential unpublished merger information acquired during the statutory audit of listed entity Sahyadri Pharma Ltd.',
            'Written Defense: "During our May 2026 audit of Sahyadri Pharma Ltd., I never purchased a single share in my own demat account. My 12 May 2026 message to family friend Vikram Rao contained only high-level commentary on consolidation trends in the pharmaceutical industry, without disclosing confidential client transaction details."',
          ],
        },
      ],
    },
    {
      id: 'ex-02-loan-statement',
      kind: 'table',
      code: 'EX-02',
      title: 'Narmada FinServe Ltd. — Consolidated Borrower Loan & Dues Statement (Engagement Partner Anil Kulkarni)',
      category: 'Loan Statements',
      date: '05 Jul 2026',
      summary:
        'Sortable and filterable ledger of all active and closed credit accounts held by Engagement Partner Anil Kulkarni, his firm, and relatives with Narmada FinServe Ltd. through 30 June 2026.',
      isKeyEvidence: true,
      evidenceRationale:
        'Corroborates Engagement Partner Anil Kulkarni’s defense: prior loan NF-ST-5011 (₹72,000, below the earlier ₹1,00,000 limit) was fully repaid in February 2026, and total active indebtedness as at 30 June 2026 is exactly ₹3,92,000 (₹3,80,000 principal + ₹12,000 accrued interest), disbursed on 18 April 2026—₹1,08,000 below the ₹5,00,000 ceiling effective 1 April 2026.',
      unitNote: 'Ref: NFS/CRED/2026/AK-412 · Narmada FinServe Credit Ops · Amounts in ₹ · Certified as of 30 June 2026',
      columns: [
        { key: 'accountNo', label: 'Facility #', type: 'text', align: 'left' },
        { key: 'borrower', label: 'Borrower / Co-Applicant', type: 'text', align: 'left' },
        { key: 'facilityType', label: 'Facility Type', type: 'text', align: 'left', filterable: true },
        { key: 'disbursedDate', label: 'Disbursed On', type: 'date', align: 'left' },
        { key: 'status', label: 'Status (30 Jun 2026)', type: 'text', align: 'left', filterable: true },
        { key: 'principalRs', label: 'Principal (₹)', type: 'currency', align: 'right' },
        { key: 'interestRs', label: 'Accrued Int. (₹)', type: 'currency', align: 'right' },
        { key: 'totalDueRs', label: 'Total Due (₹)', type: 'currency', align: 'right' },
      ],
      rows: [
        {
          accountNo: 'NF-ST-5011',
          borrower: 'Engagement Partner Anil Kulkarni',
          facilityType: 'Consumer Loan',
          disbursedDate: '2025-11-12',
          status: 'Closed (Repaid 20 Feb 2026)',
          principalRs: 0,
          interestRs: 0,
          totalDueRs: 0,
        },
        {
          accountNo: 'NF-PL-7741',
          borrower: 'Engagement Partner Anil Kulkarni',
          facilityType: 'Personal Loan',
          disbursedDate: '2026-04-18',
          status: 'Active',
          principalRs: 380000,
          interestRs: 12000,
          totalDueRs: 392000,
        },
        {
          accountNo: 'NF-CC-2090',
          borrower: 'Kulkarni & Associates',
          facilityType: 'Corporate Credit Card',
          disbursedDate: '2025-07-01',
          status: 'Active (Auto-Pay Cleared)',
          principalRs: 0,
          interestRs: 0,
          totalDueRs: 0,
        },
        {
          accountNo: 'NF-REL-0000',
          borrower: 'Relatives / Partners (Zero Facilities)',
          facilityType: 'Verification Check',
          disbursedDate: '2026-06-30',
          status: 'Nil Exposure Certified',
          principalRs: 0,
          interestRs: 0,
          totalDueRs: 0,
        },
      ],
      footnote:
        'Certified aggregate indebtedness of Engagement Partner Anil Kulkarni, Kulkarni & Associates, partners, and relatives as at 5 May 2026 (audit acceptance) and 30 June 2026 = ₹3,92,000 (Peak pre-April 2026 closed facility NF-ST-5011 was ₹72,000).',
    },
    {
      id: 'ex-03-fee-ledger',
      kind: 'table',
      code: 'EX-03',
      title: 'Directorate Inspection Extract — Engagement Acceptance & Fee Ledger (4 Firms)',
      category: 'Fee Ledger',
      date: '16 Jul 2026',
      summary:
        'Sortable and filterable ledger of signed engagement acceptance dates, statutory audit fees, client billing dates, and outgoing auditor fee balances across all four dockets.',
      isKeyEvidence: true,
      evidenceRationale:
        'Critical cross-check exhibit: proves Natarajan & Co. (Engagement Partner Priya) actually signed the Deccan Textiles Ltd. audit acceptance on 12 June 2026 (and billed a retainer on 13 June 2026)—contradicting her EX-01 statement claiming acceptance on 22 June 2026—and confirms ₹1,80,000 (₹1.80 Lakhs) of unpaid undisputed fees due to outgoing auditor Engagement Partner Suresh Menon.',
      unitNote: 'Ref: ICAI/DOD/INSP/2026/FEE-03 · Directorate Inspection Unit · Amounts in ₹ · Verified from signed engagement letters & client GLs',
      columns: [
        { key: 'docketNo', label: 'Docket #', type: 'text', align: 'left' },
        { key: 'firmName', label: 'CA Firm', type: 'text', align: 'left' },
        { key: 'clientName', label: 'Client Entity', type: 'text', align: 'left' },
        { key: 'acceptanceDate', label: 'Signed Acceptance', type: 'date', align: 'left' },
        { key: 'firstBillDate', label: 'First Billing / Work', type: 'date', align: 'left' },
        { key: 'auditFeeRs', label: 'Agreed Fee (₹)', type: 'currency', align: 'right' },
        { key: 'priorFeeUnpaidRs', label: 'Prior Auditor Unpaid (₹)', type: 'currency', align: 'right' },
        { key: 'feeStatus', label: 'Prior Fee Status', type: 'text', align: 'left', filterable: true },
      ],
      rows: [
        {
          docketNo: 'DC/2026/101',
          firmName: 'Kulkarni & Associates',
          clientName: 'Narmada FinServe Ltd.',
          acceptanceDate: '2026-05-05',
          firstBillDate: '2026-05-12',
          auditFeeRs: 600000,
          priorFeeUnpaidRs: 0,
          feeStatus: 'Re-appointment (Same Firm)',
        },
        {
          docketNo: 'DC/2026/102',
          firmName: 'Natarajan & Co.',
          clientName: 'Deccan Textiles Ltd.',
          acceptanceDate: '2026-06-12',
          firstBillDate: '2026-06-13',
          auditFeeRs: 450000,
          priorFeeUnpaidRs: 180000,
          feeStatus: 'Undisputed Overdue (7 Mos)',
        },
        {
          docketNo: 'DC/2026/103',
          firmName: 'Deshpande & Associates',
          clientName: '3 Cold-Pitched SMEs (Combined)',
          acceptanceDate: '2026-05-24',
          firstBillDate: '2026-05-28',
          auditFeeRs: 900000,
          priorFeeUnpaidRs: 0,
          feeStatus: 'No Prior Unpaid Balance',
        },
        {
          docketNo: 'DC/2026/104',
          firmName: 'Krishnan & Co.',
          clientName: 'Sahyadri Pharma Ltd.',
          acceptanceDate: '2025-09-28',
          firstBillDate: '2026-05-02',
          auditFeeRs: 1400000,
          priorFeeUnpaidRs: 0,
          feeStatus: 'Continuing Statutory Auditor',
        },
      ],
      footnote:
        'For Deccan Textiles Ltd. (DC/2026/102), signed acceptance letter ref. NAT/DTL/2026-01 bears Engagement Partner Priya Natarajan’s digital signature timestamped 12 June 2026 16:40 IST; retainer invoice #NAT-118 for ₹1,50,000 was raised on 13 June 2026.',
    },
    {
      id: 'ex-04-prior-auditor',
      kind: 'document',
      code: 'EX-04',
      title: 'Outgoing Auditor Communication File & India Post RPAD Tracking (Deccan Textiles Ltd.)',
      category: 'Previous Auditor Communication',
      date: '22 Jun 2026',
      issuer: 'Submitted by Outgoing Auditor Engagement Partner Suresh Menon (Suresh Menon & Co.) & India Post Portal',
      referenceNo: 'SMCO/DTL/2026/OBJ-08',
      summary:
        'Contains the certified India Post RPAD dispatch receipt, telephone call log, and Engagement Partner Suresh Menon’s formal written objection letter.',
      isKeyEvidence: true,
      evidenceRationale:
        'Proves the hidden twist when cross-checked against EX-01 and EX-03: Engagement Partner Priya’s RPAD letter (#IN-4402819) was actually booked on 18 June 2026 (delivered 20 June)—6 days AFTER her 12 June 2026 signed acceptance (EX-03), directly contradicting her EX-01 defense statement claiming dispatch on 14 June prior to a 22 June acceptance.',
      sections: [
        {
          heading: '1. Certified India Post Registered Post (RPAD) Tracking Extract (#IN-4402819)',
          paragraphs: [
            'Sender: Natarajan & Co., Chartered Accountants (Engagement Partner Priya Natarajan). Addressee: Engagement Partner Suresh Menon, Suresh Menon & Co.',
            'Article Booked at Post Office Counter: 18 June 2026 · 11:24 IST (Postage Paid: ₹42). Delivered with Signed Acknowledgment: 20 June 2026 · 14:05 IST.',
            'Note on Prior Contact: Telecom log records a single 90-second outgoing voice call from Engagement Partner Priya to Engagement Partner Suresh Menon on 11 June 2026 at 17:12 IST. No email, courier, or hand-delivered written notice existed prior to 18 June 2026.',
          ],
        },
        {
          heading: '2. Outgoing Auditor’s Written Reply & Objection (Dated 20 June 2026)',
          paragraphs: [
            '"Dear Engagement Partner Priya, I received your RPAD letter today (20 June 2026). I am surprised to learn from ROC filings that your firm already accepted the statutory audit of Deccan Textiles Ltd. on 12 June 2026—six days before posting this letter. During your brief phone call on 11 June, I explicitly told you to send a formal written request so I could place our pending issues on record."',
            '"Please note that Deccan Textiles Ltd. owes our firm ₹1,80,000 in undisputed statutory audit fees for FY 2024–25 (approved in the audited balance sheet and Board minutes, overdue for 7 months). Accepting this engagement without prior written communication and without addressing undisputed unpaid fees violates ICAI professional ethics."',
          ],
        },
      ],
    },
    {
      id: 'ex-05-digital-surveillance',
      kind: 'email',
      code: 'EX-05',
      title: 'Digital Evidence Archive — Solicitation Campaign (DC/103) & Merger Disclosure / Trade Log (DC/104)',
      category: 'Emails & Digital Evidence',
      date: '30 Jun 2026',
      subject: 'Verified Email Captures & Market Surveillance Extract (Dockets DC/2026/103 & 104)',
      summary:
        'Archives Engagement Partner Ramesh Deshpande’s bulk CFO solicitation email + LinkedIn transcript and Engagement Partner Meera Krishnan’s 12 May 2026 merger disclosure message + Malwa BioLabs share trade schedule.',
      isKeyEvidence: true,
      evidenceRationale:
        'Provides conclusive documentary proof of (1) Engagement Partner Ramesh’s direct solicitation and guaranteed-result claims (First Schedule, Part I, Clause 6) and (2) Engagement Partner Meera’s unauthorized disclosure of unpublished client merger terms resulting in ₹35.00 Lakhs unlawful share trading gains (Second Schedule, Part I, Clause 1).',
      thread: [
        {
          id: 'em-ramesh',
          from: 'Engagement Partner Ramesh Deshpande <ramesh@deshpandeca.example> (Deshpande & Associates)',
          to: '45 Corporate CFOs (Non-Client Distribution List — Pune Industrial Belt)',
          timestamp: '15 May 2026 · 09:30 IST',
          body: [
            'Subject: Switch to Pune’s #1 Tax & Audit Firm — Guaranteed 100% Tax Penalty Elimination & 30% Lower Audit Fees!',
            'Dear CFO, Watch my LinkedIn video attached below ("I am the #1 Tax CA in Pune — I guarantee 100% tax penalty elimination if you appoint my firm"). Forward your current statutory auditor’s invoice and Deshpande & Associates will immediately undercut your existing audit fee by 30% with guaranteed clean tax assessments.',
          ],
          attachmentLabel: 'LinkedIn_Promo_Video_Transcript.mp4 & Fee_Undercut_Flyer.pdf',
        },
        {
          id: 'em-meera',
          from: 'Engagement Partner Meera Krishnan <meera.personal@mailservice.example> (Engagement Partner — Sahyadri Pharma Ltd.)',
          to: 'Vikram Rao <v.rao@privatewealth.example>',
          timestamp: '12 May 2026 · 21:44 IST',
          body: [
            'Subject: Strictly Confidential — Keep Off WhatsApp',
            'Vikram, I just reviewed the confidential 10 May Board minutes during our statutory audit of Sahyadri Pharma Ltd. They have finalized an unannounced ₹420 Crore acquisition of Malwa BioLabs Ltd. at ₹605/share—the stock exchange announcement drops on 25 May. Malwa is trading around ₹450 right now. Pick up 25,000 shares tomorrow morning through your account before the filing goes public and delete this email.',
          ],
          attachmentLabel: 'SEBI_Surveillance_Extract: 25,000 shares bought 13 May @ ₹450 (₹1,12,50,000); sold 26 May @ ₹590 (₹1,47,50,000); Realized Gain = ₹35,00,000.',
        },
      ],
    },
    {
      id: 'ex-06-statutory-bench-memo',
      kind: 'document',
      code: 'EX-06',
      title: 'Bench Legal Reference — ICAI Guidelines on Ethical Issues, 2026 & CA Act, 1949',
      category: 'Statutory Reference',
      date: '01 Apr 2026',
      issuer: 'ICAI Ethical Standards Board & Legal Directorate',
      referenceNo: 'ICAI/ESB/2026/REF-06',
      summary:
        'Sets out the 1 April 2026 indebtedness limit revision (₹5,00,000, earlier ₹1,00,000), First & Second Schedule clauses, and Section 21A / 21B(3) disciplinary frameworks.',
      isKeyEvidence: true,
      evidenceRationale:
        'Authoritative legal benchmark establishing the 1 April 2026 effective date for the ₹5,00,000 indebtedness ceiling (clearing Engagement Partner Anil), First Schedule Clauses (6) & (8), Second Schedule Clause (1), and Disciplinary Committee sentencing powers under Section 21B(3).',
      sections: [
        {
          heading: '1. Indebtedness Ceiling — ICAI Guidelines on Ethical Issues, 2026 (Effective 1 April 2026)',
          paragraphs: [
            'Effective from 1 April 2026, under the ICAI Guidelines on Ethical Issues, 2026, a Chartered Accountant in practice (including firm/partners/relatives as specified) shall not accept an audit appointment if indebted to the auditee entity for an amount exceeding ₹5,00,000 (revised upward from the earlier ₹1,00,000 Council General Guidelines ceiling, aligning with Section 141(3)(d)(ii) of the Companies Act, 2013).',
            'Important Historical Note: The legacy ₹10,000 limit was superseded years earlier by ₹1,00,000, and effective 1 April 2026 the applicable ICAI ceiling is ₹5,00,000.',
          ],
        },
        {
          heading: '2. First Schedule, Part I — Key Misconduct Clauses (Board of Discipline / Disciplinary Committee)',
          paragraphs: [
            'First Schedule, Part I, Clause (6): A CA in practice is guilty of professional misconduct if he solicits clients or professional work either directly or indirectly by circular, advertisement, personal communication or interview, or by any other means (subject to narrow Council exceptions such as responding to tenders). Claiming superiority ("#1 CA") or guaranteeing outcomes also contravenes Clause (7) & Advertisement Guidelines.',
            'First Schedule, Part I, Clause (8): A CA in practice is guilty of professional misconduct if he accepts a position as auditor previously held by another Chartered Accountant without first communicating with him IN WRITING. Positive evidence of prior written communication (e.g., RPAD, acknowledged hand delivery, or verified electronic delivery per Council norms) BEFORE acceptance is mandatory; oral phone calls or post-acceptance letters do not cure non-compliance. Furthermore, Council Guidelines prohibit accepting an audit where undisputed audit fees of the previous auditor remain unpaid.',
          ],
        },
        {
          heading: '3. Second Schedule, Part I, Clause (1) & Section 21B(3) Disciplinary Sanctions',
          paragraphs: [
            'Second Schedule, Part I, Clause (1): A CA in practice is guilty of professional misconduct if he discloses information acquired in the course of his professional engagement to any person other than his client so engaging him, without the consent of his client or otherwise than as required by any law for the time being in force.',
            'Disciplinary Framework (CA Act, 1949): First Schedule matters alone are ordinarily dealt with by the Board of Discipline under Section 21A (reprimand, removal up to 3 months, fine up to ₹1,00,000). Second Schedule matters (and combined First + Second Schedule matters) are adjudicated by the Disciplinary Committee under Section 21B(3), which may: (a) reprimand the member, (b) remove the name from the Register of Members permanently or for such period as it thinks fit (commonly tested at up to 5 years / permanent removal), and (c) impose a fine up to ₹5,00,000.',
          ],
        },
      ],
    },
    {
      id: 'ex-07-cpe-log',
      kind: 'document',
      code: 'EX-07',
      title: 'ICAI Continuing Professional Education (CPE) Hours Compliance Certificate',
      category: 'Membership Compliance',
      date: '10 Jul 2026',
      issuer: 'ICAI CPE Directorate',
      referenceNo: 'ICAI/CPE/2026/COMP-94',
      summary:
        'Certifies that all four respondents met their mandatory structured and unstructured CPE credit hours for calendar year 2025.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: all four members were fully compliant on CPE hours, with no bearing on any of the four misconduct charges.',
      sections: [
        {
          heading: 'CPE Compliance Verification',
          paragraphs: [
            'Records confirm that Engagement Partner Anil Kulkarni (46 hrs), Engagement Partner Priya Natarajan (42 hrs), Engagement Partner Ramesh Deshpande (40 hrs), and Engagement Partner Meera Krishnan (52 hrs) satisfied all annual CPE requirements for 2025 with zero disciplinary deficiency.',
          ],
        },
      ],
    },
    {
      id: 'ex-08-conference-email',
      kind: 'email',
      code: 'EX-08',
      title: 'Email: Western Regional Council Annual Conference Venue & Delegate Circular',
      category: 'Administration',
      date: '19 Jul 2026',
      subject: 'Logistics Notice: Regional Conference Hotel Blocks & Delegate Pass (₹6,500)',
      summary:
        'Routine administrative circular detailing venue timings, hotel bookings, and ₹6,500 delegate registration fees for the September 2026 conference.',
      isKeyEvidence: false,
      evidenceRationale:
        'Irrelevant distractor exhibit: routine conference logistics circular completely unrelated to the four disciplinary dockets.',
      thread: [
        {
          id: 'em-conf-1',
          from: 'Regional Secretariat <events@regionalcouncil.example>',
          to: 'Committee Members <bench@regionalcouncil.example>',
          timestamp: '19 Jul 2026 · 12:15 IST',
          body: [
            'The Annual Regional Conference will be held on 18–19 September 2026. Delegate registration is ₹6,500 per member and includes lunch and digital background material. Kindly confirm travel itineraries by 25 August 2026.',
          ],
        },
      ],
    },
  ],
  calculations: [
    {
      id: 'calc-eth-anil-headroom',
      stage: 'risk-materiality',
      title: 'Engagement Partner Anil Kulkarni — Indebtedness Headroom Under 2026 Guidelines',
      prompt:
        'Using the ICAI Guidelines on Ethical Issues, 2026 ceiling (effective 1 April 2026, EX-06) and Engagement Partner Anil’s certified active indebtedness as at 30 June 2026 (EX-02), compute how many Rupees remain below the permissible ₹5,00,000 ceiling (Ceiling minus Total Active Due).',
      formatHint: 'Enter exact amount in ₹ (e.g., 108000)',
      unitLabel: '₹',
      prefix: '₹',
      expectedValue: 108000,
      tolerance: 500,
      weight: 1,
      referenceExhibitIds: ['ex-02-loan-statement', 'ex-06-statutory-bench-memo'],
      solutionSteps:
        'Permissible indebtedness limit effective 1 April 2026 = ₹5,00,000 (EX-06). Engagement Partner Anil’s total active dues on Loan NF-PL-7741 (disbursed 18 April 2026) = ₹3,80,000 principal + ₹12,000 accrued interest = ₹3,92,000 (EX-02). Headroom below limit = ₹5,00,000 − ₹3,92,000 = ₹1,08,000.',
    },
    {
      id: 'calc-eth-priya-gap',
      stage: 'risk-materiality',
      title: 'Docket DC/2026/102 — Calendar Day Gap Between Acceptance & RPAD Dispatch',
      prompt:
        'Cross-check the signed engagement acceptance date for Deccan Textiles Ltd. in EX-03 against the certified India Post RPAD booking date in EX-04. Enter the absolute number of calendar days between those two dates.',
      formatHint: 'Enter integer number of calendar days',
      unitLabel: 'Days',
      suffix: 'days',
      expectedValue: 6,
      tolerance: 0,
      weight: 1,
      referenceExhibitIds: ['ex-03-fee-ledger', 'ex-04-prior-auditor'],
      solutionSteps:
        'Signed engagement acceptance in EX-03 = 12 June 2026. Certified India Post RPAD dispatch in EX-04 = 18 June 2026. Gap = 6 calendar days (dispatched 6 days AFTER accepting the engagement, directly contradicting Engagement Partner Priya’s EX-01 statement).',
    },
    {
      id: 'calc-eth-meera-gain',
      stage: 'testing',
      title: 'Docket DC/2026/104 — Realized Gain from Unauthorized Merger Disclosure',
      prompt:
        'From the market surveillance extract in EX-05, calculate the realized trading gain (in ₹ Lakhs) on the 25,000 Malwa BioLabs Ltd. shares bought at ₹450/share and sold at ₹590/share.',
      formatHint: 'Enter amount in ₹ Lakhs (e.g., 35.00)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 35.0,
      tolerance: 0.25,
      weight: 1,
      referenceExhibitIds: ['ex-05-digital-surveillance'],
      solutionSteps:
        'Sale proceeds = 25,000 × ₹590 = ₹1,47,50,000 (₹147.50 Lakhs). Purchase cost = 25,000 × ₹450 = ₹1,12,50,000 (₹112.50 Lakhs). Realized unlawful gain = ₹35,00,000 = ₹35.00 Lakhs.',
    },
    {
      id: 'calc-eth-unpaid-fee',
      stage: 'testing',
      title: 'Docket DC/2026/102 — Outgoing Auditor’s Unpaid Undisputed Audit Fee',
      prompt:
        'From EX-03 and EX-04, enter the amount of outgoing auditor Engagement Partner Suresh Menon’s unpaid undisputed FY 2024–25 statutory audit fee at Deccan Textiles Ltd. (in ₹ Lakhs).',
      formatHint: 'Enter amount in ₹ Lakhs (e.g., 1.80)',
      unitLabel: '₹ Lakhs',
      prefix: '₹',
      suffix: 'Lakhs',
      expectedValue: 1.8,
      tolerance: 0.05,
      weight: 1,
      referenceExhibitIds: ['ex-03-fee-ledger', 'ex-04-prior-auditor'],
      solutionSteps:
        'Both EX-03 (Fee Inspection Ledger) and EX-04 (Engagement Partner Suresh Menon’s written reply) confirm ₹1,80,000 (= ₹1.80 Lakhs) in undisputed statutory audit fees overdue for 7 months.',
    },
  ],
  testingWorkbook: {
    samplePrompt:
      'Select dockets and inspection files below to verify underlying documentary records against each respondent’s Written Statement of Defense. Then record your structured Condition, Criteria, and Effect judicial findings.',
    minSamplesRecommended: 4,
    sampleItems: [
      {
        id: 'smp-anil-loan',
        referenceCode: 'DC/2026/101',
        area: 'Indebtedness Review',
        description:
          'Cross-check Engagement Partner Anil Kulkarni’s loan disbursement date and total balance at Narmada FinServe Ltd. against 2026 Guidelines.',
        recordedAmountLabel: '₹3,92,000 Active',
        vouchingResult:
          'Loan NF-PL-7741 disbursed 18 April 2026 (after 1 April 2026 effective date of ICAI Guidelines on Ethical Issues, 2026). Principal ₹3,80,000 + accrued interest ₹12,000 = ₹3,92,000. Closed pre-April loan NF-ST-5011 (peak ₹72,000) was repaid 20 Feb 2026. Relatives and firm credit card show ₹0 balance.',
        linkedExhibitId: 'ex-02-loan-statement',
        hasException: false,
      },
      {
        id: 'smp-priya-rpad',
        referenceCode: 'DC/2026/102',
        area: 'Prior Auditor Communication',
        description:
          'Inspect signed engagement acceptance timestamp (EX-03) and India Post RPAD tracking receipt (EX-04) for Deccan Textiles Ltd.',
        recordedAmountLabel: '₹4.50 L Fee / ₹1.80 L Due',
        vouchingResult:
          'Signed acceptance letter ref. NAT/DTL/2026-01 carries digital signature timestamp 12 June 2026 (EX-03), with retainer billed 13 June 2026. India Post RPAD #IN-4402819 was booked on 18 June 2026 and delivered 20 June 2026 (EX-04). Compare these dates directly with Engagement Partner Priya’s Written Statement of Defense in EX-01.',
        linkedExhibitId: 'ex-04-prior-auditor',
        hasException: true,
      },
      {
        id: 'smp-ramesh-pitch',
        referenceCode: 'DC/2026/103',
        area: 'Solicitation & Advertising',
        description:
          'Inspect Engagement Partner Ramesh Deshpande’s 15 May 2026 email blast and attached LinkedIn promotional video transcript.',
        recordedAmountLabel: '45 CFOs · ₹9.00 L New Fees',
        vouchingResult:
          'Verified bulk unsolicited email sent to 45 non-client corporate CFOs offering 30% fee undercutting and promoting video stating "I am the #1 Tax CA in Pune — I guarantee 100% tax penalty elimination." Resulted in 3 newly acquired engagements totalling ₹9,00,000.',
        linkedExhibitId: 'ex-05-digital-surveillance',
        hasException: true,
      },
      {
        id: 'smp-meera-trade',
        referenceCode: 'DC/2026/104',
        area: 'Confidentiality & Insider Trading',
        description:
          'Inspect Engagement Partner Meera Krishnan’s 12 May 2026 email to Vikram Rao and SEBI trade surveillance extract for Malwa BioLabs Ltd.',
        recordedAmountLabel: '₹112.50 L Buy · ₹35.00 L Gain',
        vouchingResult:
          'Email header and server logs authenticate Engagement Partner Meera’s 12 May 2026 message disclosing Sahyadri Pharma’s confidential 10 May Board minutes (₹420 Cr acquisition of Malwa BioLabs at ₹605/share, public filing 25 May). Vikram Rao bought 25,000 shares on 13 May @ ₹450 and sold 26 May @ ₹590 (gain ₹35,00,000). Zero client consent on record.',
        linkedExhibitId: 'ex-05-digital-surveillance',
        hasException: true,
      },
      {
        id: 'smp-cpe-check',
        referenceCode: 'CPE-2025',
        area: 'CPE Compliance',
        description:
          'Verify 2025 annual Continuing Professional Education hours certificate for all four respondents.',
        recordedAmountLabel: '40–52 CPE Hrs',
        vouchingResult:
          'All four respondents exceeded mandatory annual CPE requirements (40 to 52 hours completed). No non-compliance observed.',
        linkedExhibitId: 'ex-07-cpe-log',
        hasException: false,
      },
      {
        id: 'smp-conf-circular',
        referenceCode: 'ADMIN-CONF',
        area: 'Council Logistics',
        description:
          'Review Western Regional Council September 2026 Annual Conference delegate notice.',
        recordedAmountLabel: '₹6,500 Pass',
        vouchingResult:
          'Routine venue and delegate fee circular for September 2026 conference. Zero relevance to pending disciplinary dockets.',
        linkedExhibitId: 'ex-08-conference-email',
        hasException: false,
      },
    ],
    findingSlots: [
      {
        id: 'finding-first-schedule',
        title: 'Judicial Bench Note WP-DC1: Dockets 101, 102 & 103 (Indebtedness & First Schedule)',
        prompt:
          'Record your factual Condition, statutory Criteria, and disciplinary Effect across Engagement Partner Anil (DC/101), Engagement Partner Priya (DC/102), and Engagement Partner Ramesh (DC/103).',
        modelCondition:
          '(1) Engagement Partner Anil’s active loan from Narmada FinServe Ltd. (disbursed 18 Apr 2026) totals ₹3,92,000 (₹1,08,000 under ₹5,00,000). (2) Engagement Partner Priya’s statement claimed RPAD dispatch on 14 Jun before accepting on 22 Jun, but EX-03 and EX-04 prove she signed acceptance on 12 Jun and posted RPAD 6 days later on 18 Jun while ₹1,80,000 undisputed prior auditor fees remained unpaid. (3) Engagement Partner Ramesh sent bulk solicitation emails to 45 non-client CFOs promising guaranteed 100% penalty elimination and 30% fee cuts.',
        modelCriteria:
          'ICAI Guidelines on Ethical Issues, 2026 (effective 1 April 2026, ₹5,00,000 indebtedness limit, earlier ₹1,00,000) & Sec. 141(3)(d)(ii) Companies Act, 2013; First Schedule, Part I, Clause (8) (prior written communication before acceptance) & unpaid undisputed fee guidelines; First Schedule, Part I, Clause (6) (solicitation ban) & Clause (7) (misleading superiority/guarantee claims).',
        modelEffect:
          'Engagement Partner Anil is NOT GUILTY (compliant with 1 April 2026 ₹5,00,000 limit). Engagement Partner Priya is GUILTY under First Schedule, Part I, Clause (8) (and misrepresentation before the Bench). Engagement Partner Ramesh is GUILTY under First Schedule, Part I, Clause (6) (and Clause 7).',
      },
      {
        id: 'finding-second-schedule',
        title: 'Judicial Bench Note WP-DC2: Docket 104 (Second Schedule Confidentiality & Sanctions)',
        prompt:
          'Record your Condition, Criteria, and Effect for Engagement Partner Meera Krishnan (DC/2026/104) including the appropriate adjudicating authority and statutory penalty framework.',
        modelCondition:
          'On 12 May 2026, during the statutory audit of listed entity Sahyadri Pharma Ltd., Engagement Partner Meera Krishnan emailed unpublished Board-minute merger details (₹420 Cr acquisition of Malwa BioLabs Ltd.) to Vikram Rao without client consent, enabling a ₹1,12,50,000 share purchase yielding ₹35,00,000 realized profit upon the 25 May announcement.',
        modelCriteria:
          'Second Schedule, Part I, Clause (1) of the Chartered Accountants Act, 1949 prohibits disclosing confidential information acquired during a professional engagement without client consent or legal compulsion. Adjudicated by the Disciplinary Committee under Section 21B(3).',
        modelEffect:
          'Engagement Partner Meera is GUILTY of grave Second Schedule professional misconduct. Subject to Section 21B(3) sanctions: removal of name from the Register of Members (up to 5 years / permanently) and fine up to ₹5,00,000, independent of SEBI insider-trading proceedings.',
      },
    ],
  },
  decisions: [
    {
      id: 'dec-eth-anil-indebtedness',
      stage: 'risk-materiality',
      title: 'Docket DC/2026/101 — Engagement Partner Anil Kulkarni (Indebtedness Threshold & Effective Date)',
      context:
        'A rival firm filed a complaint alleging Engagement Partner Anil Kulkarni breached ICAI indebtedness limits by holding an active personal loan of ₹3,80,000 (₹3,92,000 with accrued interest) disbursed on 18 April 2026 by audit client Narmada FinServe Ltd. prior to accepting the FY 2026–27 audit on 5 May 2026.',
      prompt:
        'Applying the rules in force as of May–August 2026 and the verified loan ledger, what is the legally correct verdict for Engagement Partner Anil Kulkarni?',
      options: [
        {
          id: 'opt-anil-correct',
          text: 'Hold Engagement Partner Anil Kulkarni NOT GUILTY: under the ICAI Guidelines on Ethical Issues, 2026 (effective 1 April 2026), the indebtedness ceiling was raised from ₹1,00,000 to ₹5,00,000 (aligned with Sec. 141(3)(d)(ii) of the Companies Act, 2013), and his ₹3,92,000 total dues fall ₹1,08,000 below the limit.',
        },
        {
          id: 'opt-anil-1',
          text: 'Hold Engagement Partner Anil Kulkarni GUILTY: although Section 141(3)(d)(ii) of the Companies Act, 2013 permits indebtedness up to ₹5,00,000 for statutory qualification, ICAI ethical rules continue to enforce a strict ₹10,000 ceiling on loans taken from any audit client.',
        },
        {
          id: 'opt-anil-2',
          text: 'Hold Engagement Partner Anil Kulkarni GUILTY: under the Council General Guidelines, the applicable ICAI ethical indebtedness ceiling remains capped at ₹1,00,000 for listed NBFC clients, rendering his ₹3,92,000 active balance an excess of ₹2,92,000.',
        },
        {
          id: 'opt-anil-3',
          text: 'Hold Engagement Partner Anil Kulkarni GUILTY: although ₹3,80,000 principal falls within ₹5,00,000, the ICAI Guidelines on Ethical Issues, 2026 take effect only from 1 April 2027 and strictly prohibit accepting any personal loan from an NBFC audit client.',
        },
      ],
      correctOptionId: 'opt-anil-correct',
      relevantExhibitIds: ['ex-02-loan-statement', 'ex-06-statutory-bench-memo', 'ex-01-defenses'],
      weight: 1,
      standardReference:
        'ICAI Guidelines on Ethical Issues, 2026 (Effective 1 April 2026 — ₹5,00,000 limit; earlier ₹1,00,000) · Companies Act, 2013 Sec. 141(3)(d)(ii)',
      debriefExplanation:
        'MANDATORY 2026 UPDATE: The outdated ₹10,000 rule (and its successor ₹1,00,000 ceiling) no longer governs post-1 April 2026 engagements. Under the ICAI Guidelines on Ethical Issues, 2026 effective 1 April 2026, the permissible indebtedness limit is ₹5,00,000. Because Engagement Partner Anil’s loan was disbursed on 18 April 2026 (after 1 April 2026), his closed pre-April loan (₹72,000) was below ₹1,00,000, and his certified total balance is ₹3,92,000 (EX-02), Engagement Partner Anil is NOT GUILTY.',
    },
    {
      id: 'dec-eth-first-schedule',
      stage: 'testing',
      title: 'Dockets DC/2026/102 & DC/2026/103 — First Schedule Clauses (8) & (6)',
      context:
        'Review the written defense statements of Engagement Partner Priya Natarajan (Deccan Textiles Ltd.) and Engagement Partner Ramesh Deshpande (LinkedIn & CFO campaign) strictly against the verified inspection ledgers, postal records, and digital archives.',
      prompt:
        'Based on the cross-checked documentary evidence, what are the correct First Schedule verdicts for Engagement Partner Priya and Engagement Partner Ramesh?',
      options: [
        {
          id: 'opt-fs-correct',
          text: 'Hold BOTH Engagement Partner Priya Natarajan GUILTY under First Schedule, Part I, Clause (8) (verified records prove she signed acceptance prior to posting written communication, alongside ₹1.80 Lakhs unpaid undisputed fees) AND Engagement Partner Ramesh Deshpande GUILTY under First Schedule, Part I, Clause (6) (soliciting non-client CFOs with guaranteed-outcome claims).',
        },
        {
          id: 'opt-fs-1',
          text: 'Acquit Engagement Partner Priya Natarajan because her sworn defense confirms dispatching an RPAD letter eight days prior to formal audit acceptance, while holding Engagement Partner Ramesh Deshpande GUILTY under First Schedule, Part I, Clause (6) for bulk email solicitation.',
        },
        {
          id: 'opt-fs-2',
          text: 'Hold Engagement Partner Priya Natarajan GUILTY under First Schedule, Part I, Clause (8) solely for failing to verify overdue fees, while acquitting Engagement Partner Ramesh Deshpande because LinkedIn educational videos and fee comparison sheets are permitted modern digital branding.',
        },
        {
          id: 'opt-fs-3',
          text: 'Acquit BOTH Engagement Partner Priya Natarajan and Engagement Partner Ramesh Deshpande because Engagement Partner Priya telephoned the outgoing auditor before acceptance and Engagement Partner Ramesh restricted his promotional guarantee claims to private emails and LinkedIn rather than print newspapers.',
        },
      ],
      correctOptionId: 'opt-fs-correct',
      relevantExhibitIds: [
        'ex-01-defenses',
        'ex-03-fee-ledger',
        'ex-04-prior-auditor',
        'ex-05-digital-surveillance',
      ],
      weight: 1,
      standardReference:
        'Chartered Accountants Act, 1949 — First Schedule, Part I, Clause (8) & Clause (6) (and Clause 7)',
      debriefExplanation:
        'Cross-checking EX-01 against EX-03 and EX-04 uncovers the factual contradiction: Engagement Partner Priya actually accepted the audit on 12 June 2026 (billing a retainer on 13 June) and posted her RPAD letter 6 days later on 18 June—violating First Schedule, Part I, Clause (8)—while ₹1.80 Lakhs of undisputed outgoing auditor fees were overdue. Meanwhile, EX-05 proves Engagement Partner Ramesh solicited 45 non-client CFOs and guaranteed 100% penalty elimination, directly breaching First Schedule, Part I, Clause (6).',
    },
    {
      id: 'dec-eth-confrontation-1',
      stage: 'confrontation',
      title: 'Hearing Pushback Round 1 — Defense Counsel for Engagement Partner Priya Natarajan (Clause 8)',
      context:
        'During oral arguments on Docket DC/2026/102, Engagement Partner Priya’s counsel concedes the office dispatch timeline discrepancy but urges the Committee to close the matter without a misconduct finding.',
      dialogue: [
        {
          speaker: 'Adv. Devika Joshi',
          role: 'Defense Counsel for Engagement Partner Priya Natarajan',
          statement:
            '"Madam Chairperson, our client did not act in bad faith. She personally telephoned outgoing auditor Engagement Partner Suresh Menon on 11 June—before signing acceptance on 12 June—and he raised no ethical objection during that call. Posting the formal RPAD letter on 18 June was merely a six-day clerical lag by an article clerk. Moreover, the ₹1,80,000 fee arrears are a commercial dispute between Deccan Textiles and the outgoing firm. Surely substantial compliance through an oral call plus a subsequent RPAD letter warrants dropping the First Schedule, Clause (8) charge?"',
        },
      ],
      prompt:
        'How must the Disciplinary Committee rule on Counsel’s "substantial compliance" and clerical-lag defense under First Schedule, Part I, Clause (8)?',
      options: [
        {
          id: 'opt-c1-correct',
          text: 'Reject the defense and uphold guilt under First Schedule, Part I, Clause (8): the Chartered Accountants Act mandates positive evidence of communication IN WRITING BEFORE accepting the engagement—neither a prior phone call nor a post-acceptance RPAD cures the breach, and undisputed unpaid prior fees compound the violation.',
        },
        {
          id: 'opt-c1-1',
          text: 'Accept the substantial-compliance defense and acquit Engagement Partner Priya because an outgoing telephone call prior to acceptance followed by a delivered RPAD letter within seven days satisfies the professional-courtesy objective of First Schedule, Part I, Clause (8).',
        },
        {
          id: 'opt-c1-2',
          text: 'Dismiss the Clause (8) charge against Engagement Partner Priya and transfer disciplinary responsibility to the article clerk who delayed booking the India Post RPAD envelope until 18 June 2026.',
        },
        {
          id: 'opt-c1-3',
          text: 'Stay the Clause (8) verdict indefinitely until Deccan Textiles Ltd. settles the ₹1,80,000 commercial fee balance with Engagement Partner Suresh Menon, treating prior written communication as cured once arrears are cleared.',
        },
      ],
      correctOptionId: 'opt-c1-correct',
      relevantExhibitIds: ['ex-03-fee-ledger', 'ex-04-prior-auditor', 'ex-06-statutory-bench-memo'],
      weight: 1,
      standardReference:
        'Chartered Accountants Act, 1949 — First Schedule, Part I, Clause (8) & Council Guidelines on Unpaid Undisputed Fees',
      debriefExplanation:
        'Under First Schedule, Part I, Clause (8), the incoming auditor MUST communicate with the previous auditor IN WRITING before accepting the appointment, maintaining positive evidence of delivery. Oral phone calls and post-acceptance RPAD letters do not cure non-compliance—and signing partner responsibility cannot be shifted onto an article clerk. Unpaid undisputed audit fees (₹1.80 Lakhs) further breach Council Guidelines.',
    },
    {
      id: 'dec-eth-confrontation-2',
      stage: 'confrontation',
      title: 'Hearing Pushback Round 2 — Senior Counsel for Engagement Partner Meera Krishnan (Second Schedule & Sec. 21B(3))',
      context:
        'On Docket DC/2026/104, Senior Counsel for Engagement Partner Meera Krishnan addresses the Bench after the authenticated 12 May 2026 email and ₹35.00 Lakh trade surveillance log (EX-05) are placed on record.',
      dialogue: [
        {
          speaker: 'Sr. Adv. Arvind Bhargava',
          role: 'Senior Counsel for Engagement Partner Meera Krishnan',
          statement:
            '"Madam Chairperson, please weigh proportionality. Engagement Partner Meera did not purchase a single share of Malwa BioLabs in her own demat account, nor did a single rupee of Vikram Rao’s ₹35 Lakh profit enter her bank account. At worst, discussing client affairs casually with a family friend reflects indiscretion or lack of care—a First Schedule matter suited to a reprimand or a modest ₹50,000 fine by the Board of Discipline, rather than ending an 18-year practice through removal from the Register."',
        },
      ],
      prompt:
        'Which Schedule, Clause, adjudicating authority, and statutory penalty order properly resolves Docket DC/2026/104 under the Chartered Accountants Act, 1949?',
      options: [
        {
          id: 'opt-c2-correct',
          text: 'Convict Engagement Partner Meera under Second Schedule, Part I, Clause (1) (disclosing confidential client information acquired during the engagement without consent—regardless of personal trading) and exercise Disciplinary Committee powers under Section 21B(3) to order removal from the Register of Members (up to 5 years / permanently) and impose a fine up to ₹5,00,000.',
        },
        {
          id: 'opt-c2-1',
          text: 'Reclassify the charge as First Schedule negligence because Engagement Partner Meera did not trade in her own demat account, transfer the docket to the Board of Discipline under Section 21A, and impose a reprimand with a ₹50,000 monetary penalty.',
        },
        {
          id: 'opt-c2-2',
          text: 'Acquit Engagement Partner Meera under the Chartered Accountants Act, 1949 because insider-trading enforcement falls exclusively within SEBI’s statutory jurisdiction and Second Schedule, Part I, Clause (1) applies only where the auditor personally profits.',
        },
        {
          id: 'opt-c2-3',
          text: 'Convict Engagement Partner Meera under Second Schedule, Part I, Clause (1) but restrict punishment strictly to a ₹5,000 warning fine and mandatory ethics CPE hours because First and Second Schedule monetary penalties share identical caps.',
        },
      ],
      correctOptionId: 'opt-c2-correct',
      relevantExhibitIds: ['ex-05-digital-surveillance', 'ex-06-statutory-bench-memo'],
      weight: 1,
      standardReference:
        'Chartered Accountants Act, 1949 — Second Schedule, Part I, Clause (1) & Section 21B(3)',
      debriefExplanation:
        'Second Schedule, Part I, Clause (1) is triggered the moment a CA in practice discloses confidential information acquired during an engagement to any third party without client consent or legal compulsion—personal demat profit is NOT required to establish guilt. Because this is a grave Second Schedule violation, the Disciplinary Committee (not the Board of Discipline) imposes Section 21B(3) sanctions: removal of name from the Register of Members (up to 5 years / permanently) and a fine up to ₹5,00,000.',
    },
  ],
  writtenQuestions: [
    {
      id: 'written-eth-reasoned-order',
      title: 'Draft: Reasoned Disciplinary Order (Dockets DC/2026/101 to DC/2026/104)',
      prompt:
        'As Chairperson of the ICAI Disciplinary Committee, draft a concise, formal Reasoned Order adjudicating all four respondents: (1) Engagement Partner Anil Kulkarni (DC/101) stating the applicable indebtedness threshold and effective date, (2) Engagement Partner Priya Natarajan (DC/102) reconciling her written defense against documentary exhibits and citing exact Schedule, Part, and Clause, (3) Engagement Partner Ramesh Deshpande (DC/103) citing exact Schedule, Part, and Clause, and (4) Engagement Partner Meera Krishnan (DC/104) citing exact Schedule, Part, Clause, and the statutory sanction imposed under Section 21B(3).',
      guidanceNote:
        'Structure the order clearly by Docket number. Cite exact Schedule, Part, and Clause numbers, key dates (including 1 April 2026), exact rupee figures from the exhibits, and Section 21B(3) penalties.',
      recommendedWords: '180–280 words',
      minWordCount: 125,
      modelAnswer: [
        'REASONED ORDER OF THE ICAI DISCIPLINARY COMMITTEE (AUGUST 2026 SITTING):',
        '1. Docket DC/2026/101 — Engagement Partner Anil Kulkarni (NOT GUILTY): Verified lender statement (EX-02) confirms Engagement Partner Anil availed a personal loan of ₹3,80,000 on 18 April 2026 from Narmada FinServe Ltd., with total dues including accrued interest standing at ₹3,92,000 as at 30 June 2026 (prior ₹72,000 loan was closed in February 2026). Under the ICAI Guidelines on Ethical Issues, 2026 effective from 1 April 2026, the permissible indebtedness ceiling was raised from ₹1,00,000 to ₹5,00,000 (aligned with Section 141(3)(d)(ii) of the Companies Act, 2013). As ₹3,92,000 is ₹1,08,000 below the ₹5,00,000 ceiling, Engagement Partner Anil Kulkarni is held NOT GUILTY.',
        '2. Docket DC/2026/102 — Engagement Partner Priya Natarajan (GUILTY — First Schedule, Part I, Clause (8)): Although Respondent’s defense statement (EX-01) claimed RPAD dispatch on 14 June 2026 before accepting Deccan Textiles Ltd.’s audit on 22 June 2026, inspection records (EX-03) prove signed acceptance on 12 June 2026 and postal tracking (EX-04) proves RPAD #IN-4402819 was booked 6 days later on 18 June 2026. Neither an 11 June phone call nor post-acceptance RPAD cures non-compliance with First Schedule, Part I, Clause (8), compounded by ₹1,80,000 (₹1.80 Lakhs) in unpaid undisputed fees owed to outgoing auditor Engagement Partner Suresh Menon.',
        '3. Docket DC/2026/103 — Engagement Partner Ramesh Deshpande (GUILTY — First Schedule, Part I, Clause (6)): Authenticated digital evidence (EX-05) establishes unsolicited bulk outreach to 45 non-client CFOs offering 30% fee undercutting alongside a promotional video claiming "#1 Tax CA in Pune" and "Guaranteed 100% tax penalty elimination." Respondent is held GUILTY under First Schedule, Part I, Clause (6) (solicitation of professional work) and Clause (7) (prohibited advertising/misleading superiority claims).',
        '4. Docket DC/2026/104 — Engagement Partner Meera Krishnan (GUILTY — Second Schedule, Part I, Clause (1)) & Section 21B(3) Order: Authenticated email and surveillance records (EX-05) prove Respondent disclosed confidential unpublished merger terms of Sahyadri Pharma Ltd. on 12 May 2026 without client consent, enabling a ₹35.00 Lakh share trading gain in Malwa BioLabs Ltd. Personal demat trading is unnecessary to establish breach. Respondent is held GUILTY under Second Schedule, Part I, Clause (1). Exercising Disciplinary Committee powers under Section 21B(3) of the Chartered Accountants Act, 1949, the Committee orders removal of Engagement Partner Meera Krishnan’s name from the Register of Members for 5 years (or permanently) and imposes a fine of ₹5,00,000.',
      ],
      keyTerms: [
        { term: '1 April 2026', aliases: ['1 april 2026', 'april 1, 2026', '01 april 2026', '2026 guidelines'], rubricPointId: 'rub-eth-anil', minOccurrences: 1 },
        { term: '5,00,000', aliases: ['5 lakh', '5 lakhs', '500000', '5,00,000'], rubricPointId: 'rub-eth-anil', minOccurrences: 1 },
        { term: 'Not Guilty', aliases: ['not guilty', 'acquit', 'acquitted'], rubricPointId: 'rub-eth-anil', minOccurrences: 1 },
        { term: 'First Schedule', aliases: ['first schedule'], rubricPointId: 'rub-eth-priya', minOccurrences: 1 },
        { term: 'Clause (8)', aliases: ['clause (8)', 'clause 8'], rubricPointId: 'rub-eth-priya', minOccurrences: 1 },
        { term: 'Clause (6)', aliases: ['clause (6)', 'clause 6'], rubricPointId: 'rub-eth-ramesh', minOccurrences: 1 },
        { term: 'Second Schedule', aliases: ['second schedule'], rubricPointId: 'rub-eth-meera', minOccurrences: 1 },
        { term: 'Clause (1)', aliases: ['clause (1)', 'clause 1'], rubricPointId: 'rub-eth-meera', minOccurrences: 1 },
        { term: '21B', aliases: ['21b', '21b(3)', 'register of members'], rubricPointId: 'rub-eth-21b', minOccurrences: 1 },
      ],
      rubric: [
        {
          id: 'rub-eth-anil',
          criterion: 'Docket 101 (Engagement Partner Anil): Not Guilty Under 1 April 2026 ₹5,00,000 Limit',
          detail:
            'Held Engagement Partner Anil NOT GUILTY citing ICAI Guidelines on Ethical Issues, 2026 (effective 1 April 2026, ₹5,00,000 limit vs earlier ₹1,00,000) and ₹3,92,000 actual dues.',
          maxPoints: 6,
        },
        {
          id: 'rub-eth-priya',
          criterion: 'Docket 102 (Engagement Partner Priya): First Schedule, Part I, Clause (8) & Documentary Contradiction',
          detail:
            'Exposed the contradiction between EX-01 and EX-03/EX-04 (accepted 12 June, RPAD booked 18 June — 6 days late) plus ₹1.80 Lakhs unpaid undisputed fees; rejected oral-call defense.',
          maxPoints: 6,
        },
        {
          id: 'rub-eth-ramesh',
          criterion: 'Docket 103 (Engagement Partner Ramesh): First Schedule, Part I, Clause (6) Solicitation Ban',
          detail:
            'Held Engagement Partner Ramesh GUILTY under First Schedule, Part I, Clause (6) (and Clause 7) for bulk CFO solicitation, 30% fee undercutting, and guaranteed-result claims.',
          maxPoints: 6,
        },
        {
          id: 'rub-eth-meera',
          criterion: 'Docket 104 (Engagement Partner Meera): Second Schedule, Part I, Clause (1) Confidentiality Breach',
          detail:
            'Held Engagement Partner Meera GUILTY under Second Schedule, Part I, Clause (1) for unauthorized disclosure of Sahyadri Pharma’s merger terms (₹35.00 Lakhs gain) despite zero personal demat trade.',
          maxPoints: 6,
        },
        {
          id: 'rub-eth-21b',
          criterion: 'Disciplinary Committee Sanctions Under Section 21B(3)',
          detail:
            'Applied Section 21B(3) Disciplinary Committee sanctions (removal from Register of Members up to 5 years / permanently and fine up to ₹5,00,000) rather than First Schedule Board penalties.',
          maxPoints: 6,
        },
      ],
    },
  ],
  debriefIssues: [
    {
      id: 'issue-eth-anil-2026',
      title: '1. Docket DC/2026/101 — Updated ₹5,00,000 Indebtedness Limit (Effective 1 April 2026) → NOT GUILTY',
      summary:
        'Under the ICAI Guidelines on Ethical Issues, 2026 effective from 1 April 2026, the permissible indebtedness ceiling increased from ₹1,00,000 (legacy ₹10,000) to ₹5,00,000, matching Section 141(3)(d)(ii) of the Companies Act, 2013. Engagement Partner Anil’s 18 April 2026 loan (total active dues ₹3,92,000) sits ₹1,08,000 below the ceiling, resulting in an acquittal.',
      provingExhibitIds: ['ex-02-loan-statement', 'ex-06-statutory-bench-memo', 'ex-01-defenses'],
      standardReference:
        'ICAI Guidelines on Ethical Issues, 2026 (Effective 1 April 2026 — ₹5,00,000 ceiling; earlier ₹1,00,000) · Companies Act, 2013 Sec. 141(3)(d)(ii)',
      detectionDecisionIds: ['dec-eth-anil-indebtedness'],
      detectionCalculationIds: ['calc-eth-anil-headroom'],
    },
    {
      id: 'issue-eth-priya-twist',
      title: '2. Hidden Twist (DC/2026/102) — Factual Contradiction Between Engagement Partner Priya’s Defense & Postal/Acceptance Records',
      summary:
        'Engagement Partner Priya’s defense statement (EX-01) claimed she dispatched an RPAD letter on 14 June 2026 and accepted Deccan Textiles Ltd.’s audit on 22 June 2026. Cross-checking EX-03 (signed acceptance on 12 June; retainer billed 13 June) against EX-04 (India Post RPAD #IN-4402819 booked 18 June — 6 days AFTER acceptance) and ₹1.80 Lakhs overdue undisputed prior auditor fees proves misconduct under First Schedule, Part I, Clause (8).',
      provingExhibitIds: ['ex-01-defenses', 'ex-03-fee-ledger', 'ex-04-prior-auditor'],
      standardReference:
        'Chartered Accountants Act, 1949 — First Schedule, Part I, Clause (8) & Council Guidelines on Unpaid Undisputed Audit Fees',
      detectionCalculationIds: ['calc-eth-priya-gap', 'calc-eth-unpaid-fee'],
      detectionRequiredExhibitIds: ['ex-01-defenses', 'ex-03-fee-ledger', 'ex-04-prior-auditor'],
      detectionSampleIds: ['smp-priya-rpad'],
    },
    {
      id: 'issue-eth-ramesh-solicitation',
      title: '3. Docket DC/2026/103 — Solicitation, Fee Undercutting & Guaranteed Claims (Clause 6)',
      summary:
        'Engagement Partner Ramesh emailed 45 non-client CFOs offering 30% fee reductions and promoted a LinkedIn video claiming "#1 Tax CA in Pune" with "Guaranteed 100% tax penalty elimination," violating First Schedule, Part I, Clause (6) (and Clause 7 advertisement rules).',
      provingExhibitIds: ['ex-05-digital-surveillance', 'ex-03-fee-ledger'],
      standardReference:
        'Chartered Accountants Act, 1949 — First Schedule, Part I, Clause (6) (and Clause 7)',
      detectionDecisionIds: ['dec-eth-first-schedule'],
      detectionSampleIds: ['smp-ramesh-pitch'],
    },
    {
      id: 'issue-eth-meera-confidentiality',
      title: '4. Docket DC/2026/104 — Unauthorized Disclosure of Confidential Merger Info (Second Schedule, Clause 1)',
      summary:
        'Engagement Partner Meera emailed unpublished Board-minute acquisition terms of Sahyadri Pharma Ltd. on 12 May 2026 to Vikram Rao without client consent, generating ₹35.00 Lakhs realized trading gains in Malwa BioLabs Ltd. Guilt under Second Schedule, Part I, Clause (1) does not require the CA to trade in her own demat account.',
      provingExhibitIds: ['ex-05-digital-surveillance', 'ex-06-statutory-bench-memo'],
      standardReference:
        'Chartered Accountants Act, 1949 — Second Schedule, Part I, Clause (1)',
      detectionCalculationIds: ['calc-eth-meera-gain'],
      detectionSampleIds: ['smp-meera-trade'],
    },
    {
      id: 'issue-eth-21b-sanctions',
      title: '5. Disciplinary Framework — Section 21B(3) Disciplinary Committee Sanctions vs. Section 21A Board',
      summary:
        'Second Schedule violations fall under the Disciplinary Committee (Section 21B(3)), carrying far stricter sanctions than First Schedule Board of Discipline orders (Section 21A): removal of name from the Register of Members (up to 5 years / permanently) and fine up to ₹5,00,000.',
      provingExhibitIds: ['ex-06-statutory-bench-memo', 'ex-05-digital-surveillance'],
      standardReference:
        'Chartered Accountants Act, 1949 — Sections 21A & 21B(3)',
      detectionDecisionIds: ['dec-eth-confrontation-2'],
    },
  ],
  followUpQuestions: [
    {
      id: 'fq-eth-1',
      question:
        'Suppose Engagement Partner Anil Kulkarni had taken the exact same ₹3,80,000 personal loan from Narmada FinServe Ltd. on 15 January 2026 (prior to 1 April 2026) and accepted the FY 2025–26 audit on 10 February 2026 while the loan remained unpaid. Would the verdict change?',
      standardReference:
        'ICAI Guidelines on Ethical Issues, 2026 (Effective 1 April 2026) vs. Earlier ₹1,00,000 Council General Guidelines Ceiling',
      suggestedAnswer:
        'Yes. Prior to 1 April 2026, the ICAI indebtedness ceiling under the Council General Guidelines was ₹1,00,000 (even though the Companies Act, 2013 Sec. 141(3)(d)(ii) threshold was ₹5,00,000). A ₹3,80,000 loan outstanding on 10 February 2026 would have exceeded the earlier ₹1,00,000 ICAI ethical limit, rendering Engagement Partner Anil guilty of professional misconduct (contravening Council Guidelines under Second Schedule, Part II, Clause 1). The ₹5,00,000 ICAI ceiling applies from 1 April 2026 onward.',
    },
    {
      id: 'fq-eth-2',
      question:
        'Under First Schedule, Part I, Clause (8), what modes of written communication constitute valid "positive evidence of delivery" to the outgoing auditor, and does mere proof of posting under Certificate of Posting (UCP) suffice?',
      standardReference:
        'Chartered Accountants Act, 1949 — First Schedule, Part I, Clause (8) & ICAI Code of Ethics Guidance',
      suggestedAnswer:
        'Mere proof of posting (such as ordinary post or legacy Certificate of Posting) does NOT establish positive evidence of delivery. Valid positive evidence includes: (1) Registered Post with Acknowledgment Due (RPAD), (2) Hand delivery with a signed written acknowledgment from the outgoing auditor, (3) Acknowledgment of communication from the outgoing auditor’s official email address registered with ICAI, or (4) Approved UDIN / electronic communication modes recognized by ICAI Council—always dispatched BEFORE accepting the engagement.',
    },
    {
      id: 'fq-eth-3',
      question:
        'If Engagement Partner Meera Krishnan wishes to challenge the Disciplinary Committee’s Section 21B(3) order removing her name from the Register of Members and imposing a ₹5,00,000 fine, before which statutory forum and within what timeframe may she file an appeal?',
      standardReference:
        'Chartered Accountants Act, 1949 — Section 22G (Appeal to Appellate Authority; 90-day appeal window)',
      suggestedAnswer:
        'Under Section 22G of the Chartered Accountants Act, 1949, any member aggrieved by an order of the Board of Discipline or Disciplinary Committee may prefer an appeal to the Appellate Authority within 90 days from the date on which the order is communicated to them.',
    },
  ],
};
