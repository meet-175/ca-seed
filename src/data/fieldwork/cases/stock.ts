import { bad, doc, f, ok } from '../helpers';
import type { FwCase } from '../types';

export const STOCK_CASE: FwCase = {
  clientId: 'fw-stock',
  title: 'Stock Count and Cut-off Lab',
  subtitle: 'Physical Inventory Observation, Ownership & NRV Valuation',
  clientName: 'Ganga Agro-Foods Ltd.',
  auditType: 'Fieldwork Lab · SA 501 Inventory',
  financialYear: 'FY 2025–26',
  materialityLabel: '₹15.00 Lakhs (Performance Materiality ₹11.00 Lakhs)',
  level: 'CA_INTER',
  standards: ['SA 501', 'SA 500', 'SA 330'],
  hoursBudget: 8,
  roleTitle: 'Audit Senior (Inventory Count Lead)',
  managerName: 'Engagement Partner Meera Kulkarni',
  briefing:
    'You attended the 31 March 2026 year-end physical inventory count at Ganga Agro-Foods Ltd.’s Karnal grain mill and cold storage. Ten inventory lots are selected for count-to-book reconciliation, ownership testing, cut-off verification, and Ind AS 2 / AS 2 lower-of-cost-or-NRV checks. Manage your 8.0-hour budget carefully when pulling weighbridge slips, consignment agreements, inward GRNs, and post-year-end sales invoices.',
  items: [
    {
      id: 's1',
      code: 'INV-01',
      title: 'Basmati Paddy — Silo B-04 (Test Count Variance)',
      amountLabel: '₹42.00 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Book stock shows 1,050 quintals @ ₹4,000/qtl (₹42.00 Lakhs). Physical test count performed on 31 Mar 2026.',
      correctConclusion: 'exception',
      managerNote:
        'Physical dip-stick and weighbridge calibration showed only 840 quintals; 210 quintals (₹8.40L) were missing due to unrecorded milling shrinkage and moisture loss.',
      saRef: 'SA 501 Para 4 · Existence & Valuation',
      docs: [
        doc(
          's1-book',
          'Perpetual Inventory Sheet',
          'ledger',
          'WMS Stock Ledger — 31 Mar 2026',
          [
            ok('s1-sku', 'Item & Location', '1121 Basmati Paddy · Silo B-04'),
            ok('s1-bookqty', 'Book Quantity', '1,050 Quintals @ ₹4,000/qtl = ₹42,00,000'),
          ],
          { opensFree: true }
        ),
        doc(
          's1-cnt',
          'Auditor Physical Count Sheet',
          'count_sheet',
          'Audit Team Test Count (31-Mar-2026)',
          [
            f(
              's1-phys',
              'Verified Physical Quantity',
              '840 Quintals (Volumetric survey + calibration chart; variance = -210 Quintals / ₹8.40 Lakhs)',
              bad(
                'overstatement',
                'Book inventory exceeds physical stock by 210 quintals (₹8.40 Lakhs). Inventory must be written down to physical count.',
                'SA 501 Para 4(c) · AS 2 / Ind AS 2'
              )
            ),
            ok('s1-note', 'Storekeeper Comment', 'Admitted quarterly moisture shrinkage adjustments were skipped since Oct 2025.'),
          ],
          { date: '31-Mar-2026' }
        ),
      ],
    },
    {
      id: 's2',
      code: 'INV-02',
      title: 'Organic Lentils — Bay C-11 (Third-Party Consignment)',
      amountLabel: '₹28.50 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Included in Ganga Agro-Foods closing stock valuation at ₹28.50 Lakhs. Physically present in Bay C-11.',
      correctConclusion: 'exception',
      managerNote:
        'Physical presence does not prove ownership. The storage contract proves these lentils are held on consignment for Kisan Co-op Federation and must be excluded from Ganga’s inventory.',
      saRef: 'SA 501 · Rights & Obligations',
      docs: [
        doc(
          's2-book',
          'Closing Stock Schedule',
          'ledger',
          'Inventory Valuation Summary',
          [
            ok('s2-loc', 'Location', 'Warehouse Bay C-11 (Tagged "KCF-LOT-26")'),
            f(
              's2-inc',
              'Book Inclusion',
              'Included in Ganga Agro-Foods Closing Stock: ₹28,50,000',
              bad(
                'ownership',
                'Goods held on consignment belong to the consignor (Kisan Co-op Federation), not Ganga Agro-Foods. Including them overstates assets and violates Rights & Obligations.',
                'AS 2 / Ind AS 2 · SA 500 Assertion: Rights & Obligations'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          's2-agr',
          'Consignment Storage Agreement',
          'contract',
          'Legal & Warehouse File',
          [
            ok('s2-owner', 'Legal Title Clause 4', 'Title and risk of loss remain exclusively with Kisan Co-op Federation until sold to retail buyers.'),
            ok('s2-fee', 'Remuneration', 'Ganga Agro-Foods earns a 3% commission on sales only.'),
          ],
          { date: '15-Nov-2025' }
        ),
      ],
    },
    {
      id: 's3',
      code: 'INV-03',
      title: 'Refined Mustard Oil — Sealed Drums (Clean Lot)',
      amountLabel: '₹19.20 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        '480 drums (200L each) valued at weighted average cost ₹4,000/drum. Counted in Bay A-02.',
      correctConclusion: 'clean',
      managerNote:
        'Clean lot. Physical count of 480 sealed drums matches book stock, expiry is Sep 2027, and April selling price (₹4,650/drum) comfortably exceeds cost.',
      saRef: 'SA 501 · AS 2 / Ind AS 2',
      docs: [
        doc(
          's3-book',
          'Stock Valuation Sheet',
          'ledger',
          'Finished Goods Ledger',
          [
            ok('s3-qty', 'Quantity & Cost', '480 sealed drums @ ₹4,000 = ₹19,20,000'),
            ok('s3-cnt', 'Test Count Verification', '480 drums physically counted; seals intact; best-before Sep 2027'),
          ],
          { opensFree: true }
        ),
        doc(
          's3-sale',
          'April 2026 Sales Invoices (NRV Check)',
          'invoice',
          'Sales Register — Apr 2026',
          [
            ok('s3-price', 'Realised Selling Price', '₹4,650/drum (less ₹120 freight = NRV ₹4,530 > Cost ₹4,000)'),
          ],
          { date: '05-Apr-2026' }
        ),
      ],
    },
    {
      id: 's4',
      code: 'INV-04',
      title: 'Export Rice Consignment — Dispatch Cut-off',
      amountLabel: '₹34.80 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Sales invoice raised on 30 Mar 2026 to Gulf Foods LLC, but container remained inside Karnal yard on 31 Mar 2026 and was also counted in closing inventory.',
      correctConclusion: 'exception',
      managerNote:
        'Double counting! Revenue was booked on 30 Mar 2026 while the container was still in the yard and included in closing stock on 31 Mar 2026. Under CIF Dubai terms, dispatch occurred only on 02 Apr 2026.',
      saRef: 'SA 501 · SA 330 Cut-off',
      docs: [
        doc(
          's4-book',
          'Export Dispatch & Stock Cut-off Memo',
          'ledger',
          'Export Desk',
          [
            ok('s4-inv', 'Export Sales Invoice', 'EXP/25-26/0991 dated 30-Mar-2026 · Value ₹34,80,000 (Booked in FY 25–26 revenue)'),
            f(
              's4-yard',
              'Yard Presence on 31-Mar-2026',
              'Container MSCU-884120 still parked at Karnal loading bay AND included in Closing Inventory at cost ₹27.10 Lakhs.',
              bad(
                'cutoff',
                'Sales cannot be recognized before delivery/dispatch (Gate Pass & Bill of Lading dated 02-Apr-2026), and simultaneously holding the lot in closing stock double-counts profit.',
                'Ind AS 115 / AS 9 · SA 330 Cut-off'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          's4-gp',
          'Factory Gate Pass & Bill of Lading',
          'grn',
          'Security & CHA Docs',
          [
            ok('s4-out', 'Factory Gate Out Stamp', '02-Apr-2026 at 06:20 AM'),
            ok('s4-bl', 'Shipped-on-Board Bill of Lading', '06-Apr-2026 — Mundra Port'),
          ],
          { date: '02-Apr-2026' }
        ),
      ],
    },
    {
      id: 's5',
      code: 'INV-05',
      title: 'Water-Damaged Wheat Flour Stock — Cold Room 3',
      amountLabel: '₹16.50 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Valued at full manufacturing cost of ₹16.50 Lakhs. Physical inspection noted damp, caked sacks.',
      correctConclusion: 'exception',
      managerNote:
        'Quality lab declared the batch unfit for human consumption; cattle-feed salvage NRV is only ₹4.10 Lakhs. Must be written down by ₹12.40 Lakhs under AS 2 / Ind AS 2.',
      saRef: 'SA 501 Para 4 · AS 2 / Ind AS 2 NRV',
      docs: [
        doc(
          's5-book',
          'Inventory Valuation Sheet',
          'ledger',
          'Finished Goods Valuation',
          [
            ok('s5-lot', 'Batch Ref', 'WF-2025-NOV-19 (550 quintals)'),
            f(
              's5-val',
              'Carrying Value in Books',
              '₹16,50,000 (Valued at historical cost ₹3,000/qtl; obsolescence provision = ₹0)',
              bad(
                'overstatement',
                'Damaged flour can only be sold as cattle-feed salvage at ₹4.10 Lakhs NRV. Carrying it at ₹16.50 Lakhs cost overstates inventory by ₹12.40 Lakhs.',
                'Ind AS 2 Para 9 & 28 / AS 2 Para 5'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          's5-qc',
          'FSSAI Quality Lab & Salvage Quote',
          'memo',
          'QA Department',
          [
            ok('s5-lab', 'Lab Result (28-Mar-2026)', 'Moisture 19.4% — fungal clumping; rejected for human consumption.'),
            ok('s5-salv', 'Salvage Buyer Quote', 'Haryana Cattle Feed Co. offered ₹4,10,000 lump sum (net of handling).'),
          ],
          { date: '29-Mar-2026' }
        ),
      ],
    },
    {
      id: 's6',
      code: 'INV-06',
      title: 'Stock Held at Third-Party Port Warehouse (Mundra)',
      amountLabel: '₹31.00 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Parboiled rice stored at Apex Port Logistics, Mundra. No auditor attended; management provided an internal email from its own logistics officer.',
      correctConclusion: 'exception',
      managerNote:
        'Under SA 501 Para 8, material inventory under third-party custody requires direct external confirmation from the warehouse custodian or physical inspection — an internal employee email is insufficient.',
      saRef: 'SA 501 Para 8',
      docs: [
        doc(
          's6-book',
          'Third-Party Stock Schedule',
          'ledger',
          'Inventory Summary — Off-site Locations',
          [
            ok('s6-loc', 'Custodian', 'Apex Port Logistics Pvt. Ltd., Mundra SEZ'),
            ok('s6-val', 'Carrying Value', '₹31,00,000 (Above overall materiality)'),
          ],
          { opensFree: true }
        ),
        doc(
          's6-ev',
          'Management-Supplied Support',
          'email',
          'Client Logistics Manager',
          [
            f(
              's6-mail',
              'Evidence Provided',
              'Internal email from Ganga’s Logistics Officer: "I spoke to Mundra supervisor on phone, all 620 MT are fine." No signed warehouse receipt or direct SA 505/501 confirmation obtained.',
              bad(
                'missing_evidence',
                'SA 501 Para 8 mandates direct confirmation from the third-party custodian (or physical inspection) for material off-site inventory; an internal phone-call email is not sufficient appropriate evidence.',
                'SA 501 Para 8 · SA 500 Para 6'
              )
            ),
          ],
          { date: '03-Apr-2026' }
        ),
      ],
    },
    {
      id: 's7',
      code: 'INV-07',
      title: 'Empty Jute & PP Packaging Bags',
      amountLabel: '₹5.40 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        '45,000 new printed PP bags valued at purchase invoice cost ₹12/bag. Counted cleanly in Packaging Store.',
      correctConclusion: 'clean',
      managerNote:
        'Clean item. Physical count verified 45,000 bags, cost matches latest supplier invoice.',
      saRef: 'SA 501',
      docs: [
        doc(
          's7-book',
          'Packing Store Count Sheet',
          'count_sheet',
          'Stores & Audit Test Count',
          [
            ok('s7-cnt', 'Physical vs Book', '45,000 bags physical = 45,000 bags book @ ₹12 = ₹5,40,000'),
            ok('s7-cond', 'Condition', 'Dry, stacked on pallets, active SKU for FY 2026–27'),
          ],
          { opensFree: true }
        ),
      ],
    },
    {
      id: 's8',
      code: 'INV-08',
      title: 'Overhead Absorption — Idle Plant Depreciation Added to Stock',
      amountLabel: '₹22.40 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Finished goods overhead pool includes ₹9.80 Lakhs of fixed depreciation from Mill Unit 2, which was shut down for 5 months after a boiler breakdown.',
      correctConclusion: 'exception',
      managerNote:
        'Under Ind AS 2 / AS 2, unallocated overheads arising from abnormal idle capacity must be expensed to P&L, not capitalised into closing inventory.',
      saRef: 'AS 2 / Ind AS 2 Para 13',
      docs: [
        doc(
          's8-book',
          'Costing Absorption Working',
          'ledger',
          'Cost Accounting Dept.',
          [
            ok('s8-pool', 'Total Closing FG Valuation', '₹22,40,000 (includes allocated fixed factory overhead)'),
            f(
              's8-idle',
              'Fixed Overhead Allocation Basis',
              'Allocated 100% of Mill Unit 2 fixed depreciation (₹9,80,000) across reduced output despite 5-month abnormal boiler shutdown.',
              bad(
                'overstatement',
                'Fixed production overheads must be allocated based on normal capacity. Abnormal idle-plant overhead (₹9.80 Lakhs) must be expensed immediately, not capitalised into closing stock.',
                'Ind AS 2 Para 13 / AS 2 Para 9'
              )
            ),
          ],
          { opensFree: true }
        ),
        doc(
          's8-log',
          'Plant Production Log',
          'memo',
          'Operations Manager',
          [
            ok('s8-cap', 'Normal vs Actual Capacity', 'Normal capacity: 12,000 MT/yr · Actual FY 25–26: 6,800 MT due to 5-month boiler shutdown.'),
          ],
          { date: '01-Apr-2026' }
        ),
      ],
    },
    {
      id: 's9',
      code: 'INV-09',
      title: 'Sona Masoori Aged Rice — Godown G-02',
      amountLabel: '₹30.00 Lakhs',
      materialityTag: 'above',
      ledgerSummary:
        'Perpetual stock book balance shows 600 quintals @ ₹5,000/qtl (₹30.00 Lakhs). Physical test count summary on 31 Mar 2026 recorded 600 quintals.',
      correctConclusion: 'exception',
      managerNote:
        'Comparing the physical count tag breakdown (which includes 200 qtls from GRN/26/0881 received 31-Mar-2026) against the April Purchase Cut-Off Log shows GRN/26/0881 (₹10.00L) was omitted from FY 2025–26 purchases and perpetual stock until 02-Apr-2026. Including that receipt brings true book stock to 800 qtls vs. 600 qtls physically present — uncovering a hidden 200-qtl (₹10.00 Lakhs) shortage masked by the unrecorded purchase cut-off error.',
      saRef: 'SA 501 · SA 330 Cut-off · AS 2 / Ind AS 2',
      docs: [
        doc(
          's9-book',
          'Perpetual Inventory & Count Summary',
          'ledger',
          'WMS Stock Ledger — 31 Mar 2026',
          [
            ok('s9-sku', 'Item & Location', 'Sona Masoori Aged Rice · Godown G-02'),
            ok('s9-bookqty', 'Perpetual Book Quantity & Value', '600 Quintals @ ₹5,000/qtl = ₹30,00,000'),
            ok('s9-sumvar', 'Raw Book vs. Count Sheet Total', '600 Quintals Book = 600 Quintals Counted (Reported Variance: 0)'),
          ],
          { opensFree: true }
        ),
        doc(
          's9-cnt',
          'Auditor Physical Count Sheet & Lot Tags (CS-26-G02)',
          'count_sheet',
          'Karnal Warehouse Count Team (31-Mar-2026)',
          [
            ok('s9-lots', 'Counted Stack Breakdown', 'Pallets 1–8: 400 qtls (Lot SM-26-A milled Feb 2026) + Pallets 9–12: 200 qtls (Lot SM-26-B tagged GRN/26/0881, stacked 31-Mar-2026) = 600 qtls total'),
            ok('s9-cond', 'Bag Condition & Stencils', 'Dry 50 kg stitched PP bags in sound salable condition'),
          ],
          { date: '31-Mar-2026' }
        ),
        doc(
          's9-rec',
          'Inward GRN & April Purchase Cut-off Register',
          'grn',
          'Gate Security & Accounts Payable',
          [
            f(
              's9-grn',
              'GRN/26/0881 & Supplier Invoice Posting Date',
              'GRN/26/0881 (200 qtls Sona Masoori @ ₹5,000/qtl = ₹10,00,000; FOB Destination) received at Karnal gate on 31-Mar-2026 at 09:30 AM. Supplier Inv #KMT/26/412 was entered in Purchase Day Book on 02-Apr-2026 (PUR-26-0008).',
              bad(
                'cutoff',
                'GRN/26/0881 (200 qtls = ₹10.00 Lakhs) arrived 31-Mar-2026 under FOB Destination terms and was physically counted in Lot SM-26-B (s9-cnt), yet omitted from FY26 purchases and perpetual ledger until 02-Apr-2026. Accruing this receipt lifts true book stock to 800 qtls vs. 600 qtls counted, proving an offsetting 200-qtl (₹10.00L) physical shortage.',
                'SA 501 · SA 330 Cut-off · AS 2 / Ind AS 2'
              )
            ),
          ],
          { date: '02-Apr-2026' }
        ),
      ],
    },
    {
      id: 's10',
      code: 'INV-10',
      title: 'Milling By-Product — Rice Bran & Clean Husk Heap',
      amountLabel: '₹8.80 Lakhs',
      materialityTag: 'below',
      ledgerSummary:
        '1,100 quintals valued at net realisable value of ₹800/qtl (₹8.80 Lakhs) in By-Product Shed 2.',
      correctConclusion: 'clean',
      managerNote:
        'Clean by-product valuation under AS 2 / Ind AS 2. Physical volumetric survey confirms 1,100 quintals and April dispatches realised ₹850/qtl less ₹35/qtl transport = ₹815/qtl NRV (above carrying value ₹800/qtl).',
      saRef: 'SA 501 · AS 2 / Ind AS 2 By-Products',
      docs: [
        doc(
          's10-book',
          'By-Product Valuation & Volumetric Count',
          'count_sheet',
          'Stores & Audit Team Survey',
          [
            ok('s10-qty', 'Physical & Book Stock', '1,100 Quintals weighed/surveyed = 1,100 qtls book @ ₹800/qtl = ₹8,80,000'),
          ],
          { opensFree: true }
        ),
        doc(
          's10-nrv',
          'April By-Product Sales Invoices (NRV Proof)',
          'invoice',
          'Solvent Extraction Sales Register (Apr 2026)',
          [
            ok('s10-price', 'Realised Sale & Selling Cost', 'Dispatched 04-Apr-2026 at ₹850/qtl less ₹35/qtl loading & freight = ₹815/qtl NRV (> ₹800/qtl carrying cost)'),
          ],
          { date: '04-Apr-2026' }
        ),
      ],
    },
  ],
  decisions: [
    {
      id: 'sd1',
      prompt:
        'On INV-06 (₹31.00 Lakhs rice at Mundra Port warehouse), Apex Port Logistics refuses to confirm stock levels directly because management owes them storage arrears. What is the audit consequence?',
      saRef: 'SA 501 Para 8 · SA 705 Para 7',
      options: [
        {
          id: 'sd1-a',
          label:
            'Run alternative checks (inspect stock or port logs); if ₹31L remains unverified, issue Qualified Opinion (SA 705).',
          correct: true,
          explanation:
            'When third-party confirmation fails for material inventory, SA 501 requires alternative inspection/procedures, failing which a material scope limitation requires a Qualified Opinion under SA 705.',
        },
        {
          id: 'sd1-b',
          label:
            'Accept the Logistics Officer’s email plus a CFO letter covering that port location.',
          correct: false,
          explanation:
            '₹31 Lakhs exceeds overall materiality (₹15 Lakhs); internal emails and management reps cannot substitute for external verification.',
        },
        {
          id: 'sd1-c',
          label:
            'Issue an unmodified opinion and highlight the missing warehouse confirmation inside a SA 706 Emphasis of Matter paragraph.',
          correct: false,
          explanation:
            'SA 706 strictly forbids using an Emphasis of Matter paragraph as a substitute for a modified opinion when audit evidence is lacking.',
        },
      ],
    },
    {
      id: 'sd2',
      prompt:
        'During physical count of Silo B-04 (INV-01), why must the auditor test BOTH "sheet-to-floor" AND "floor-to-sheet"?',
      saRef: 'SA 501 Para A7',
      options: [
        {
          id: 'sd2-a',
          label:
            'Sheet-to-floor tests Existence (phantom book stock); floor-to-sheet tests Completeness (unrecorded physical stock).',
          correct: true,
          explanation:
            'Directional testing under SA 501 pairs sheet-to-floor for existence/overstatement with floor-to-sheet for completeness.',
        },
        {
          id: 'sd2-b',
          label:
            'Both count directions test only Valuation so the team can recompute weighted-average purchase cost per quintal on stock.',
          correct: false,
          explanation:
            'Physical count directions test Existence and Completeness; Valuation is verified via costing and NRV tests.',
        },
        {
          id: 'sd2-c',
          label:
            'Only sheet-to-floor tracing is mandated under SA 501 Para A7; floor-to-sheet is optional.',
          correct: false,
          explanation:
            'SA 501 Para A7 explicitly explains tracing in both directions to address both completeness and accuracy/existence.',
        },
      ],
    },
    {
      id: 'sd3',
      prompt:
        'Ganga Agro-Foods refuses to remove the ₹28.50 Lakhs consignment lentils (INV-02) from closing stock, claiming "they are sitting inside our locked warehouse." How do you respond?',
      saRef: 'AS 2 / Ind AS 2 · SA 450',
      options: [
        {
          id: 'sd3-a',
          label:
            'Reject claim: custody ≠ ownership. Log ₹28.50L factual misstatement (> materiality) and require adjustment.',
          correct: true,
          explanation:
            'Consigned-in goods remain the property of the consignor. Including them overstates closing inventory and profit by ₹28.50 Lakhs.',
        },
        {
          id: 'sd3-b',
          label:
            'Keep the lentils in inventory with a footnote noting Kisan Co-op ownership.',
          correct: false,
          explanation:
            'Footnote disclosure cannot cure a material recognition error on the face of the Balance Sheet.',
        },
        {
          id: 'sd3-c',
          label:
            'Allow 50% balance-sheet inclusion because Ganga Agro-Foods bears temporary physical custody risk inside Bay C-11 warehouse.',
          correct: false,
          explanation:
            'Ownership is binary here; consigned goods held on commission are 0% inventory of the consignee.',
        },
      ],
    },
    {
      id: 'sd4',
      prompt:
        'On INV-09 (Godown G-02 Sona Masoori Rice, 600 qtls book = 600 qtls physical), how do you treat an inward 31-Mar-2026 GRN (200 qtls, ₹10.00L, FOB Destination) physically counted on the floor but posted in the April Purchase Day Book?',
      saRef: 'SA 501 · SA 330 Cut-off · AS 2 / Ind AS 2',
      options: [
        {
          id: 'sd4-a',
          label:
            'Accrue 200 qtls (₹10.00L) purchase/payable in FY 25–26 (book = 800 qtls) & record 200-qtl (₹10.00L) shortage vs 600 counted.',
          correct: true,
          explanation:
            'Leaving out the 31-Mar purchase masks an equal 200-qtl physical shortage. Both the ₹10.00L trade payable/purchase accrual and the ₹10.00L inventory shortage must be recorded.',
        },
        {
          id: 'sd4-b',
          label:
            'Ignore the 31-Mar GRN since raw book stock (600 qtls) already matches raw physical count (600 qtls) with zero net variance recorded.',
          correct: false,
          explanation:
            'A zero net variance caused by an unrecorded purchase offsetting a physical shortage misstates Purchases, Trade Payables, and COGS/Shrinkage.',
        },
        {
          id: 'sd4-c',
          label:
            'Deduct 200 qtls from physical stock (₹20.00L) and leave the purchase booked in April.',
          correct: false,
          explanation:
            'Title passed to Ganga on 31-Mar under FOB Destination and the bags sit in Godown G-02; removing them from physical closing stock would understate owned year-end assets.',
        },
      ],
    },
  ],
};
