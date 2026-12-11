export const METRO_REVIEWED = "December 2026";

export type MSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "fisher" | "noise" | "runs" | "squeeze";
};

export type MetroGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: MSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "V. Giovannetti, S. Lloyd and L. Maccone, “Quantum-enhanced measurements: beating the standard quantum limit” (2004)", note: "Standard reference for the standard quantum limit and the Heisenberg limit. Cited from memory." },
  { label: "C. Caves, “Quantum-mechanical noise in an interferometer” (1981)", note: "Showed that squeezed light can reduce interferometer noise. Cited from memory." },
  { label: "M. Kitagawa and M. Ueda, “Squeezed spin states” (1993)", note: "Introduced one-axis twisting and spin squeezing. Cited from memory." },
  { label: "D. Wineland, J. Bollinger, W. Itano, F. Moore and D. Heinzen, “Spin squeezing and reduced quantum noise in spectroscopy” (1992, 1994)", note: "The squeezing parameter used here. Cited from memory." },
  { label: "C. Degen, F. Reinhard and P. Cappellaro, “Quantum sensing”, Reviews of Modern Physics (2017)", note: "A broad review of quantum sensors and their limits. Cited from memory." },
  { label: "L. Pezzè, A. Smerzi, M. Oberthaler, R. Schmied and P. Treutlein, “Quantum metrology with nonclassical states of atomic ensembles”, Reviews of Modern Physics (2018)", note: "Review of entangled and squeezed atomic probes. Cited from memory." },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information", note: "Background on states and measurement." },
];

const DEMO = `import numpy as np
from math import comb

# ---- probe states and quantum Fisher information F = 4 Var(Jz) -------------------------------
def jz_values(N):
    return np.array([bin(i).count("1") - N / 2 for i in range(2 ** N)])

def fisher(psi, N):
    m, p = jz_values(N), np.abs(psi) ** 2
    return 4 * (p @ m ** 2 - (p @ m) ** 2)

def product(N): return np.ones(2 ** N) / np.sqrt(2 ** N)
def ghz(N):
    s = np.zeros(2 ** N); s[0] = s[-1] = 1 / np.sqrt(2); return s

for N in (2, 4, 8):
    print(f"N={N}:  product F = {fisher(product(N), N):.1f}   GHZ F = {fisher(ghz(N), N):.1f}")

# ---- GHZ parity readout: signal and error propagation ----------------------------------------
def parity(psi, N, phi):
    phased = psi * np.exp(-1j * phi * jz_values(N))
    return float(np.real(np.vdot(phased, phased[::-1])))      # <X x X x ... x X>

N = 5
phi0, h = np.pi / (2 * N), 1e-6
slope = (parity(ghz(N), N, phi0 + h) - parity(ghz(N), N, phi0 - h)) / (2 * h)
err = np.sqrt(1 - parity(ghz(N), N, phi0) ** 2) / abs(slope)
print(f"GHZ N={N}: parity = {parity(ghz(N), N, 0.4):.6f} (cos(N phi) = {np.cos(N * 0.4):.6f}),  single-run error {err:.6f} (1/N = {1 / N:.6f})")

# ---- independent dephasing on a density matrix: signal shrinks by (1 - 2p)^N ------------------
def dephase(rho, N, p):
    for q in range(N):
        z = np.diag([(-1) ** ((i >> q) & 1) for i in range(2 ** N)])
        rho = (1 - p) * rho + p * z @ rho @ z
    return rho

N, p, phi = 3, 0.1, 0.4
psi = ghz(N) * np.exp(-1j * phi * jz_values(N))
rho = dephase(np.outer(psi, psi.conj()), N, p)
X = np.eye(2 ** N)[::-1]
print(f"dephased GHZ parity {np.real(np.trace(rho @ X)):.6f}   (1-2p)^N cos(N phi) = {(1 - 2 * p) ** N * np.cos(N * phi):.6f}")

# ---- one-axis twisting in the symmetric subspace ----------------------------------------------
def squeezing(N, mu):
    j = N / 2
    m = np.arange(N + 1) - j
    psi = np.sqrt([comb(N, k) for k in range(N + 1)]) / 2 ** (N / 2) * np.exp(-1j * mu * m ** 2)
    jp = np.zeros((N + 1, N + 1))
    for k in range(N):
        jp[k + 1, k] = np.sqrt(j * (j + 1) - m[k] * (m[k] + 1))
    J = [(jp + jp.T) / 2, (jp - jp.T) / 2j, np.diag(m)]
    mean = np.array([np.real(np.vdot(psi, A @ psi)) for A in J])
    cov = np.array([[np.real(np.vdot(psi, (A @ B + B @ A) @ psi)) / 2 for B in J] for A in J]) - np.outer(mean, mean)
    n = mean / np.linalg.norm(mean)
    P = np.eye(3) - np.outer(n, n)                      # project onto the plane perpendicular to the mean spin
    vals = np.sort(np.linalg.eigvalsh(P @ cov @ P))
    return N * vals[1] / np.linalg.norm(mean) ** 2      # smallest nonzero eigenvalue (one is zero along n)

print(f"N=50, mu=0:       xi^2 = {squeezing(50, 0.0):.4f}")
print(f"N=50, mu=0.0774:  xi^2 = {squeezing(50, 0.07738):.4f}   phase error xi/sqrt(N) = {np.sqrt(squeezing(50, 0.07738) / 50):.5f}  (standard limit {1 / np.sqrt(50):.5f})")
`;

