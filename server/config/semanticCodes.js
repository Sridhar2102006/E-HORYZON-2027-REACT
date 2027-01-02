import crypto from 'node:crypto';

export const EDITION_CODE = '27';

// Centralized immutable event semantic codes (2 digits)
export const EVENT_SEMANTIC_CODES = Object.freeze({
  'pitch-for-tomorrow': '01',
  'mech-arena': '02',
  'electrical-odyssey': '03',
  'prompt-war': '04',
  'webify': '05',
  'buildscape': '06',
  'master-chef-mania': '07',
  'ipl-auction': '08',
  'stocks-and-shares': '09',
  'b-plan': '10',
  'frame-360': '11',
  'talentia': '12',
  'product-market-fit': '13',
  'business-market-fit': '14',
  'rising-capital': '15',
  'ipr-management': '16',
  'startup-legal': '17',
  'thirai-trivia': '18'
});

export const PAYMENT_METHOD_CODES = Object.freeze({
  STATIC_UPI_RECONCILED: '1',
  DYNAMIC_UPI: '2',
  GATEWAY: '3',
  CASH_COUNTER: '4',
  COMPLIMENTARY: '5'
});

export const REGISTRATION_TYPE_CODES = Object.freeze({
  individual: '1',
  team: '2'
});

export const COLLEGE_CATEGORY_CODES = Object.freeze({
  intra: '1',
  inter: '2'
});

// 32-character unambiguous alphabet (excludes 0, O, 1, I, L) -> 5 bits per char * 12 = 60 bits
export const PUBLIC_BILL_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const PUBLIC_BILL_REGEX = /^EH27-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{4}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{4}-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{4}$/;

export function buildSemanticId({ eventId, sequence, paymentMethod, memberCount, participationType }) {
  const eventCode = EVENT_SEMANTIC_CODES[eventId];
  if (!eventCode) {
    throw new Error(`Unknown eventId for semantic code: ${eventId}`);
  }
  const seqStr = String(sequence).padStart(4, '0');
  const payCode = PAYMENT_METHOD_CODES[paymentMethod] || '1';
  const regTypeCode = memberCount > 1 ? REGISTRATION_TYPE_CODES.team : REGISTRATION_TYPE_CODES.individual;
  const collegeCode = participationType === 'inter' ? COLLEGE_CATEGORY_CODES.inter : COLLEGE_CATEGORY_CODES.intra;
  return `${EDITION_CODE}-${eventCode}-${seqStr}-${payCode}-${regTypeCode}-${collegeCode}`;
}

export function decodeSemanticId(semanticId) {
  const parts = String(semanticId || '').split('-');
  if (parts.length !== 6) return null;
  const [edition, eventCode, sequence, paymentCode, regTypeCode, collegeCode] = parts;
  const eventEntry = Object.entries(EVENT_SEMANTIC_CODES).find(([, code]) => code === eventCode);
  const payEntry = Object.entries(PAYMENT_METHOD_CODES).find(([, code]) => code === paymentCode);
  const regEntry = Object.entries(REGISTRATION_TYPE_CODES).find(([, code]) => code === regTypeCode);
  const colEntry = Object.entries(COLLEGE_CATEGORY_CODES).find(([, code]) => code === collegeCode);
  return {
    edition: `20${edition}`,
    eventCode,
    eventId: eventEntry ? eventEntry[0] : 'unknown',
    registrationSequence: Number(sequence),
    paymentMethodCode: paymentCode,
    paymentMethod: payEntry ? payEntry[0] : 'UNKNOWN',
    registrationTypeCode: regTypeCode,
    registrationCategory: regEntry ? regEntry[0] : 'unknown',
    collegeCategoryCode: collegeCode,
    collegeCategory: colEntry ? (colEntry[0] === 'intra' ? 'Intra-College (KEC)' : 'Inter-College') : 'unknown'
  };
}

export function generatePublicBillNumber() {
  let raw = '';
  for (let i = 0; i < 12; i++) {
    raw += PUBLIC_BILL_ALPHABET[crypto.randomInt(0, PUBLIC_BILL_ALPHABET.length)];
  }
  return `EH27-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

export function generateVerificationToken() {
  const token = crypto.randomBytes(32).toString('hex'); // 256-bit
  const tokenHash = hashVerificationToken(token);
  return { token, tokenHash };
}

export function hashVerificationToken(token) {
  return crypto.createHash('sha256').update(String(token || '')).digest('hex');
}
