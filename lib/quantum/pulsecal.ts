/* Single-qubit pulse calibration building blocks.
   Rotations are stored as unit quaternions q = (w, x, y, z), meaning U = w I - i (x X + y Y + z Z).
   Frequencies are in MHz and times in microseconds, so an angle is 2*pi*frequency*time.
   Driven qubit in the rotating frame: H = 2*pi*[ (Omega/2) X + (delta/2) Z ], so the rotation axis is (Omega, 0, delta). */

const TAU = 2 * Math.PI;
export type Quat = [number, number, number, number];

export function qmul(a: Quat, b: Quat): Quat {
  return [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + b[0] * a[1] + (a[2] * b[3] - a[3] * b[2]),
    a[0] * b[2] + b[0] * a[2] + (a[3] * b[1] - a[1] * b[3]),
    a[0] * b[3] + b[0] * a[3] + (a[1] * b[2] - a[2] * b[1]),
  ];
}

/* Rotation by the angle 2*pi*rate*dt about the axis (ox, oy, oz) / norm. */
function step(ox: number, oy: number, oz: number, dt: number): Quat {
  const r = Math.sqrt(ox * ox + oy * oy + oz * oz);
  if (r === 0) return [1, 0, 0, 0];
  const half = (TAU * r * dt) / 2;
  const s = Math.sin(half) / r;
  return [Math.cos(half), ox * s, oy * s, oz * s];
}

/* Probability of finding |1> after the rotation q acts on |0>. */
export function p1(q: Quat): number { return q[1] * q[1] + q[2] * q[2]; }

/* Process fidelity |Tr(U_t^dagger U)|^2 / 4 of two rotations, which is the squared dot product of the quaternions. */
export function processFidelity(a: Quat, b: Quat): number {
  const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  return d * d;
}
/* Average gate infidelity of a single qubit is 2/3 of the process infidelity. */
export function avgInfidelity(a: Quat, b: Quat): number { return Math.max(0, (2 / 3) * (1 - processFidelity(a, b))); }

export type Shape = "square" | "gaussian" | "hann";
function envelope(shape: Shape, u: number): number {
  if (shape === "square") return 1;
  if (shape === "gaussian") { const z = (u - 0.5) * 6; return Math.exp(-0.5 * z * z); }
  const s = Math.sin(Math.PI * u); return s * s;
}
const shapeMean = (shape: Shape): number => { const n = 2000; let a = 0; for (let k = 0; k < n; k++) a += envelope(shape, (k + 0.5) / n); return a / n; };

/* Peak Rabi rate that gives a rotation of angle theta (radians) in a pulse of length T microseconds. */
export function peakRate(shape: Shape, theta: number, T: number): number { return theta / (TAU * T * shapeMean(shape)); }

/* Rotation produced by a pulse. theta: ideal angle about X. ampErr: relative amplitude error. delta: detuning in MHz. */
export function pulse(shape: Shape, theta: number, T: number, ampErr: number, delta: number, steps = 400): Quat {
  const om = peakRate(shape, theta, T) * (1 + ampErr);
  let q: Quat = [1, 0, 0, 0];
  const dt = T / steps;
  for (let k = 0; k < steps; k++) q = qmul(step(om * envelope(shape, (k + 0.5) / steps), 0, delta, dt), q);
  return q;
}
export const idealX = (theta: number): Quat => [Math.cos(theta / 2), Math.sin(theta / 2), 0, 0];

/* ---------- Rabi oscillation with a square pulse ---------- */
export function rabiP1(omega: number, delta: number, t: number): number {
  const w = Math.hypot(omega, delta);
  if (w === 0) return 0;
  const s = Math.sin(Math.PI * w * t);
  return (omega * omega) / (w * w) * s * s;
}
/* First time of maximum population, 1/(2 Omega_eff), and the maximum itself. */
export function rabiFirstMax(omega: number, delta: number): { t: number; p: number } {
  const w = Math.hypot(omega, delta);
  return { t: 1 / (2 * w), p: (omega * omega) / (w * w) };
}

/* ---------- Ramsey ---------- */
export function ramseyP1(delta: number, tau: number, t2star: number): number {
  const c = Math.exp(-Math.pow(tau / t2star, 2));
  return 0.5 * (1 + c * Math.cos(TAU * delta * tau));
}
/* Standard error of a detuning measured at the steepest point of the fringe with M shots. */
export function ramseySigma(tau: number, t2star: number, shots: number): number {
  const c = Math.exp(-Math.pow(tau / t2star, 2));
  return 1 / (TAU * tau * c * Math.sqrt(shots));
}
/* Delay that minimises that error, and the minimum, which is sqrt(2e) / (2 pi T2* sqrt(M)). */
export function ramseyBest(t2star: number, shots: number): { tau: number; sigma: number } {
  const tau = t2star / Math.SQRT2;
  return { tau, sigma: ramseySigma(tau, t2star, shots) };
}

/* ---------- Error amplification ---------- */
/* An ideal pi/2 pulse followed by N (even) pulses of angle pi(1 + eps). The signal contrast falls by c per pulse. */
export function amplifyP1(N: number, eps: number, c: number): number {
  return 0.5 * (1 + Math.pow(c, N) * Math.sin(N * Math.PI * eps));
}
/* Standard error of eps near eps = 0 from M shots: 1 / (N pi c^N sqrt(M)). */
export function amplifySigma(N: number, c: number, shots: number): number {
  return 1 / (N * Math.PI * Math.pow(c, N) * Math.sqrt(shots));
}
export function amplifyBestN(c: number): number { return -1 / Math.log(c); }
