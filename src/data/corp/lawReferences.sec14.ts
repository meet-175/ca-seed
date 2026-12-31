import type { VerificationStatus } from '../../types/corp/companyLedger';

export interface Sec14LawReference {
  id: string;
  citation: string;
  actOrRules: string;
  title: string;
  summary: string;
  deadlineNote?: string;
  formCode?: string;
  effectiveFrom: string;
  sourceVerification: string;
  status: VerificationStatus;
  verifyNote?: string;
}

export const SEC14_LAW_REFERENCES: Sec14LawReference[] = [
  {
    id: 'sec14-alteration',
    citation: 'Sec. 14(1) & 14(2)',
    actOrRules: 'Companies Act, 2013',
    title: 'Alteration of Articles — Conversion to Public Company',
    summary:
      'A private company alters its Articles by Special Resolution to remove the restrictions and limitations prescribed under Sec. 2(68). From the date of alteration, it ceases to be a private company. Every alteration of Articles and the order approving conversion (if applicable) must be filed with the Registrar together with a printed copy of the altered Articles.',
    deadlineNote: 'Within 15 days under Sec. 14(2) (MGT-14 within 30 days under Sec. 117).',
    formCode: 'INC-27',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 14 (amended by Companies (Amendment) Act, 2019).',
    status: 'VERIFIED',
  },
  {
    id: 'rule33-inc27',
    citation: 'Rule 33',
    actOrRules: 'Companies (Incorporation) Rules, 2014',
    title: 'Application for Conversion of Private Company into Public Company',
    summary:
      'Procedure for altering Articles to convert a private company into a public company requires filing Form INC-27 with the Registrar along with fee, minutes/resolution copy, and altered Articles. The exact 15-day filing window counted from the Special Resolution date must be re-checked against the latest Incorporation Rules amendment text.',
    deadlineNote: '15 days from Special Resolution date',
    formCode: 'INC-27',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Pending line-by-line check of Rule 33 proviso vs Sec. 14(2) filing window.',
    status: 'VERIFY',
    verifyNote: 'Rule 33 INC-27 filing timing (15 days from SR) — verify against current Incorporation Rules text.',
  },
  {
    id: 'form-inc27',
    citation: 'Form INC-27',
    actOrRules: 'MCA V3 Filing Specification',
    title: 'Conversion of Public into Private or Private into Public Company',
    summary:
      'Statutory e-form submitted to the Registrar of Companies to record conversion and trigger issuance of a fresh Certificate of Incorporation changing the CIN entity code from PTC to LTD. Confirm whether the active MCA V3 webform version introduces updated linked attachments or schema validations.',
    formCode: 'INC-27',
    effectiveFrom: '2023-01-23',
    sourceVerification: 'MCA V3 roll-out migrated Incorporation forms; confirm active INC-27 V3 form version.',
    status: 'VERIFY',
    verifyNote: 'INC-27 MCA V3 form version — verify latest schema version and linked-form rules on MCA V3.',
  },
  {
    id: 'sec2-68-private',
    citation: 'Sec. 2(68)',
    actOrRules: 'Companies Act, 2013',
    title: 'Definition of Private Company (Clauses to Delete)',
    summary:
      'Defines a private company by three restrictive Article clauses: (i) restricts the right to transfer its shares, (ii) limits the number of members to 200 (except OPC), and (iii) prohibits any invitation to the public to subscribe for any securities. All three restrictions must be deleted from the Articles on conversion to public status.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 2(68).',
    status: 'VERIFIED',
  },
  {
    id: 'sec3-min-members',
    citation: 'Sec. 3(1)(a)',
    actOrRules: 'Companies Act, 2013',
    title: 'Minimum Number of Members — Public Company',
    summary:
      'A public company must have at least 7 members/subscribers (compared to 2 for a private company). Note Sec. 3A liability if membership falls below 7 and business continues for more than 6 months with knowledge.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 3(1)(a) & s. 3A.',
    status: 'VERIFIED',
  },
  {
    id: 'sec43-share-capital',
    citation: 'Sec. 43',
    actOrRules: 'Companies Act, 2013',
    title: 'Kinds of Share Capital (Loss of GSR 464(E) Exemption)',
    summary:
      'Post-conversion, the private-company exemption under GSR 464(E) ceases. Share capital must strictly conform to Sec. 43 (equity with voting rights or differential rights per Rule 4, and preference share capital) without custom private-company opt-outs in the Articles.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 43 & MCA Notification GSR 464(E) dated 05-06-2015.',
    status: 'VERIFIED',
  },
  {
    id: 'sec47-voting-rights',
    citation: 'Sec. 47',
    actOrRules: 'Companies Act, 2013',
    title: 'Voting Rights (Loss of GSR 464(E) Exemption)',
    summary:
      'Once converted to a public company, the GSR 464(E) Article opt-out for private companies no longer applies. Every equity shareholder carries voting rights in proportion to their share of paid-up equity capital on a poll, and preference shareholders carry statutory voting rights where dividends are in arrears for two years or on matters affecting their rights.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 47 & GSR 464(E).',
    status: 'VERIFIED',
  },
  {
    id: 'sec149-min-directors',
    citation: 'Sec. 149(1)(a)',
    actOrRules: 'Companies Act, 2013',
    title: 'Minimum Number of Directors — Public Company',
    summary:
      'A public company must have a minimum of 3 directors (compared to 2 for a private company) and a maximum of 15 directors (unless increased by Special Resolution).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 149(1)(a) & proviso.',
    status: 'VERIFIED',
  },
  {
    id: 'sec149-1-woman',
    citation: 'Sec. 149(1) Second Proviso',
    actOrRules: 'Companies Act, 2013 & Rule 3 (Appointment Rules)',
    title: 'Woman Director Applicability Threshold',
    summary:
      'Read with Rule 3 of Companies (Appointment and Qualification of Directors) Rules, 2014, every listed company and every other public company with paid-up share capital ≥ ₹100 Cr or turnover ≥ ₹300 Cr must appoint at least one woman director. Confirm transitional compliance window after conversion for companies crossing the threshold.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Confirm current Rule 3 threshold and post-conversion grace period against ICAI module.',
    status: 'VERIFY',
    verifyNote: 'Sec 149(1) woman director threshold applicability & post-conversion grace period.',
  },
  {
    id: 'sec149-4-id',
    citation: 'Sec. 149(4)',
    actOrRules: 'Companies Act, 2013 & Rule 4 (Appointment Rules)',
    title: 'Independent Director Applicability for Public Companies',
    summary:
      'Listed public companies require at least one-third Independent Directors. Certain unlisted public companies must appoint at least 2 Independent Directors (Rule 4 thresholds: paid-up ≥ ₹10 Cr, turnover ≥ ₹100 Cr, or aggregate outstanding loans/debentures/deposits > ₹50 Cr). Verify applicability for unlisted public companies remaining below all three thresholds and exemption classes (JV/WOS/dormant).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Re-check Rule 4 threshold interplay and newly converted unlisted public company timeline.',
    status: 'VERIFY',
    verifyNote: 'Sec 149(4) ID applicability for public company below thresholds.',
  },
  {
    id: 'sec165-statutory-verify',
    citation: 'Sec. 165',
    actOrRules: 'Companies Act, 2013 (cross-check 1956 Act)',
    title: 'Directorship Limit & Statutory Meeting Applicability Check',
    summary:
      'Under Companies Act, 2013, Sec. 165 limits an individual to 20 directorships total and 10 in public companies (active immediately once Aarav converts to Public). Historically, the "statutory meeting" rule required a meeting within 1–6 months from when a public company is entitled to commence business (original INC-20A date vs conversion date is silent/unsettled and MCA has not clarified). Escalate as a compliance risk to the Board and consider seeking ROC clarification.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Unsettled statutory-meeting retroactive date (INC-20A vs conversion date); also cross-check 2013 Act s. 165 directorship caps. Do not lock.',
    status: 'VERIFY',
    verifyNote: 'Sec 165 statutory meeting retroactive applicability for converted companies (INC-20A date vs conversion date) — escalate to Board / consider ROC clarification.',
  },
  {
    id: 'sec180-board-powers',
    citation: 'Sec. 180(1)',
    actOrRules: 'Companies Act, 2013',
    title: 'Restrictions on Powers of Board (No Private Exemption)',
    summary:
      'Public companies do not enjoy the GSR 464(E) exemption from Sec. 180. The Board must obtain a Special Resolution before selling/leasing/disposing of the whole or substantially the whole of an undertaking, investing compensation from merger/amalgamation, borrowing in excess of paid-up capital + free reserves + securities premium, or remitting debt due from a director.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 180 & GSR 464(E).',
    status: 'VERIFIED',
  },
  {
    id: 'sec139-2-rotation',
    citation: 'Sec. 139(2)',
    actOrRules: 'Companies Act, 2013 & Rule 5 (Audit Rules)',
    title: 'Mandatory Rotation of Auditors Threshold Check',
    summary:
      'Read with Rule 5 of Companies (Audit and Auditors) Rules, 2014, rotation applies to: (i) all listed companies, (ii) unlisted public companies with paid-up share capital ≥ ₹10 Cr, (iii) private companies with paid-up share capital ≥ ₹50 Cr, and (iv) all companies with public borrowings from banks/FIs or public deposits ≥ ₹50 Cr. Pre-raise, Aarav’s ₹4 Cr Deccan Commercial Bank loan + ₹2 Cr NCDs + ₹50L deposits = ₹6.5 Cr (well below ₹50 Cr), so the borrowings limb does not trigger.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Rule 5 thresholds confirmed (₹10 Cr unlisted public / ₹50 Cr private / ₹50 Cr borrowings or deposits); retained VERIFY for transition-window note.',
    status: 'VERIFY',
    verifyNote: 'Sec 139(2) auditor rotation paid-up ≥ ₹10 Cr (unlisted public) and ₹50 Cr borrowings/deposits limb — check transition period post-raise.',
  },
];

export const SEC14_VERIFY_ITEMS = SEC14_LAW_REFERENCES.filter((r) => r.status === 'VERIFY');
