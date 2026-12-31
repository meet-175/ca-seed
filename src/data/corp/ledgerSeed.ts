import type { CompanyLedger } from '../../types/corp/companyLedger';

import { CORP_DIFFICULTY_PROFILE } from './difficultyConfig';

export const CORP_LEDGER_SCHEMA_VERSION = 3;

export function createSeedLedger(): CompanyLedger {
  return {
    schemaVersion: CORP_LEDGER_SCHEMA_VERSION,
    difficultyRating: CORP_DIFFICULTY_PROFILE.rating,
    lifecycleId: 'aarav-tech-fy2728',
    primaryRole: null,
    roleLocked: false,
    lifecycleCompletedRoles: [],
    referenceDate: '2027-04-12',
    priorRejectedNames: [
      {
        name: 'National CloudSaaS Private Limited',
        reason: 'Rejected under Rule 8B — word "National" requires prior Central Government approval.',
        date: '2027-03-28',
      },
      {
        name: 'Aarav InfoTech Solutions Private Limited',
        reason: 'Rejected under Rule 8A — identical phonetic match with existing MCA-registered "Aarav Infotech Pvt. Ltd." (CIN U72900MH2021PTC0DEMO).',
        date: '2027-04-04',
      },
    ],
    trademarkWatchlist: [
      {
        id: 'tm-1',
        name: 'AARAV FLOW',
        classCode: 'Class 42 (SaaS / Software)',
        owner: 'Aarav Logistics Analytics LLP (Ahmedabad)',
        status: 'Registered',
        riskLevel: 'Medium',
        note: 'Distinct trade dress and different sector focus ("Flow" vs generic "Technologies"), but Board should record differentiation analysis.',
      },
      {
        id: 'tm-2',
        name: 'AARAV INFOTECH',
        classCode: 'Class 42 (IT Services)',
        owner: 'Aarav Infotech Pvt. Ltd.',
        status: 'Registered',
        riskLevel: 'High',
        note: 'Existing company name rejection on 2027-04-04 was triggered by this mark. "Aarav Technologies" avoids "InfoTech", yet requires explicit trademark clearance check.',
      },
      {
        id: 'tm-3',
        name: 'SAHYADRI PAY',
        classCode: 'Class 36 (Fintech)',
        owner: 'Sahyadri Payments Pvt. Ltd.',
        status: 'Registered',
        riskLevel: 'Low',
        note: 'Unrelated mark; no phonetic or visual similarity.',
      },
    ],
    identity: {
      name: 'Aarav Technologies Private Limited (Proposed)',
      cin: 'PENDING-ALLOTMENT',
      incorporationDate: 'PENDING',
      state: 'Gujarat',
      registeredOfficeAddress: '402, Riverfront Commerce Tower, Ashram Road, Ahmedabad, Gujarat 380009',
      type: 'Pvt',
      status: 'draft',
      businessActivity: 'Cloud-native B2B SaaS platform for SME invoicing, GST workflow automation, and analytics.',
    },
    constitution: {
      moa: {
        drafted: false,
        approvedByBoard: false,
        nameClause: '',
        registeredOfficeClause: 'The Registered Office of the Company will be situated in the State of Gujarat.',
        objectsClause: '',
        liabilityClause: '',
        capitalClause: 'Authorized Share Capital: ₹10,00,000 divided into 1,00,000 equity shares of ₹10 each.',
        subscriptionClause: 'Pending final subscriber schedule.',
        subscriberCount: 0,
      },
      aoa: {
        drafted: false,
        approvedByBoard: false,
        privateCompanyRestrictions: false,
        transferRestrictionClause: '',
        memberLimitClause: '',
        publicInvitationBanClause: '',
        tableAdopted: 'Table F (Schedule I)',
        defectsIdentified: [],
      },
      objects: [],
      authorizedCapital: 1000000,
      paidUpCapital: 100000,
    },
    capital: {
      shares: [
        {
          className: 'Equity Shares',
          faceValue: 10,
          authorizedShares: 100000,
          issuedShares: 10000,
        },
      ],
      capTable: [
        {
          holderName: 'Ravi Mehta (Proposed Promoter)',
          roleLabel: 'Promoter / Subscriber',
          shareClass: 'Equity Shares',
          sharesHeld: 7000,
          amountPaid: 70000,
        },
        {
          holderName: 'Ananya Deshmukh (Proposed Co-Promoter)',
          roleLabel: 'Co-Promoter / Subscriber',
          shareClass: 'Equity Shares',
          sharesHeld: 3000,
          amountPaid: 30000,
        },
      ],
      premiumAccount: 0,
      reserves: 0,
    },
    directors: [
      {
        id: 'dir-ravi',
        name: 'Ravi Mehta',
        din: '0012345',
        appointmentType: 'Proposed',
        appointmentDate: '2027-04-12',
        status: 'Proposed',
        interestDisclosures: [
          {
            id: 'int-ravi-1',
            entityName: 'Mehta Digital Ventures LLP',
            natureOfInterest: 'Designated Partner (15% stake)',
            dateDisclosed: '2027-04-10',
          },
        ],
      },
      {
        id: 'dir-ananya',
        name: 'Ananya Deshmukh',
        din: '0098765',
        appointmentType: 'Proposed',
        appointmentDate: '2027-04-12',
        status: 'Proposed',
        interestDisclosures: [],
      },
      {
        id: 'dir-vikram',
        name: 'Vikram Joshi',
        din: '0012345',
        appointmentType: 'Proposed',
        appointmentDate: '2027-04-12',
        status: 'Proposed',
        disqualificationReason: 'Undischarged insolvent (NCLT Ahmedabad order dated 18 Jan 2026) — pending screening.',
        interestDisclosures: [],
      },
    ],
    kmp: [
      {
        id: 'kmp-cs',
        role: 'CS',
        name: 'Unassigned (Voluntary for Pvt Ltd below threshold)',
        identifier: 'N/A',
        appointmentDate: 'PENDING',
        status: 'Vacant',
      },
    ],
    registers: {
      members: [
        {
          id: 'reg-mem-init',
          label: 'Subscriber List (Draft MGT-1)',
          date: '2027-04-12',
          detail: 'Draft subscriber table seeded; finalize after incorporation & share allotment.',
          status: 'Pending Update',
        },
      ],
      directors: [
        {
          id: 'reg-dir-init',
          label: 'Register of Directors (MBP / Sec. 170)',
          date: '2027-04-12',
          detail: '3 proposed directors pending Sec. 164 eligibility verification.',
          status: 'Pending Update',
        },
      ],
      charges: [],
      contracts: [],
      rpts: [],
    },
    meetings: [],
    filings: [
      {
        id: 'fil-seed-spicea',
        form: 'SPICe+ Part A',
        purpose: 'Name Reservation for Aarav Technologies Private Limited',
        eventDate: '2027-04-12',
        dueDate: '2027-05-02',
        status: 'pending',
        penalty: 0,
        notes: 'Initial 20-day reservation window begins upon approval; extendable to 60 days with fee.',
        linkedAssignment: 'inc-1-1',
      },
    ],
    complianceFlags: [
      {
        id: 'flag-seed-name',
        severity: 'medium',
        source: 'SYSTEM',
        title: 'Two Prior Name Rejections on File',
        detail: 'Promoter faced rejections under Rule 8B ("National") and Rule 8A ("InfoTech" match). Screen trademark register before resubmitting.',
        overdueDays: 0,
        linkedAssignment: 'inc-1-1',
        resolved: false,
        createdAt: '2027-04-12T09:00:00Z',
      },
    ],
    financials: {
      pnl: {
        revenue: 0,
        expenses: 0,
        netProfit: 0,
        fiscalYear: 'FY 2027-28',
      },
      balanceSheet: {
        totalAssets: 100000,
        totalLiabilities: 0,
        netWorth: 100000,
        asOfDate: '2027-04-12',
      },
      dividend: {
        proposedRatePct: 0,
        declared: false,
      },
      auditor: {
        name: 'Pending First Board Appointment',
        firmRegNo: 'PENDING',
        appointmentStatus: 'Pending First BM',
      },
    },
    roleHistory: [],
    eventLog: [
      {
        id: 'evt-seed-1',
        timestamp: '2027-04-12T09:00:00Z',
        actorRole: 'SYSTEM',
        action: 'Company Ledger Initialized',
        detail: 'Fresh incorporation file opened for Aarav Technologies Private Limited (Proposed), Gujarat, FY 2027-28.',
      },
    ],
  };
}

