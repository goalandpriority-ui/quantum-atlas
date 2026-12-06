/* Migration timeline lab engine. ES2017, plain numbers. Years are measured from now. */

export const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));

/** Mosca's margin: years to spare before the quantum computer arrives. Negative means the inequality x + y > z holds. */
export const moscaMargin = (x: number, y: number, z: number) => z - (x + y);

/** Fraction of data created uniformly during the migration window [0, y] that is still sensitive when the machine arrives at z. */
export function exposedFraction(x: number, y: number, z: number): number {
  if (y <= 0) return x > z ? 1 : 0;
  const L = clamp(y - Math.max(0, z - x), 0, y);
  return L / y;
}
/** Years you may still wait before starting a migration of length y and stay at margin zero. Negative: already late by that many years. */
export const latestStart = (x: number, y: number, z: number) => z - x - y;

/* ---- triangular distribution for the arrival time z ---- */
export type Tri = { lo: number; mode: number; hi: number };
export function triCdf(t: Tri, x: number): number {
  const { lo, mode, hi } = t;
  if (x <= lo) return 0;
  if (x >= hi) return 1;
  if (x <= mode) return ((x - lo) * (x - lo)) / ((hi - lo) * (mode - lo || 1e-12));
  return 1 - ((hi - x) * (hi - x)) / ((hi - lo) * (hi - mode || 1e-12));
}
export function triQuantile(t: Tri, p: number): number {
  const { lo, mode, hi } = t, fc = (mode - lo) / (hi - lo);
  if (p < fc) return lo + Math.sqrt(p * (hi - lo) * (mode - lo));
  return hi - Math.sqrt((1 - p) * (hi - lo) * (hi - mode));
}
/** Probability that the inequality is violated, that is z < x + y + delay, when migration starts after a delay. */
export const probLate = (t: Tri, x: number, y: number, delay: number) => triCdf(t, x + y + delay);

/* ---- schedule ---- */
export type Phases = { inventory: number; pilot: number; rollout: number; retire: number };
export const DEFAULT_PHASES: Phases = { inventory: 1, pilot: 1.5, rollout: 4, retire: 2 };
export const planYears = (p: Phases, overrun: number) => (p.inventory + p.pilot + p.rollout + p.retire) * overrun;

/* ---- illustrative asset classes (assumptions, not data) ---- */
export type Asset = { name: string; kind: "confidentiality" | "authenticity"; life: number; migrate: number; note: string };
export const ASSETS: Asset[] = [
  { name: "Web sessions (TLS)", kind: "confidentiality", life: 1, migrate: 3, note: "Short-lived content, fast to update at the servers." },
  { name: "Corporate VPN traffic", kind: "confidentiality", life: 5, migrate: 4, note: "Business data with a medium shelf life." },
  { name: "Encrypted backups and archives", kind: "confidentiality", life: 10, migrate: 5, note: "Keys wrapped with public-key schemes, large stores." },
  { name: "Medical and genetic records", kind: "confidentiality", life: 30, migrate: 6, note: "Sensitive for a lifetime, many vendors." },
  { name: "Government and diplomatic secrets", kind: "confidentiality", life: 50, migrate: 8, note: "Very long shelf life, slow accreditation." },
  { name: "Payment card data", kind: "confidentiality", life: 5, migrate: 7, note: "Large ecosystem with coordinated standards." },
  { name: "Code-signing and update keys", kind: "authenticity", life: 5, migrate: 4, note: "Years that signatures made today are still trusted." },
  { name: "Embedded device root keys", kind: "authenticity", life: 20, migrate: 6, note: "Devices in the field that cannot be updated." },
  { name: "Certificate authority roots", kind: "authenticity", life: 15, migrate: 5, note: "Long-lived trust anchors." },
  { name: "Legal and land records signatures", kind: "authenticity", life: 40, migrate: 6, note: "Documents that must stay verifiable for decades." },
];
export type AssetResult = Asset & { y: number; margin: number; exposed: number; late: number };
export function assessAssets(z: number, speed: number): AssetResult[] {
  return ASSETS.map((a) => { const y = a.migrate * speed; return { ...a, y, margin: moscaMargin(a.life, y, z), exposed: exposedFraction(a.life, y, z), late: latestStart(a.life, y, z) }; }).sort((p, q) => p.margin - q.margin);
}
export const fmtYears = (x: number) => (Math.abs(x - Math.round(x)) < 0.05 ? String(Math.round(x)) : x.toFixed(1));
