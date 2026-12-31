import type { VerificationStatus } from '../../types/corp/companyLedger';

export interface Ch1Ch2LawReference {
  id: string;
  chapter: 'Ch I' | 'Ch II';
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

export const CH1_CH2_LAW_REFERENCES: Ch1Ch2LawReference[] = [
  // =========================================================================
  // Chapter I — Preliminary Definitions & Entity Types
  // =========================================================================
  {
    id: 'sec2-6-associate',
    chapter: 'Ch I',
    citation: 'Sec. 2(6) & Rule 23',
    actOrRules: 'Companies Act, 2013 & Companies (Specification of Definitions Details) Rules, 2014',
    title: 'Associate Company — 20% Voting Power Threshold',
    summary:
      'An associate company in relation to another company means a company in which that other company has a significant influence (control of at least 20% of total voting power or control of/participation in business decisions under an agreement), but which is not a subsidiary, and includes a joint venture. Cross-check Rule 23 reference and amended "total voting power" wording against the current ICAI module.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Re-check Sec. 2(6) voting-power amendment (Companies Amendment Act, 2017) and Rule 23 mapping.',
    status: 'VERIFY',
    verifyNote: 'Sec 2(6) Associate Company 20% threshold and Rule 23 — verify exact statutory wording before locking.',
  },
  {
    id: 'sec2-45-govt',
    chapter: 'Ch I',
    citation: 'Sec. 2(45)',
    actOrRules: 'Companies Act, 2013',
    title: 'Government Company',
    summary:
      'Any company in which not less than 51% of the paid-up share capital is held by the Central Government, or by any State Government(s), or partly by the Central and partly by one or more State Governments, and includes a subsidiary company of such a Government company.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 2(45).',
    status: 'VERIFIED',
  },
  {
    id: 'sec2-46-87-holding-sub',
    chapter: 'Ch I',
    citation: 'Sec. 2(46) & Sec. 2(87)',
    actOrRules: 'Companies Act, 2013',
    title: 'Holding Company & Subsidiary Company',
    summary:
      'A subsidiary is a company in which the holding company controls the composition of the Board of Directors or exercises/controls more than one-half of the total voting power either directly or together with one or more subsidiaries.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 2(46) & s. 2(87).',
    status: 'VERIFIED',
  },
  {
    id: 'sec2-51-kmp',
    chapter: 'Ch I',
    citation: 'Sec. 2(51)',
    actOrRules: 'Companies Act, 2013',
    title: 'Key Managerial Personnel (KMP)',
    summary:
      'KMP means: (i) CEO or Managing Director or Manager, (ii) Company Secretary, (iii) Whole-Time Director, (iv) Chief Financial Officer, (v) such other officer not more than one level below the directors in whole-time employment designated as KMP by the Board, and (vi) such other officer as may be prescribed. A statutory auditor is independent and is NOT a KMP.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 2(51) (as amended 2017).',
    status: 'VERIFIED',
  },
  {
    id: 'sec2-60-oid',
    chapter: 'Ch I',
    citation: 'Sec. 2(60)',
    actOrRules: 'Companies Act, 2013',
    title: 'Officer Who Is in Default',
    summary:
      'Includes the whole-time director, KMP, any person in accordance with whose advice/directions the Board is accustomed to act, every director aware of a contravention by virtue of receipt of Board proceedings or participating without objecting, and any person charged with responsibility who knowingly fails to comply.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 2(60).',
    status: 'VERIFIED',
  },
  {
    id: 'sec2-62-opc',
    chapter: 'Ch I',
    citation: 'Sec. 2(62)',
    actOrRules: 'Companies Act, 2013',
    title: 'One Person Company (OPC)',
    summary:
      'A company which has only one person as a member. Incorporated as a private company with a single member and minimum one director, plus a mandatory nominee in the Memorandum.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 2(62) & s. 3(1)(c).',
    status: 'VERIFIED',
  },
  {
    id: 'sec2-68-pvt',
    chapter: 'Ch I',
    citation: 'Sec. 2(68)',
    actOrRules: 'Companies Act, 2013',
    title: 'Private Company',
    summary:
      'A company having Articles that restrict share transfer rights, limit members to 200 (except OPC), and prohibit any invitation to the public to subscribe for any securities of the company.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Verified against Companies Act, 2013 s. 2(68).',
    status: 'VERIFIED',
  },
  {
    id: 'sec2-85-small',
    chapter: 'Ch I',
    citation: 'Sec. 2(85)',
    actOrRules: 'Companies Act, 2013 & Specification of Definitions Details Rules, 2014',
    title: 'Small Company — Thresholds & Exclusions',
    summary:
      'A company other than a public company whose paid-up share capital does not exceed ₹10 crore AND whose turnover (per P&L of immediately preceding FY) does not exceed ₹100 crore. Proviso excludes: (A) a holding company or a subsidiary company, (B) a company registered under Sec. 8, and (C) a company or body corporate governed by any Special Act.',
    effectiveFrom: '2025-12-01',
    sourceVerification: 'Updated per current Sec. 2(85) Small Company limits: paid-up capital ≤ ₹10 crore AND turnover ≤ ₹100 crore.',
    status: 'VERIFIED',
  },

  // =========================================================================
  // Chapter II — Incorporation Gaps (Sec. 8, 12, 13, 16, 19, 20)
  // =========================================================================
  {
    id: 'sec8-license',
    chapter: 'Ch II',
    citation: 'Sec. 8(1)–(3) & Form INC-12',
    actOrRules: 'Companies Act, 2013 & Companies (Incorporation) Rules, 2014',
    title: 'Section 8 Not-for-Profit Company Licence',
    summary:
      'Requires a licence from the Central Government (Form INC-12 for existing companies / SPICe+ route for new) to promote commerce, art, science, sports, education, research, social welfare, religion, charity, or environment protection. Profits/income must be applied solely to promoting its objects and dividend payment to members is prohibited.',
    formCode: 'INC-12',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 8(1) & Rule 19–20 Incorporation Rules.',
    status: 'VERIFIED',
  },
  {
    id: 'sec8-4-revocation',
    chapter: 'Ch II',
    citation: 'Sec. 8(4) & Sec. 8(6)',
    actOrRules: 'Companies Act, 2013',
    title: 'Section 8 — MOA Alteration Bar & Licence Revocation Grounds',
    summary:
      'A Sec. 8 company may not alter its MOA/AOA except with prior Central Government approval, and cannot pay dividends. Revocation grounds include contravention of licence requirements or Sec. 8 conditions, fraudulent conduct, or acting prejudicial to public interest / inability to serve its purpose, with mandatory notice and opportunity of being heard. Confirm exact sub-section numbering (8(4) vs 8(6)) and conversion/winding-up effects.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Pending line-by-line check of Sec. 8(4)(i) alteration restriction vs Sec. 8(6) revocation grounds and effects.',
    status: 'VERIFY',
    verifyNote: 'Sec 8(4) revocation grounds and effects — cross-check with Sec. 8(6)–(9) in latest bare Act.',
  },
  {
    id: 'sec12-1-3-ro',
    chapter: 'Ch II',
    citation: 'Sec. 12(1)–(3)',
    actOrRules: 'Companies Act, 2013',
    title: 'Registered Office Readiness & Outside Display',
    summary:
      'Within 30 days of incorporation and at all times thereafter, a company must have a registered office capable of receiving and acknowledging all communications and notices. Under Sec. 12(3), its name, registered office address, CIN, telephone, fax, email, and website must be painted/affixed outside every office and printed on official documents.',
    deadlineNote: 'Within 30 days of incorporation and continuously thereafter.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 12(1)–(3) (amended 2017).',
    status: 'VERIFIED',
  },
  {
    id: 'sec12-4-same-state',
    chapter: 'Ch II',
    citation: 'Sec. 12(4) & Form INC-22',
    actOrRules: 'Companies Act, 2013 & Incorporation Rules, 2014',
    title: 'Intra-State Registered Office Shift (Same ROC)',
    summary:
      'Notice of every change of the situation of the registered office must be given to the Registrar in Form INC-22 within 30 days of the change. Shifting outside the local limits of the city/town/village (within the same State and same ROC) requires a Special Resolution.',
    deadlineNote: '30 days from date of change (Form INC-22).',
    formCode: 'INC-22',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 12(4) (30-day window w.e.f. 27-07-2018).',
    status: 'VERIFIED',
  },
  {
    id: 'sec12-5-rule30',
    chapter: 'Ch II',
    citation: 'Sec. 12(5) & Rule 30 (INC-23)',
    actOrRules: 'Companies Act, 2013 & Companies (Incorporation) Rules, 2014',
    title: 'Inter-State Registered Office Shift (RD / NCLT Procedure)',
    summary:
      'Shifting the registered office from one State to another (or from one ROC to another in the same State) requires a Special Resolution and approval in Form INC-23 before filing INC-22. Confirm current Rule 30 Regional Director vs NCLT jurisdiction, advertisement requirements, and creditor notice timelines.',
    deadlineNote: 'Form INC-23 prior approval; INC-22 after confirmation.',
    formCode: 'INC-23',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Re-check current Rule 30 of Companies (Incorporation) Rules, 2014 for RD/NCLT steps and objection periods.',
    status: 'VERIFY',
    verifyNote: 'Sec 12(5) registered office change and Rule 30 INC-23 procedure — verify RD vs NCLT jurisdiction and timelines.',
  },
  {
    id: 'sec13-1-alteration',
    chapter: 'Ch II',
    citation: 'Sec. 13(1), 13(6) & 13(8)',
    actOrRules: 'Companies Act, 2013',
    title: 'Alteration of Memorandum Clauses',
    summary:
      'Subject to Sec. 61 (share capital), a company may alter the provisions of its Memorandum by passing a Special Resolution and complying with Sec. 13 procedures covering name, registered office, objects, liability, and capital clauses. File altered MOA and SR copy with the Registrar.',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verified against Companies Act, 2013 s. 13(1) & s. 13(6).',
    status: 'VERIFIED',
  },
  {
    id: 'sec13-2-cg-approval',
    chapter: 'Ch II',
    citation: 'Sec. 13(2) & Form INC-24',
    actOrRules: 'Companies Act, 2013 & Rule 29 Incorporation Rules',
    title: 'Central Government Approval for Name Change',
    summary:
      'Any change in the name of a company requires a Special Resolution and approval in writing of the Central Government (power delegated to ROC) via Form INC-24, except where the only change is deletion/addition of the word "Private" on conversion. Confirm the 30-day SR filing alignment and fresh CoI issuance rules.',
    deadlineNote: '30 days from SR for Form INC-24.',
    formCode: 'INC-24',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Verify Sec. 13(2) CG approval delegation and Rule 29 Form INC-24 filing timeline.',
    status: 'VERIFY',
    verifyNote: 'Sec 13(2) requirement to obtain CG approval for name change — confirm exact Rule 29 filing window.',
  },
  {
    id: 'sec16-name-rectification',
    chapter: 'Ch II',
    citation: 'Sec. 16(1) & Form INC-24',
    actOrRules: 'Companies Act, 2013',
    title: 'Rectification of Name on Central Government Direction',
    summary:
      'If a company is registered with a name identical with or too nearly resembling an existing company name or registered trademark, the Central Government may direct rectification. The company must change its name within 3 months of the direction (by Ordinary Resolution, not requiring 30-day SR timeline). Confirm trademark owner 3-year window and post-2020 Sec. 16(3) name-allotment rules.',
    deadlineNote: 'Within 3 months of CG direction.',
    formCode: 'INC-24',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Confirm Sec. 16(1) 3-month compliance window and Form INC-24 / INC-25 mapping against current Act.',
    status: 'VERIFY',
    verifyNote: 'Sec 16 CG direction to rectify name — 3-month window and Sec. 16(3) allotted name default rule.',
  },
  {
    id: 'sec19-1-subsidiary-shares',
    chapter: 'Ch II',
    citation: 'Sec. 19(1)',
    actOrRules: 'Companies Act, 2013',
    title: 'Subsidiary Holding Shares in Its Holding Company',
    summary:
      'General bar prohibits a subsidiary from holding shares in its holding company except as: (a) legal representative of a deceased member, (b) trustee, or (c) where the subsidiary held such shares before becoming a subsidiary. Verify the ceiling, disposal timeline, and whether any private-subsidiary exemption applies in the latest syllabus notes.',
    effectiveFrom: '2013-09-12',
    sourceVerification: 'Re-check Sec. 19(1) three statutory exceptions, voting-rights bar, and any private-subsidiary rule cited in brief.',
    status: 'VERIFY',
    verifyNote: 'Sec 19(1) subsidiary shareholding in holding company ceiling and the private-subsidiary exemption.',
  },
  {
    id: 'sec20-2-deemed-service',
    chapter: 'Ch II',
    citation: 'Sec. 20(1)–(2)',
    actOrRules: 'Companies Act, 2013 & Rule 35 Incorporation Rules',
    title: 'Service of Documents & Deemed Delivery',
    summary:
      'Documents may be served on a company, officer, or member at the registered office by post, registered post, speed post, courier, delivery at office, or electronic/other prescribed mode. Verify the exact deemed-service rule on returned/undelivered notices (including website posting and office notice procedures) under Rule 35 and Sec. 20(2).',
    effectiveFrom: '2014-04-01',
    sourceVerification: 'Confirm Sec. 20(2) proviso, Rule 35 48-hour deemed delivery, and undelivered-post protocol.',
    status: 'VERIFY',
    verifyNote: 'Sec 20(2) deemed service on non-delivery — verify Rule 35 electronic/courier proof rules.',
  },
];

export const CH1_CH2_VERIFY_ITEMS = CH1_CH2_LAW_REFERENCES.filter((r) => r.status === 'VERIFY');

export function getCh1Ch2LawRefById(id: string): Ch1Ch2LawReference | undefined {
  return CH1_CH2_LAW_REFERENCES.find((r) => r.id === id);
}
