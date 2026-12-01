// BB84 simulation. Photons are modelled exactly: a qubit prepared in basis A and measured in basis B
// gives the prepared bit if A = B, and a fair coin if A != B.
import { mulberry32 } from "./sim";

export type Basis = 0 | 1; // 0 = rectilinear (Z), 1 = diagonal (X)

export type RunOpts = { n: number; eve: number; noise: number; seed: number; sample: number };

export type Row = {
  i: number; aBit: number; aBasis: Basis; eveHit: boolean; eveBasis: Basis | null;
  bBasis: Basis; bBit: number; kept: boolean; error: boolean; sampled: boolean;
};

export type Run = {
  rows: Row[];
  siftedLen: number; sampleLen: number; sampleErrors: number; qberEst: number;
  trueErrors: number; trueQber: number;
  keyLenBeforePA: number; verdict: "ok" | "abort";
  eveKnown: number; // sifted bits (after sample removal) Eve guessed right, by interception
};

export const THRESHOLD = 0.11;

export function h2(x: number) { return x <= 0 || x >= 1 ? 0 : -x * Math.log2(x) - (1 - x) * Math.log2(1 - x); }

// Asymptotic secret fraction from the Shor-Preskill analysis: 1 - 2 h(Q), clipped at 0.
export function keyFraction(q: number) { return Math.max(0, 1 - 2 * h2(q)); }

// Expected error rate in the sifted key: Eve's intercept-resend on a fraction f gives e = f/4;
// independent bit-flip noise p then gives e + p - 2 e p.
export function expectedQber(eve: number, noise: number) {
  const e = eve / 4;
  return e + noise - 2 * e * noise;
}

export function run(o: RunOpts): Run {
  const rnd = mulberry32(o.seed);
  const rows: Row[] = [];
  for (let i = 0; i < o.n; i++) {
    const aBit = rnd() < 0.5 ? 0 : 1, aBasis: Basis = rnd() < 0.5 ? 0 : 1;
    let bit = aBit as number, basis = aBasis as Basis; // state of the photon in flight
    const eveHit = rnd() < o.eve;
    let eveBasis: Basis | null = null;
    if (eveHit) {
      eveBasis = rnd() < 0.5 ? 0 : 1;
      const got = eveBasis === basis ? bit : rnd() < 0.5 ? 0 : 1;
      bit = got; basis = eveBasis; // Eve resends what she measured, in her basis
    }
    if (rnd() < o.noise) bit = 1 - bit;
    const bBasis: Basis = rnd() < 0.5 ? 0 : 1;
    const bBit = bBasis === basis ? bit : rnd() < 0.5 ? 0 : 1;
    const kept = bBasis === aBasis;
    rows.push({ i, aBit, aBasis, eveHit, eveBasis, bBasis, bBit, kept, error: kept && bBit !== aBit, sampled: false });
  }
  const sifted = rows.filter((r) => r.kept);
  // publicly compare a deterministic pseudo-random sample of the sifted bits
  const m = Math.min(o.sample, sifted.length);
  const order = sifted.map((_, i) => i);
  const rr = mulberry32(o.seed ^ 0x9e3779b9);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rr() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  for (let k = 0; k < m; k++) sifted[order[k]].sampled = true;
  const sampleErrors = sifted.filter((r) => r.sampled && r.error).length;
  const qberEst = m ? sampleErrors / m : 0;
  const rest = sifted.filter((r) => !r.sampled);
  const trueErrors = rest.filter((r) => r.error).length;
  const verdict = qberEst > THRESHOLD ? "abort" : "ok";
  const eveKnown = rest.filter((r) => r.eveHit && r.eveBasis === r.aBasis).length;
  return {
    rows, siftedLen: sifted.length, sampleLen: m, sampleErrors, qberEst, trueErrors,
    trueQber: rest.length ? trueErrors / rest.length : 0,
    keyLenBeforePA: rest.length, verdict, eveKnown,
  };
}

export function finalKeyBits(r: Run) {
  return r.verdict === "abort" ? 0 : Math.floor(r.keyLenBeforePA * keyFraction(r.qberEst));
}

// Chance that an eavesdropper who intercepts every photon is NOT detected when m sifted bits are compared.
export function evadeProb(m: number, eveFraction = 1) {
  return Math.pow(1 - eveFraction / 4, m);
}

export function bitsString(rows: Row[], pick: (r: Row) => string) { return rows.map(pick).join(""); }
