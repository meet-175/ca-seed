const DUMMY_SRN_PREFIXES = ['DEMO', 'COOL', 'POWR', 'SEED', 'GAME', 'PLAY', 'STAR', 'HERO'];

function hashDigits(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return Math.abs(hash >>> 0);
}

/**
 * Convert legacy SRNs (e.g. "SIM-SRN-41632769", "DEMOSRN123456") or real-length 9-char SRNs
 * into deterministic 8-char dummy SRNs (e.g. "DEMO3276").
 */
export function sanitizeDummySrn(raw?: string): string {
  if (!raw) return 'DEMO1234';
  const trimmed = raw.trim().toUpperCase();
  if (/^(?:DEMO|COOL|POWR|POWER|PLAY|SEED|GAME|STAR|HERO|EPIC)[0-9]{4}$/.test(trimmed)) {
    return trimmed;
  }
  const h = hashDigits(trimmed);
  const prefix = DUMMY_SRN_PREFIXES[h % DUMMY_SRN_PREFIXES.length];
  const fourDigits = String(1000 + (h % 9000));
  return `${prefix}${fourDigits}`;
}

/**
 * Convert legacy 21-char CINs (e.g. "U62013GJ2027LTD150482") or "random987654321"
 * into deterministic 20-char dummy CINs (e.g. "U72900GJ2027PLC0DEMO").
 */
export function sanitizeDummyCin(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  const upper = trimmed.toUpperCase();
  if (!upper || upper === 'PENDING-ALLOTMENT' || upper === 'PENDING') {
    return trimmed;
  }
  // Already 20-char dummy CIN
  if (/^[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|OPC|NPL|GAP|SGC|PLN)[0-9A-Z]{5}$/.test(upper)) {
    return upper;
  }
  if (upper === 'RANDOM987654321') {
    return 'U72900MH2021PTC0DEMO';
  }
  // Match real-length 21-char CIN (including legacy LTD suffix)
  const m = upper.match(/^([LU])[0-9]{5}([A-Z]{2})([0-9]{4})(PTC|PLC|LTD|OPC|NPL|GAP|SGC|PLN)[0-9]{6}$/);
  if (m) {
    const [, listedFlag, stateCode, year, typeRaw] = m;
    const mappedType = typeRaw === 'LTD' ? 'PLC' : typeRaw;
    const suffix = mappedType === 'PLC' ? '0COOL' : '0DEMO';
    const prefix = listedFlag === 'L' ? 'L24100' : 'U72900';
    return `${prefix}${stateCode}${year}${mappedType}${suffix}`;
  }
  return trimmed;
}

/**
 * Convert legacy 8-digit DINs or "Mail5555555555" into 7-digit dummy DINs.
 */
export function sanitizeDummyDin(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  const upper = trimmed.toUpperCase();
  if (/^[0-9]{7}$/.test(trimmed)) return trimmed;
  if (upper === 'MAIL5555555555') return '0012345';
  if (/^[0-9]{8}$/.test(trimmed)) {
    return `00${trimmed.slice(-5)}`;
  }
  return trimmed;
}

/**
 * Convert legacy 10-char PANs or "demo12345678910" into 9-char dummy PANs.
 */
export function sanitizeDummyPan(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  const upper = trimmed.toUpperCase();
  if (/^[A-Z]{5}[0-9]{3}[A-Z]$/.test(upper)) return upper;
  if (upper === 'DEMO12345678910' || /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(upper)) {
    return 'DEMOC123A';
  }
  return trimmed;
}

/**
 * Replace embedded legacy SIM-SRN-* or 21-char CIN tokens inside free-text notes/actions.
 */
export function sanitizeLegacyTextTokens(text?: string): string {
  if (!text) return '';
  return text
    .replace(/\bSIM-SRN-[0-9A-Z-]+\b/gi, (m) => sanitizeDummySrn(m))
    .replace(/\b[LU][0-9]{5}[A-Z]{2}[0-9]{4}(?:PTC|PLC|LTD|OPC|NPL|GAP|SGC|PLN)[0-9]{6}\b/gi, (m) =>
      sanitizeDummyCin(m)
    )
    .replace(/\bRANDOM987654321\b/gi, 'U72900MH2021PTC0DEMO')
    .replace(/\bDEMO12345678910\b/gi, 'DEMOC123A')
    .replace(/\bMAIL5555555555\b/gi, '0012345');
}
