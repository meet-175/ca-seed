import { bad, doc, f, ok } from '../helpers';
import type { FwCase } from '../types';

export const ESCROW_CASE: FwCase = {
  clientId: 'case-escrow',
  title: 'The Obliging Escrow',
  subtitle: 'Non-Existent Trustee Accounts, Third-Party Acquirers & SA 505 / 550',
  clientName: 'PayNova Fintech Ltd. (fictional)',
  auditType: 'Real-Life Case Lab · SA 505 / SA 240 / SA 550 / SA 705',
  financialYear: 'FY 2025–26',
  materialityLabel: '₹22.00 Crores (Overall Materiality)',
  level: 'CA_FINAL',
  standards: ['SA 505', 'SA 240', 'SA 550', 'SA 705'],
  hoursBudget: 4,
  roleTitle: 'Group Engagement Partner',
  managerName: 'Engagement Partner Meera Kulkarni (National Assurance Head)',
  inspiredBy: {
    headline: 'Inspired by landmark global fintech escrow accounting collapses',
    summary:
      'Modelled on major payment-processor scandals where over a quarter of the balance sheet sat in supposed Asian "escrow/trustee accounts" controlled by a single obliging lawyer rather than verified directly with the depository banks, while high-margin third-party acquirer revenue flowed through undisclosed related entities.',
    disclaimer:
      'All company names, trustees, banks, and figures in this case are fictional and created strictly for CA Final auditing education.',
  },
  briefing:
    'PayNova Fintech Ltd., a fast-growing listed payments processor, reports ₹1,650 Crore of "Restricted Cash in Escrow Accounts" across two Southeast Asian banks, purportedly securing merchant settlement risk for three Third-Party Acquirers (TPAs). You have a tight 4.0-hour forensic partner review budget across 7 working files to decide whether the ₹1,650 Crore actually exists and what opinion to issue.',
  items: [
    {
      id: 'e1',
      code: 'PNV-01',
      title: 'Escrow Balance Confirmation — Trustee Letter vs Depository Bank',
      amountLabel: '₹1,650.00 Cr',
      materialityTag: 'above',
      ledgerSummary:
        'Management relies on balance letters signed by an individual Manila lawyer ("Trustee A. Reyes") rather than direct confirmations from the two banks.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'When your firm finally bypassed the trustee and confirmed directly with both depository banks, both banks replied in writing that PayNova is NOT a client and the escrow accounts do NOT exist!',
      saRef: 'SA 505 Para 7 & 11 · SA 240',
      docs: [
        doc(
          'e1-tr',
          'Trustee Balance Certificate (Prior Audit Evidence)',
          'confirmation',
          'A. Reyes Law Office, Manila',
          [
            f(
              'e1-let',
              'Confirmation Source',
              'One-page letter on personal law-office stationery signed by Trustee A. Reyes confirming ₹1,650 Cr held across Bank Alpha & Bank Beta — NO bank account numbers or SWIFT statements attached.',
              bad(
                'missing_evidence',
                'A letter from a client-appointed individual trustee without direct bank confirmation is wholly inadequate evidence for ₹1,650 Cr of cash (SA 505 / SA 500).',
                'SA 505 Para 7 · SA 500 Para 7'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          'e1-bank',
          'Direct Depository Bank Replies (Bank Alpha & Bank Beta)',
          'confirmation',
          'Bank Alpha & Bank Beta — Head Office Compliance',
          [
            f(
              'e1-none',
              'Official Bank Verification',
              'Both banks formally state: "PayNova Fintech Ltd. holds NO accounts with us. The balance certificates presented bearing our bank logo are spurious."',
              bad(
                'fake_or_altered',
                'Direct depository confirmation proves the ₹1,650 Crore escrow balance certificates are forged and the cash does not exist.',
                'SA 505 Para 11 & 14 · SA 240'
              )
            ),
          ],
          { date: '12-Apr-2026' }
        ),
      ],
    },
    {
      id: 'e2',
      code: 'PNV-02',
      title: 'Third-Party Acquirer (TPA) Revenue — Undisclosed Related Party',
      amountLabel: '₹620.00 Cr',
      materialityTag: 'above',
      ledgerSummary:
        '48% of PayNova’s EBITDA comes from 3 offshore TPA partners (Singapore & Dubai) who allegedly process high-risk merchant volume.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Beneficial ownership registry shows all 3 TPAs share the same nominee director as PayNova’s COO and have no physical office or merchant base — round-tripped related-party revenue.',
      saRef: 'SA 550 · SA 240 Round-Tripping',
      docs: [
        doc(
          'e2-rev',
          'TPA Commission Revenue Schedule',
          'ledger',
          'Revenue Sub-Ledger',
          [
            ok('e2-amt', 'Commission Booked', '₹620.00 Cr from ZenPay Dubai, StarClear SG & NovaSettle PH (48% of Group EBITDA)'),
          ],
          { opensFree: true }
        ),
        doc(
          'e2-ubo',
          'Forensic UBO & Registry Check',
          'register',
          'ACRA Singapore & Dubai Registry',
          [
            f(
              'e2-rp',
              'Ultimate Beneficial Ownership',
              'All 3 TPAs are owned via BVI shells controlled by PayNova’s COO and Trustee A. Reyes — ZERO related-party disclosure in Draft Notes.',
              bad(
                'related_party',
                'Undisclosed related parties generating nearly half of reported EBITDA alongside fake escrow balances strongly indicate circular/fictitious revenue.',
                'SA 550 Para 22 · SA 240 · Ind AS 24'
              )
            ),
          ],
          { date: '11-Apr-2026' }
        ),
      ],
    },
    {
      id: 'e3',
      code: 'PNV-03',
      title: 'European Domestic Acquiring Settlement — Clean Core Business',
      amountLabel: '₹215.00 Cr',
      materialityTag: 'above',
      ledgerSummary:
        'Regulated domestic card acquiring settled directly through Visa/Mastercard clearing house.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Direct Visa/Mastercard settlement reports reconcile 100% to regulated escrow bank statements.',
      saRef: 'SA 500',
      docs: [
        doc(
          'e3-vm',
          'Visa / Mastercard Direct Clearing Reconciliation',
          'bank',
          'Scheme Settlement Portal',
          [
            ok('e3-tie', 'Clearing Match', '₹215.00 Cr merchant fee revenue reconciles to daily card-scheme settlement files and direct bank credits.'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'e4',
      code: 'PNV-04',
      title: 'Abrupt Trustee Switch Mid-Year Without Board Approval',
      amountLabel: '₹1,650.00 Cr (Exposure)',
      materialityTag: 'qualitative',
      ledgerSummary:
        'In Dec 2025, management shifted all ₹1,650 Cr escrow custody from a regulated Singapore bank to an individual lawyer’s account in Manila.',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Moving ₹1,650 Cr out of a regulated bank into an individual’s unverified account with zero Board or Risk Committee approval is a glaring management-override and control-bypass red flag.',
      saRef: 'SA 240 · SA 315 Control Environment',
      docs: [
        doc(
          'e4-memo',
          'Escrow Trustee Transfer Agreement',
          'contract',
          'Treasury Legal File',
          [
            f(
              'e4-chg',
              'Governance & Approval',
              'Signed solely by COO on 19-Dec-2025; NO Board resolution, NO Audit Committee review, and NO wire-transfer SWIFT MT103 proof that funds actually moved.',
              bad(
                'missing_approval',
                'Transferring ₹1,650 Cr of restricted cash to an unregulated individual trustee without Board authorization or SWIFT transfer proof indicates management override of controls.',
                'SA 240 Para 31 · SA 315'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'e5',
      code: 'PNV-05',
      title: 'Unsecured Advances to TPA Entities Classified as "Cash"',
      amountLabel: '₹185.00 Cr',
      materialityTag: 'above',
      ledgerSummary:
        '₹185 Cr lent without security or interest to ZenPay Dubai was grouped under "Escrow Cash Balances" instead of Related-Party Loans.',
      correctConclusion: 'exception',
      managerNote:
        'Unsecured loans to a related entity are NOT cash or escrow reserves; they require reclassification, ECL impairment testing under Ind AS 109, and Sec 185/186 compliance scrutiny.',
      saRef: 'Schedule III · Ind AS 109 · Sec 185/186',
      docs: [
        doc(
          'e5-led',
          'Treasury Sub-Ledger',
          'ledger',
          'Cash & Bank Grouping',
          [
            f(
              'e5-cls',
              'Balance Sheet Grouping',
              '₹185.00 Cr unsecured, interest-free advance to ZenPay Dubai grouped inside "Cash & Escrow Balances" with ₹0 Expected Credit Loss allowance.',
              bad(
                'classification',
                'Unsecured advances to an offshore related entity are neither cash nor escrow reserves; misclassifying them conceals credit risk and Sec 185/186 exposure.',
                'Schedule III · Ind AS 7 · Ind AS 109'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'e6',
      code: 'PNV-06',
      title: 'Cloud Infrastructure Hosting — AWS India Invoice (Clean)',
      amountLabel: '₹32.50 Cr',
      materialityTag: 'above',
      ledgerSummary:
        'Annual AWS Mumbai region cloud hosting invoices verified against monthly usage console and GST 2B.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Monthly AWS invoices match automated billing console, bank wires, and GSTR-2B credits.',
      saRef: 'SA 500',
      docs: [
        doc(
          'e6-aws',
          'AWS Annual Billing & GSTR-2B Match',
          'invoice',
          'Amazon Web Services India Pvt. Ltd.',
          [
            ok('e6-val', 'Verified Annual Spend', '₹32.50 Cr across 12 monthly invoices; 100% GSTR-2B matched & settled via Deccan Commercial Bank NEFT.'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 'e7',
      code: 'PNV-07',
      title: 'Whistleblower Email & Management Retaliation Memo',
      amountLabel: 'Governance Alert',
      materialityTag: 'qualitative',
      ledgerSummary:
        'Singapore finance whistleblower reported fake round-trip TPA contracts in Jan 2026; management dismissed the report as a "short-seller conspiracy."',
      correctConclusion: 'fraud_indicator',
      managerNote:
        'Dismissing a specific internal whistleblower allegation without independent forensic investigation is a severe SA 240 red flag on management integrity.',
      saRef: 'SA 240 Para 12 & 38 · SA 250',
      docs: [
        doc(
          'e7-wb',
          'Whistleblower Complaint & Audit Committee Minutes',
          'email',
          'Internal Ethics Hotline Log',
          [
            f(
              'e7-sup',
              'Disposition of Complaint',
              'Whistleblower provided exact TPA invoice IDs and fake contract templates; COO closed the ticket internally without Audit Committee forensic review.',
              bad(
                'missing_evidence',
                'Suppressing a corroborated whistleblower fraud report prevents independent investigation and casts severe doubt on management’s integrity and written representations.',
                'SA 240 Para 38 · SA 580 Para 16'
              )
            ),
          ],
          { opensFree: true }
        ),
      ],
    },
  ],
  decisions: [
    {
      id: 'ed1',
      prompt:
        'Both Bank Alpha and Bank Beta confirmed directly that PayNova’s ₹1,650 Crore escrow accounts do not exist and the certificates are spurious. Management now asks you to issue a Disclaimer of Opinion ("unable to obtain evidence") instead of an Adverse Opinion. Which opinion is correct?',
      saRef: 'SA 705 Para 8 vs Para 9',
      options: [
        {
          id: 'ed1-a',
          label:
            'Adverse Opinion (SA 705 Para 8): direct bank replies prove ₹1,650 Cr cash is non-existent (material & pervasive misstatement).',
          correct: true,
          explanation:
            'A Disclaimer applies when you cannot obtain evidence (scope limitation). Once both banks directly confirm the accounts do not exist, you HAVE sufficient evidence of a material and pervasive misstatement → Adverse Opinion (SA 705 Para 8).',
        },
        {
          id: 'ed1-b',
          label:
            'Disclaimer of Opinion (SA 705 Para 9) since the Manila trustee stopped answering auditor phone calls.',
          correct: false,
          explanation:
            'The trustee’s silence does not override direct written proof from the depository banks that no such accounts exist.',
        },
        {
          id: 'ed1-c',
          label:
            'Qualified Opinion ("except for") because the regulated domestic Visa/Mastercard acquiring business (₹215 Cr) operates legitimately overall.',
          correct: false,
          explanation:
            'Over ₹1,650 Cr of fabricated assets and ₹620 Cr of circular TPA revenue represent a massive, pervasive distortion of the financial statements.',
        },
      ],
    },
    {
      id: 'ed2',
      prompt:
        'Given that PayNova’s senior management suppressed whistleblower reports and fabricated escrow certificates, what weight can you place on Management’s Written Representation Letter under SA 580?',
      saRef: 'SA 580 Para 16–18',
      options: [
        {
          id: 'ed2-a',
          label:
            'Zero reliance: doubts over management integrity make SA 580 written representations unreliable across the entire audit.',
          correct: true,
          explanation:
            'SA 580 Para 16–18 requires the auditor to evaluate the pervasive impact of doubts about management integrity on all audit evidence and representations.',
        },
        {
          id: 'ed2-b',
          label:
            'Accept it as valid corroborative evidence for all financial statement captions except the two disputed escrow bank accounts held offshore.',
          correct: false,
          explanation:
            'Integrity failure at the executive level cannot be quarantined to a single line item.',
        },
        {
          id: 'ed2-c',
          label:
            'Have the COO and CFO co-sign the letter twice on notarised stamp paper before relying on it.',
          correct: false,
          explanation:
            'Notarisation or stamp paper does not transform unreliable management assertions into valid audit evidence.',
        },
      ],
    },
    {
      id: 'ed3',
      prompt:
        'What is the core SA 505 / SA 500 lesson from relying on Trustee A. Reyes’s balance letter in prior years?',
      saRef: 'SA 505 Para 7 & A11 · SA 500 Para 9',
      options: [
        {
          id: 'ed3-a',
          label:
            'Never replace direct depository-bank confirmation (SA 505) with an intermediary’s letter; verify independence & existence.',
          correct: true,
          explanation:
            'SA 505 requires confirming cash directly with the depository bank holding the funds, not via an obliging client-appointed intermediary.',
        },
        {
          id: 'ed3-b',
          label:
            'Restricted escrow cash held by lawyers is exempt from direct SA 505 bank confirmations.',
          correct: false,
          explanation:
            'Restricted/escrow cash requires direct confirmation of both existence AND restrictions from the depository institution.',
        },
        {
          id: 'ed3-c',
          label:
            'Foreign depository bank accounts only require direct external confirmation once every 3 years on a rotational multi-year audit cycle.',
          correct: false,
          explanation:
            'Material cash balances must be confirmed directly at every balance sheet date.',
        },
      ],
    },
  ],
};
