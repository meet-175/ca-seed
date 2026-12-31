import type {
  CaseExhibit,
  ConceptRefresherConfig,
  DebriefFollowUpQuestion,
  InterCaseDefinition,
} from './types';

export const SA501_SLOT_VARIANTS_KEY = 'ca_inter_sa501_slot_variants_v1';

export type Sa501VariantIndex = 0 | 1;

interface BinSpec {
  code: string;
  item: string;
  category: string;
  tier: 'High' | 'Medium' | 'Low' | 'Consignment';
  lotCode: string;
  tagNo: string;
  tagTime: string;
  sheetQty: number;
  unitLabel: string;
  bookValueL: number;
  note: string;
}

interface Sa501Blueprint {
  index: Sa501VariantIndex;
  id: string;
  caseCode: string;
  batchLabel: string;
  // Tampered whiteout bin
  whiteoutBin: string;
  whiteoutItem: string;
  whiteoutTag: string;
  whiteoutTime: string;
  whiteoutSheetQty: number;
  whiteoutActualQty: number;
  whiteoutDiffUnits: number;
  whiteoutRate: number;
  whiteoutOverstatementL: number;
  whiteoutBookL: number;
  // Locked / water damaged bin
  damageBin: string;
  damageItem: string;
  damageTag: string;
  damageTime: string;
  damageQty: number;
  damageSacksAffected: number;
  damageWriteDownL: number;
  damageBookL: number;
  // Consignment bin
  consignBin: string;
  consignQty: number;
  consignValueL: number;
  // Mid-count transfer twist (requires EX-01 + EX-02 + EX-03)
  moveSourceBin: string;
  moveDestBin: string;
  moveLotCode: string;
  moveItemDesc: string;
  moveQty: number;
  moveUnitLabel: string;
  moveRate: number;
  moveValueL: number;
  moveSourceTime: string;
  moveTransferWindow: string;
  moveDestTime: string;
  moveForkliftRunId: string;
  moveDestNonLotBaseL: number;
  // ColdChain 3rd party
  coldChainTotalL: number;
  coldChainUnits: number;
  coldChainDamagedUnits: number;
  coldChainDamageL: number;
  // Totals
  inHouseTotalL: number;
  totalInventoryL: number;
  sampledBinsLabel: string;
  sampledCount: number;
  sampledTotalWithColdChainL: number;
  sampleCoveragePct: number;
  totalWriteDownL: number;
  adjustedInventoryL: number;
  bins24: BinSpec[];
}

