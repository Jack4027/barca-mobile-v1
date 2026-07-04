/**
 * Deterministic pseudo-random generation keyed on subscriberId, so repeated
 * polling of the same mock subscriber returns stable telecom data instead of
 * a new ICCID/MSISDN on every request.
 */
function hashSeed(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash || 1;
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    return state / 0x7fffffff;
  };
}

export function generateIccid(subscriberId: string): string {
  const rand = seededRandom(hashSeed(`${subscriberId}-iccid`));
  let iccid = "8934";
  for (let i = 0; i < 15; i++) {
    iccid += Math.floor(rand() * 10).toString();
  }
  return iccid;
}

export function generateMsisdn(subscriberId: string): string {
  const rand = seededRandom(hashSeed(`${subscriberId}-msisdn`));
  const prefix = rand() < 0.5 ? "+346" : "+347";
  let msisdn = prefix;
  for (let i = 0; i < 8; i++) {
    msisdn += Math.floor(rand() * 10).toString();
  }
  return msisdn;
}

export function generateActivationCode(subscriberId: string): string {
  const rand = seededRandom(hashSeed(`${subscriberId}-activation`));
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let matchingId = "";
  for (let i = 0; i < 32; i++) {
    matchingId += chars[Math.floor(rand() * chars.length)];
  }
  return `LPA:1$sm-dp-plus.telgea.com$${matchingId}`;
}
