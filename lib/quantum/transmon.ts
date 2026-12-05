// Transmon qubit: charge-basis spectrum of the Cooper-pair box, charge dispersion, and a driven three-level model with leakage.
// H = 4 EC (n - ng)^2 - EJ cos(phi), in the charge basis n = -N..N with -EJ/2 on the first off-diagonals.
import { jacobi } from "./linalg";

const NC = 15;
/** Lowest k energies (same units as EC and EJ), ascending. */
export function levels(EJ: number, EC: number, ng: number, k = 4): number[] {
  const d = 2 * NC + 1, H = Array.from({ length: d }, () => new Array<number>(d).fill(0));
  for (let i = 0; i < d; i++) { const n = i - NC; H[i][i] = 4 * EC * (n - ng) * (n - ng); if (i + 1 < d) { H[i][i + 1] = -EJ / 2; H[i + 1][i] = -EJ / 2; } }
  return jacobi(H).values.slice().sort((a, b) => a - b).slice(0, k);
}
export type Spec = { f01: number; f12: number; alpha: number; disp01: number; disp12: number };
/** Transition frequencies and charge dispersion. Dispersion is the peak-to-peak variation of a level over ng in [0, 1/2], measured as E_m(1/2) - E_m(0). */
export function spectrum(EJ: number, EC: number): Spec {
  const a = levels(EJ, EC, 0, 3), b = levels(EJ, EC, 0.5, 3);
  return { f01: a[1] - a[0], f12: a[2] - a[1], alpha: a[2] - 2 * a[1] + a[0], disp01: (b[1] - b[0]) - (a[1] - a[0]), disp12: (b[2] - b[1]) - (a[2] - a[1]) };
}
/** Leading-order formulas: f01 = sqrt(8 EJ EC) - EC and anharmonicity about -EC. */
export const f01Approx = (EJ: number, EC: number) => Math.sqrt(8 * EJ * EC) - EC;
/** Charge dispersion of level m from the large EJ/EC expansion (Koch et al. 2007), as I recall it. */
export function dispersionApprox(EJ: number, EC: number, m: number): number {
  let fact = 1; for (let i = 2; i <= m; i++) fact *= i;
  return ((m % 2 ? -1 : 1) * EC * Math.pow(2, 4 * m + 5) / fact) * Math.sqrt(2 / Math.PI) * Math.pow(EJ / (2 * EC), m / 2 + 0.75) * Math.exp(-Math.sqrt(8 * EJ / EC));
}

export type Pulse = { tg: number; alpha: number; drag: number }; // tg in ns, alpha in rad/ns, drag = scale of the derivative quadrature (0 off, 1 first-order)
/** Gaussian envelope with sigma = tg/4, truncated, area scaled to the target angle. */
function envelope(tg: number, theta: number) {
  const sig = tg / 4, n = 400, dt = tg / n; let area = 0;
  for (let i = 0; i < n; i++) { const t = (i + 0.5) * dt - tg / 2; area += Math.exp(-t * t / (2 * sig * sig)) * dt; }
  const A = theta / area;
  return { A, sig, f: (t: number) => A * Math.exp(-Math.pow(t - tg / 2, 2) / (2 * sig * sig)), df: (t: number) => -A * ((t - tg / 2) / (sig * sig)) * Math.exp(-Math.pow(t - tg / 2, 2) / (2 * sig * sig)) };
}
type V3 = { r: number[]; i: number[] };
/** Evolve |0> under the rotating-frame three-level Hamiltonian by RK4. Returns the final populations and the state. */
export function drivePulse(p: Pulse, theta = Math.PI, steps = 2000): { pop: number[]; state: V3 } {
  const e = envelope(p.tg, theta), dt = p.tg / steps;
  const H = (t: number) => { const ox = e.f(t), oy = p.drag ? -p.drag * e.df(t) / p.alpha : 0; return { ox, oy }; };
  // dpsi/dt = -i H psi, H = alpha|2><2| + ox/2 X + oy/2 Y. X = |0><1| + s|1><2| + h.c.,  Y = -i|0><1| - i s|1><2| + h.c., s = sqrt 2.
  const s = Math.SQRT2;
  const deriv = (t: number, y: V3): V3 => {
    const { ox, oy } = H(t), a = y.r, b = y.i;
    // matrix elements: H01 = (ox + i oy)/2 with convention (X - iY...) chosen so that Y|1> component carries +i on |0><1|
    const h01r = ox / 2, h01i = -oy / 2; // <0|H|1> = ox/2 - i oy/2 ; <1|H|0> = conjugate
    const h12r = s * ox / 2, h12i = -s * oy / 2;
    const out: V3 = { r: [0, 0, 0], i: [0, 0, 0] };
    // (H psi)_0 = h01 psi1 ; (H psi)_1 = conj(h01) psi0 + h12 psi2 ; (H psi)_2 = conj(h12) psi1 + alpha psi2
    const hr = [h01r * a[1] - h01i * b[1], h01r * a[0] + h01i * b[0] + h12r * a[2] - h12i * b[2], h12r * a[1] + h12i * b[1] + p.alpha * a[2]];
    const hi = [h01r * b[1] + h01i * a[1], h01r * b[0] - h01i * a[0] + h12r * b[2] + h12i * a[2], h12r * b[1] - h12i * a[1] + p.alpha * b[2]];
    for (let k = 0; k < 3; k++) { out.r[k] = hi[k]; out.i[k] = -hr[k]; }
    return out;
  };
  let y: V3 = { r: [1, 0, 0], i: [0, 0, 0] };
  const add = (u: V3, v: V3, c: number): V3 => ({ r: u.r.map((x, k) => x + c * v.r[k]), i: u.i.map((x, k) => x + c * v.i[k]) });
  for (let k = 0; k < steps; k++) {
    const t = k * dt, k1 = deriv(t, y), k2 = deriv(t + dt / 2, add(y, k1, dt / 2)), k3 = deriv(t + dt / 2, add(y, k2, dt / 2)), k4 = deriv(t + dt, add(y, k3, dt));
    y = { r: y.r.map((x, q) => x + (dt / 6) * (k1.r[q] + 2 * k2.r[q] + 2 * k3.r[q] + k4.r[q])), i: y.i.map((x, q) => x + (dt / 6) * (k1.i[q] + 2 * k2.i[q] + 2 * k3.i[q] + k4.i[q])) };
  }
  return { pop: y.r.map((x, k) => x * x + y.i[k] * y.i[k]), state: y };
}
/** Leakage to |2> and the error of the |1> population (1 - P1 - P2) for an X pi pulse starting in |0>. */
export function piPulseErrors(p: Pulse) { const { pop } = drivePulse(p); return { leak: pop[2], p1: pop[1], p0: pop[0] }; }
/** Idle fidelity of a qubit with T1 and T2 over a time t, same units; the average over the Bloch sphere (see the decoherence lab). */
export const idleFidelity = (t: number, T1: number, T2: number) => (3 + 2 * Math.exp(-t / T2) + Math.exp(-t / T1)) / 6;
export const twoPi = 2 * Math.PI;
/** Charge dispersion of level m itself: E_m(ng = 1/2) - E_m(ng = 0). */
export function levelDispersion(EJ: number, EC: number, m: number): number { return levels(EJ, EC, 0.5, m + 1)[m] - levels(EJ, EC, 0, m + 1)[m]; }
