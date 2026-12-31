import type { FormCatalogEntry, FormGuide } from '../../types/filing/formSchema';
import type { FilingGuideData } from '../../components/filing-desk/types';

/** Runtime cache populated as dynamic form schema chunks load (~10ms). */
const LOADED_GUIDES_CACHE: Record<string, FormGuide> = {};

export function registerLoadedFormGuide(formId: string, guide: FormGuide | undefined): void {
  if (!guide) return;
  LOADED_GUIDES_CACHE[formId] = guide;
  LOADED_GUIDES_CACHE[formId.toUpperCase()] = guide;
}

export const FORM_GUIDES_BY_ID: Record<string, FormGuide> = {
  'spice-part-b': {
    formId: 'spice-part-b',
    legalBasis:
      'Section 7 of the Companies Act, 2013 read with Rule 38 of the Companies (Incorporation) Rules, 2014 (SPICe+ INC-32).',
    whenRequired:
      'Filed once to incorporate a new company (Private, Public, OPC, or Section 8) after reserving a name via SPICe+ Part A (valid 20 days for fresh incorporation).',
    dueDate:
      'Within 20 days from the date of SPICe+ Part A name reservation approval (name reservation lapses if Part B is not submitted in time).',
    feesNote:
      'VERIFY — Stamp duty varies by State (Gujarat/Maharashtra/etc.) and registration fees scale by authorised share capital (zero fee slabs exist for small authorised capital; always verify latest MCA V3 fee schedule before real filing).',
    attachments: [
      'Linked e-MOA (Form INC-33) and e-AOA (Form INC-34)',
      'Declaration by subscribers and first directors (Form INC-9)',
      'Consent to act as director (Form DIR-2) from each first director',
      'Proof of registered office address (lease/NOC + utility bill ≤ 2 months old)',
      'Identity and address proof of subscribers & first directors without DIN',
    ],
    mcaV3Steps: [
      'Log in to the MCA V3 portal and open the approved SPICe+ Part A reservation.',
      'Complete Part B web-form tabs: Company Structure, Address, Capital, Subscribers/Directors, PAN/TAN, and AGILE-PRO-S details.',
      'Verify that authorised capital is ≥ subscribed/paid-up capital and matches INC-33.',
      'Submit Part B, generate and fill linked forms (INC-33, INC-34, AGILE-PRO-S, INC-9, URC-1 if applicable).',
      'Affix DSCs of first directors/subscribers and a practising professional (CA/CS/CMA/Advocate).',
      'Pay ROC fees and State stamp duty, download the SRN challan, and await Certificate of Incorporation (INC-11).',
    ],
    commonErrors: [
      {
        code: 'SPICE-01',
        error: 'Name reservation expired before Part B submission',
        cause: 'SPICe+ Part A reservation window (20 days) lapsed before linking Part B.',
        fix: 'Re-apply or extend name reservation in Part A before filing Part B.',
      },
      {
        code: 'SPICE-02',
        error: 'Capital mismatch between Part B and INC-33',
        cause: 'Authorised or subscribed capital entered in Part B differs from the e-MOA capital clause.',
        fix: 'Reconcile face value, share count, and total capital across Part B and INC-33.',
      },
      {
        code: 'SPICE-03',
        error: 'Missing or stale registered office utility bill',
        cause: 'Electricity/gas/telephone bill is older than two months or address mismatches Part B.',
        fix: 'Attach a utility bill dated within 2 months matching the exact PIN code and street.',
      },
      {
        code: 'SPICE-04',
        error: 'DIR-2 / INC-9 name or DIN discrepancy',
        cause: 'Subscriber name spelling differs from PAN/Aadhaar or existing DIN records.',
        fix: 'Standardise full legal names across PAN, DIR-2, INC-9, and Part B.',
      },
    ],
    examAngle:
      'CA Inter/Final frequently tests the Section 7 incorporation documents, SPICe+ linked forms (INC-33/34/9), the 20-day name reservation validity under Sec. 4(5) (new company), and the difference between subscriber count minima (2 Private, 7 Public, 1 OPC).',
    effectiveFrom: '2020-02-23',
    status: 'VERIFIED',
    verifyNote:
      'Fee slab & state stamp duty rates are marked VERIFY — no hardcoded rupee fees are asserted.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },

  'pas-3': {
    formId: 'pas-3',
    legalBasis:
      'Section 39(4) & Section 42(8) of the Companies Act, 2013 read with Rule 12 of the Companies (Prospectus and Allotment of Securities) Rules, 2014.',
    whenRequired:
      'Whenever a company makes an allotment of securities (public offer, rights issue, bonus issue, ESOP, sweat equity, or private placement under Sec. 42).',
    dueDate:
      'Private placement (Sec. 42(8)): within 15 days from the date of allotment. Other allotments (Sec. 39(4) / Rule 12): within 30 days from the date of allotment.',
    feesNote:
      'VERIFY — Normal & additional late-filing fees depend on authorised share capital slab and period of delay under Companies (Registration Offices and Fees) Rules, 2014.',
    attachments: [
      'List of Allottees (names, addresses, occupation, number of securities, paid-up & premium)',
      'Certified copy of Board / Shareholders Resolution authorising allotment',
      'Valuation report from a Registered Valuer (where consideration is other than cash or under Sec. 42/62(1)(c))',
      'Copy of contract(s) in writing where securities are allotted for consideration other than cash',
    ],
    mcaV3Steps: [
      'Confirm allotment was completed in the Board meeting and funds were received in the proper bank account (separate account for Sec. 42).',
      'Open Form PAS-3 in MCA V3 and enter CIN to auto-fetch company master details.',
      'Select allotment type (Private Placement vs Public / Rights / Bonus / Other) — this controls the 15-day vs 30-day statutory deadline.',
      'Enter share class, number of securities allotted, nominal value, premium per share, and total amount received.',
      'Attach List of Allottees, Board/SR resolution, and valuation report if required.',
      'Affix DSC of authorised director/CS and practising professional, pay applicable fees, and preserve SRN receipt.',
    ],
    commonErrors: [
      {
        code: 'PAS3-01',
        error: 'Wrong statutory deadline applied (30 days instead of 15 days)',
        cause: 'Private placement under Sec. 42(8) uses a 15-day window, not the general 30-day Rule 12 window.',
        fix: 'Select Private Placement and verify due date = Allotment Date + 15 days.',
      },
      {
        code: 'PAS3-02',
        error: 'Allotment exceeds authorised capital',
        cause: 'Post-allotment paid-up/issued nominal capital exceeds authorised capital without filing SH-7 first.',
        fix: 'Increase authorised capital via SH-7 before submitting PAS-3.',
      },
      {
        code: 'PAS3-03',
        error: 'Missing valuation report for non-cash or Sec. 42 issue',
        cause: 'Securities issued at premium or for consideration other than cash lacked a Registered Valuer report.',
        fix: 'Attach the signed valuation report prepared prior to offer/allotment.',
      },
      {
        code: 'PAS3-04',
        error: 'List of allottees totals disagree with form summary',
        cause: 'Sum of shares/amounts in attached schedule differs from Part A totals.',
        fix: 'Reconcile total shares allotted, nominal value, and premium to the rupee.',
      },
      {
        code: 'PAS3-05',
        error: 'Utilising private placement money before filing PAS-3',
        cause: 'Company spent Sec. 42(4) separate-account proceeds before filing return of allotment.',
        fix: 'Maintain funds intact until allotment is complete and PAS-3 is filed with ROC.',
      },
    ],
    examAngle:
      'High-frequency exam trap: distinguishing 15 days for private placement (Sec. 42(8)) from 30 days for ordinary/rights/public allotments (Sec. 39(4) / Rule 12), plus the rule prohibiting utilisation of Sec. 42 proceeds before PAS-3 filing.',
    effectiveFrom: '2018-08-07',
    status: 'VERIFIED',
    verifyNote:
      'Check latest MCA V3 fee slabs before asserting exact rupee late-fee figures (marked VERIFY).',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },

  'chg-1': {
    formId: 'chg-1',
    legalBasis:
      'Sections 77, 78, and 79 of the Companies Act, 2013 read with Rule 3 of the Companies (Registration of Charges) Rules, 2014 (amended post-2019 Ordinance/Act).',
    whenRequired:
      'For registration of creation or modification of a charge on the company’s property/assets (other than debentures, which use Form CHG-9).',
    dueDate:
      'Post-2019 window: 30 + 30 + 60 days — 30 days normal, +30 days with additional fee (up to 60 days total), and a further 60 days with ad valorem fee (up to 120 days total max) — NOT 300 days.',
    feesNote:
      'VERIFY — Standard fee depends on authorised capital; late filing beyond 30 days attracts additional fees and, beyond 60 days, ad valorem fees under the Companies (Registration Offices and Fees) Rules, 2014. Verify current fee notification.',
    attachments: [
      'Instrument creating or modifying the charge (loan agreement / hypothecation deed / mortgage deed)',
      'Sanction letter from bank / financial institution',
      'Board Resolution extract approving borrowing & charge creation (Sec. 179(3))',
      'Particulars of properties charged (survey no., vehicle/machinery schedule, or floating charge clause)',
    ],
    mcaV3Steps: [
      'Identify whether the charge secures debentures (if yes, stop and use CHG-9 instead of CHG-1).',
      'Verify the exact date of execution of the charge instrument and whether filing is within 30 days.',
      'Complete CHG-1 web-form on MCA V3: type of charge (fixed/floating), charge holder details, amount secured, rate of interest, margin, and extent/operation.',
      'Attach executed charge instrument and board/sanction extracts.',
      'Obtain DSCs of both the company signatory and the charge holder (bank/lender) plus practising professional certification.',
      'Pay filing fee (plus additional/ad valorem fee if past 30 days) and download Certificate of Registration (CHG-2 / CHG-3).',
    ],
    commonErrors: [
      {
        code: 'CHG1-01',
        error: 'Citing the obsolete 300-day condonation window',
        cause: 'Relying on pre-2019 Section 77 text before the Companies (Amendment) Act, 2019.',
        fix: 'Apply the post-2019 30 + 30 + 60 days window (30 normal + 30 additional + 60 ad valorem = 120 days max).',
      },
      {
        code: 'CHG1-02',
        error: 'Using CHG-1 for debentures',
        cause: 'Debenture charges require CHG-9, not CHG-1.',
        fix: 'Switch to CHG-9 when the underlying security is a debenture series.',
      },
      {
        code: 'CHG1-03',
        error: 'Missing charge-holder DSC',
        cause: 'Bank/FI representative failed to countersign CHG-1.',
        fix: 'Route the form for charge-holder digital signature before final submission.',
      },
      {
        code: 'CHG1-04',
        error: 'Vague asset description',
        cause: 'Asset schedule lacks identifiable details (address, survey number, serial/registration number).',
        fix: 'List exact asset particulars matching the executed instrument.',
      },
    ],
    examAngle:
      'Classic CA exam update trap: post-2019 Sec. 77(1) CHG-1 window is 30 + 30 + 60 days (30 normal + 30 additional fee + 60 ad valorem fee = 120 days total max) — never 300 days. Also remember unregistered charges are void against the liquidator and creditors under Sec. 77(3).',
    effectiveFrom: '2018-11-02',
    status: 'VERIFY',
    verifyNote:
      'Post-2019 CHG-1 window is 30 + 30 + 60 days (120 days max, not 300). Verify current MCA ad valorem fee slabs.',
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile: 'other_generic',
  },
};

/** Helper to retrieve a full, cached, or stub guide for any catalogued form. */
export function getFormGuide(entry: FormCatalogEntry): FormGuide {
  const existing =
    LOADED_GUIDES_CACHE[entry.id] ??
    LOADED_GUIDES_CACHE[entry.guideKey] ??
    FORM_GUIDES_BY_ID[entry.guideKey] ??
    FORM_GUIDES_BY_ID[entry.id];
  if (existing) return existing;
  return {
    formId: entry.id,
    legalBasis: `${entry.section} read with ${entry.rulesRef}.`,
    whenRequired: entry.purpose,
    dueDate: entry.dueDateRule.summary,
    feesNote:
      'VERIFY — Exact MCA V3 statutory and additional late-filing fee slabs depend on authorised capital and filing delay.',
    attachments: entry.attachmentsRequired,
    mcaV3Steps: [
      `Confirm applicability for ${entry.formCode} under ${entry.section}.`,
      'Prepare required ledger extracts, resolutions, and executed documents.',
      'Complete the web-form on MCA V3 (interactive builder coming in the next batch).',
      'Affix required DSCs, pay applicable ROC fees, and retain SRN acknowledgement.',
    ],
    commonErrors: [
      {
        code: `${entry.formCode.toUpperCase().replace(/[^A-Z0-9]/g, '')}-01`,
        error: 'Incomplete or mismatched attachment dates',
        cause: 'Supporting resolutions or certificates do not align with the event date.',
        fix: 'Reconcile event date across the form and every attached document.',
      },
    ],
    examAngle: `Focus on ${entry.section} and ${entry.dueDateRule.summary}.`,
    effectiveFrom: entry.effectiveFrom,
    status: entry.status,
    verifyNote: entry.verifyFlagNote,
    officialUrl: 'https://meetland.admin.hi/',
    crossCheckProfile:
      entry.id === 'mgt-14'
        ? 'mca_mgt14'
        : entry.id === 'adt-1'
          ? 'mca_adt1'
          : 'other_generic',
  };
}

function getSignatoryRole(entry: FormCatalogEntry): string {
  if (entry.id === 'sh-11') {
    return 'Authorised Director / Manager / Company Secretary (as per Board Resolution); SH-15 practising certificate signed by CA / CS / CMA.';
  }
  if (entry.id === 'sh-9') {
    return 'At least two directors (including Managing Director, if any) executing the verified solvency affidavit.';
  }
  if (entry.id === 'chg-1' || entry.id === 'chg-4' || entry.category === 'Charges') {
    return 'Authorised Director / CS + Charge Holder (Bank / Financial Institution) + practising CA / CS / CMA.';
  }
  if (entry.id === 'adt-4') {
    return 'Statutory Auditor (CA in practice) submitting fraud report under Sec. 143(12).';
  }
  if (entry.id === 'adt-1') {
    return 'Authorised Director / Manager / Company Secretary (as per Board Resolution); Auditor consent (Sec. 139/141) attached.';
  }
  if (entry.id === 'inc-20a') {
    return 'Authorised Director / Manager / Company Secretary / CEO / CFO + certifying practising CA / CS / CMA.';
  }
  if (entry.id === 'inc-27') {
    return 'Authorised Director / Manager / Company Secretary (as per Board Resolution).';
  }
  if (entry.id === 'dir-12') {
    return 'Authorised Director / Manager / Company Secretary (as per Board Resolution) + practising CA / CS / CMA where required.';
  }
  if (entry.id === 'mgt-14') {
    return 'Authorised Director / Manager / Company Secretary / CEO / CFO (as per Board Resolution).';
  }
  if (entry.id === 'dpt-3') {
    return 'Authorised Director / Manager / Company Secretary (as per Board Resolution); Auditor Certificate for deposit return.';
  }
  if (entry.id === 'mgt-7') {
    return 'Director + Company Secretary (or practising CS where no CS appointed); MGT-8 by practising CS where applicable.';
  }
  if (entry.id === 'aoc-4') {
    return 'Director / Managing Director / Manager / CEO / CFO / CS + certifying practising CA / CS / CMA.';
  }
  if (entry.id === 'pas-6') {
    return 'Authorised Director / CS + Practising CS or CA certifying half-yearly reconciliation.';
  }
  if (entry.category === 'LLP') {
    return 'Designated Partner(s) holding valid DPIN/DSC + practising CA / CS / CMA certification where threshold applies.';
  }
  if (entry.category === 'Foreign Companies') {
    return 'Authorised Representative resident in India (registered under Sec. 380(1)(d)) + Indian practising CA for FC-3 audit.';
  }
  if (entry.id === 'adt-3') {
    return 'Resigning Statutory Auditor (CA in practice) — filed directly by the auditor under Sec. 140(2).';
  }
  if (entry.id === 'adt-2') {
    return 'Authorised Director / CS (pursuant to Board Resolution) applying to Regional Director (CG).';
  }
  if (entry.id === 'ben-2' || entry.id === 'mgt-6') {
    return 'Authorised Director / Manager / CS filing ROC return based on signed member/SBO declarations.';
  }
  if (entry.id === 'sh-4') {
    return 'Transferor and Transferee (with witness); verified by Company Secretary / authorised Board officer.';
  }
  if (entry.id === 'sh-13') {
    return 'Security holder(s) (with witness) — internal record entered by Company Secretary / authorised officer.';
  }
  if (entry.id === 'pas-2' || entry.id === 'aoc-1') {
    return 'Directors signing financial statements / offer document (per Sec. 134(1) or Sec. 31(2)) + certifying professional where required.';
  }
  if (entry.id === 'aoc-2') {
    return 'Director(s) / Managing Director / Company Secretary filing structured linked e-form AOC-2 with AOC-4 (eff. 14 Jul 2025).';
  }
  if (entry.id === 'csr-1') {
    return 'Authorised Director / Trustee / Office-bearer of implementing entity + certifying practising CA / CS / CMA.';
  }
  if (entry.id === 'csr-2') {
    return 'Director / Managing Director / CS signing CSR addendum to AOC-4 (per Rule 12(1B)).';
  }
  if (entry.id === 'inc-3' || entry.id === 'inc-4') {
    return 'Sole Member / Director of OPC with written consent of incoming nominee (and witness for INC-3).';
  }
  if (entry.id === 'inc-12') {
    return 'Director(s) / authorised applicants under Sec. 8 + practising Advocate / CA / CS / CMA declaration (INC-14).';
  }
  if (entry.id === 'sh-8') {
    return 'At least two Directors (including Managing Director, if any) signing the Letter of Offer under Rule 17(2).';
  }
  if (entry.id === 'sh-10') {
    return 'Company Secretary or Board-authorised officer authenticating the internal buy-back register (not e-filed with ROC).';
  }
  if (entry.id === 'dpt-1') {
    return 'Majority of Directors present at the Board meeting approving the circular / advertisement.';
  }
  if (entry.id === 'chg-6') {
    return 'Person obtaining the order / appointing the Receiver or Manager (or company officer upon cessation notice).';
  }
  if (entry.id === 'iepf-1' || entry.id === 'iepf-2') {
    return 'Authorised Director / Company Secretary / Nodal Officer designated under IEPF Rules, 2016.';
  }
  if (entry.id === 'mgt-8') {
    return 'Practising Company Secretary (holding valid ICSI Certificate of Practice) certifying compliance under Sec. 92(2).';
  }
  if (entry.id === 'cra-2') {
    return 'Authorised Director / Company Secretary pursuant to Board Resolution appointing the Cost Auditor.';
  }
  if (entry.id === 'cra-4') {
    return 'Authorised Director / Managing Director / Company Secretary filing XBRL Cost Audit Report with Central Government.';
  }
  return 'Authorised Director / Manager / Company Secretary (as per Board Resolution) + practising CA / CS / CMA where applicable.';
}

/** Adapter converting a FormGuide into the existing FilingGuide.tsx data shape so we reuse FilingGuide directly. */
export function toFilingGuideData(
  guide: FormGuide,
  entry: FormCatalogEntry
): FilingGuideData {
  const verifyDisclaimer =
    '⚑ Verify against current MCA/ICAI — This amount / deadline is marked VERIFY — confirm against the current MCA V3 fee schedule before relying on it.';
  return {
    id: guide.formId,
    tab: 'MCA',
    formCode: entry.formCode,
    title: entry.title,
    shortSubtitle: `${entry.section} · ${entry.category}`,
    lastVerifiedDate: guide.effectiveFrom,
    confidenceLevel: guide.status === 'VERIFIED' ? 'Verified' : 'Partly verified',
    confidenceNote:
      guide.status === 'VERIFY'
        ? verifyDisclaimer
        : guide.verifyNote ??
          'Aligned with Companies Act, 2013 & MCA V3 rules. Always verify live portal fee slabs.',
    whyAndWho: {
      why: guide.whenRequired,
      whoMustFile: entry.applicabilityRule.summary,
      statutoryReference: guide.legalBasis,
    },
    dueDateAndLateFee: {
      dueDateRule: guide.dueDate,
      lateFeeRule: guide.feesNote,
      verifyLimitsNote: verifyDisclaimer,
    },
    beforeYouStart: {
      loginPortalNote: 'MCA V3 Portal (practice mode — no real login or credentials needed).',
      dscOrOtpRequirement: 'DSC of authorised director/CS + practising professional certification where applicable.',
      requiredDocuments: guide.attachments,
    },
    stepByStep: guide.mcaV3Steps.map((detail, idx) => ({
      stepNumber: idx + 1,
      title: `Step ${idx + 1}`,
      detail,
    })),
    fieldByField: [],
    attachmentsAndFormats: guide.attachments.map((label, idx) => ({
      id: `${guide.formId}-att-${idx + 1}`,
      label,
      required: true,
      acceptedFormats: ['PDF'],
      maxSizeMb: 10,
      maxSizeLabel: 'Up to 10 MB',
      namingHint: `${entry.formCode.replace(/[^a-zA-Z0-9]/g, '_')}_Doc${idx + 1}.pdf`,
      notes: 'Linked from company ledger records inside the Form Builder.',
    })),
    signAndPay: {
      signingMethod: 'Digital Signature Certificate (DSC)',
      signatoryRole: getSignatoryRole(entry),
      challanAndFeeRule: guide.feesNote,
    },
    afterFiling: {
      acknowledgementForm: `SRN Acknowledgement Receipt (${entry.formCode})`,
      srnOrArnTracking: 'Track SRN status on MCA V3 under My Application.',
      revisionOrCorrectionRule: 'Defective filings may be marked for Resubmission (typically 15 days).',
    },
    commonRejections: guide.commonErrors.map((err) => ({
      code: err.code,
      errorMessage: err.error,
      rootCause: err.cause,
      fixAction: err.fix,
    })),
    officialLink: {
      portalName: 'Ministry of Corporate Affairs (MCA V3)',
      url: guide.officialUrl,
      disclaimer:
        'Educational simulator only. Confirm statutory deadlines, exemptions, and fees on meetland.admin.hi before filing real forms.',
    },
    crossCheckProfile: guide.crossCheckProfile ?? 'other_generic',
  };
}