export const guides: MetroGuide[] = [
  {
    slug: "what-is-quantum-metrology",
    title: "What is quantum metrology?",
    summary: "Quantum metrology is the science of measuring things as precisely as quantum mechanics allows. This guide explains the standard quantum limit, the Heisenberg limit and the idea that entanglement can lower the error.",
    minutes: 9,
    sections: [
      {
        h: "The task",
        p: [
          "Many measurements come down to one number: a phase. An atomic clock compares the phase that an atom’s superposition has picked up against a reference. A magnetometer reads a magnetic field from the phase that a spin accumulates while it precesses. An interferometer reads a length from the phase difference between two light paths. In each case a probe is prepared, allowed to evolve for a time, and then measured, and the result is a noisy estimate of the phase φ.",
          "The question of quantum metrology is how small the error in φ can be, given a fixed number of probes N, a fixed time and a fixed number of repetitions.",
        ],
      },
      {
        h: "The standard quantum limit",
        p: [
          "Take N qubits, each prepared in an equal superposition of 0 and 1. Each picks up the phase φ between its two components. Measure each one on its own. A single qubit measured this way gives an error of about 1 radian, and averaging N independent results reduces it by √N. The error is 1/√N. This is the standard quantum limit, also called the shot-noise limit. It is what independent probes can do, quantum or classical, and the lab’s exact calculation confirms the number: for eight separate qubits the best possible error from one run is 1/√8 = 0.354 radians.",
        ],
      },
      {
        h: "The Heisenberg limit",
        p: [
          "If the N probes are entangled, the phase of the whole can accumulate N times faster. A GHZ state, an equal superposition of all qubits in 0 and all in 1, picks up N times the phase between its two components. Measured in the right way, it gives an error of 1/N. This is the Heisenberg limit, and it is the best that quantum mechanics allows for N probes used once each. For eight qubits the best error from one run is 1/8 = 0.125 radians, 2.8 times better than the standard limit. For 100 qubits the gain would be 10 times.",
          "The table gives exact values from the lab for a range of N. The Fisher information F measures how much a probe can tell us, and the best error from one run is 1/√F. Separate qubits give F = N. A GHZ state gives F = N².",
        ],
        table: "fisher",
      },
      {
        h: "What stands in the way",
        list: [
          "Entangled states are fragile. Noise on any one of N qubits damages a GHZ state’s signal, so the advantage fades with N. The dephasing guide measures this.",
          "Making large entangled states is hard. Entangled states of a few tens of qubits have been made, as far as I recall, and hundreds are far off.",
          "Some entangled states, such as spin-squeezed states, are easier to make and tolerate noise better, but do not reach the Heisenberg limit.",
          "The phase has to be read out with the right measurement. The Fisher information is a ceiling, and a poor readout wastes it.",
        ],
        callout: "Separate probes: error 1/√N. Entangled probes: down to 1/N. The gap is the promise of quantum metrology, and noise is its difficulty.",
      },
    ],
    tryIt: [
      { label: "Lab, Probes tab: slide N and compare separate qubits with one GHZ state", href: "/quantum-metrology-lab" },
      { label: "Calculator: Quantum sensing precision", href: "/calculators/quantum-sensing-precision-calculator" },
      { label: "Dictionary: Quantum sensing", href: "/dictionary/quantum-sensing" },
    ],
    faq: [
      { q: "Is the Heisenberg limit a real law?", a: "It is a bound on how well a phase can be estimated with N probes used once, derived from the quantum Fisher information. Schemes that use probes repeatedly or sequentially count resources differently." },
      { q: "Does entanglement always help?", a: "Not with noise. Without noise the gain grows with N. With noise there is a best amount of entanglement, and beyond it the signal loss outweighs the gain." },
      { q: "Is this the same as quantum computing?", a: "No. It uses the same quantum states, but the goal is to measure a physical quantity, not to compute." },
    ],
    related: ["quantum-fisher-information-and-the-limits", "ghz-states-and-parity-readout", "dephasing-and-the-limits-of-entanglement"],
  },
  {
    slug: "quantum-fisher-information-and-the-limits",
    title: "Quantum Fisher information and the limits",
    summary: "The quantum Fisher information is four times the variance of the generator. It sets the best error any measurement can reach. This guide derives the product and GHZ values and checks them numerically.",
    minutes: 9,
    sections: [
      {
        h: "From variance to a bound",
        p: [
          "The phase is imprinted by the operator exp(−iφJz), where Jz is half the sum of the Z operators of all qubits. The state carries information about φ only if it changes when φ changes, and the size of the change is governed by how widely spread the values of Jz are in the state. For a pure state, the quantum Fisher information is four times the variance of Jz.",
          "The Cramér–Rao bound then says that the error of any unbiased estimate of φ, from M independent repetitions of the experiment with any measurement, is at least 1/√(M F). So the Fisher information is a ceiling that no readout can beat, and the only question is how close a readout comes.",
        ],
        formula: ["F = 4 Var(Jz)", "error in φ  ≥  1 / √(M F)"],
      },
      {
        h: "Two values to remember",
        p: [
          "For N separate qubits, each in an equal superposition, the Z values are independent coin flips. Each contributes a variance of 1/4, the total variance is N/4, and F = N. For a GHZ state the two components have Jz equal to −N/2 and +N/2, each with chance one half, so the variance is (N/2)² and F = N². These are the standard quantum limit and the Heisenberg limit. The lab confirms them exactly, from the full 2^N amplitudes, for every N from 1 to 10.",
        ],
      },
      {
        h: "In between",
        p: [
          "Variances of independent parts add. A GHZ state on k qubits next to N − k separate qubits has F = k² + (N − k). N/k independent GHZ groups of size k give F = (N/k) k² = N k. The lab checks both formulas for every N up to 10 and every k. Entanglement therefore helps in proportion to how many qubits share it. Doubling the size of the groups doubles F, up to the limit N² when k = N.",
          "The table above shows the pairs and partial-GHZ cases for N up to 12. At N = 12, one GHZ state has F = 144, six independent pairs have F = 24, a GHZ on six qubits plus six separate ones has F = 42, and twelve separate qubits have F = 12.",
        ],
        table: "fisher",
      },
      {
        h: "A ceiling, not a recipe",
        list: [
          "The bound says the best possible error. It does not say how to reach it. For GHZ states the readout that reaches it is the parity of all qubits, treated in the next guide.",
          "The bound is for a pure state and a known generator. With noise it is lower, and the dephasing guide quantifies that for one model.",
          "Repeating the experiment M times improves the error by 1/√M, whichever probe is used. Entanglement and repetition are separate sources of gain.",
          "Counting resources matters. A fair comparison counts the number of probes N and the total time, and the lab does it for N qubits and one run.",
        ],
        callout: "F = 4 Var(Jz). N separate qubits give F = N. One GHZ state gives F = N². Groups of k give F = N k. All verified from the full state vector.",
      },
    ],
    tryIt: [
      { label: "Lab, Probes tab: set a group size k and compare F with the formula", href: "/quantum-metrology-lab" },
      { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
    ],
    faq: [
      { q: "Why four times the variance?", a: "It is the normalisation that makes F equal to the classical Fisher information of the best measurement. The factor depends on the convention for the generator, and here the generator is Jz with half-integer eigenvalues." },
      { q: "What if the state is mixed?", a: "The formula changes. The quantum Fisher information of a mixed state is lower than the variance formula suggests, which is why noise hurts." },
      { q: "Can F exceed N²?", a: "Not for N qubits and the generator Jz, since the largest possible variance is (N/2)². Other resources, such as using the probes several times, change the count." },
    ],
    related: ["what-is-quantum-metrology", "ghz-states-and-parity-readout", "spin-squeezing"],
  },
  {
    slug: "ghz-states-and-parity-readout",
    title: "GHZ states and parity readout",
    summary: "A GHZ state accumulates N times the phase, and measuring the parity of all qubits reads it. The error is exactly 1/N. This guide derives it, shows the check, and explains the catch: the signal repeats N times as fast.",
    minutes: 9,
    sections: [
      {
        h: "The state and its phase",
        p: [
          "The GHZ state is (|00…0⟩ + |11…1⟩)/√2. When the phase φ acts, each qubit in state 1 picks up the phase relative to 0, so the two components pick up phases 0 and Nφ relative to each other. After the phase, the state is (|00…0⟩ + e^{−iNφ}|11…1⟩)/√2, and the information about φ is carried by that relative phase, enlarged N times.",
        ],
      },
      {
        h: "Parity readout",
        p: [
          "To read the relative phase, measure the operator that is X on every qubit. Its eigenvalue is +1 or −1, the parity. For the phased GHZ state the average is cos(Nφ). The lab’s exact calculation confirms it to rounding error for N = 2, 3, 5 and 8, and the Python script in the last guide confirms it for N = 5.",
          "Each run gives +1 or −1. The chance of +1 is (1 + cos Nφ)/2, and the variance of a single outcome is 1 − cos²(Nφ) = sin²(Nφ). The slope of the average with respect to φ is N sin(Nφ). Error propagation then gives the phase error from one run as the square root of the variance divided by the slope, which is sin(Nφ) over N sin(Nφ), that is exactly 1/N, whatever φ is, as long as the sine is not zero. The lab confirms by numerical differentiation that the single-run error is 0.5, 0.3333, 0.2000 and 0.1250 for N = 2, 3, 5 and 8, equal to 1/N to nine digits.",
        ],
        formula: ["signal = cos(Nφ),    variance = sin²(Nφ),    slope = N sin(Nφ)", "error in φ from one run = √variance / |slope| = 1/N"],
      },
      {
        h: "The wrong readout wastes it",
        p: [
          "Parity is a joint measurement of all qubits. For N separate qubits the same parity measurement gives cos^N(φ), a signal that is nearly flat except close to φ = 0, and it is not the way to read independent qubits. For those, each qubit is measured on its own, and the lab’s checks confirm that the product-state parity is exactly cos^N(φ). The readout has to match the state.",
          "For the GHZ state there is also a practical difficulty: a joint parity measurement of N qubits is itself a hard operation to do cleanly, and errors in it reduce the visibility.",
        ],
      },
      {
        h: "The catch: a signal that repeats",
        p: [
          "The signal cos(Nφ) has a period of 2π/N, N times shorter than for one qubit. A reading of the parity fixes Nφ modulo 2π, so it fixes φ only modulo 2π/N. If φ could be anywhere in [0, 2π), a GHZ measurement alone cannot say which of the N possible values is right. The estimate is valid only inside a window of width 2π/N, which must be known in advance. This is the fringe ambiguity, and the fifth guide shows how it is handled in practice.",
        ],
        callout: "A GHZ state turns phase φ into Nφ. Parity readout gives error 1/N exactly, but φ is known only modulo 2π/N.",
      },
    ],
    tryIt: [
      { label: "Lab, Fringes tab: set k = 8 and read the period of the signal", href: "/quantum-metrology-lab" },
      { label: "Circuit builder: GHZ state example", href: "/circuit-builder/examples#ghz-state" },
      { label: "Entanglement visualizer: GHZ, W states and monogamy", href: "/entanglement-visualizer/ghz-w-states-and-monogamy" },
    ],
    faq: [
      { q: "Why is the error independent of φ?", a: "With perfect visibility, the variance and the slope both scale with sin(Nφ) and cancel. With noise the best phase is where the signal is steepest and the result depends on φ." },
      { q: "Does a W state work too?", a: "Not for this phase generator. A W state has a single excitation, so Jz has no spread and the Fisher information is zero for Jz." },
      { q: "What is a NOON state?", a: "The same structure with photons in two modes: all N in one mode or all N in the other. It gives the same N-fold phase." },
    ],
    related: ["quantum-fisher-information-and-the-limits", "dephasing-and-the-limits-of-entanglement", "repeated-runs-and-fringe-ambiguity"],
  },
  {
    slug: "dephasing-and-the-limits-of-entanglement",
    title: "Dephasing and the limits of entanglement",
    summary: "Noise multiplies a GHZ state’s signal by (1 − 2p)^N. The 1/N error then turns into a trade-off, with a best group size. This guide measures it.",
    minutes: 10,
    sections: [
      {
        h: "The noise model",
        p: [
          "Suppose each qubit independently suffers a Z flip with chance p during the probe time. A single qubit’s signal, its X average, shrinks by 1 − 2p. For N separate qubits that gives an error per run of 1/(√N (1 − 2p)) at the best phase.",
          "For a GHZ state, a Z flip on any of the N qubits exchanges the sign of the relative phase between the two components. The coherence survives only when an even number of flips happen, and averaging gives a shrinkage of (1 − 2p)^N. The parity signal becomes (1 − 2p)^N cos(Nφ). The lab checks this against an exact density-matrix calculation, applying the noise to each qubit in turn, for N = 2, 3 and 4 and several p and φ. The result agrees to rounding error, and the Python script in the last guide does the same for N = 3 and p = 0.1, giving 0.185527 both ways.",
        ],
        formula: ["separate qubits:   error = 1 / (√N (1 − 2p))", "one GHZ state:   error = 1 / (N (1 − 2p)^N)    at the best phase"],
      },
      {
        h: "A trade-off",
        p: [
          "The GHZ error 1/(N v^N), with v = 1 − 2p, falls as N grows but the factor v^N pushes it up. Compare it with separate qubits. At p = 0.01 and N = 16, separate qubits give 0.2551 and a GHZ state gives 0.0864, which is 3.0 times better. At N = 25 the GHZ error is 0.0663, and it keeps falling until about N = 50, where it is about 0.055, then rises again, because each added qubit multiplies the signal by 0.98 and the loss eventually outweighs the gain.",
          "The GHZ state beats separate qubits only while √N v^(N−1) is greater than one. The table gives the largest N for which this holds. At p = 0.001 it still holds beyond N = 400, at p = 0.005 up to N = 281, at p = 0.01 up to 119, at p = 0.02 up to 48 and at p = 0.05 only up to 13.",
        ],
      },
      {
        h: "Use groups",
        p: [
          "Instead of one big GHZ state, use independent GHZ groups of size k. With g = ⌊N/k⌋ groups the error is 1/(√g k v^k). For a fixed total, the group size should be chosen to minimise it. Treating k as continuous, the best is k = 1/(2 ln(1/v)). At p = 0.01 that is about 24.7, at p = 0.02 about 12.3 and at p = 0.05 about 4.7.",
          "For N = 64 the lab searches over whole group sizes, since the groups must fit. The best sizes are 64 at p = 0.001, 64 at 0.005, 21 at 0.01, 16 at 0.02 and 4 at 0.05, giving gains over 64 separate qubits of 7.05, 4.25, 3.04, 2.17 and 1.46 times. The size 21 at p = 0.01, not 25, is the effect of whole groups: three groups of 21 use 63 qubits, while groups of 25 would leave 14 qubits unused.",
        ],
        table: "noise",
      },
      {
        h: "What this says about real sensors",
        list: [
          "At 5 per cent dephasing the best group size is only 4 qubits and the gain over separate qubits is 1.5 times. This is one reason why entangled sensors have found it hard to outperform simpler ones.",
          "The advantage of entanglement is greatest where noise is smallest, which is why experiments aim for short probe times and well-isolated systems.",
          "Other noise changes the picture. Loss of a photon or atom is more damaging to some entangled states than dephasing is. This lab models only independent dephasing, and its numbers do not apply to other noise.",
        ],
        callout: "Under dephasing p, a GHZ signal falls as (1 − 2p)^N. The best entangled group has about 1/(2 ln(1/(1 − 2p))) qubits, which is 25 at 1% and 5 at 5%.",
      },
    ],
    tryIt: [
      { label: "Lab, Dephasing tab: raise p from 0.001 to 0.05 and watch the best group shrink", href: "/quantum-metrology-lab" },
      { label: "Quantum Noise Lab: dephasing and T2", href: "/quantum-noise-lab" },
      { label: "Hype cycle: quantum sensing", href: "/hype-cycle/quantum-sensing" },
    ],
    faq: [
      { q: "Is the optimum exactly 1/(2 ln(1/v))?", a: "For a continuous group size and a total large enough to fit it, yes. The lab uses whole groups, so its best size differs a little." },
      { q: "Why does a bigger group lose more?", a: "A single flip anywhere in the group scrambles the relative phase, and the chance of at least one flip rises with the group size." },
      { q: "Does this apply to all noise?", a: "No. It is for independent Z flips only. Correlated noise, loss or amplitude damping give different trade-offs." },
    ],
    related: ["ghz-states-and-parity-readout", "repeated-runs-and-fringe-ambiguity", "spin-squeezing"],
  },
  {
    slug: "repeated-runs-and-fringe-ambiguity",
    title: "Repeated runs and fringe ambiguity",
    summary: "Real experiments repeat the measurement and estimate the phase from the counts. This guide simulates that, compares the spread with the formula, and explains how the ambiguity of a fast fringe is resolved.",
    minutes: 9,
    sections: [
      {
        h: "From counts to an estimate",
        p: [
          "In one run of the GHZ parity measurement the result is +1 or −1. Repeat M times, take the average m of the results, and the estimate is φ̂ = arccos(m/V)/k, where V is the signal’s visibility and k the size of the GHZ state. This is the principal branch of the inverse cosine, so φ̂ lies in [0, π/k]. The experimenter has to know that φ is in this window.",
          "The spread of φ̂ over many repetitions of the whole experiment is what the formula 1/(k V √M) predicts, at the best phase kφ = π/2. For perfect visibility and k = 1 it is 1/√M, the usual shot noise.",
        ],
      },
      {
        h: "Simulated",
        p: [
          "The lab simulates 3,000 complete experiments, each of M = 400 runs, with fixed seeds, for GHZ sizes 1, 2, 4 and 8 and visibilities 1 and 0.8. In every row the spread of the simulated estimates is within 3.3 per cent of the formula. The ratios lie between 0.975 and 1.033, and the remaining difference is the statistical error of estimating a spread from 3,000 trials, which is about 1.3 per cent. The bias of the estimate is below 10⁻³ radians in the checks.",
          "The numbers show the benefit directly. With V = 1, a GHZ state of 8 qubits gives a spread of 0.0065, against 0.0510 for one qubit, a gain of nearly 8 times from the same number of runs. With V = 0.8 for both, the spreads are 0.0077 and 0.0619, still a gain of 8 times, because the visibility cancels in the ratio. The gain from noise-free GHZ is real here, because this table fixes V, and does not include the fall of V with k that the previous guide measured.",
        ],
        table: "runs",
      },
      {
        h: "Fringe ambiguity",
        p: [
          "A larger GHZ state gives a steeper signal but a shorter period, 2π/k. If the phase could lie anywhere, a measurement with k = 8 cannot tell which of eight values is right. There are standard remedies, all with the same structure.",
          "Start with a measurement at small k, say k = 1, which has a period of 2π and so no ambiguity but a large error. It narrows the phase to a window. Then use k = 2, whose period fits inside that window, and narrow it further. Continue with 4, 8 and so on, each time using the previous result to choose the branch. The total number of probes grows geometrically, and the final error is close to the error of the largest k. Schemes of this kind are used in Ramsey spectroscopy and, use the same doubling idea as the phase estimation circuit in the QFT and Phase Estimation Lab, where controlled powers 1, 2, 4, 8 and so on read the phase one binary digit at a time.",
          "The cost is bookkeeping and the risk of a wrong branch. If the early window is too narrow or wrong, every later step confirms the wrong value with high confidence.",
        ],
      },
      {
        h: "What counts as a resource",
        list: [
          "Probes. A fair comparison fixes the total number of qubits, or the total number of probe-uses.",
          "Time. Longer probe times give a larger phase, but the noise grows too, and a short time repeated often is not the same as a long time once.",
          "Runs. Increasing M helps every probe type equally, by 1/√M.",
        ],
        callout: "From M runs, the phase error is 1/(k V √M), confirmed by simulation to within 3.3%. A fast fringe is ambiguous, so larger GHZ states are used after smaller ones have narrowed the range.",
      },
    ],
    tryIt: [
      { label: "Lab, Fringes tab: set k = 4, V = 0.8 and press Run", href: "/quantum-metrology-lab" },
      { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
    ],
    faq: [
      { q: "Why arccos?", a: "The parity average is V cos(kφ), so the phase follows by inverting the cosine, within one half-period." },
      { q: "Is the estimator biased?", a: "Slightly, near the edges of the window. At the best phase the lab’s simulated bias is below a thousandth of a radian." },
      { q: "Why does the ratio scatter around one?", a: "Each ratio compares a spread estimated from 3,000 trials with an exact formula. The trial-to-trial scatter is about 1.3%." },
    ],
    related: ["ghz-states-and-parity-readout", "dephasing-and-the-limits-of-entanglement", "where-quantum-sensing-is-used"],
  },
  {
    slug: "spin-squeezing",
    title: "Spin squeezing: entanglement that scales",
    summary: "Twisting a coherent spin state with Jz² squeezes one spin component and improves the phase error to ξ/√N. This guide computes the best squeezing exactly for up to 500 spins and checks it two ways.",
    minutes: 10,
    sections: [
      {
        h: "The idea",
        p: [
          "Take N spins all pointing along x. This coherent spin state has the standard spread: the variance of Jy or Jz is N/4. Now apply an interaction proportional to Jz², which makes each spin’s precession depend on the total spin in z. The state is twisted, and its uncertainty region, round at the start, is stretched into an ellipse. One of its axes is shorter than N/4.",
          "A phase that rotates the state about the x axis moves it along the short axis if that axis is aligned right, and so is easier to detect. The Wineland squeezing parameter, ξ², is N times the smallest variance of a spin component perpendicular to the mean spin, divided by the squared length of the mean spin. When ξ² is below 1 the state beats the standard limit, and the phase error becomes ξ/√N.",
        ],
        formula: ["U = exp(−i μ Jz²),     ξ² = N · Var(J⊥)min / |⟨J⟩|²,     phase error = ξ / √N"],
      },
      {
        h: "Exact for hundreds of spins",
        p: [
          "The state and the twist are symmetric under swapping spins, so the whole evolution stays in the N + 1 dimensional subspace of states of total spin N/2. The lab works in that subspace, with exact ladder-operator matrices, so N = 500 is as easy as N = 5.",
          "Two independent checks support the code. First, the average spin along x has a closed form for this twist, (N/2) cos^(N−1)(μ), which follows from multiplying independent pair factors and which the engine reproduces to ten digits for N = 2, 3 and 6 at several μ, with the other two components of the mean spin equal to zero. Second, for N = 6 and μ = 0.3 the lab builds the full 64-dimensional state of six separate qubits and computes the mean spin and the smallest variance directly from the sums of Pauli operators. Mean spin 2.387278487677 and smallest variance 0.402995554412 agree with the symmetric-subspace values to all twelve digits shown. A separate NumPy program, in the last guide, gives ξ² = 0.1040 for N = 50 at the best twist, equal to the lab’s value.",
        ],
      },
      {
        h: "How good can it get",
        p: [
          "The table lists the best ξ² over the twist strength for N from 10 to 500, and what it gives. At N = 10, the best ξ² is 0.310 and the phase error is 0.176, which is 1.8 times better than the standard limit 0.316. At N = 100, ξ² is 0.0629, the error 0.0251, 4.0 times better than 0.1. At N = 500, ξ² is 0.0196, the error 0.00626, 7.1 times better than 0.0447. The Heisenberg limit, 1/N, would be 0.002 there, so squeezing gets part of the way: about three times short of it at N = 500.",
          "The fitted slope of log ξ² against log N is −0.709 over this range. The known large-N scaling of the best one-axis twisting is N^(−2/3), as I recall from the literature, so the lab’s fit is a little steeper, and the product ξ² N^(2/3) drifts from 1.44 at N = 10 to 1.23 at N = 500, not yet settled to a constant. I did not run larger N to see it converge. The point is that the phase error ξ/√N scales as N^(−5/6), between the standard limit N^(−1/2) and the Heisenberg limit N^(−1).",
        ],
        table: "squeeze",
      },
      {
        h: "Why squeezing matters",
        list: [
          "It scales with N, so squeezing gains more as the number of spins grows, where fragile GHZ states fall behind under noise.",
          "It can be made in large ensembles of atoms with interactions that are already available, which is why it is pursued for atomic clocks and magnetometers.",
          "It needs the right readout, an axis aligned with the short direction, and a mean spin that is still long. Past the best twist the state wraps around the sphere and the squeezing is lost, as the lab’s curve shows.",
        ],
        callout: "One-axis twisting turns N independent spins into a probe with phase error ξ/√N. At N = 500 the exact best is 7.1 times better than the standard limit and about three times short of the Heisenberg limit.",
      },
    ],
    tryIt: [
      { label: "Lab, Spin squeezing tab: press Jump to the best twist at N = 50 and N = 400", href: "/quantum-metrology-lab" },
      { label: "Future: Quantum sensing", href: "/future/quantum-sensing-future" },
    ],
    faq: [
      { q: "Is ξ² below 1 the same as entanglement?", a: "Yes, for spin-1/2 ensembles, as I recall the result. A coherent spin state is a product state with ξ² = 1, and a state with ξ² < 1 must be entangled." },
      { q: "Why does the mean spin shrink?", a: "Twisting spreads the state over the sphere. The lab shows the length of the mean spin next to the squeezing, and it falls as μ grows." },
      { q: "Does squeezing reach 1/N?", a: "Not in this scheme. Other interactions and protocols can approach the Heisenberg limit, and are harder to build." },
    ],
    related: ["quantum-fisher-information-and-the-limits", "dephasing-and-the-limits-of-entanglement", "where-quantum-sensing-is-used"],
  },
  {
    slug: "where-quantum-sensing-is-used",
    title: "Where quantum sensing is used",
    summary: "Quantum sensors are already in use, mostly without entanglement. This guide separates what is deployed from what the entangled limits promise, using the lab’s numbers for scale.",
    minutes: 8,
    sections: [
      {
        h: "Quantum sensors and quantum-enhanced sensors",
        p: [
          "The word quantum sensing covers two different things. In the first, a quantum system, such as an atom, an ion or a defect in diamond, is used as a very stable reference, because every atom of a species is identical. Atomic clocks are the clearest example. They use no entanglement, and their error follows the standard quantum limit for the number of atoms they interrogate.",
          "In the second, the quantum states are engineered, with entanglement or squeezing, to beat the standard quantum limit. This is quantum-enhanced sensing, and it is the subject of this lab. The two are often mixed up, and most deployed devices belong to the first kind.",
        ],
      },
      {
        h: "Examples, as I recall them",
        list: [
          "Gravitational-wave detectors. Large laser interferometers have used squeezed light to reduce quantum noise, as I recall since around 2019. That is the optical analogue of the squeezing in this lab, applied to light in an interferometer.",
          "Atomic clocks. Optical lattice and ion clocks rely on many atoms or ions. Spin squeezing of atomic ensembles has been demonstrated in laboratory experiments with a view to better clocks, and I do not give specific figures.",
          "Magnetometers. Diamond defects and vapour cells measure magnetic fields. Most work in the standard-limit regime, and entangled variants have been shown in experiments.",
          "Inertial and gravity sensing with cold atoms, for navigation and geology.",
        ],
        p: ["I give these from memory and without numbers. The research and future pages on this site cover the current state."],
      },
      {
        h: "Using the lab’s numbers for scale",
        p: [
          "The lab’s results set expectations. With the standard limit, more precision costs more atoms and more time: ten times the precision needs 100 times the atoms. Entangled GHZ groups can lower this at a modest size, and the lab’s numbers say the gain is a factor of 3 at 1 per cent dephasing and 1.5 at 5 per cent for 64 qubits. Spin squeezing gives gains of 4 at 100 atoms and 7 at 500 in the ideal model, which is a large number if the squeezing survives real conditions.",
          "Real devices have other noise, finite readout efficiency and technical noise that can cancel the quantum gain entirely, so a measured improvement is usually smaller than the ideal. A fair claim of advantage compares against the best classical-state sensor with the same resources.",
        ],
      },
      {
        h: "What to watch for in claims",
        list: [
          "Does the claim compare against the standard quantum limit for the same number of probes and the same time?",
          "Is the enhancement measured, or computed from an ideal model like the one in this lab?",
          "Does it include state preparation and readout noise?",
          "Is the quantum advantage in precision, or in size, cost or stability? The last three are common and valuable, but they are not the Heisenberg scaling of this lab.",
        ],
        callout: "Most deployed quantum sensors use quantum systems as references and do not use entanglement. Entanglement and squeezing can beat the standard quantum limit in principle, and noise decides how much of that survives.",
      },
    ],
    tryIt: [
      { label: "Future: Quantum sensing", href: "/future/quantum-sensing-future" },
      { label: "Hype cycle: Quantum sensing", href: "/hype-cycle/quantum-sensing" },
      { label: "Hype cycle: Atomic clocks and quantum random numbers", href: "/hype-cycle/atomic-clocks-and-quantum-random-numbers" },
      { label: "Institution: IIT Bombay sensing hub", href: "/institutions/iit-bombay-qmet-sensing-hub" },
    ],
    faq: [
      { q: "Is an atomic clock a quantum computer?", a: "No. It is a quantum sensor that uses atoms as a stable reference and does not use entanglement in the standard design." },
      { q: "Do gravitational-wave detectors use entanglement?", a: "They use squeezed light, which is a non-classical state of light. Squeezing is closely related to entanglement but is not the same as the GHZ states of this lab." },
      { q: "Where can I learn about the Indian programme?", a: "The institutions section of this site lists the national sensing hub at IIT Bombay under the National Quantum Mission." },
    ],
    related: ["spin-squeezing", "repeated-runs-and-fringe-ambiguity", "run-a-metrology-calculation-in-code"],
  },
  {
    slug: "run-a-metrology-calculation-in-code",
    title: "Run a metrology calculation in code",
    summary: "A NumPy program computes the Fisher information of product and GHZ states, the GHZ error at 1/N, the dephased signal on a density matrix, and the squeezing of a twisted spin ensemble. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds states over 2^N basis states, computes the variance of Jz, applies the phase and the parity operator, applies independent dephasing to a density matrix, and finally builds the symmetric-subspace matrices to compute the squeezing of a twisted coherent spin state. It needs NumPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: product and GHZ Fisher information 2.0 and 4.0 at N = 2, 4.0 and 16.0 at N = 4, 8.0 and 64.0 at N = 8; GHZ N = 5 parity −0.416147 equal to cos(Nφ), single-run error 0.200000 equal to 1/N; dephased GHZ parity 0.185527 equal to (1 − 2p)^N cos(Nφ); ξ² = 1.0000 at μ = 0 and 0.1040 at μ = 0.0774 for N = 50, a phase error 0.04562 against the standard limit 0.14142.",
      },
      {
        h: "Reading the output",
        list: [
          "The Fisher information values are the lab’s: N for separate qubits, N² for GHZ.",
          "The GHZ parity equals cos(Nφ) and the numerical error propagation equals 1/N, the same result as the lab’s tests.",
          "The dephased value 0.185527 is the density-matrix calculation, and the closed form (1 − 2p)^N cos(Nφ) gives the same.",
          "The squeezing at N = 50 equals the lab’s best value of 0.1040, which the lab finds at a twist of about 0.0774.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change p and N in the dephasing part and compare the density-matrix parity with the formula.",
          "Compute the Fisher information of a GHZ state on k of N qubits, and confirm k² + (N − k).",
          "Scan mu in the squeezing part for N = 50 and find the best twist by hand. It should be near 0.077.",
          "Replace the coherent state with a Dicke state and compute the Fisher information for rotation about x. The result depends on which axis you choose, which is the point of the generator in the first guide.",
        ],
        p: [
          "One thing to watch for in the squeezing code is the choice of the plane perpendicular to the mean spin. After a twist the mean spin stays along x by symmetry, but if you apply the code to other states, use the mean direction as the script does, instead of assuming y and z.",
        ],
        callout: "A short NumPy program reproduces the lab’s Fisher, parity, dephasing and squeezing numbers.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Spin squeezing tab at N = 50", href: "/quantum-metrology-lab" },
      { label: "Guide: Spin squeezing", href: "/quantum-metrology-lab/spin-squeezing" },
    ],
    faq: [
      { q: "Why the vector reversal in the parity function?", a: "The operator X on every qubit flips every bit, so basis state i maps to the state with index 2^N − 1 − i, which is the reversed vector." },
      { q: "Does it scale?", a: "The state-vector parts store 2^N numbers, so they stop near N = 20. The squeezing part uses N + 1 dimensions and handles hundreds of spins." },
      { q: "Is this a quantum program?", a: "No. It is an exact classical calculation of what the probes and measurements would give." },
    ],
    related: ["spin-squeezing", "dephasing-and-the-limits-of-entanglement", "quantum-fisher-information-and-the-limits"],
  },
];