/**
 * Post-Department-1 baseline ledger for Department 2 (Share Capital & Securities).
 * Incorporates Aarav Technologies Private Limited (incorporated 1 April 2027, Pvt Ltd,
 * Active, 3 directors including 1 woman director, ₹10L authorised capital, ₹5L paid-up,
 * 15 members, ₹2 Cr free reserves, ₹80L securities premium, ₹0 CRR).
 *
 * Note on share count vs paid-up capital: Prompt states "10,000 equity shares of ₹10 each,
 * 5,000 issued, ₹5L paid-up" — tracked at ₹100 nominal value per share (10,000 auth /
 * 5,000 issued = ₹5,00,000 paid-up) so paid-up capital reconciles exactly with ₹5,00,000.
 */
export function createDept2SeedLedger(): CompanyLedger {
  const base = createSeedLedger();
  return {
    ...base,
    lifecycleId: 'aarav-tech-d2-fy2728',
    referenceDate: '2027-06-15',
    identity: {
      ...base.identity,
      name: 'Aarav Technologies Private Limited',
      reservedName: 'Aarav Technologies Private Limited',
      cin: 'U72900MH2021PTC0DEMO',
      incorporationDate: '2027-04-01',
      status: 'Active',
    },
    constitution: {
      ...base.constitution,
      moa: {
        ...base.constitution.moa,
        drafted: true,
        approvedByBoard: true,
        nameClause: 'The name of the Company is Aarav Technologies Private Limited.',
        objectsClause:
          'Cloud-native B2B SaaS platform for SME invoicing, GST workflow automation, and analytics.',
        liabilityClause: 'Limited to the amount unpaid, if any, on shares held.',
        capitalClause:
          'Authorized Share Capital: ₹10,00,000 divided into 10,000 Equity Shares of ₹100 each (post-D1 baseline reconciled to ₹5L paid-up on 5,000 issued shares).',
        subscriptionClause: 'Subscribed by Ravi Mehta and Ananya Deshmukh (2 subscribers at incorporation).',
        subscriberCount: 2,
        filedForm: 'INC-33 (e-MOA)',
      },
      aoa: {
        ...base.constitution.aoa,
        drafted: true,
        approvedByBoard: true,
        privateCompanyRestrictions: true,
        transferRestrictionClause: 'Right to transfer shares restricted per Sec. 2(68).',
        memberLimitClause: 'Maximum 200 members (excluding past/present employees).',
        publicInvitationBanClause: 'Public invitation for securities prohibited.',
        filedForm: 'INC-34 (e-AOA)',
      },
      objects: ['Cloud-native B2B SaaS platform for SME invoicing, GST workflow automation, and analytics'],
      authorizedCapital: 1000000,
      paidUpCapital: 500000,
    },
    capital: {
      shares: [
        {
          className: 'Equity Shares',
          faceValue: 100,
          authorizedShares: 10000,
          issuedShares: 5000,
        },
      ],
      capTable: [
        {
          holderName: 'Ravi Mehta (Promoter Group)',
          roleLabel: 'Promoter / Director',
          shareClass: 'Equity Shares',
          sharesHeld: 2200,
          amountPaid: 220000,
        },
        {
          holderName: 'Ananya Deshmukh (Co-Promoter / Woman Director)',
          roleLabel: 'Co-Promoter / Woman Director',
          shareClass: 'Equity Shares',
          sharesHeld: 1100,
          amountPaid: 110000,
        },
        {
          holderName: 'Meera Mehta (Promoter Spouse)',
          roleLabel: 'Promoter Group',
          shareClass: 'Equity Shares',
          sharesHeld: 400,
          amountPaid: 40000,
        },
        {
          holderName: 'Karan Shah (Early Angel — Related Party via CFO)',
          roleLabel: 'Early Investor (Brother-in-law of CFO)',
          shareClass: 'Equity Shares',
          sharesHeld: 400,
          amountPaid: 40000,
        },
        {
          holderName: '11 Existing Seed Shareholders (Members #5–#15)',
          roleLabel: 'Seed Investors (11 distinct members)',
          shareClass: 'Equity Shares',
          sharesHeld: 900,
          amountPaid: 90000,
        },
      ],
      premiumAccount: 8000000, // ₹80L securities premium
      reserves: 20000000, // ₹2 Cr free reserves
      capitalRedemptionReserve: 0,
      revaluationReserve: 4500000, // ₹45L revaluation reserve (non-distributable / ineligible for bonus)
    },
    directors: [
      {
        id: 'dir-ravi',
        name: 'Ravi Mehta',
        din: '0012345',
        appointmentType: 'First Director',
        appointmentDate: '2027-04-01',
        status: 'Active',
        interestDisclosures: [
          {
            id: 'int-ravi-1',
            entityName: 'Mehta Digital Ventures LLP',
            natureOfInterest: 'Designated Partner (15% stake)',
            dateDisclosed: '2027-04-10',
          },
        ],
      },
      {
        id: 'dir-ananya',
        name: 'Ananya Deshmukh',
        din: '0098765',
        appointmentType: 'First Director',
        appointmentDate: '2027-04-01',
        status: 'Active',
        interestDisclosures: [],
      },
      {
        id: 'dir-siddharth',
        name: 'Siddharth Rao (CTO)',
        din: '0023456',
        appointmentType: 'Additional',
        appointmentDate: '2027-01-05',
        status: 'Active',
        interestDisclosures: [],
      },
    ],
    kmp: [
      {
        id: 'kmp-cfo',
        role: 'CFO',
        name: 'Nikhil Verma',
        identifier: 'DEMOC123A',
        appointmentDate: '2027-04-01',
        status: 'Active',
      },
    ],
    registers: {
      members: [
        {
          id: 'reg-mem-d2',
          label: 'Register of Members (MGT-1)',
          date: '2027-06-01',
          detail: '15 active equity shareholders (5,000 equity shares issued, ₹5,00,000 paid-up).',
          status: 'Current',
        },
      ],
      directors: [
        {
          id: 'reg-dir-d2',
          label: 'Register of Directors (Sec. 170)',
          date: '2027-04-01',
          detail: '3 active directors (including woman director Ananya Deshmukh).',
          status: 'Current',
        },
      ],
      charges: [],
      contracts: [],
      rpts: [],
    },
    meetings: [
      {
        id: 'mtg-first-bm',
        type: 'First Board Meeting',
        date: '2027-04-20',
        agenda: ['Take note of COI', 'Appoint first auditor', 'Approve bank mandate & share certificates'],
        quorumMet: true,
        status: 'Concluded',
        resolutions: [
          {
            id: 'res-first-bm',
            title: 'Conclusion of First Board Meeting',
            type: 'Board',
            text: 'First Board Meeting concluded within 30 days of incorporation (Sec. 173(1)).',
            status: 'Approved',
            passedDate: '2027-04-20',
            proposedByRole: 'BM',
          },
        ],
      },
    ],
    filings: [
      {
        id: 'fil-d1-spice',
        form: 'SPICe+ Part B',
        purpose: 'Incorporation Application (COI issued 01 Apr 2027)',
        eventDate: '2027-04-01',
        dueDate: '2027-04-01',
        filedDate: '2027-04-01',
        status: 'filed',
        penalty: 0,
        linkedAssignment: 'inc-1-1',
      },
      {
        id: 'fil-d1-inc20a',
        form: 'INC-20A',
        purpose: 'Declaration for Commencement of Business',
        eventDate: '2027-04-01',
        dueDate: '2027-09-28',
        filedDate: '2027-04-25',
        status: 'filed',
        penalty: 0,
        linkedAssignment: 'inc-1-3',
      },
    ],
    complianceFlags: [],
    financials: {
      pnl: {
        revenue: 42000000,
        expenses: 29500000,
        netProfit: 12500000,
        fiscalYear: 'FY 2027-28',
      },
      balanceSheet: {
        totalAssets: 38000000,
        totalLiabilities: 5000000,
        netWorth: 33000000,
        asOfDate: '2027-06-15',
      },
      dividend: {
        proposedRatePct: 0,
        declared: false,
      },
      auditor: {
        name: 'Desai & Kulkarni Chartered Accountants',
        firmRegNo: 'DEMOFRN123457',
        appointmentStatus: 'Appointed',
      },
    },
    eventLog: [
      {
        id: 'evt-d2-seed',
        timestamp: '2027-06-15T09:00:00Z',
        actorRole: 'SYSTEM',
        action: 'Department 2 Baseline Ready',
        detail:
          'Aarav Technologies Pvt. Ltd. post-incorporation ledger ready: 5,000 shares issued (₹5L paid-up / ₹10L auth), 15 members, ₹2 Cr free reserves, ₹80L securities premium, ₹45L revaluation reserve, ₹0 CRR.',
      },
    ],
  };
}