const BATCH_W1: Sa501Blueprint = {
  index: 0,
  id: 'audit-desk-sa501-ext-w1',
  caseCode: 'INT-501-W1',
  batchLabel: 'Randomised Layout W1',
  whiteoutBin: 'Bin 14',
  whiteoutItem: 'Raw Cotton (Long-Staple Grade A)',
  whiteoutTag: 'T-114',
  whiteoutTime: '11:05 AM',
  whiteoutSheetQty: 1420,
  whiteoutActualQty: 1240,
  whiteoutDiffUnits: 180,
  whiteoutRate: 4500,
  whiteoutOverstatementL: 8.1,
  whiteoutBookL: 185.0,
  damageBin: 'Bin 22',
  damageItem: 'Specialty Yarn (Export Grade)',
  damageTag: 'T-122',
  damageTime: '03:40 PM',
  damageQty: 860,
  damageSacksAffected: 85,
  damageWriteDownL: 35.0,
  damageBookL: 210.0,
  consignBin: 'Bin 07',
  consignQty: 840,
  consignValueL: 28.0,
  moveSourceBin: 'Bin 09',
  moveDestBin: 'Bin 15',
  moveLotCode: 'LOT-CF40',
  moveItemDesc: 'Combed Export Fabric Bales',
  moveQty: 320,
  moveUnitLabel: 'bales',
  moveRate: 6250,
  moveValueL: 20.0,
  moveSourceTime: '09:45 AM',
  moveTransferWindow: '12:15 PM – 12:40 PM',
  moveDestTime: '02:20 PM',
  moveForkliftRunId: 'FLT-07',
  moveDestNonLotBaseL: 5.0,
  coldChainTotalL: 42.0,
  coldChainUnits: 420,
  coldChainDamagedUnits: 85,
  coldChainDamageL: 8.5,
  inHouseTotalL: 638.0,
  totalInventoryL: 680.0,
  sampledBinsLabel:
    'Bin 14 (High), Bin 22 (High), Bin 09 (Med), Bin 03 (Med), Bin 13 (Med), Bin 07 (Consign), Bin 01/08/15 (Low) + ColdChain',
  sampledCount: 9,
  sampledTotalWithColdChainL: 619.0, // 395 + 140 + 0 + 42 (10+7+25) + 42 ColdChain = 619.00
  sampleCoveragePct: 91.03,
  totalWriteDownL: 71.6, // 8.10 + 35.00 + 8.50 + 20.00
  adjustedInventoryL: 608.4, // 680.00 - 71.60
  bins24: [
    { code: 'Bin 01', item: 'Carded Cotton Bales (Local)', category: 'Raw Material', tier: 'Low', lotCode: 'LOT-RC01', tagNo: 'T-101', tagTime: '08:15 AM', sheetQty: 420, unitLabel: 'bales', bookValueL: 10.0, note: 'Hall A bay — clean tally' },
    { code: 'Bin 02', item: 'Polyester Blending Fibre', category: 'Raw Material', tier: 'Low', lotCode: 'LOT-PB02', tagNo: 'T-102', tagTime: '08:30 AM', sheetQty: 310, unitLabel: 'bales', bookValueL: 6.0, note: 'Hall A bay — clean tally' },
    { code: 'Bin 03', item: 'Dyes & Textile Chemicals', category: 'Consumables', tier: 'Medium', lotCode: 'LOT-DC03', tagNo: 'T-103', tagTime: '08:50 AM', sheetQty: 680, unitLabel: 'drums', bookValueL: 40.0, note: 'Sealed drums verified' },
    { code: 'Bin 04', item: 'Sizing Starch & Softeners', category: 'Consumables', tier: 'Low', lotCode: 'LOT-SS04', tagNo: 'T-104', tagTime: '09:05 AM', sheetQty: 540, unitLabel: 'bags', bookValueL: 9.0, note: 'Dry chemical aisle' },
    { code: 'Bin 05', item: 'Packing Cones & Paper Tubes', category: 'Packing Material', tier: 'Low', lotCode: 'LOT-PC05', tagNo: 'T-105', tagTime: '09:15 AM', sheetQty: 4800, unitLabel: 'cones', bookValueL: 5.0, note: 'Packing section' },
    { code: 'Bin 06', item: 'Export Cartons & Straps', category: 'Packing Material', tier: 'Low', lotCode: 'LOT-EC06', tagNo: 'T-106', tagTime: '09:25 AM', sheetQty: 3200, unitLabel: 'boxes', bookValueL: 4.0, note: 'Packing section' },
    { code: 'Bin 07', item: 'Consignment Goods — Sundar Yarns Pvt. Ltd.', category: 'Consignment', tier: 'Consignment', lotCode: 'LOT-SY07', tagNo: 'T-107', tagTime: '09:35 AM', sheetQty: 840, unitLabel: 'units', bookValueL: 0.0, note: 'Third-party consignment stock (₹28.00 L memo only; excluded from Kaveri inventory)' },
    { code: 'Bin 08', item: 'Grey Woven Sheeting Rolls', category: 'Work-in-Progress', tier: 'Low', lotCode: 'LOT-GW08', tagNo: 'T-108', tagTime: '09:40 AM', sheetQty: 510, unitLabel: 'rolls', bookValueL: 7.0, note: 'WIP staging' },
    { code: 'Bin 09', item: 'Finished Export Goods (Combed Fabric)', category: 'Finished Goods', tier: 'Medium', lotCode: 'LOT-31 / LOT-CF40', tagNo: 'T-109', tagTime: '09:45 AM', sheetQty: 1120, unitLabel: 'bales', bookValueL: 70.0, note: 'Includes 800 bales LOT-31 (₹50.00 L) & 320 bales LOT-CF40 @ ₹6,250/bale (₹20.00 L)' },
    { code: 'Bin 10', item: 'Dyed Poplin Fabric Rolls', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-DP10', tagNo: 'T-110', tagTime: '10:05 AM', sheetQty: 430, unitLabel: 'rolls', bookValueL: 6.0, note: 'Domestic apparel bay' },
    { code: 'Bin 11', item: 'Knitted Interlock Lots', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-KI11', tagNo: 'T-111', tagTime: '10:20 AM', sheetQty: 390, unitLabel: 'rolls', bookValueL: 5.0, note: 'Standard finished lots' },
    { code: 'Bin 12', item: 'Loom Spare Parts & Bobbins', category: 'Stores & Spares', tier: 'Low', lotCode: 'LOT-LS12', tagNo: 'T-112', tagTime: '10:35 AM', sheetQty: 1450, unitLabel: 'pcs', bookValueL: 4.0, note: 'Engineering store' },
    { code: 'Bin 13', item: 'Mercerised Cotton Yarn Cones', category: 'Finished Goods', tier: 'Medium', lotCode: 'LOT-MC13', tagNo: 'T-113', tagTime: '10:50 AM', sheetQty: 640, unitLabel: 'cartons', bookValueL: 30.0, note: 'Hall B rack — test count agrees' },
    { code: 'Bin 14', item: 'Raw Cotton (Long-Staple Grade A)', category: 'Raw Material', tier: 'High', lotCode: 'LOT-RC14', tagNo: 'T-114', tagTime: '11:05 AM', sheetQty: 1420, unitLabel: 'units', bookValueL: 185.0, note: 'Sheet entry 1,420 units shows visible correction-fluid smudge over 1,240; 4 physical floor stacks yield 350+350+350+190 = 1,240 units' },
    { code: 'Bin 15', item: 'Bleached Terry & Combed Export Buffer', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-88 / LOT-CF40', tagNo: 'T-115', tagTime: '02:20 PM', sheetQty: 480, unitLabel: 'bales', bookValueL: 25.0, note: 'Afternoon Hall B count: 160 bales LOT-88 (₹5.00 L) + 320 bales LOT-CF40 @ ₹6,250/bale (₹20.00 L)' },
    { code: 'Bin 16', item: 'Organic Unbleached Yarn', category: 'Work-in-Progress', tier: 'Low', lotCode: 'LOT-OU16', tagNo: 'T-116', tagTime: '02:35 PM', sheetQty: 410, unitLabel: 'cartons', bookValueL: 4.0, note: 'Certified organic yarn lots' },
    { code: 'Bin 17', item: 'Lycra Blend Denim Twill', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-LD17', tagNo: 'T-117', tagTime: '02:45 PM', sheetQty: 350, unitLabel: 'rolls', bookValueL: 3.0, note: 'Denim weave rolls' },
    { code: 'Bin 18', item: 'Slub Yarn Export Lots', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-SY18', tagNo: 'T-118', tagTime: '02:55 PM', sheetQty: 290, unitLabel: 'cartons', bookValueL: 3.0, note: 'Specialty slub yarn' },
    { code: 'Bin 19', item: 'Viscose Rayon Staple', category: 'Raw Material', tier: 'Low', lotCode: 'LOT-VR19', tagNo: 'T-119', tagTime: '03:05 PM', sheetQty: 260, unitLabel: 'bales', bookValueL: 3.0, note: 'Viscose raw stock' },
    { code: 'Bin 20', item: 'Ring-Spun Hosiery Yarn', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-RS20', tagNo: 'T-120', tagTime: '03:15 PM', sheetQty: 210, unitLabel: 'cartons', bookValueL: 2.0, note: 'Tiruppur knitwear lots' },
    { code: 'Bin 21', item: 'Warp Beam Assemblies (WIP)', category: 'Work-in-Progress', tier: 'Low', lotCode: 'LOT-WB21', tagNo: 'T-121', tagTime: '03:25 PM', sheetQty: 140, unitLabel: 'beams', bookValueL: 2.0, note: 'Prepared loom beams' },
    { code: 'Bin 22', item: 'Specialty Yarn (Export Grade)', category: 'Finished Goods', tier: 'High', lotCode: 'LOT-SY22', tagNo: 'T-122', tagTime: '03:40 PM', sheetQty: 860, unitLabel: 'sacks', bookValueL: 210.0, note: 'Initially locked cage; unlocked via spare key — 85 sacks soaked by roof leak with ₹35.00 L NRV write-down required' },
    { code: 'Bin 23', item: 'Combed Compact Yarn 60s', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-CC23', tagNo: 'T-123', tagTime: '03:50 PM', sheetQty: 340, unitLabel: 'cartons', bookValueL: 3.0, note: 'Clean finished inventory' },
    { code: 'Bin 24', item: 'Cotton Waste & Comber Noil', category: 'By-Product', tier: 'Low', lotCode: 'LOT-CW24', tagNo: 'T-124', tagTime: '04:00 PM', sheetQty: 220, unitLabel: 'bales', bookValueL: 2.0, note: 'Spinning by-product' },
  ],
};

const BATCH_W2: Sa501Blueprint = {
  index: 1,
  id: 'audit-desk-sa501-ext-w2',
  caseCode: 'INT-501-W2',
  batchLabel: 'Randomised Layout W2',
  whiteoutBin: 'Bin 18',
  whiteoutItem: 'Raw Cotton (Long-Staple Grade A)',
  whiteoutTag: 'T-218',
  whiteoutTime: '11:20 AM',
  whiteoutSheetQty: 1650,
  whiteoutActualQty: 1410,
  whiteoutDiffUnits: 240,
  whiteoutRate: 4500,
  whiteoutOverstatementL: 10.8,
  whiteoutBookL: 175.0,
  damageBin: 'Bin 11',
  damageItem: 'Specialty Yarn (Export Grade Cage)',
  damageTag: 'T-211',
  damageTime: '03:35 PM',
  damageQty: 780,
  damageSacksAffected: 70,
  damageWriteDownL: 31.5,
  damageBookL: 195.0,
  consignBin: 'Bin 04',
  consignQty: 900,
  consignValueL: 30.0,
  moveSourceBin: 'Bin 13',
  moveDestBin: 'Bin 19',
  moveLotCode: 'LOT-MC82',
  moveItemDesc: 'Mercerised Export Yarn Cartons',
  moveQty: 300,
  moveUnitLabel: 'cartons',
  moveRate: 8000,
  moveValueL: 24.0,
  moveSourceTime: '10:10 AM',
  moveTransferWindow: '12:30 PM – 12:55 PM',
  moveDestTime: '03:15 PM',
  moveForkliftRunId: 'FLT-11',
  moveDestNonLotBaseL: 4.0,
  coldChainTotalL: 42.0,
  coldChainUnits: 420,
  coldChainDamagedUnits: 95,
  coldChainDamageL: 9.5,
  inHouseTotalL: 638.0,
  totalInventoryL: 680.0,
  sampledBinsLabel:
    'Bin 18 (High), Bin 11 (High), Bin 13 (Med), Bin 06 (Med), Bin 21 (Med), Bin 04 (Consign), Bin 01/14/19 (Low) + ColdChain',
  sampledCount: 9,
  sampledTotalWithColdChainL: 606.0, // 370 + 152 + 0 + 42 (8+6+28) + 42 ColdChain = 606.00
  sampleCoveragePct: 89.12,
  totalWriteDownL: 75.8, // 10.80 + 31.50 + 9.50 + 24.00
  adjustedInventoryL: 604.2, // 680.00 - 75.80
  bins24: [
    { code: 'Bin 01', item: 'Carded Cotton Bales (Local)', category: 'Raw Material', tier: 'Low', lotCode: 'LOT-RC01', tagNo: 'T-201', tagTime: '08:15 AM', sheetQty: 390, unitLabel: 'bales', bookValueL: 8.0, note: 'Hall A bay — clean tally' },
    { code: 'Bin 02', item: 'Polyester Blending Fibre', category: 'Raw Material', tier: 'Low', lotCode: 'LOT-PB02', tagNo: 'T-202', tagTime: '08:25 AM', sheetQty: 330, unitLabel: 'bales', bookValueL: 7.0, note: 'Hall A bay — clean tally' },
    { code: 'Bin 03', item: 'Dyes & Textile Chemicals', category: 'Consumables', tier: 'Low', lotCode: 'LOT-DC03', tagNo: 'T-203', tagTime: '08:40 AM', sheetQty: 190, unitLabel: 'drums', bookValueL: 6.0, note: 'Sealed chemical drums' },
    { code: 'Bin 04', item: 'Consignment Goods — Sundar Yarns Pvt. Ltd.', category: 'Consignment', tier: 'Consignment', lotCode: 'LOT-SY04', tagNo: 'T-204', tagTime: '08:55 AM', sheetQty: 900, unitLabel: 'units', bookValueL: 0.0, note: 'Third-party consignment stock (₹30.00 L memo only; excluded from Kaveri inventory)' },
    { code: 'Bin 05', item: 'Packing Cones & Paper Tubes', category: 'Packing Material', tier: 'Low', lotCode: 'LOT-PC05', tagNo: 'T-205', tagTime: '09:10 AM', sheetQty: 4600, unitLabel: 'cones', bookValueL: 5.0, note: 'Packing store' },
    { code: 'Bin 06', item: 'Dyed Poplin & Finishing Lots', category: 'Finished Goods', tier: 'Medium', lotCode: 'LOT-DP06', tagNo: 'T-206', tagTime: '09:25 AM', sheetQty: 760, unitLabel: 'rolls', bookValueL: 46.0, note: 'Hall A medium bin — verified' },
    { code: 'Bin 07', item: 'Sizing Starch & Softeners', category: 'Consumables', tier: 'Low', lotCode: 'LOT-SS07', tagNo: 'T-207', tagTime: '09:35 AM', sheetQty: 480, unitLabel: 'bags', bookValueL: 6.0, note: 'Dry chemical aisle' },
    { code: 'Bin 08', item: 'Grey Woven Sheeting Rolls', category: 'Work-in-Progress', tier: 'Low', lotCode: 'LOT-GW08', tagNo: 'T-208', tagTime: '09:45 AM', sheetQty: 440, unitLabel: 'rolls', bookValueL: 6.0, note: 'WIP loom rolls' },
    { code: 'Bin 09', item: 'Export Cartons & Straps', category: 'Packing Material', tier: 'Low', lotCode: 'LOT-EC09', tagNo: 'T-209', tagTime: '09:55 AM', sheetQty: 3900, unitLabel: 'boxes', bookValueL: 7.0, note: 'Export packing room' },
    { code: 'Bin 10', item: 'Knitted Interlock Lots', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-KI10', tagNo: 'T-210', tagTime: '10:00 AM', sheetQty: 360, unitLabel: 'rolls', bookValueL: 5.0, note: 'Clean finished rolls' },
    { code: 'Bin 11', item: 'Specialty Yarn (Export Grade Cage)', category: 'Finished Goods', tier: 'High', lotCode: 'LOT-SY11', tagNo: 'T-211', tagTime: '03:35 PM', sheetQty: 780, unitLabel: 'sacks', bookValueL: 195.0, note: 'Initially locked cage; unlocked via spare key — 70 sacks water-soaked from roof leak with ₹31.50 L NRV write-down required' },
    { code: 'Bin 12', item: 'Loom Spare Parts & Bobbins', category: 'Stores & Spares', tier: 'Low', lotCode: 'LOT-LS12', tagNo: 'T-212', tagTime: '10:05 AM', sheetQty: 1620, unitLabel: 'pcs', bookValueL: 5.0, note: 'Maintenance store' },
    { code: 'Bin 13', item: 'Mercerised Cotton Yarn Cones', category: 'Finished Goods', tier: 'Medium', lotCode: 'LOT-71 / LOT-MC82', tagNo: 'T-213', tagTime: '10:10 AM', sheetQty: 800, unitLabel: 'cartons', bookValueL: 64.0, note: 'Includes 500 cartons LOT-71 (₹40.00 L) & 300 cartons LOT-MC82 @ ₹8,000/carton (₹24.00 L)' },
    { code: 'Bin 14', item: 'Organic Unbleached Yarn', category: 'Work-in-Progress', tier: 'Low', lotCode: 'LOT-OU14', tagNo: 'T-214', tagTime: '10:30 AM', sheetQty: 390, unitLabel: 'cartons', bookValueL: 6.0, note: 'Clean certified organic lot' },
    { code: 'Bin 15', item: 'Bleached Terry Towelling Stock', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-BT15', tagNo: 'T-215', tagTime: '10:45 AM', sheetQty: 320, unitLabel: 'bales', bookValueL: 5.0, note: 'Domestic warehouse row' },
    { code: 'Bin 16', item: 'Lycra Blend Denim Twill', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-LD16', tagNo: 'T-216', tagTime: '10:55 AM', sheetQty: 290, unitLabel: 'rolls', bookValueL: 5.0, note: 'Denim weave rolls' },
    { code: 'Bin 17', item: 'Slub Yarn Export Lots', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-SY17', tagNo: 'T-217', tagTime: '11:05 AM', sheetQty: 250, unitLabel: 'cartons', bookValueL: 4.0, note: 'Specialty slub yarn' },
    { code: 'Bin 18', item: 'Raw Cotton (Long-Staple Grade A)', category: 'Raw Material', tier: 'High', lotCode: 'LOT-RC18', tagNo: 'T-218', tagTime: '11:20 AM', sheetQty: 1650, unitLabel: 'units', bookValueL: 175.0, note: 'Sheet entry 1,650 units shows visible correction-fluid smudge over 1,410; 4 physical stacks yield 420+410+390+190 = 1,410 units' },
    { code: 'Bin 19', item: 'Viscose & Mercerised Overflow Bay', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-92 / LOT-MC82', tagNo: 'T-219', tagTime: '03:15 PM', sheetQty: 460, unitLabel: 'cartons', bookValueL: 28.0, note: 'Afternoon Hall B count: 160 cartons LOT-92 (₹4.00 L) + 300 cartons LOT-MC82 @ ₹8,000/carton (₹24.00 L)' },
    { code: 'Bin 20', item: 'Ring-Spun Hosiery Yarn', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-RS20', tagNo: 'T-220', tagTime: '03:20 PM', sheetQty: 240, unitLabel: 'cartons', bookValueL: 4.0, note: 'Tiruppur knitwear bay' },
    { code: 'Bin 21', item: 'Finished Export Goods (Combed Fabric)', category: 'Finished Goods', tier: 'Medium', lotCode: 'LOT-FE21', tagNo: 'T-221', tagTime: '02:30 PM', sheetQty: 720, unitLabel: 'bales', bookValueL: 42.0, note: 'Hall B medium bin — verified' },
    { code: 'Bin 22', item: 'Warp Beam Assemblies (WIP)', category: 'Work-in-Progress', tier: 'Low', lotCode: 'LOT-WB22', tagNo: 'T-222', tagTime: '02:45 PM', sheetQty: 130, unitLabel: 'beams', bookValueL: 4.0, note: 'Prepared loom beams' },
    { code: 'Bin 23', item: 'Combed Compact Yarn 60s', category: 'Finished Goods', tier: 'Low', lotCode: 'LOT-CC23', tagNo: 'T-223', tagTime: '03:50 PM', sheetQty: 210, unitLabel: 'cartons', bookValueL: 3.0, note: 'Clean finished stock' },
    { code: 'Bin 24', item: 'Cotton Waste & Comber Noil', category: 'By-Product', tier: 'Low', lotCode: 'LOT-CW24', tagNo: 'T-224', tagTime: '04:00 PM', sheetQty: 180, unitLabel: 'bales', bookValueL: 2.0, note: 'Spinning by-product' },
  ],
};

const SHARED_CONCEPT_REFRESHER: ConceptRefresherConfig = {
  title:
    'Inventory Observation & Going Concern Refresher — SA 501, SA 500, Ind AS 2 & SA 570',
  penaltyPoints: 3,
  summary:
    'CA Intermediate Paper 5 framework for planning physical inventory attendance, controlling stock movement during the count, testing third-party and consignment stock, enforcing Ind AS 2 NRV write-downs, and evaluating going concern without reporting errors.',
  keyPoints: [
    'SA 501 Physical Observation & Count Controls: Observe management’s count instructions, inspect inventory condition, perform two-way test counts (sheet-to-floor and floor-to-sheet), and monitor cut-off and internal stock transfers while the count is in progress so items are neither omitted nor counted twice.',
    'Consignment vs. Third-Party Warehouses (SA 501 & Ind AS 2): Goods held on consignment belong to the consignor—count to confirm custody agreements, but exclude their value from entity inventory. Goods owned by the entity and stored at third-party warehouses (e.g., ColdChain Logistics) require direct independent written confirmation or on-site physical inspection regarding quantity and condition.',
    'Valuation at Lower of Cost and NRV (Ind AS 2): Physically damaged or water-soaked stock must be written down to Net Realisable Value immediately—unverified plans to rework goods in the next period cannot defer an existing impairment.',
    'Going Concern Reporting (SA 570): Partner deadline pressure never justifies skipping going-concern evaluation. Where a material uncertainty related to going concern exists and is adequately disclosed, report it under a dedicated section titled "Material Uncertainty Related to Going Concern"—never label or bury it inside an Emphasis of Matter paragraph.',
  ],
  references: [
    'SA 501 — Audit Evidence — Specific Considerations for Selected Items (Inventory)',
    'SA 500 — Audit Evidence (Authenticity & Document Alterations)',
    'Ind AS 2 — Inventories (Cost vs. Net Realisable Value & Ownership/Consignment)',
    'SA 570 — Going Concern (Separate MURGC Section vs. Emphasis of Matter)',
    'SA 450 — Evaluation of Misstatements · SA 705 — Modifications to the Opinion',
  ],
};

const IRRELEVANT_EXHIBITS: [CaseExhibit, CaseExhibit] = [
  {
    id: 'ex-06',
    code: 'EX-06',
    title: 'Forklift Diesel Fuel Coupon & Battery Charging Maintenances Log',
    category: 'Routine Utility Register',
    date: '2026-03-31',
    isKeyEvidence: false,
    summary:
      'March 2026 daily fuel coupon and electric battery water-top-up checklist for Mill Material Handling Equipment.',
    evidenceRationale:
      'Distractor / Irrelevant facility maintenance register. Diesel and charging expenses of ₹0.38 Lakhs agree completely to GL-6140 Factory Fuel Expense with zero inventory valuation or cut-off impact.',
    kind: 'table',
    unitNote: 'Amounts in ₹ Lakhs · Reconciled Equipment Fuel Log',
    columns: [
      { key: 'unit', label: 'Equipment ID', type: 'text' },
      { key: 'period', label: 'Week', type: 'text' },
      { key: 'hours', label: 'Meter Hours', type: 'number', align: 'right' },
      { key: 'costL', label: 'Fuel / Power (₹ L)', type: 'number', align: 'right' },
      { key: 'status', label: 'Voucher Match', type: 'text' },
    ],
    rows: [
      { unit: 'FL-01', period: 'Week 1–4 Mar', hours: 112, costL: 0.14, status: 'Matched to GL-6140' },
      { unit: 'FL-02', period: 'Week 1–4 Mar', hours: 98, costL: 0.12, status: 'Matched to GL-6140' },
      { unit: 'FL-03', period: 'Week 1–4 Mar', hours: 104, costL: 0.12, status: 'Matched to GL-6140' },
      { unit: 'TOTAL MAR', period: 'All Units', hours: 314, costL: 0.38, status: 'Reconciles to GL-6140 ₹0.38 L' },
    ],
    footnote: 'Routine maintenance spend; excludes physical inventory lot movements.',
  },
  {
    id: 'ex-07',
    code: 'EX-07',
    title: 'Warehouse Watchman Gate Roster & Fire Hydrant Pressure Test',
    category: 'Routine Security Log',
    date: '2026-03-31',
    isKeyEvidence: false,
    summary:
      'Monthly security guard shift attendance sheet and weekly sprinkler pump pressure test readings for Main Store Compound.',
    evidenceRationale:
      'Distractor / Irrelevant security compliance sheet. Guard shifts and hydrant pressure readings are routine administrative checks unrelated to stock quantities, obsolescence, or cut-off.',
    kind: 'document',
    issuer: 'Mill Safety & Security Office, Coimbatore',
    referenceNo: 'KSW/SEC/2026/03-HYD',
    sections: [
      {
        heading: 'Security Roster & Hydrant Pressure Summary',
        paragraphs: [
          'Three 8-hour security shifts covered Main Compound Gate and Loading Bay continuously throughout March 2026 with zero reported perimeter breaches or late attendance.',
          'Diesel jockey pump and main fire hydrant line tested at 7.2 kg/cm² on 29 March 2026, certified fit for Q1 FY 2026–27.',
        ],
      },
    ],
    footerNote: 'Filed for internal EHS inspection compliance; zero financial statement impact.',
  },
];

function buildSa501Case(bp: Sa501Blueprint): InterCaseDefinition {
  const exhibits: CaseExhibit[] = [
    {
      id: 'ex-01',
      code: 'EX-01',
      title: `24-Bin Physical Count Observation & Tag Control Schedule (${bp.batchLabel})`,
      category: 'Physical Count Sheet',
      date: '2026-03-31',
      isKeyEvidence: true,
      summary:
        'Full 24-bin floor count summary on 31 March 2026 recording Tag Numbers, exact count timestamps, lot references, sheet quantities, and carrying values totaling ₹638.00 Lakhs.',
      evidenceRationale: `Key Audit Evidence: Captures all 24 bins (₹638.00 L owned + consignment exclusion), ${bp.whiteoutBin}'s correction-fluid overstatement (₹${bp.whiteoutOverstatementL.toFixed(2)} L), ${bp.damageBin}'s roof-leak damage (₹${bp.damageWriteDownL.toFixed(2)} L), ${bp.consignBin}'s Sundar Yarns consignment (₹${bp.consignValueL.toFixed(2)} L excluded), AND the timestamps & lot tag entries (${bp.moveLotCode} counted in ${bp.moveSourceBin} at ${bp.moveSourceTime} and in ${bp.moveDestBin} at ${bp.moveDestTime}).`,
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled 24-Bin In-House Sheet Total: ₹638.00 L (+ ₹42.00 L ColdChain = ₹680.00 L)',
      columns: [
        { key: 'code', label: 'Bin', type: 'text', filterable: true },
        { key: 'tier', label: 'Tier', type: 'text', filterable: true },
        { key: 'tagNo', label: 'Tag & Time', type: 'text' },
        { key: 'lotCode', label: 'Lot Ref', type: 'text' },
        { key: 'qty', label: 'Sheet Qty', type: 'number', align: 'right' },
        { key: 'bookValueL', label: 'Value (₹ L)', type: 'number', align: 'right' },
        { key: 'note', label: 'Floor Observation & Condition Notes', type: 'text' },
      ],
      rows: [
        ...bp.bins24.map((b) => ({
          code: b.code,
          tier: b.tier,
          tagNo: `${b.tagNo} (${b.tagTime})`,
          lotCode: b.lotCode,
          qty: b.sheetQty,
          bookValueL: b.bookValueL,
          note: b.note,
        })),
        {
          code: 'TOTAL',
          tier: 'ALL',
          tagNo: '24 Tags',
          lotCode: 'IN-HOUSE',
          qty: bp.bins24.reduce((s, x) => s + x.sheetQty, 0),
          bookValueL: bp.inHouseTotalL,
          note: `In-House Owned Bins Total: ₹${bp.inHouseTotalL.toFixed(2)} L (+ ₹${bp.coldChainTotalL.toFixed(2)} L ColdChain = ₹${bp.totalInventoryL.toFixed(2)} L Total Book Inventory)`,
        },
      ],
      footnote:
        'Consignment bin carried at ₹0.00 L owned balance on entity stock schedule; tag times logged sequentially by Hall A morning team and Hall B afternoon team.',
    },
    {
      id: 'ex-02',
      code: 'EX-02',
      title: `Count-Day Internal Movement & Forklift Transfer Log (31 Mar 2026)`,
      category: 'Movement During Count',
      date: '2026-03-31',
      isKeyEvidence: true,
      summary:
        'Operational forklift dispatch and RFID aisle-transfer register recorded across Hall A and Hall B on 31 March 2026 from 07:30 AM to 05:00 PM.',
      evidenceRationale: `Key Audit Evidence: Proves run ${bp.moveForkliftRunId} during lunch (${bp.moveTransferWindow}) physically shifted ${bp.moveQty} ${bp.moveUnitLabel} of ${bp.moveLotCode} from ${bp.moveSourceBin} (already tagged at ${bp.moveSourceTime}) directly into ${bp.moveDestBin} before the afternoon count team arrived at ${bp.moveDestTime}.`,
      kind: 'table',
      unitNote: 'Warehouse Bay RFID & Forklift Telemetry Log · 31 March 2026',
      columns: [
        { key: 'runId', label: 'Run ID', type: 'text' },
        { key: 'window', label: 'Time Window', type: 'text' },
        { key: 'lotCode', label: 'Lot Ref', type: 'text' },
        { key: 'route', label: 'From → To Bin', type: 'text' },
        { key: 'qtyLabel', label: 'Quantity Moved', type: 'text' },
        { key: 'remark', label: 'Floor Supervisor Instruction', type: 'text' },
      ],
      rows: [
        {
          runId: 'FLT-01',
          window: '07:15 AM – 07:40 AM',
          lotCode: 'LOT-DC03',
          route: 'Receiving Dock → Hall A Staging',
          qtyLabel: '40 drums (Prior to 08:00 count freeze)',
          remark: 'Pre-count cut-off staging completed before tags issued',
        },
        {
          runId: 'FLT-04',
          window: '07:45 AM – 07:55 AM',
          lotCode: 'LOT-LS12',
          route: 'Maintenance Bay → Scrap Skip',
          qtyLabel: '18 broken bobbins',
          remark: 'Scrapped pre-count; excluded from stock sheets',
        },
        {
          runId: bp.moveForkliftRunId,
          window: bp.moveTransferWindow,
          lotCode: bp.moveLotCode,
          route: `${bp.moveSourceBin} → ${bp.moveDestBin}`,
          qtyLabel: `${bp.moveQty} ${bp.moveUnitLabel}`,
          remark: 'Lunch-break aisle clearance for Hall A floor sweeping; pallet tags removed during forklift transit',
        },
        {
          runId: 'FLT-14',
          window: '04:30 PM – 04:55 PM',
          lotCode: 'LOT-CW24',
          route: 'Spinning Floor → Baling Yard',
          qtyLabel: '15 bales post-4PM shift',
          remark: 'Held outside count boundary until 01 April opening stock',
        },
      ],
      footnote:
        'Forklift telemetry clock synchronised with Storekeeper RFID bay terminals.',
    },
    {
      id: 'ex-03',
      code: 'EX-03',
      title: `ERP Perpetual Inventory Reconciliation & Year-End Adjustments (${bp.batchLabel})`,
      category: 'Perpetual vs. Physical',
      date: '2026-03-31',
      isKeyEvidence: true,
      summary:
        'Comparison of ERP Perpetual Stock Ledger balances before physical count against Storekeeper Ramesh’s final 31 March count adjustments posted to ₹680.00 Lakhs.',
      evidenceRationale: `Key Audit Evidence: Exposes that ERP carried only 1 batch of ${bp.moveLotCode} (₹${bp.moveValueL.toFixed(2)} L in ${bp.moveSourceBin}), and Storekeeper posted a +₹${bp.moveValueL.toFixed(2)} L manual surplus adjustment in ${bp.moveDestBin} so ERP matched the inflated count sheet.`,
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · ERP Stock Ledger vs. Adjusted Physical Count',
      columns: [
        { key: 'bin', label: 'Bin / Warehouse', type: 'text' },
        { key: 'lotRef', label: 'Lot Detail', type: 'text' },
        { key: 'erpPreCountL', label: 'ERP Pre-Count (₹ L)', type: 'number', align: 'right' },
        { key: 'sheetPostedL', label: 'Final Sheet (₹ L)', type: 'number', align: 'right' },
        { key: 'adjL', label: 'Storekeeper Adj (₹ L)', type: 'number', align: 'right' },
        { key: 'adjNote', label: 'ERP Posting Narration', type: 'text' },
      ],
      rows: [
        {
          bin: bp.whiteoutBin,
          lotRef: `${bp.whiteoutItem} (${bp.whiteoutActualQty} vs ${bp.whiteoutSheetQty} units)`,
          erpPreCountL: Number((bp.whiteoutBookL - bp.whiteoutOverstatementL).toFixed(2)),
          sheetPostedL: bp.whiteoutBookL,
          adjL: bp.whiteoutOverstatementL,
          adjNote: 'Manual upward count adjustment on whiteout-corrected tally sheet',
        },
        {
          bin: bp.damageBin,
          lotRef: `${bp.damageItem} (${bp.damageSacksAffected} sacks water-damaged)`,
          erpPreCountL: bp.damageBookL,
          sheetPostedL: bp.damageBookL,
          adjL: 0.0,
          adjNote: 'Carried at full cost; no NRV write-down booked',
        },
        {
          bin: bp.moveSourceBin,
          lotRef: `${bp.moveLotCode} + base stock`,
          erpPreCountL: bp.bins24.find((x) => x.code === bp.moveSourceBin)!.bookValueL,
          sheetPostedL: bp.bins24.find((x) => x.code === bp.moveSourceBin)!.bookValueL,
          adjL: 0.0,
          adjNote: `${bp.moveLotCode} ₹${bp.moveValueL.toFixed(2)} L already carried inside ${bp.moveSourceBin} perpetual balance`,
        },
        {
          bin: bp.moveDestBin,
          lotRef: `${bp.moveLotCode} + base stock (${bp.moveDestNonLotBaseL.toFixed(2)} L)`,
          erpPreCountL: bp.moveDestNonLotBaseL,
          sheetPostedL: bp.bins24.find((x) => x.code === bp.moveDestBin)!.bookValueL,
          adjL: bp.moveValueL,
          adjNote: `Unexplained +₹${bp.moveValueL.toFixed(2)} L physical count gain booked in ${bp.moveDestBin} at 04:45 PM`,
        },
        {
          bin: bp.consignBin,
          lotRef: `Sundar Yarns Consignment (${bp.consignQty} units)`,
          erpPreCountL: 0.0,
          sheetPostedL: 0.0,
          adjL: 0.0,
          adjNote: `Memo custody stock ₹${bp.consignValueL.toFixed(2)} L held outside owned GL; Clause 2.1 confirms legal title remains with Sundar Yarns Pvt. Ltd. (Sri Balaji Traders subsidiary)`,
        },
        {
          bin: 'ALL OTHER BINS',
          lotRef: 'Remaining 19 In-House Bins',
          erpPreCountL: Number(
            (
              bp.inHouseTotalL -
              bp.whiteoutBookL -
              bp.damageBookL -
              bp.bins24.find((x) => x.code === bp.moveSourceBin)!.bookValueL -
              bp.bins24.find((x) => x.code === bp.moveDestBin)!.bookValueL
            ).toFixed(2)
          ),
          sheetPostedL: Number(
            (
              bp.inHouseTotalL -
              bp.whiteoutBookL -
              bp.damageBookL -
              bp.bins24.find((x) => x.code === bp.moveSourceBin)!.bookValueL -
              bp.bins24.find((x) => x.code === bp.moveDestBin)!.bookValueL
            ).toFixed(2)
          ),
          adjL: 0.0,
          adjNote: 'ERP perpetual stock matches physical count tags 100%',
        },
        {
          bin: 'ColdChain Logistics',
          lotRef: `Third-Party Cold Storage (${bp.coldChainUnits} units finished yarn)`,
          erpPreCountL: bp.coldChainTotalL,
          sheetPostedL: bp.coldChainTotalL,
          adjL: 0.0,
          adjNote: 'Stored at outside facility; no inspection or write-down recorded by Kaveri',
        },
      ],
      footnote:
        'Total Final Posted Inventory across all rows = ₹680.00 Lakhs (₹638.00 L in-house + ₹42.00 L ColdChain).',
    },
    {
      id: 'ex-04',
      code: 'EX-04',
      title: `ColdChain Logistics Confirmation, Consignment Deed & Going Concern Extract (${bp.batchLabel})`,
      category: 'Third-Party & Disclosures',
      date: '2026-04-04',
      isKeyEvidence: true,
      summary:
        'Direct SA 501 third-party warehouse reply from ColdChain Logistics, Sundar Yarns Consignment Agreement Clause 2.1, and CFO/Partner correspondence on Bin access & Going Concern.',
      evidenceRationale: `Key Audit Evidence: Establishes ColdChain's ${bp.coldChainDamagedUnits} damaged units (₹${bp.coldChainDamageL.toFixed(2)} L write-down), Sundar Yarns consignment title exclusion (₹${bp.consignValueL.toFixed(2)} L) + RPT link to Sri Balaji Traders, and Partner Ravi's improper instruction to skip going concern procedures.`,
      kind: 'document',
      issuer: 'ColdChain Logistics / Legal Contracts / Engagement Correspondence',
      referenceNo: `KSW-SA501-${bp.caseCode}`,
      sections: [
        {
          heading: '1. Direct Third-Party Confirmation — ColdChain Logistics',
          paragraphs: [
            `ColdChain Operations Manager confirms custody of ${bp.coldChainUnits} units of Kaveri Spinning finished yarn stored under Warehouse Receipt #CC-904 (total cost ₹${bp.coldChainTotalL.toFixed(2)} Lakhs @ ₹10,000/unit).`,
            `Condition Disclosure: ${bp.coldChainDamagedUnits} units suffered moisture & chiller-coil condensation damage during February cooling failure and cannot realise cost. Required NRV write-down = ${bp.coldChainDamagedUnits} × ₹10,000 = ₹${bp.coldChainDamageL.toFixed(2)} Lakhs (unrecorded by CFO Ananya Rao).`,
          ],
        },
        {
          heading: '2. Sundar Yarns Pvt. Ltd. Consignment Clause 2.1 & Cage Damage Note',
          paragraphs: [
            `Consignment Agreement Clause 2.1 (${bp.consignBin}): "Goods totaling ${bp.consignQty} units (memo value ₹${bp.consignValueL.toFixed(2)} Lakhs) held in ${bp.consignBin} on behalf of Sundar Yarns Pvt. Ltd. remain the legal property of Sundar Yarns until sold to end buyers; Kaveri earns 5% commission." Note also MCA link: Sundar Yarns is a subsidiary of Sri Balaji Traders.`,
            `Roof-Leak Inspection (${bp.damageBin}): Unlocked via Assistant Storekeeper spare key; ${bp.damageSacksAffected} export sacks visibly water-stained with zero firm salvage buyer quotes—requiring immediate ₹${bp.damageWriteDownL.toFixed(2)} Lakhs Ind AS 2 write-down despite MD Anil Khanna’s deferral request.`,
          ],
        },
        {
          heading: '3. Urgent Partner Note (Engagement Partner Ravi Sharma) on Going Concern & Borrowing Covenant',
          paragraphs: [
            'Partner Email Extract: "We are behind schedule for the April 20 Board meeting. Skip going-concern procedures this year—debt-equity ratio is 2.3 within the 2.5 covenant. Move past inventory quickly." (Draft Note 19 flags tight cash-flow refinancing and maturing term facilities requiring full SA 570 evaluation.)',
          ],
        },
      ],
      footerNote:
        'Auditor must reject skipping SA 570 procedures and never classify a Material Uncertainty Related to Going Concern as an Emphasis of Matter.',
    },
    {
      id: 'ex-05',
      code: 'EX-05',
      title: `Randomised 24-Bin Stratification & Physical Observation Sample (${bp.batchLabel})`,
      category: 'Risk-Based Sample Control',
      date: '2026-03-31',
      isKeyEvidence: true,
      summary:
        'Stratified inventory risk plan breaking down the ₹680.00 Lakhs Balance Sheet inventory across High, Medium, Low, Consignment, and Third-Party tiers.',
      evidenceRationale: `Key Audit Evidence: Reconciles the entire ₹680.00 Lakhs inventory pool and sets the risk-based sample of ${bp.sampledCount} bins + ColdChain totaling ₹${bp.sampledTotalWithColdChainL.toFixed(2)} Lakhs (${bp.sampleCoveragePct.toFixed(2)}% monetary coverage).`,
      kind: 'table',
      unitNote: 'Amounts in ₹ Lakhs · Reconciled to ₹680.00 L Balance Sheet Inventory',
      columns: [
        { key: 'stratum', label: 'Inventory Stratum', type: 'text' },
        { key: 'totalBins', label: 'Total Bins', type: 'number', align: 'right' },
        { key: 'popL', label: 'Book Value (₹ L)', type: 'number', align: 'right' },
        { key: 'sampledBins', label: 'Sampled', type: 'number', align: 'right' },
        { key: 'sampledL', label: 'Sampled (₹ L)', type: 'number', align: 'right' },
      ],
      rows: [
        {
          stratum: `High Tier (> ₹1 Cr): ${bp.whiteoutBin}, ${bp.damageBin}`,
          totalBins: 2,
          popL: bp.whiteoutBookL + bp.damageBookL,
          sampledBins: 2,
          sampledL: bp.whiteoutBookL + bp.damageBookL,
        },
        {
          stratum: 'Medium Tier (₹30–75 L): 3 Key Finished/Consumable Bins',
          totalBins: 3,
          popL: bp.bins24
            .filter((b) => b.tier === 'Medium')
            .reduce((s, b) => s + b.bookValueL, 0),
          sampledBins: 3,
          sampledL: bp.bins24
            .filter((b) => b.tier === 'Medium')
            .reduce((s, b) => s + b.bookValueL, 0),
        },
        {
          stratum: `Consignment (${bp.consignBin} — Sundar Yarns Custody Only)`,
          totalBins: 1,
          popL: 0.0,
          sampledBins: 1,
          sampledL: 0.0,
        },
        {
          stratum: 'Low Tier (< ₹30 L): Selected 3 Bins Sampled (Randomised Mix)',
          totalBins: 3,
          popL: Number(
            (
              bp.sampledTotalWithColdChainL -
              bp.coldChainTotalL -
              (bp.whiteoutBookL + bp.damageBookL) -
              bp.bins24
                .filter((b) => b.tier === 'Medium')
                .reduce((s, b) => s + b.bookValueL, 0)
            ).toFixed(2)
          ),
          sampledBins: 3,
          sampledL: Number(
            (
              bp.sampledTotalWithColdChainL -
              bp.coldChainTotalL -
              (bp.whiteoutBookL + bp.damageBookL) -
              bp.bins24
                .filter((b) => b.tier === 'Medium')
                .reduce((s, b) => s + b.bookValueL, 0)
            ).toFixed(2)
          ),
        },
        {
          stratum: 'Low Tier (< ₹30 L): Unsampled Balance (15 Bins)',
          totalBins: 15,
          popL: Number(
            (
              bp.inHouseTotalL -
              (bp.sampledTotalWithColdChainL - bp.coldChainTotalL)
            ).toFixed(2)
          ),
          sampledBins: 0,
          sampledL: 0.0,
        },
        {
          stratum: 'Third-Party Cold Storage — ColdChain Logistics (Direct SA 501 Confirmation)',
          totalBins: 1,
          popL: bp.coldChainTotalL,
          sampledBins: 1,
          sampledL: bp.coldChainTotalL,
        },
        {
          stratum: 'TOTAL INVENTORY UNIVERSE',
          totalBins: 25,
          popL: bp.totalInventoryL,
          sampledBins: 10,
          sampledL: bp.sampledTotalWithColdChainL,
        },
      ],
      footnote: `Risk-based sample selects ${bp.sampledBinsLabel}, achieving ${bp.sampleCoveragePct.toFixed(2)}% coverage of ₹${bp.totalInventoryL.toFixed(2)} Lakhs.`,
    },
    ...IRRELEVANT_EXHIBITS,
  ];

  return {
    id: bp.id,
    clientId: 'sa501-warehouse',
    mode: 'inter',
    caseCode: bp.caseCode,
    title: `SA 501 — Inventory Observation & Count Controls: Kaveri Spinning (${bp.batchLabel})`,
    subtitle:
      'Randomised 24-Bin Selection, Count-Day Forklift Movement Log, ERP Variance Trace, Third-Party ColdChain & Going Concern',
    auditType: 'CA Intermediate · Physical Inventory Observation & Valuation (SA 501 / Ind AS 2 / SA 570)',
    stageTimePlanMinutes: {
      briefing: 3,
      'exhibit-room': 8,
      'risk-materiality': 4,
      testing: 12,
      confrontation: 3,
      'written-report': 8,
      debrief: 4,
    },
    interSupport: {
      conceptRefresher: SHARED_CONCEPT_REFRESHER,
      hintLevelPenalties: [1, 1, 2],
      stageHints: {
        'exhibit-room': {
          level1:
            'Review EX-01 through EX-05 together across both morning and afternoon count halls.',
          level2:
            'Compare lot numbers and tag timestamps in EX-01 against the forklift activity schedule in EX-02 and pre-count ERP ledger figures in EX-03.',
          level3:
            'Flag EX-01 through EX-05 as material evidence; EX-06 (Diesel Fuel Log) and EX-07 (Security/Hydrant Roster) are routine clean distractors.',
        },
        'risk-materiality': {
          level1:
            'Check EX-05 to sum the High, Medium, Consignment, selected Low, and ColdChain sample lines.',
          level2:
            'Divide your selected sample value (including ColdChain ₹42.00 L) by ₹680.00 Lakhs total inventory.',
          level3: `Selected sample pool equals ₹${bp.sampledTotalWithColdChainL.toFixed(2)} L, representing (${bp.sampledTotalWithColdChainL.toFixed(2)} / 680.00) × 100 = ${bp.sampleCoveragePct.toFixed(2)}% coverage.`,
        },
        testing: {
          level1:
            'Trace every count discrepancy, physical condition note, and lot adjustment across EX-01, EX-02, EX-03, and EX-04.',
          level2:
            'Include unit quantity variances from altered sheets, physical water damage in both in-house cages and third-party warehouses, and any ERP surplus posting that lacks underlying unique lots.',
          level3:
            'Verify whether consignment stock is already excluded from ₹680.00 L, then subtract total inventory overstatements from ₹680.00 Lakhs.',
        },
        confrontation: {
          level1:
            'Reject MD deferral requests on water damage, exclude consignment goods from entity inventory, and refuse Partner Ravi’s shortcut on going concern.',
          level2:
            'Under Ind AS 2, NRV write-downs apply immediately; under SA 570, any adequate disclosure of going concern uncertainty sits in a separate Material Uncertainty Related to Going Concern section.',
          level3:
            'Combine all four inventory issues, uphold consignment exclusion, and document full SA 570 procedures despite the 2.3 debt-equity ratio.',
        },
        'written-report': {
          level1:
            'Draft a clear Physical Inventory Count Observation Memo structured by assertion (Existence, Rights & Obligations, Valuation, Cut-Off/Count Control, Going Concern).',
          level2: `Quantify all write-downs/adjustments totaling ₹${bp.totalWriteDownL.toFixed(2)} L (Adjusted Stock = ₹${bp.adjustedInventoryL.toFixed(2)} L) and cite exact bins, lot codes, and exhibits EX-01..EX-05.`,
          level3:
            'Explicitly address why partner pressure cannot skip SA 570 and note the separate MURGC section rule (never Emphasis of Matter).',
        },
      },
    },
    briefing: {
      clientName: 'Kaveri Spinning & Weaves Ltd.',
      entityProfile: `31 March 2026 Physical Stock Count · Total Inventory ₹680.00 Lakhs (24 Bins + ColdChain) · ${bp.batchLabel}`,
      roleTitle: 'Audit Senior — Physical Inventory Observation & Valuation Lead',
      reportingPeriod: 'Count Date: 31 March 2026 (08:00 AM – 04:00 PM) · Reporting Period FY 2025–26',
      applicableStandards: [
        'SA 501 — Audit Evidence (Physical Inventory & Third-Party Storage)',
        'SA 500 — Audit Evidence · SA 450 — Evaluation of Misstatements',
        'Ind AS 2 — Inventories (Cost vs. NRV & Consignment Title)',
        'SA 570 — Going Concern (Separate MURGC Section) · SA 705 — Modifications',
      ],
      background: [
        'Kaveri Spinning & Weaves Ltd. carries ₹680.00 Lakhs (₹6.80 Crore) of year-end inventories across 24 main warehouse bins (₹638.00 L) and ColdChain Logistics’ third-party cold storage (₹42.00 L), alongside consigned stock held for Sundar Yarns Pvt. Ltd.',
        'Following yesterday’s initial count walkthrough, you now have the full 24-bin observation sheet with tag timestamps, the count-day forklift bay register, the ERP perpetual ledger comparison, ColdChain confirmation, and randomisation layout for this audit run.',
        'Inspect all 7 documents, verify count controls across Hall A and Hall B, compute required write-downs, resist partner pressure on going concern, and submit your Count Observation Memo.',
      ],
      objectives: [
        'Examine EX-01..EX-07, flagging material inventory & control schedules while screening out clean utility/security distractors.',
        'Reconcile stratified inventory sample coverage across EX-05 and verify consignment ownership rules under Ind AS 2.',
        'Cross-verify count tags, timestamps, forklift telemetry logs, ERP adjustments, and third-party storage replies.',
        'Quantify total inventory overstatements and draft a complete Physical Inventory Count Observation Memo.',
      ],
      financialSnapshot: [
        {
          label: 'Total Book Inventory',
          value: '₹680.00 L',
          sublabel: '₹638L in-house + ₹42L ColdChain',
        },
        {
          label: 'Selected Observation Pool',
          value: `₹${bp.sampledTotalWithColdChainL.toFixed(2)} L`,
          sublabel: `${bp.sampledCount} bins + ColdChain (${bp.sampleCoveragePct.toFixed(2)}%)`,
        },
        {
          label: 'Consignment Custody Stock',
          value: `₹${bp.consignValueL.toFixed(2)} L`,
          sublabel: `${bp.consignBin} · Sundar Yarns (Excluded)`,
        },
        {
          label: 'Warehouse Layout Run',
          value: bp.batchLabel,
          sublabel: 'Randomised bin positions & values',
        },
      ],
      partnerMemo:
        'EQCR Note (Engagement Partner Meera Deshmukh): Ensure physical counts reconcile cleanly against ERP perpetual quantities, verify physical condition across locked cages and outside storage, and confirm floor movement controls remained intact throughout count hours.',
    },
    exhibits,
    calculations: [
      {
        id: 'calc-1',
        stage: 'risk-materiality',
        title: `Selected Observation Pool Value (${bp.batchLabel})`,
        prompt:
          'From EX-05, calculate the total monetary value (in ₹ Lakhs) of all sampled inventory pools (2 High + 3 Medium + Consignment + 3 selected Low bins + ColdChain third-party storage).',
        formatHint: 'Enter value in ₹ Lakhs (e.g., 619.00)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.sampledTotalWithColdChainL,
        tolerance: 0.5,
        weight: 1,
        referenceExhibitIds: ['ex-05'],
        solutionSteps: `High tier (₹${(bp.whiteoutBookL + bp.damageBookL).toFixed(2)} L) + Medium tier + Consignment (₹0.00 L owned) + 3 sampled Low bins + ColdChain (₹42.00 L) = ₹${bp.sampledTotalWithColdChainL.toFixed(2)} Lakhs.`,
        hints: {
          level1: 'Sum the "Sampled (₹ L)" column for all selected rows in EX-05.',
          level2: 'Remember Consignment owned value is ₹0.00 L and ColdChain adds ₹42.00 L.',
          level3: `Sum of Sampled rows in EX-05 TOTAL line = ₹${bp.sampledTotalWithColdChainL.toFixed(2)} Lakhs.`,
        },
      },
      {
        id: 'calc-2',
        stage: 'risk-materiality',
        title: 'Selected Inventory Sample Coverage (%)',
        prompt:
          'Express your total selected inventory sample pool from EX-05 as a percentage (%) of Total Inventory (₹680.00 Lakhs), rounded to 2 decimal places.',
        formatHint: 'Enter percentage without % sign (e.g., 91.03)',
        unitLabel: '%',
        suffix: '%',
        expectedValue: bp.sampleCoveragePct,
        tolerance: 0.1,
        weight: 1,
        referenceExhibitIds: ['ex-05'],
        solutionSteps: `(${bp.sampledTotalWithColdChainL.toFixed(2)} / 680.00) × 100 = ${bp.sampleCoveragePct.toFixed(2)}%.`,
        hints: {
          level1: 'Divide total sampled ₹ Lakhs by ₹680.00 Lakhs Balance Sheet inventory.',
          level2: 'Multiply the ratio by 100 and round to 2 decimal places.',
          level3: `(${bp.sampledTotalWithColdChainL.toFixed(2)} / 680) × 100 = ${bp.sampleCoveragePct.toFixed(2)}%.`,
        },
      },
      {
        id: 'calc-3',
        stage: 'testing',
        title: 'Total Inventory Overstatement & NRV Write-Down Required (₹ Lakhs)',
        prompt:
          'Sum all confirmed inventory quantity misstatements, physical/third-party damage write-downs, and count-control overstatements discovered across EX-01, EX-02, EX-03, and EX-04 (in ₹ Lakhs). Note consignment stock is already carried at ₹0.00 L in EX-01/EX-03.',
        formatHint: 'Enter total adjustment in ₹ Lakhs (2 decimal places)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.totalWriteDownL,
        tolerance: 0.25,
        weight: 1.5,
        referenceExhibitIds: ['ex-01', 'ex-02', 'ex-03', 'ex-04'],
        solutionSteps: `${bp.whiteoutBin} sheet alteration (${bp.whiteoutDiffUnits} units × ₹${bp.whiteoutRate} = ₹${bp.whiteoutOverstatementL.toFixed(2)} L) + ${bp.damageBin} water damage (₹${bp.damageWriteDownL.toFixed(2)} L) + ColdChain damage (${bp.coldChainDamagedUnits} units = ₹${bp.coldChainDamageL.toFixed(2)} L) + Duplicate count of ${bp.moveLotCode} across ${bp.moveSourceBin} & ${bp.moveDestBin} (${bp.moveQty} ${bp.moveUnitLabel} × ₹${bp.moveRate} = ₹${bp.moveValueL.toFixed(2)} L) = ₹${bp.totalWriteDownL.toFixed(2)} Lakhs.`,
        hints: {
          level1:
            'Inspect sheet-to-floor test count differences, damaged stock in locked cages/ColdChain, and cross-check EX-01 lot tags against EX-02 & EX-03.',
          level2:
            'Add: altered count sheet variance + in-house water damage + third-party damaged goods + any count surplus resulting from duplicated lots.',
          level3: `Include ₹${bp.whiteoutOverstatementL.toFixed(2)} L + ₹${bp.damageWriteDownL.toFixed(2)} L + ₹${bp.coldChainDamageL.toFixed(2)} L plus the unverified surplus adjustment traced across EX-01, EX-02, and EX-03.`,
        },
      },
      {
        id: 'calc-4',
        stage: 'testing',
        title: 'Adjusted Closing Inventory Carrying Value (₹ Lakhs)',
        prompt:
          'Deduct your total confirmed Inventory overstatement & write-down from Book Inventory (₹680.00 Lakhs) to establish the adjusted FY 2025–26 closing inventory balance.',
        formatHint: 'Enter adjusted inventory in ₹ Lakhs (e.g., 608.40)',
        unitLabel: '₹ Lakhs',
        expectedValue: bp.adjustedInventoryL,
        tolerance: 0.25,
        weight: 1,
        referenceExhibitIds: ['ex-03', 'ex-05'],
        solutionSteps: `₹680.00 L − ₹${bp.totalWriteDownL.toFixed(2)} L = ₹${bp.adjustedInventoryL.toFixed(2)} Lakhs.`,
        hints: {
          level1: 'Subtract total confirmed inventory adjustments from ₹680.00 Lakhs.',
          level2: 'Verify that consignment stock remains excluded at ₹0.00 L.',
          level3: `680.00 − ${bp.totalWriteDownL.toFixed(2)} = ${bp.adjustedInventoryL.toFixed(2)} Lakhs.`,
        },
      },
    ],
    testingWorkbook: {
      samplePrompt:
        'Select each inventory observation item below to view underlying physical tally, forklift telemetry, ERP reconciliation, and third-party reply evidence, then record your structured findings.',
      minSamplesRecommended: 5,
      sampleItems: [
        {
          id: 'smp-whiteout',
          referenceCode: bp.whiteoutBin,
          area: 'Sheet Alteration & Test Count',
          description: `${bp.whiteoutItem} (${bp.whiteoutTag}) — Book ₹${bp.whiteoutBookL.toFixed(2)} L`,
          recordedAmountLabel: `${bp.whiteoutSheetQty} Sheet vs ${bp.whiteoutActualQty} Actual`,
          vouchingResult: `EX-01 shows correction fluid over ${bp.whiteoutActualQty} overwriting to ${bp.whiteoutSheetQty} units. Independent floor stack count confirmed ${bp.whiteoutActualQty} actual units (variance = ${bp.whiteoutDiffUnits} units × ₹${bp.whiteoutRate} = ₹${bp.whiteoutOverstatementL.toFixed(2)} L). EX-03 shows manual upward adjustment of +₹${bp.whiteoutOverstatementL.toFixed(2)} L.`,
          linkedExhibitId: 'ex-01',
          hasException: true,
        },
        {
          id: 'smp-damage',
          referenceCode: bp.damageBin,
          area: 'Physical Condition & Access Control',
          description: `${bp.damageItem} (${bp.damageTag}) — Locked cage accessed via spare key`,
          recordedAmountLabel: `₹${bp.damageBookL.toFixed(2)} L Cost (${bp.damageSacksAffected} Sacks Wet)`,
          vouchingResult: `EX-01 & EX-04 verify ${bp.damageSacksAffected} sacks soaked from roof leak. EX-03 carries full cost with ₹0.00 NRV write-down; management produced zero firm buyer quotes against MD’s claim to defer ₹${bp.damageWriteDownL.toFixed(2)} L impairment.`,
          linkedExhibitId: 'ex-04',
          hasException: true,
        },
        {
          id: 'smp-lot-trace',
          referenceCode: `${bp.moveSourceBin} / ${bp.moveDestBin}`,
          area: 'Tag Sequence & ERP Ledger Check',
          description: `Floor Lot ${bp.moveLotCode} (${bp.moveItemDesc}) across Hall A & Hall B`,
          recordedAmountLabel: `${bp.moveQty} ${bp.moveUnitLabel} (${bp.moveValueL.toFixed(2)} L per bay)`,
          vouchingResult: `EX-01 records ${bp.moveQty} ${bp.moveUnitLabel} of ${bp.moveLotCode} tagged at ${bp.moveSourceBin} at ${bp.moveSourceTime} AND ${bp.moveQty} ${bp.moveUnitLabel} of ${bp.moveLotCode} tagged at ${bp.moveDestBin} at ${bp.moveDestTime}. EX-02 logs Run ${bp.moveForkliftRunId} (${bp.moveTransferWindow}) transporting ${bp.moveQty} ${bp.moveUnitLabel} of ${bp.moveLotCode} from ${bp.moveSourceBin} to ${bp.moveDestBin}. EX-03 shows pre-count ERP held only 1 batch in ${bp.moveSourceBin} and posted a +₹${bp.moveValueL.toFixed(2)} L surplus gain in ${bp.moveDestBin}.`,
          linkedExhibitId: 'ex-02',
          hasException: true,
        },
        {
          id: 'smp-consign',
          referenceCode: bp.consignBin,
          area: 'Consignment Rights & Ownership',
          description: `Sundar Yarns Pvt. Ltd. Custody Goods (${bp.consignQty} units)`,
          recordedAmountLabel: `₹0.00 L Owned (₹${bp.consignValueL.toFixed(2)} L Memo)`,
          vouchingResult: `EX-01 confirms physical count of ${bp.consignQty} units agrees to custody sheet. EX-03 & EX-04 Clause 2.1 prove legal title remains with Sundar Yarns (subsidiary of Sri Balaji Traders), requiring strict exclusion of ₹${bp.consignValueL.toFixed(2)} L from Kaveri’s stock plus SA 550 RPT disclosure check.`,
          linkedExhibitId: 'ex-04',
          hasException: false,
        },
        {
          id: 'smp-coldchain',
          referenceCode: 'ColdChain',
          area: 'Third-Party Warehouse Storage',
          description: `ColdChain Logistics — ${bp.coldChainUnits} finished yarn units (WR #CC-904)`,
          recordedAmountLabel: `₹${bp.coldChainTotalL.toFixed(2)} L Book (${bp.coldChainDamagedUnits} Damaged)`,
          vouchingResult: `Direct written reply in EX-04 verifies ${bp.coldChainUnits} units held at ₹10,000/unit (₹${bp.coldChainTotalL.toFixed(2)} L) AND discloses ${bp.coldChainDamagedUnits} cooling-damaged units requiring ₹${bp.coldChainDamageL.toFixed(2)} L write-down.`,
          linkedExhibitId: 'ex-04',
          hasException: true,
        },
        {
          id: 'smp-clean-med',
          referenceCode: 'Clean Medium Check',
          area: 'Floor-to-Sheet Routine Count',
          description: `Verified clean Medium-tier bins in EX-01 & EX-03`,
          recordedAmountLabel: '100% Tag & ERP Match',
          vouchingResult:
            'Two-way test counts agreed cleanly between floor pallets, pre-numbered tags, and ERP perpetual balances with undamaged packaging and zero forklift overlap.',
          linkedExhibitId: 'ex-01',
          hasException: false,
        },
      ],
      findingSlots: [
        {
          id: 'find-1',
          title: 'Count Finding 1 — Tally Sheet Alteration & Physical Damage',
          prompt: `Summarise Condition, Criteria, and Effect for ${bp.whiteoutBin}, ${bp.damageBin}, and ColdChain Logistics.`,
          conditionPlaceholder:
            'Quantify test-count variance, soaked sacks, and third-party chiller damage...',
          criteriaPlaceholder:
            'Cite SA 501 physical count/third-party confirmation and Ind AS 2 NRV rules...',
          effectPlaceholder:
            'State exact ₹ Lakhs inventory write-downs and profit reduction...',
          modelCondition: `${bp.whiteoutBin} showed correction-fluid tampering over ${bp.whiteoutActualQty}→${bp.whiteoutSheetQty} units (shortage ${bp.whiteoutDiffUnits} units = ₹${bp.whiteoutOverstatementL.toFixed(2)} L); ${bp.damageBin} revealed ${bp.damageSacksAffected} water-damaged sacks carried at cost (₹${bp.damageWriteDownL.toFixed(2)} L loss); ColdChain confirmation disclosed ${bp.coldChainDamagedUnits} cooling-damaged units (₹${bp.coldChainDamageL.toFixed(2)} L loss).`,
          modelCriteria:
            'Under SA 501, physical condition and third-party storage require direct verification; under Ind AS 2, damaged goods must be written down to NRV immediately without speculative deferral.',
          modelEffect: `Inventory overstated and understated write-downs across these three items total ₹${(bp.whiteoutOverstatementL + bp.damageWriteDownL + bp.coldChainDamageL).toFixed(2)} Lakhs.`,
        },
        {
          id: 'find-2',
          title: 'Count Finding 2 — Cross-Document Verification of Count Tags, Telemetry & ERP Ledger',
          prompt: `Record the Condition, Criteria, and Effect of reconciling EX-01 timestamps with EX-02 movement logs and EX-03 ERP adjustments.`,
          conditionPlaceholder:
            'Detail lot references, count timestamps, lunch-window movement, and ERP gain entry...',
          criteriaPlaceholder:
            'Cite SA 501 principles on controlling inventory movement during physical counts & SA 450...',
          effectPlaceholder:
            'Quantify exact adjustment required to closing inventory and Cost of Goods Sold...',
          modelCondition: `EX-01 shows ${bp.moveQty} ${bp.moveUnitLabel} of ${bp.moveLotCode} counted in ${bp.moveSourceBin} at ${bp.moveSourceTime} and counted again in ${bp.moveDestBin} at ${bp.moveDestTime}. EX-02 (${bp.moveForkliftRunId}, ${bp.moveTransferWindow}) proves the exact batch shifted from ${bp.moveSourceBin} to ${bp.moveDestBin} during lunch, generating a bogus +₹${bp.moveValueL.toFixed(2)} L surplus gain in EX-03.`,
          modelCriteria:
            'Under SA 501, the auditor must evaluate management’s procedures for controlling stock movement during physical counting so goods are never double-counted across bins.',
          modelEffect: `Reverse the duplicated count adjustment of ₹${bp.moveValueL.toFixed(2)} Lakhs, bringing total inventory overstatement to ₹${bp.totalWriteDownL.toFixed(2)} Lakhs (Adjusted Inventory = ₹${bp.adjustedInventoryL.toFixed(2)} L).`,
        },
        {
          id: 'find-3',
          title: 'Count Finding 3 — Consignment Exclusion, RPT Link & SA 570 Going Concern',
          prompt: `Document Condition, Criteria, and Effect for ${bp.consignBin} consignment exclusion and Partner Ravi's going concern shortcut memo.`,
          conditionPlaceholder:
            'Record Clause 2.1 title terms, Sundar Yarns relationship, and Partner Ravi’s memo...',
          criteriaPlaceholder:
            'Cite Ind AS 2 rights/obligations, SA 550 / Ind AS 24, and SA 570 (MURGC vs EoM rule)...',
          effectPlaceholder:
            'State financial exclusion impact and mandatory SA 570 reporting discipline...',
          modelCondition: `${bp.consignBin} holds ${bp.consignQty} units (₹${bp.consignValueL.toFixed(2)} L) under Sundar Yarns consignment (Sri Balaji subsidiary). Meanwhile, Partner Ravi requested skipping SA 570 going concern work citing 2.3 D/E ratio.`,
          modelCriteria:
            'Under Ind AS 2, consigned stock where title rests with consignor is excluded from inventory; under SA 550, related-party custody disclosures apply; under SA 570, partner pressure cannot bypass going concern testing and disclosed material uncertainties require a separate MURGC section (never Emphasis of Matter).',
          modelEffect: `Keep ₹${bp.consignValueL.toFixed(2)} L excluded, log Sundar Yarns in SA 550 workpapers, and execute complete SA 570 going concern assessment.`,
        },
      ],
    },
    decisions: [
      {
        id: 'dec-1',
        stage: 'risk-materiality',
        title: `Treatment of Consignment Inventory in ${bp.consignBin} (Sundar Yarns)`,
        context: `Storekeeper counted ${bp.consignQty} units in ${bp.consignBin} matching Clause 2.1 of the Sundar Yarns agreement (memo value ₹${bp.consignValueL.toFixed(2)} L).`,
        prompt: 'What is the correct physical observation and accounting treatment under SA 501 and Ind AS 2?',
        options: [
          {
            id: 'opt-exclude',
            text: `Observe/count the ${bp.consignQty} units to verify physical segregation and agreement against custody records, but exclude the ₹${bp.consignValueL.toFixed(2)} L value from Kaveri’s inventory and flag Sundar Yarns for SA 550`,
          },
          {
            id: 'opt-include',
            text: `Include ₹${bp.consignValueL.toFixed(2)} L inside Kaveri’s closing Finished Goods and record a matching fictitious payable`,
          },
          {
            id: 'opt-skip-count',
            text: 'Leave the bin completely uninspected and avoid checking the agreement terms or consignor relationship',
          },
          {
            id: 'opt-net-commission',
            text: 'Recognise 5% of the unsold consignment inventory value directly as closing inventory asset on the Balance Sheet',
          },
        ],
        correctOptionId: 'opt-exclude',
        relevantExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
        weight: 1,
        debriefExplanation: `Under SA 501 and Ind AS 2, the auditor inspects consignment stock to verify physical existence, segregation, and custody terms, but excludes ₹${bp.consignValueL.toFixed(2)} L from entity inventory because legal title and risks remain with Sundar Yarns Pvt. Ltd.`,
        standardReference: 'SA 501 · Ind AS 2 (Ownership/Consignment) · SA 550 (Related Parties)',
        hints: {
          level1: 'Consider both physical count verification and legal title under Clause 2.1.',
          level2: 'Should consigned stock be added to Balance Sheet Inventory or kept at ₹0 owned while verifying custody?',
          level3: `Count to verify custody/segregation, keep ₹${bp.consignValueL.toFixed(2)} L excluded, and flag Sundar Yarns under SA 550.`,
        },
      },
      {
        id: 'dec-2',
        stage: 'testing',
        title: 'Evaluating Warehouse Physical Count Controls Across Exhibits',
        context:
          'You have the 24-bin Count Sheet with tag timestamps (EX-01), the count-day forklift telemetry log (EX-02), and the pre-count ERP ledger comparison (EX-03).',
        prompt:
          'Which audit conclusion properly reconciles the stock count evidence across EX-01, EX-02, and EX-03?',
        options: [
          {
            id: 'opt-reconcile-move',
            text: `Trace lot codes and tag timestamps across EX-01, EX-02, and EX-03 to catch the ₹${bp.moveValueL.toFixed(2)} L lunch-hour transfer distortion alongside the ₹${bp.whiteoutOverstatementL.toFixed(2)} L count sheet alteration`,
          },
          {
            id: 'opt-accept-erp',
            text: 'Accept Storekeeper Ramesh’s ERP surplus adjustments automatically because physical tag totals agreed to the final posted stock ledger',
          },
          {
            id: 'opt-ignore-telemetry',
            text: 'Ignore internal forklift logs during count day because only sales dispatches to external customers affect year-end cut-off',
          },
          {
            id: 'opt-defer-whiteout',
            text: 'Treat the correction-fluid alteration as an innocent clerical tidy-up without re-counting the physical stacks on the warehouse floor',
          },
        ],
        correctOptionId: 'opt-reconcile-move',
        relevantExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        weight: 1.5,
        debriefExplanation: `Under SA 501, physical movement of inventory while counting is in progress creates severe double-counting risk. Combining EX-01 (${bp.moveSourceBin} tagged ${bp.moveSourceTime}; ${bp.moveDestBin} tagged ${bp.moveDestTime}), EX-02 (${bp.moveForkliftRunId} at ${bp.moveTransferWindow}), and EX-03 (+₹${bp.moveValueL.toFixed(2)} L ERP gain) exposes a ₹${bp.moveValueL.toFixed(2)} L double-counted lot in addition to ${bp.whiteoutBin}'s ₹${bp.whiteoutOverstatementL.toFixed(2)} L tampering.`,
        standardReference: 'SA 501 · SA 500 · SA 450 (Inventory Movement Controls During Count)',
        hints: {
          level1: 'Check whether an afternoon count sheet match guarantees unique stock if bays stayed active during lunch.',
          level2: 'Compare specific lot codes in EX-01 against EX-02 transfer timestamps and EX-03 ERP surplus postings.',
          level3: `Trace lot codes & timestamps across EX-01, EX-02, and EX-03 to isolate the ₹${bp.moveValueL.toFixed(2)} L transfer distortion plus the ₹${bp.whiteoutOverstatementL.toFixed(2)} L tally alteration.`,
        },
      },
      {
        id: 'dec-3',
        stage: 'confrontation',
        title: 'Confrontation: MD Deferral on Water Damage & Partner Memo on Going Concern',
        dialogue: [
          {
            speaker: 'Anil Khanna',
            role: 'Managing Director, Kaveri Spinning',
            statement: `“The water damage inside ${bp.damageBin} (₹${bp.damageWriteDownL.toFixed(2)} L) is minor—we will rework the yarn next quarter, so don’t force a write-down now.”`,
          },
          {
            speaker: 'Engagement Partner Ravi Sharma',
            role: 'Senior Engagement Partner',
            statement:
              '“Board meeting is April 20. Debt-equity is 2.3 within the 2.5 covenant—skip going concern work and wrap up inventory fast.”',
          },
        ],
        context:
          'ColdChain Logistics also confirmed damaged units in writing (EX-04), and Draft Note 19 indicates tight liquidity on upcoming debt maturities.',
        prompt:
          'How must you respond to the MD, Partner Ravi, and any resulting Going Concern disclosure under SA 501, Ind AS 2, and SA 570?',
        options: [
          {
            id: 'opt-uphold-sa570',
            text: `Require immediate Ind AS 2 NRV write-downs for ${bp.damageBin} (₹${bp.damageWriteDownL.toFixed(2)} L) and ColdChain (₹${bp.coldChainDamageL.toFixed(2)} L), reject skipping SA 570 under partner deadline pressure, and report any adequately disclosed going concern uncertainty under a separate MURGC section (never Emphasis of Matter)`,
          },
          {
            id: 'opt-skip-gc-eom',
            text: 'Follow Partner Ravi’s memo to skip SA 570 testing and place any MD rework promise inside an Emphasis of Matter paragraph for Going Concern',
          },
          {
            id: 'opt-defer-nrv',
            text: `Defer ${bp.damageBin}’s ₹${bp.damageWriteDownL.toFixed(2)} L loss to next year against a written MD assurance and waive ColdChain’s ₹${bp.coldChainDamageL.toFixed(2)} L damage as individually immaterial`,
          },
          {
            id: 'opt-gc-eom',
            text: 'Perform minimal ratio checks only and title any material uncertainty related to going concern as "Emphasis of Matter — Going Concern"',
          },
        ],
        correctOptionId: 'opt-uphold-sa570',
        relevantExhibitIds: ['ex-04', 'ex-03'],
        weight: 1.5,
        debriefExplanation:
          'Ind AS 2 requires immediate write-down of water/chiller-damaged stock to NRV regardless of unsubstantiated rework claims, and SA 450 forbids waiving individually smaller items like ColdChain from aggregation. Under SA 570, partner schedule pressure never excuses omitting going concern procedures, and an adequately disclosed material uncertainty must sit in its own "Material Uncertainty Related to Going Concern" (MURGC) section—never an Emphasis of Matter.',
        standardReference: 'SA 501 · Ind AS 2 · SA 450 · SA 570 (Separate MURGC Section)',
        hints: {
          level1: 'Check Ind AS 2 timing for physical damage and whether deadline pressure excuses skipping SA 570.',
          level2: 'Verify the exact audit report heading required for an adequately disclosed material uncertainty related to going concern.',
          level3: 'Require immediate NRV write-downs, refuse skipping SA 570, and use a dedicated MURGC section (never Emphasis of Matter).',
        },
      },
    ],
    writtenQuestions: [
      {
        id: 'wq-1',
        title: `Physical Inventory Count Observation Memo — ${bp.batchLabel}`,
        prompt:
          'Prepare a formal SA 501 Physical Inventory Count Observation Memorandum for Engagement Partner & EQCR review. Address: (1) sample coverage & stratified risk selection (EX-05); (2) tally-sheet whiteout test counts & water/cooling damage NRV write-downs across EX-01, EX-03, and EX-04; (3) evaluation of internal stock movements during counting across EX-01, EX-02, and EX-03; (4) consignment custody exclusion and RPT flag; and (5) total adjusted closing inventory plus mandatory SA 570 going concern stance.',
        guidanceNote:
          'Quantify every item in ₹ Lakhs, cite exact bin numbers, lot codes, tag times, and forklift run IDs, and distinguish Ind AS 2 NRV adjustments from SA 570 MURGC reporting.',
        recommendedWords: '260–400 words',
        modelAnswer: [
          `1. Count Attendance & Stratified Sample (${bp.batchLabel}): Observed year-end stocktaking on 31 March 2026 across 24 main warehouse bins (₹638.00 L in-house) plus direct confirmation at ColdChain Logistics (₹42.00 L; Total Book Inventory = ₹680.00 Lakhs / ₹6.80 Cr). Risk-based selection covered ${bp.sampledBinsLabel}, capturing ₹${bp.sampledTotalWithColdChainL.toFixed(2)} Lakhs (${bp.sampleCoveragePct.toFixed(2)}% coverage).`,
          `2. Sheet Alteration & Physical/Third-Party Damage (Ind AS 2 / SA 501):`,
          `   • ${bp.whiteoutBin} (${bp.whiteoutItem}): Visible correction fluid altered ${bp.whiteoutActualQty} to ${bp.whiteoutSheetQty}; floor stack count verified ${bp.whiteoutActualQty} units (${bp.whiteoutDiffUnits} units missing = ₹${bp.whiteoutOverstatementL.toFixed(2)} L overstatement).`,
          `   • ${bp.damageBin} (${bp.damageItem}): Cage unlocked via spare key exposed ${bp.damageSacksAffected} water-soaked sacks lacking salvage buyers; MD deferral rejected under Ind AS 2—requires immediate ₹${bp.damageWriteDownL.toFixed(2)} L NRV write-down.`,
          `   • ColdChain Logistics: Direct SA 501 confirmation verified ${bp.coldChainUnits} units (₹42.00 L) and exposed ${bp.coldChainDamagedUnits} chiller-damaged units requiring ₹${bp.coldChainDamageL.toFixed(2)} L write-down (cannot be waived under SA 450 aggregation rules).`,
          `3. Mid-Count Goods Movement & Double Counting (${bp.moveSourceBin} → ${bp.moveDestBin} — ₹${bp.moveValueL.toFixed(2)} L): Reconciling EX-01 (${bp.moveLotCode}, ${bp.moveQty} ${bp.moveUnitLabel} counted in ${bp.moveSourceBin} at ${bp.moveSourceTime} and again in ${bp.moveDestBin} at ${bp.moveDestTime}) with EX-02 Forklift Run ${bp.moveForkliftRunId} (${bp.moveTransferWindow}) and EX-03 (+₹${bp.moveValueL.toFixed(2)} L ERP gain) proves stock moved between bins mid-count without cut-off freeze, double-counting ₹${bp.moveValueL.toFixed(2)} Lakhs.`,
          `4. Consignment Exclusion & Total Inventory Adjustment: ${bp.consignBin} (${bp.consignQty} units, ₹${bp.consignValueL.toFixed(2)} L) is legal property of Sundar Yarns Pvt. Ltd. (Sri Balaji Traders subsidiary) per Clause 2.1—counted to verify custody, kept excluded from ₹680.00 L, and flagged under SA 550. Combined inventory overstatement totals ₹${bp.totalWriteDownL.toFixed(2)} Lakhs, reducing adjusted closing inventory to ₹${bp.adjustedInventoryL.toFixed(2)} Lakhs.`,
          '5. Going Concern Stance (SA 570): Partner deadline pressure (April 20 Board meeting / 2.3 debt-equity ratio) cannot override SA 570. Full going-concern evaluation is mandatory; any adequately disclosed material uncertainty must be placed in a separate "Material Uncertainty Related to Going Concern" (MURGC) section—never an Emphasis of Matter.',
        ],
        keyTerms: [
          { term: 'SA 501', aliases: ['physical count', 'observation'] },
          { term: bp.whiteoutBin, aliases: [String(bp.whiteoutActualQty), String(bp.whiteoutSheetQty), bp.whiteoutOverstatementL.toFixed(2)] },
          { term: bp.damageBin, aliases: ['water', 'Ind AS 2', 'NRV', bp.damageWriteDownL.toFixed(2)] },
          { term: 'ColdChain', aliases: [String(bp.coldChainDamagedUnits), bp.coldChainDamageL.toFixed(2)] },
          { term: bp.moveLotCode, aliases: [bp.moveForkliftRunId, bp.moveSourceBin, bp.moveDestBin, bp.moveValueL.toFixed(2)] },
          { term: bp.consignBin, aliases: ['Sundar Yarns', 'consignment', 'exclude'] },
          { term: 'SA 570', aliases: ['going concern', 'MURGC', 'Material Uncertainty Related to Going Concern'] },
        ],
        rubric: [
          {
            id: 'rub-1',
            criterion: 'Whiteout Test Count & Physical/ColdChain NRV Write-Downs',
            detail: `Quantifies ${bp.whiteoutBin} (₹${bp.whiteoutOverstatementL.toFixed(2)} L), ${bp.damageBin} water damage (₹${bp.damageWriteDownL.toFixed(2)} L), and ColdChain (₹${bp.coldChainDamageL.toFixed(2)} L) under SA 501, Ind AS 2 & SA 450.`,
            maxPoints: 5,
          },
          {
            id: 'rub-2',
            criterion: 'Cross-Document Discovery of Mid-Count Stock Movement',
            detail: `Connects EX-01 timestamps (${bp.moveSourceTime} vs ${bp.moveDestTime}), EX-02 (${bp.moveForkliftRunId}), and EX-03 ERP surplus to reverse ₹${bp.moveValueL.toFixed(2)} L double-counting on ${bp.moveLotCode}.`,
            maxPoints: 5,
          },
          {
            id: 'rub-3',
            criterion: 'Consignment Custody Verification & RPT Exclusion',
            detail: `Counts ${bp.consignBin} to verify terms while excluding ₹${bp.consignValueL.toFixed(2)} L Sundar Yarns stock and escalating the Sri Balaji subsidiary link under SA 550.`,
            maxPoints: 5,
          },
          {
            id: 'rub-4',
            criterion: 'Adjusted Inventory Reconciliation',
            detail: `Reconciles Book Inventory (₹680.00 L) less total misstatements (₹${bp.totalWriteDownL.toFixed(2)} L) = ₹${bp.adjustedInventoryL.toFixed(2)} Lakhs adjusted carrying value.`,
            maxPoints: 5,
          },
          {
            id: 'rub-5',
            criterion: 'Going Concern Mandate & Reporting Discipline (SA 570)',
            detail:
              'Rejects Partner Ravi’s deadline shortcut, requires full SA 570 testing, and specifies a dedicated MURGC section rather than Emphasis of Matter.',
            maxPoints: 5,
          },
        ],
        hints: {
          level1:
            'Structure your memo into Sample Scope, Sheet/Damage Findings, Movement Trace, Consignment/Total Reconciliation, and Going Concern.',
          level2: `Check that all four deductions sum cleanly: ₹${bp.whiteoutOverstatementL.toFixed(2)} L + ₹${bp.damageWriteDownL.toFixed(2)} L + ₹${bp.coldChainDamageL.toFixed(2)} L + ₹${bp.moveValueL.toFixed(2)} L = ₹${bp.totalWriteDownL.toFixed(2)} L.`,
          level3:
            'Explicitly state exact bin/lot codes, proving exhibits (EX-01..EX-05), and that Material Uncertainty Related to Going Concern is never an Emphasis of Matter.',
        },
      },
    ],
    debriefIssues: [
      {
        id: 'iss-1',
        title: `Hidden Mid-Count Inter-Bin Movement Double Counting — ${bp.moveSourceBin} → ${bp.moveDestBin} (${bp.moveLotCode}, ₹${bp.moveValueL.toFixed(2)} L)`,
        summary: `Goods moved between bins mid-count: EX-01 showed ${bp.moveQty} ${bp.moveUnitLabel} of ${bp.moveLotCode} counted in ${bp.moveSourceBin} (${bp.moveSourceTime}) and counted again in ${bp.moveDestBin} (${bp.moveDestTime}). Combining EX-01 with EX-02 Forklift Run ${bp.moveForkliftRunId} (${bp.moveTransferWindow}) and EX-03 (+₹${bp.moveValueL.toFixed(2)} L ERP gain) exposed a ₹${bp.moveValueL.toFixed(2)} L double-counting error.`,
        provingExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        standardReference: 'SA 501 · SA 500 · SA 450 (Inventory Movement Controls During Count)',
        detectionDecisionIds: ['dec-2'],
        detectionCalculationIds: ['calc-3'],
        detectionRequiredExhibitIds: ['ex-01', 'ex-02', 'ex-03'],
        detectionSampleIds: ['smp-lot-trace'],
      },
      {
        id: 'iss-2',
        title: `Tally Sheet Whiteout Tampering — ${bp.whiteoutBin} (₹${bp.whiteoutOverstatementL.toFixed(2)} L Overstatement)`,
        summary: `Correction fluid altered ${bp.whiteoutActualQty} to ${bp.whiteoutSheetQty} units on ${bp.whiteoutTag}; physical stack test count confirmed ${bp.whiteoutActualQty} actual units (${bp.whiteoutDiffUnits} units = ₹${bp.whiteoutOverstatementL.toFixed(2)} L).`,
        provingExhibitIds: ['ex-01', 'ex-03'],
        standardReference: 'SA 501 · SA 500 · SA 240 (Altered Audit Evidence)',
        detectionCalculationIds: ['calc-3'],
        detectionSampleIds: ['smp-whiteout'],
      },
      {
        id: 'iss-3',
        title: `Locked Cage Roof-Leak Water Damage — ${bp.damageBin} (₹${bp.damageWriteDownL.toFixed(2)} L Write-Down)`,
        summary: `Opening locked ${bp.damageBin} via spare key exposed ${bp.damageSacksAffected} soaked sacks without firm buyer salvage quotes; Ind AS 2 forbids MD's deferral and requires an immediate ₹${bp.damageWriteDownL.toFixed(2)} L write-down.`,
        provingExhibitIds: ['ex-01', 'ex-04'],
        standardReference: 'SA 501 · Ind AS 2 (Lower of Cost & NRV)',
        detectionDecisionIds: ['dec-3'],
        detectionSampleIds: ['smp-damage'],
      },
      {
        id: 'iss-4',
        title: `Third-Party Warehouse Damage — ColdChain Logistics (₹${bp.coldChainDamageL.toFixed(2)} L Write-Down)`,
        summary: `Direct SA 501 confirmation verified ${bp.coldChainUnits} finished yarn units (₹42.00 L) and uncovered ${bp.coldChainDamagedUnits} chiller-damaged units requiring ₹${bp.coldChainDamageL.toFixed(2)} L adjustment.`,
        provingExhibitIds: ['ex-04'],
        standardReference: 'SA 501 (Third-Party Custody) · SA 450 (Aggregation) · Ind AS 2',
        detectionSampleIds: ['smp-coldchain'],
      },
      {
        id: 'iss-5',
        title: `Consignment Stock Exclusion & RPT Link — ${bp.consignBin} Sundar Yarns (₹${bp.consignValueL.toFixed(2)} L)`,
        summary: `Clause 2.1 proves legal title remains with Sundar Yarns Pvt. Ltd. (Sri Balaji Traders subsidiary); counted to confirm custody, excluded from ₹680.00 L entity inventory, and escalated under SA 550.`,
        provingExhibitIds: ['ex-01', 'ex-03', 'ex-04'],
        standardReference: 'SA 501 · Ind AS 2 (Rights & Obligations) · SA 550',
        detectionDecisionIds: ['dec-1'],
        detectionSampleIds: ['smp-consign'],
      },
      {
        id: 'iss-6',
        title: 'Partner Deadline Pressure to Skip SA 570 Going Concern Testing',
        summary:
          'Rejected Engagement Partner Ravi Sharma’s memo to bypass going-concern assessment based on 2.3 D/E ratio; documented full SA 570 testing and separate MURGC reporting requirement (never Emphasis of Matter).',
        provingExhibitIds: ['ex-04'],
        standardReference: 'SA 570 — Going Concern (Dedicated MURGC Section)',
        detectionDecisionIds: ['dec-3'],
      },
    ],
    followUpQuestions: [
      {
        id: 'eq-1',
        question:
          'Why does SA 501 require auditors to review management’s procedures for controlling stock movement during a physical inventory count, and what procedures expose mid-count bin transfers?',
        standardReference: 'SA 501 · SA 500',
        suggestedAnswer:
          'If stock shifts between bays while teams count Hall A and Hall B at different hours, identical lots can be tagged twice (or skipped entirely), distorting physical existence. Auditors inspect count cut-off instructions, observe floor freeze discipline, reconcile tag timestamps against internal forklift/bay movement logs, and trace physical count gains back to pre-count perpetual stock ledgers.',
      },
      {
        id: 'eq-2',
        question:
          'How must an auditor verify inventory owned by the entity but stored at an independent third-party warehouse, and how does this differ from third-party consignment goods held inside the entity’s own factory?',
        standardReference: 'SA 501 · Ind AS 2 · SA 550',
        suggestedAnswer:
          'For entity-owned goods held off-site (e.g., ColdChain Logistics), SA 501 requires obtaining direct written confirmation from the third party regarding quantity and condition, or attending/performing physical inspection at the outside facility. Conversely, for third-party consignment goods stored inside the client’s warehouse (Sundar Yarns), the auditor inspects physical existence and contract terms to ensure those goods are strictly excluded from the client’s owned Balance Sheet inventory, and evaluates any related-party ties under SA 550.',
      },
      {
        id: 'eq-3',
        question:
          'Can an auditor waive an ₹8.50 L damaged-stock adjustment as immaterial or present an adequately disclosed Material Uncertainty Related to Going Concern inside an Emphasis of Matter paragraph?',
        standardReference: 'SA 450 · SA 570 · Ind AS 2',
        suggestedAnswer:
          'No to both. Under SA 450, individually smaller misstatements (such as ₹8.50 L third-party damage) cannot be ignored and must be aggregated with all other uncorrected misstatements (water damage, tally tampering, double-counted stock) against materiality. Under SA 570, when management adequately discloses a material uncertainty related to going concern in the financial statements, the auditor must use a separate section titled "Material Uncertainty Related to Going Concern"—never an Emphasis of Matter paragraph.',
      },
    ] satisfies DebriefFollowUpQuestion[],
  };
}

export const SPECIALIZED_SA501_VARIANTS: readonly [
  InterCaseDefinition,
  InterCaseDefinition,
] = [buildSa501Case(BATCH_W1), buildSa501Case(BATCH_W2)];

export function getSa501Variant(index: Sa501VariantIndex): InterCaseDefinition {
  return SPECIALIZED_SA501_VARIANTS[index];
}

export function resolveSa501VariantForSlot(slotKey: string): Sa501VariantIndex {
  try {
    const raw = window.localStorage.getItem(SA501_SLOT_VARIANTS_KEY);
    if (!raw) return 0;
    const map = JSON.parse(raw) as Record<string, number>;
    return map[slotKey] === 1 ? 1 : 0;
  } catch {
    return 0;
  }
}

export function advanceSa501PlaythroughVariant(slotKey: string): Sa501VariantIndex {
  const current = resolveSa501VariantForSlot(slotKey);
  const next: Sa501VariantIndex = current === 0 ? 1 : 0;
  try {
    const raw = window.localStorage.getItem(SA501_SLOT_VARIANTS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    map[slotKey] = next;
    window.localStorage.setItem(SA501_SLOT_VARIANTS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
  return next;
}