/**
 * Post-Department-2 baseline ledger for Department 3 (Debentures, Deposits & Charges).
 * Includes ₹5L paid-up equity, ₹10L authorised, 15 members, ₹2 Cr free reserves,
 * ₹80L securities premium, ₹45L revaluation reserve, ₹0 CRR, ₹50L unsecured promoter loan,
 * empty debentures, empty registered charges (plus Sahyadri Commercial Bank ₹1 Cr seeded strictly for 3.2 satisfaction drill),
 * and empty deposits.
 */
export function createDept3SeedLedger(): CompanyLedger {
  const base = createDept2SeedLedger();
  return {
    ...base,
    schemaVersion: CORP_LEDGER_SCHEMA_VERSION,
    lifecycleId: 'aarav-tech-d3-fy2728',
    referenceDate: '2027-10-15',
    capital: {
      ...base.capital,
      unsecuredPromoterLoan: 5000000, // ₹50L informal interest-free unsecured promoter loan
      debentures: [],
    },
    registers: {
      ...base.registers,
      charges: [
        {
          id: 'reg-chg-icici-init',
          label: 'Sahyadri Commercial Bank — Equipment Facility (₹1 Cr)',
          date: '2026-11-10',
          detail: 'Existing ₹1 Cr charge fully repaid; awaiting Form CHG-4 satisfaction filing (Assignment 3.2).',
          status: 'Pending Update',
        },
      ],
      chargeRecords: [
        {
          id: 'chg-icici-1cr',
          chargeHolder: 'Sahyadri Commercial Bank Limited',
          amount: 10000000,
          type: 'fixed',
          assetDescription: 'Hypothecation of server & office equipment (Ahmedabad)',
          createdDate: '2026-11-10',
          createdForm: 'CHG-1',
          status: 'active',
          filingDeadline: '2026-12-10',
        },
      ],
      deposits: [],
    },
    financials: {
      ...base.financials,
      balanceSheet: {
        ...base.financials.balanceSheet,
        totalAssets: 43000000,
        totalLiabilities: 10000000,
        netWorth: 33000000,
        asOfDate: '2027-10-15',
      },
    },
    eventLog: [
      {
        id: 'evt-d3-seed',
        timestamp: '2027-10-15T09:00:00Z',
        actorRole: 'SYSTEM',
        action: 'Department 3 Baseline Ready',
        detail:
          'Post-D2 ledger ready for Debentures, Deposits & Charges: ₹5.70 Cr Sec. 180(1)(c) private-company 2× borrowing ceiling (2 × ₹2.85 Cr), ₹2.85 Cr Sec. 73(1) 100% deposit cap, ₹50L unsecured promoter loan, no debentures, no deposits.',
      },
    ],
  };
}


