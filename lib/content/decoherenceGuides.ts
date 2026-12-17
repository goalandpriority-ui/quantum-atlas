import type { Reference } from "@/lib/content/gatesGuide";

export const DECO_REVIEWED = "14 December 2026";

export type DSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "relation" | "ramsey" | "budget" | "fit";
  code?: { title: string; code: string; note?: string }[];
};

export type DecoGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: DSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson and W. D. Oliver, “A quantum engineer’s guide to superconducting qubits” (arXiv 1904.06560)", url: "https://www.arxiv.org/pdf/1904.06560", note: "Review used for the rates Γ1 = 1/T1 and Γ2 = Γ1/2 + Γφ, the bound T2 ≤ 2 T1, the T1, Ramsey, echo and CPMG experiments, the example values T1 = 85 µs and T2E = 120 µs, and the Gaussian decay from 1/f noise." },
  { label: "M. A. Nielsen, “A simple formula for the average gate fidelity of a quantum dynamical operation” (arXiv quant-ph/0205035)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0205035", note: "Used for the relation between average fidelity and entanglement fidelity, F̄ = (d F_e + 1)/(d + 1), which the idle-error formula rests on." },
  { label: "P. V. Klimov et al., “Fluctuations of energy-relaxation times in superconducting qubits” (arXiv 1809.01043)", url: "https://arxiv.org/pdf/1809.01043", note: "Measurements showing T1 varying by up to an order of magnitude, with jumps on 15-minute timescales, traced to two-level-system defects." },
  { label: "L. Viola and S. Lloyd, “Dynamical suppression of decoherence in two-state quantum systems” (arXiv quant-ph/9803057)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/9803057", note: "Early dynamical decoupling: repeated pulses that flip the qubit suppress decoherence when the pulse interval is comparable to the environment’s correlation time." },
  { label: "Qiskit Aer documentation, thermal_relaxation_error", url: "https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.noise.thermal_relaxation_error.html", note: "The T1 and T2 noise channel used in this page’s Python checks, with its rule that T2 must not exceed 2 T1." },
];

const DEMO = `import numpy as np

t1, t2 = 100.0, 80.0          # microseconds
t_phi = 1.0 / (1.0 / t2 - 1.0 / (2.0 * t1))
print("pure dephasing time", round(t_phi, 1))

# idle channel for time t: amplitude damping then phase damping on a qubit
def idle_fidelity(t):
    gamma = 1 - np.exp(-t / t1)
    lam = 1 - np.exp(-2 * t / t_phi)
    kraus = []
    for a in ([[1, 0], [0, np.sqrt(1 - gamma)]], [[0, np.sqrt(gamma)], [0, 0]]):
        for b in ([[1, 0], [0, np.sqrt(1 - lam)]], [[0, 0], [0, np.sqrt(lam)]]):
            kraus.append(np.array(b) @ np.array(a))
    tr = sum(abs(np.trace(k)) ** 2 for k in kraus)
    return (tr + 2) / 6

t = 0.05                      # 50 ns
formula = (3 + 2 * np.exp(-t / t2) + np.exp(-t / t1)) / 6
print("average fidelity, Kraus", round(idle_fidelity(t), 8), " formula", round(formula, 8))
print("error", f"{1 - formula:.3e}", " approx", f"{t / (3 * t2) + t / (6 * t1):.3e}")

# Ramsey with quasi-static detuning noise, averaged over a Gaussian
delta, sigma, tt = 1.0, 0.05, 20.0
z = np.linspace(-6, 6, 4001)
w = np.exp(-z ** 2 / 2)
avg = (w * np.cos((delta + sigma * z) * tt)).sum() / w.sum()
closed = np.exp(-0.5 * sigma ** 2 * tt ** 2) * np.cos(delta * tt)
print("Ramsey average", round(avg, 6), " closed form", round(closed, 6))

# simulated inversion recovery and a simple fit
rng = np.random.default_rng(3)
ts = np.linspace(0, 400, 16)
p = rng.binomial(1000, np.exp(-ts / t1)) / 1000
grid = np.linspace(50, 200, 3001)
sse = [((p - np.exp(-ts / g)) ** 2).sum() for g in grid]
print("fitted T1", round(float(grid[int(np.argmin(sse))]), 1), "microseconds from 1000 shots")
`;

const CHECK1 = `import numpy as np

# Tphi from T1 and T2, and a check that amplitude damping followed by
# phase damping makes the coherence decay as exp(-t/T2).
def tphi(t1, t2):
    r = 1 / t2 - 1 / (2 * t1)
    return float("inf") if r <= 0 else 1 / r

def kraus(t, t1, t2):
    g = 1 - np.exp(-t / t1)
    tp = tphi(t1, t2)
    lam = 0.0 if tp == float("inf") else 1 - np.exp(-2 * t / tp)
    A = [np.array([[1, 0], [0, np.sqrt(1 - g)]]), np.array([[0, np.sqrt(g)], [0, 0]])]
    B = [np.array([[1, 0], [0, np.sqrt(1 - lam)]]), np.array([[0, 0], [0, np.sqrt(lam)]])]
    return [b @ a for a in A for b in B]

plus = np.array([[0.5, 0.5], [0.5, 0.5]])
for t1, t2 in [(100, 200), (100, 80), (100, 40), (50, 30)]:
    tp = tphi(t1, t2)
    worst = 0.0
    for t in np.linspace(0, 300, 31):
        rho = sum(k @ plus @ k.conj().T for k in kraus(t, t1, t2))
        worst = max(worst, abs(2 * abs(rho[0, 1]) - np.exp(-t / t2)))
    print(f"T1={t1} T2={t2} Tphi={'none' if tp == float('inf') else round(tp, 1)} largest gap {worst:.1e}")`;

const CHECK2 = `import numpy as np
from qiskit_aer.noise import thermal_relaxation_error
from qiskit.quantum_info import average_gate_fidelity, Kraus

t1, t2, t = 100.0, 80.0, 0.05   # microseconds
tp = 1 / (1 / t2 - 1 / (2 * t1))
g = 1 - np.exp(-t / t1)
lam = 1 - np.exp(-2 * t / tp)
A = [np.array([[1, 0], [0, np.sqrt(1 - g)]]), np.array([[0, np.sqrt(g)], [0, 0]])]
B = [np.array([[1, 0], [0, np.sqrt(1 - lam)]]), np.array([[0, 0], [0, np.sqrt(lam)]])]
K = [b @ a for a in A for b in B]
kraus_f = (sum(abs(np.trace(k)) ** 2 for k in K) + 2) / 6
formula = (3 + 2 * np.exp(-t / t2) + np.exp(-t / t1)) / 6
aer = average_gate_fidelity(Kraus(thermal_relaxation_error(t1, t2, t).to_quantumchannel()))
print("Tphi", round(tp, 1))
print("Kraus", round(kraus_f, 8), "formula", round(formula, 8), "Qiskit Aer", round(aer, 8))
try:
    thermal_relaxation_error(100, 250, t)
    print("T2 = 250 accepted")
except Exception as e:
    print("T2 = 250 rejected:", type(e).__name__)`;

const CHECK3 = `import numpy as np

# Ramsey envelope with a Gaussian detuning wander, and the 1/e time T2*.
d, s, t = 1.0, 0.05, 20.0
z = np.linspace(-8, 8, 8001)
w = np.exp(-z ** 2 / 2)
num = (w * np.cos((d + s * z) * t)).sum() / w.sum()
print("numerical", round(num, 6), "closed", round(np.exp(-s * s * t * t / 2) * np.cos(d * t), 6))

def t2star(t2, sig):
    lo, hi = 0.0, t2
    for _ in range(200):
        m = (lo + hi) / 2
        if m / t2 + sig * sig * m * m / 2 < 1:
            lo = m
        else:
            hi = m
    return lo

for sig in [0, 0.01, 0.02, 0.05, 0.1]:
    v = t2star(80, sig)
    print(f"sigma {sig}: T2* {v:.1f} us, ratio {v / 80:.2f}")`;

const CHECK4 = `import numpy as np

# 2000 simulated inversion-recovery experiments per shot count.
# True T1 = 100 us, 16 delays from 0 to 400 us, amplitude 1, offset 0.
rng = np.random.default_rng(2026)
ts = np.linspace(0, 400, 16)
grid = np.exp(np.linspace(np.log(30), np.log(300), 20001))
model = np.exp(-ts[None, :] / grid[:, None])
for shots in [20, 100, 1000, 5000]:
    fits = []
    for _ in range(2000):
        p = rng.binomial(shots, np.exp(-ts / 100)) / shots
        fits.append(grid[np.argmin(((model - p) ** 2).sum(axis=1))])
    fits = np.array(fits)
    print(f"{shots} shots: mean {fits.mean():.2f}, spread {fits.std(ddof=1):.2f} us")`;

const CHECK5 = `import numpy as np
from qiskit_aer.noise import thermal_relaxation_error
from qiskit.quantum_info import DensityMatrix, Operator

t1, t2 = 100.0, 80.0
one = DensityMatrix.from_label("1")
for t in [0, 50, 100, 200]:
    ch = thermal_relaxation_error(t1, t2, t).to_quantumchannel()
    p1 = one.evolve(ch).probabilities()[1]
    print(f"T1 run t={t}: P(1) {p1:.4f}  exp(-t/T1) {np.exp(-t / t1):.4f}")

def rz(phi):
    return Operator(np.diag([np.exp(-0.5j * phi), np.exp(0.5j * phi)]))
H = Operator(np.array([[1, 1], [1, -1]]) / np.sqrt(2))
X = Operator(np.array([[0, 1], [1, 0]]))
t, delta = 40.0, 0.3
for name, seq in [("Ramsey", [("wait", t)]), ("echo", [("wait", t / 2), ("x", 0), ("wait", t / 2)])]:
    rho = DensityMatrix.from_label("0").evolve(H)
    for kind, dt in seq:
        if kind == "x":
            rho = rho.evolve(X)
        else:
            rho = rho.evolve(rz(delta * dt)).evolve(thermal_relaxation_error(t1, t2, dt).to_quantumchannel())
    if name == "echo":
        rho = rho.evolve(X)
    rho = rho.evolve(H)
    print(f"{name}: P(0) {rho.probabilities()[0]:.4f}")
print("0.5(1+exp(-t/T2)cos(delta t))", round(0.5 * (1 + np.exp(-t / t2) * np.cos(delta * t)), 4), " 0.5(1+exp(-t/T2))", round(0.5 * (1 + np.exp(-t / t2)), 4))`;

const CHECK6 = `import numpy as np

def err(t, t1, t2):
    return 1 - (3 + 2 * np.exp(-t / t2) + np.exp(-t / t1)) / 6

def approx(t, t1, t2):
    return t / (3 * t2) + t / (6 * t1)

for t1, t2, ns in [(100, 80, 50), (100, 80, 500), (20, 15, 50), (300, 300, 50)]:
    t = ns / 1000
    print(f"T1={t1} T2={t2} {ns} ns: exact {err(t, t1, t2):.3e} approx {approx(t, t1, t2):.3e}")
lo, hi = 0.0, 10.0
for _ in range(200):
    m = (lo + hi) / 2
    lo, hi = (m, hi) if err(m, 100, 80) < 1e-3 else (lo, m)
print("idle time for 1e-3 at T1=100, T2=80:", round(lo * 1000), "ns")`;

export const guides: DecoGuide[] = [
  {
    slug: "t1-t2-and-pure-dephasing",
    title: "T1, T2 and pure dephasing",
    summary: "T1 is the energy relaxation time, T2 the coherence time, and pure dephasing fills the gap between them. This guide gives the relation, the limit T2 at most 2 T1 and what each number says about a qubit.",
    minutes: 8,
    sections: [
      {
        h: "Three times",
        list: [
          "T1: the time over which an excited qubit decays toward its ground state. After time t the chance of still being excited is e^(−t/T1).",
          "T2: the time over which a superposition keeps its phase relationship. The off-diagonal element of the density matrix, the coherence, shrinks as e^(−t/T2).",
          "Tφ: the pure dephasing time, the part of the coherence loss that does not involve energy loss.",
        ],
        p: ["The Quantum Noise Lab covers the same quantities from the noise-model side. This lab concentrates on how they are measured, fitted and turned into gate budgets."],
      },
      {
        h: "The relation",
        p: [
          "Energy relaxation also destroys coherence, at half the rate, because the amplitude of the excited state decays as e^(−t/(2T1)). Adding independent pure dephasing gives 1/T2 = 1/(2 T1) + 1/Tφ. Krantz and co-authors write the same relation in rates, Γ2 = Γ1/2 + Γφ with Γ1 = 1/T1 and Γ2 = 1/T2, in their review of superconducting qubits. The Quantum Channels Lab derives it from the damping channels. The first Python check on this page builds the channel from T1 and Tφ and compares the coherence with e^(−t/T2) for four parameter sets, and the largest gap it finds is about 10⁻¹⁵.",
          "Because 1/Tφ cannot be negative, T2 is at most 2 T1. The same review states that T2 can never be larger than 2 T1, and the Qiskit Aer documentation for thermal_relaxation_error says the two times must satisfy T2 ≤ 2 T1. The lab caps T2 at that value. The table shows examples, including the limit where no pure dephasing remains.",
        ],
        formula: ["1/T2 = 1/(2 T1) + 1/Tφ,        T2 ≤ 2 T1"],
        table: "relation",
      },
      {
        h: "What each number says",
        list: [
          "T2 near 2 T1: the qubit is limited by energy loss, and dephasing is small.",
          "T2 well below 2 T1: noise on the qubit frequency is the main problem, and techniques that cancel slow frequency noise can help.",
          "T1 sets a ceiling for everything else: no coherence time can beat 2 T1.",
        ],
        callout: "1/T2 = 1/(2 T1) + 1/Tφ. T2 can approach 2 T1 but never exceed it.",
      },
    ],
    tryIt: [
      { label: "Lab, T2 tab: raise T2 above 2 T1 and see it capped", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Noise Lab: T1 energy relaxation", href: "/quantum-noise-lab#t1-energy-relaxation" },
      { label: "Quantum Channels Lab: amplitude and phase damping", href: "/quantum-channels-lab#amplitude-and-phase-damping" },
    ],
    faq: [
      { q: "Why is T2 at most 2 T1?", a: "Because relaxation alone already makes the coherence decay at half the T1 rate, and other dephasing can only add to that." },
      { q: "Is the decay always exponential?", a: "Only in the simple model used here. Real devices can show other shapes, which the guide on what T1 and T2 do not capture covers." },
      { q: "Are T1 and T2 properties of the qubit alone?", a: "They depend on the qubit and its surroundings, and they can change over time and with temperature." },
    ],
    related: ["measuring-t1-by-inversion-recovery", "ramsey-fringes-and-t2-star", "from-t1-and-t2-to-gate-error"],
  },
  {
    slug: "measuring-t1-by-inversion-recovery",
    title: "Measuring T1 by inversion recovery",
    summary: "Flip the qubit to |1⟩, wait, measure, and repeat for many waiting times. The curve e^(−t/T1) gives T1. This guide explains the design of the experiment and what a fit recovers.",
    minutes: 8,
    sections: [
      {
        h: "The experiment",
        p: [
          "Prepare the qubit in |0⟩, apply a π pulse to put it in |1⟩, wait a time t, and measure. Repeat many times at each t to estimate the chance of finding |1⟩. That chance follows e^(−t/T1) in the lab’s model. Krantz and co-authors describe the same measurement with an Xπ pulse followed by a variable wait, and their example decay has T1 = 85 µs. The lab uses 16 waiting times from zero to four times T1, and draws each point as a binomial count of shots.",
        ],
        formula: ["P(|1⟩ at time t) = e^(−t/T1)"],
      },
      {
        h: "Choosing the delays",
        list: [
          "Reach at least two to three times T1, so the curve shows its decay and its tail. The lab uses four times.",
          "Spread the points evenly or on a geometric scale. The lab uses an even spread.",
          "Use enough shots that each point has small noise. A point near 0.5 with 100 shots has a standard error of 0.05.",
        ],
      },
      {
        h: "What the fit recovers",
        p: [
          "The lab fits a single decay with amplitude one and offset zero by a golden-section search on the logarithm of T1. With true T1 = 100 µs, the average fit over 200 repeats is within 0.1 µs of the true value at every shot count in the table, so the method is unbiased in this model. What changes is the spread: 10.3 percent at 20 shots per point, 4.6 percent at 100 shots, 1.3 percent at 1,000 shots and 0.6 percent at 5,000. I reran the lab’s own code to confirm these numbers, and an independent NumPy run of 2,000 experiments per shot count, with other random draws, gave 9.9, 4.3, 1.35 and 0.61 µs.",
        ],
        table: "fit",
      },
      {
        h: "Real experiments",
        list: [
          "Readout is imperfect, so the measured curve has a scaled amplitude and an offset. The lab’s fit fixes both, which real fits usually do not.",
          "T1 can drift between runs. Klimov and co-authors report that T1 in their superconducting qubits can vary by up to an order of magnitude, with changes between extremes happening abruptly on 15-minute timescales, which is far beyond the statistical spread.",
          "Thermal excitation means the qubit does not decay to a pure |0⟩. The Quantum Channels Lab’s thermal damping covers that case.",
        ],
        callout: "Inversion recovery measures T1 by a decaying curve. In the lab the fit is unbiased and its spread falls roughly as one over the square root of the number of shots.",
      },
    ],
    tryIt: [
      { label: "Lab, T1 tab: set 20 shots and press New run several times", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Noise Lab: measuring T1 and T2", href: "/quantum-noise-lab#measuring-t1-and-t2-experiments" },
    ],
    faq: [
      { q: "Why a π pulse first?", a: "It starts the qubit in the excited state so the decay is visible from the top." },
      { q: "Could I start in |0⟩ instead?", a: "Only if the qubit is thermally excited, and then the signal is small." },
      { q: "What if the curve is not exponential?", a: "Then a single T1 does not describe it. Fitting a sum of decays or checking for drift is the usual next step." },
    ],
    related: ["t1-t2-and-pure-dephasing", "fits-and-shot-noise", "what-t1-and-t2-do-not-capture"],
  },
  {
    slug: "ramsey-fringes-and-t2-star",
    title: "Ramsey fringes and T2*",
    summary: "Two π/2 pulses with a wait between them give a fringe that oscillates at the detuning and fades. When the detuning wanders between runs, the fade is faster, which defines T2*.",
    minutes: 9,
    sections: [
      {
        h: "The experiment",
        p: [
          "Apply a π/2 pulse slightly off resonance, wait a time t, apply a second π/2 pulse and measure. The qubit’s phase advances at the detuning Δ during the wait, so the chance of |1⟩ oscillates as (1 + cos Δt)/2 and the fringe fades as the coherence decays. In the lab the fringe is 0.5(1 + e^(−t/T2) e^(−σ²t²/2) cos Δt).",
        ],
        formula: ["P(t) = ½ [ 1 + e^(−t/T2) e^(−σ²t²/2) cos(Δ t) ]"],
      },
      {
        h: "Detuning that wanders",
        p: [
          "Suppose the true detuning differs from run to run, drawn from a Gaussian with mean Δ and standard deviation σ. Averaging cos((Δ + σ z) t) over the Gaussian gives e^(−σ²t²/2) cos Δt. The third Python check on this page compares the closed form with a numerical average over the Gaussian and gets 0.247514 for both at Δ = 1, σ = 0.05, t = 20.",
          "The envelope falls to 1/e at the time T2* where t/T2 + σ²t²/2 = 1, which the lab solves exactly. The table shows that with T2 = 80 µs a wander of σ = 0.05 rad/µs brings T2* down to 23.7 µs, less than a third of T2. These are this page’s own calculations, and the same Python check reproduces every row.",
        ],
        table: "ramsey",
      },
      {
        h: "Why it matters",
        list: [
          "T2* is what you see in a plain Ramsey experiment. It is shorter than or equal to T2.",
          "The Gaussian shape comes from slow noise that is the same during one run but different between runs. Faster noise gives an exponential instead. Krantz and co-authors explain the star in T2* as a mark that the Ramsey experiment is sensitive to inhomogeneous broadening, and they note that a 1/f noise spectrum makes the phase decay Gaussian.",
          "The gap between T2* and T2 says how much of the dephasing is slow enough to be cancelled by an echo, which the next guide covers.",
        ],
        callout: "A Ramsey fringe decays with T2 and an extra Gaussian factor from slow detuning wander. T2* is the 1/e time of the whole envelope.",
      },
    ],
    tryIt: [
      { label: "Lab, T2 tab: raise the wander σ and watch the fringe fade sooner", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Noise Lab: T2 and dephasing", href: "/quantum-noise-lab#t2-and-dephasing" },
    ],
    faq: [
      { q: "Why have a detuning on purpose?", a: "The oscillation makes the fringe easy to fit and shows the actual frequency of the qubit." },
      { q: "Does the wander change T2?", a: "No. T2 is the echo decay. The wander changes T2*, which is what the Ramsey envelope shows." },
      { q: "What if σ is large?", a: "The Gaussian term dominates and the envelope is Gaussian. In the table, σ = 0.1 gives T2* of 12.9 µs." },
    ],
    related: ["hahn-echo-and-dynamical-decoupling", "t1-t2-and-pure-dephasing", "fits-and-shot-noise"],
  },
  {
    slug: "hahn-echo-and-dynamical-decoupling",
    title: "Hahn echo and dynamical decoupling",
    summary: "A π pulse in the middle of the wait reverses slow phase drift, so the echo shows T2 and not T2*. This guide explains the idea and what the lab models.",
    minutes: 8,
    sections: [
      {
        h: "The idea",
        p: [
          "In a Hahn echo sequence a π pulse sits between two π/2 pulses. The π pulse swaps the two qubit states, so a phase accumulated before it is undone by the same phase accumulated afterwards, provided the detuning did not change between the two halves. A detuning that is constant during one run, though different between runs, cancels completely. The lab models this: the echo signal is 0.5(1 + e^(−t/T2)), with no oscillation and no Gaussian factor.",
        ],
        formula: ["echo signal = ½ [ 1 + e^(−t/T2) ]"],
      },
      {
        h: "Comparing the two",
        p: [
          "On the T2 tab the dashed echo curve decays more slowly than the Ramsey envelope whenever σ is above zero. With T2 = 80 µs and σ = 0.05 the Ramsey time is 23.7 µs and the echo time is 80 µs. When σ is zero they share the same envelope.",
          "The echo does not remove noise that changes during the wait. If the detuning fluctuates faster than the sequence length, the cancellation is incomplete, and the echo time is shorter than the T2 of the model. The lab does not simulate that case.",
        ],
        table: "ramsey",
      },
      {
        h: "Dynamical decoupling",
        list: [
          "Applying more π pulses can cancel faster noise. Krantz and co-authors call the version with N equally spaced π pulses a Carr-Purcell-Meiboom-Gill (CPMG) sequence, and their figure shows the effective T2 rising toward the 2 T1 limit as the number of pulses grows.",
          "Each pulse costs a small error and time, so more is not always better.",
          "Viola and Lloyd proposed a sequence of radio-frequency pulses that repeatedly flip the qubit, and showed that decoherence is greatly suppressed when the interval between pulses is comparable to the correlation time of the environment. The lab does not model pulse errors.",
        ],
        callout: "A π pulse in the middle cancels detuning that is the same in both halves. The echo shows T2, the Ramsey fringe shows T2*.",
      },
    ],
    tryIt: [
      { label: "Lab, T2 tab: compare the solid and dashed curves at σ = 0.1", href: "/decoherence-t1-t2-lab" },
      { label: "Lab, Fits and shot noise tab: Hahn echo experiment", href: "/decoherence-t1-t2-lab" },
    ],
    faq: [
      { q: "Does the echo cancel T1?", a: "No. Energy relaxation is not reversible by a π pulse. The echo decay still contains the T1 contribution." },
      { q: "Why does the echo signal start at 1?", a: "At zero wait the qubit is back where it started, so the expected outcome is certain." },
      { q: "Is an echo the same as error correction?", a: "No. It reverses slow, systematic phase drift. Error correction handles random errors with extra qubits." },
    ],
    related: ["ramsey-fringes-and-t2-star", "t1-t2-and-pure-dephasing", "what-t1-and-t2-do-not-capture"],
  },
  {
    slug: "fits-and-shot-noise",
    title: "Fits and shot noise",
    summary: "Every point of a decay curve is a finite count. This guide shows how the fitted time scatters with the number of shots, using 200 repeated experiments for T1 and for a Hahn echo.",
    minutes: 8,
    sections: [
      {
        h: "Where the scatter comes from",
        p: [
          "Each point is a count out of N shots, so it has a standard error of √(p(1 − p)/N). A fit uses 16 such points to estimate one number, so the fitted T1 scatters from experiment to experiment. The lab repeats the whole experiment with different random draws and reports the mean and spread of the fits.",
        ],
        table: "fit",
      },
      {
        h: "Reading the table",
        list: [
          "The mean stays at 100 µs, so the fit is unbiased in this model.",
          "The spread falls from 10.3 µs at 20 shots to 4.6 at 100, 1.26 at 1,000 and 0.62 at 5,000. A factor 10 in shots gives a factor of about 3.6 here and a further factor of 5 gives 2.0, near the one-over-root-N rule, which would predict 3.2 and 2.2.",
          "The Hahn-echo version in the lab behaves similarly: in a 300-run test of the lab’s code with 500 shots, T2 = 80 µs and 16 points up to 240 µs, the mean was 79.9 µs and the spread 3.0 µs.",
        ],
      },
      {
        h: "Practical consequences",
        list: [
          "To halve the error bar you need four times the shots. Longer total time on the experiment buys less than people expect.",
          "Choosing the delays well helps more than extra shots at poor delays. Points far beyond a few T1 carry little information.",
          "Quoting a T1 without an error bar hides how much of its variation is statistical. Repeated measurements over days show whether the real fluctuations are larger than that.",
        ],
        p: ["The numbers here are specific to 16 points up to four times T1, an exponential model and perfect readout. Other designs give different constants. I did not search for the best design."],
        callout: "A decay fit scatters about the true time, and the spread falls roughly as one over the square root of the shots. With 16 points and 1,000 shots per point the T1 spread was about 1.3 percent.",
      },
    ],
    tryIt: [
      { label: "Lab, Fits and shot noise tab: run 200 experiments at 20, then 1000 shots", href: "/decoherence-t1-t2-lab" },
    ],
    faq: [
      { q: "Why fit the logarithm of T?", a: "It keeps T positive and makes the search symmetric on a multiplicative scale." },
      { q: "Would a straight-line fit to the logarithm work?", a: "It can, but points near zero have large relative noise in the logarithm, so weighting matters. The lab fits the curve directly." },
      { q: "Does readout error change this?", a: "Yes. It adds an offset and scale to the curve and widens the spread." },
    ],
    related: ["measuring-t1-by-inversion-recovery", "ramsey-fringes-and-t2-star", "run-a-decoherence-calculation-in-code"],
  },
  {
    slug: "from-t1-and-t2-to-gate-error",
    title: "From T1 and T2 to gate error",
    summary: "A qubit left idle for time t has average gate fidelity (3 + 2e^(−t/T2) + e^(−t/T1))/6. This guide derives the short-time error t/(3T2) + t/(6T1) and works examples.",
    minutes: 9,
    sections: [
      {
        h: "The idle channel",
        p: [
          "Waiting a time t acts as amplitude damping with γ = 1 − e^(−t/T1) followed by phase damping with parameter chosen so the transverse components shrink by e^(−t/T2). In the Quantum Channels Lab’s language the Bloch matrix is diagonal with entries e^(−t/T2), e^(−t/T2) and e^(−t/T1). The average fidelity with doing nothing is 1/2 + Tr(M)/6, which gives (3 + 2e^(−t/T2) + e^(−t/T1))/6.",
          "Nielsen’s paper on average gate fidelity gives F̄ = (d F_e + 1)/(d + 1), where F_e is the entanglement fidelity, and for a qubit d = 2. The second Python check on this page computes the idle fidelity three ways at T1 = 100 µs, T2 = 80 µs and t = 50 ns: from the Kraus operators, from the formula above and from Qiskit Aer’s thermal_relaxation_error passed to Qiskit’s average_gate_fidelity. All three give 0.99970842.",
        ],
        formula: ["F_avg(t) = ( 3 + 2 e^(−t/T2) + e^(−t/T1) ) / 6"],
      },
      {
        h: "Short times",
        p: [
          "Expanding the exponentials for t much smaller than T1 and T2, the error 1 − F_avg is about t/(3 T2) + t/(6 T1). The coherence time counts twice as much as the relaxation time, because two Bloch components shrink with T2 and one with T1. This is my own expansion of the formula above and the table checks it numerically.",
        ],
        table: "budget",
      },
      {
        h: "Examples",
        list: [
          "T1 = 100 µs, T2 = 80 µs, a 50 ns gate: error 2.92 × 10⁻⁴.",
          "The same qubit idling for 500 ns: 2.91 × 10⁻³. The error is proportional to the time.",
          "T1 = 20 µs, T2 = 15 µs, a 50 ns gate: 1.53 × 10⁻³.",
          "To keep the error of the first qubit below 10⁻³ per step, the idle time must be under about 172 ns.",
        ],
        p: ["All numbers are this page’s own arithmetic from the formulas, using the lab’s code."],
      },
      {
        h: "Limits of the estimate",
        list: [
          "Real gates fall short of this decoherence limit, because of control errors, leakage and crosstalk. The limit is a floor on the error, not a prediction.",
          "A gate that takes time t does not suffer the same error as an idle qubit, since the drive changes the dynamics during the pulse. I treat the estimate as a first approximation and nothing more.",
          "Errors from many steps add only roughly. Coherent errors and correlated noise break the simple sum.",
        ],
        callout: "Idle error is about t/(3 T2) + t/(6 T1) for short times. It sets a floor on the error of any gate of duration t.",
      },
    ],
    tryIt: [
      { label: "Lab, Idle gate budget tab: set T1 = 100, T2 = 80, 50 ns", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Noise Lab: gate errors and the depolarizing model", href: "/quantum-noise-lab#gate-errors-and-the-depolarizing-model" },
      { label: "Dictionary: Gate fidelity", href: "/dictionary/gate-fidelity" },
    ],
    faq: [
      { q: "Why does T2 count twice?", a: "Two of the three Bloch components shrink with T2 and one with T1, and each contributes one third to the average." },
      { q: "Can the error be below this?", a: "Not for an idle qubit in this model. A faster gate lowers the decoherence share, which is why speed matters." },
      { q: "Is the formula valid when T2 is 2 T1?", a: "Yes. Then pure dephasing is zero and the error is t/(6 T1) + t/(6 T1) = t/(3 T1)." },
    ],
    related: ["t1-t2-and-pure-dephasing", "what-t1-and-t2-do-not-capture", "run-a-decoherence-calculation-in-code"],
  },
  {
    slug: "what-t1-and-t2-do-not-capture",
    title: "What T1 and T2 do not capture",
    summary: "Two numbers describe a simple exponential model. Real qubits show drift, non-exponential decay and correlated errors. This guide lists what the lab leaves out and why those omissions matter.",
    minutes: 7,
    sections: [
      {
        h: "Drift",
        p: [
          "T1 and T2 are not constants. Klimov and co-authors measured superconducting qubits and report that T1 can vary by up to an order of magnitude, that changes between extremes can happen abruptly on 15-minute timescales, and that two-level-system defects are responsible for the largest fluctuations. They studied 13 defects across several nominally identical qubits on one chip. A single T1 quoted from one run can mislead. The lab’s fit tab shows only the statistical scatter, which is smaller than such fluctuations in many reports.",
        ],
      },
      {
        h: "Shape of the decay",
        list: [
          "Several defects, each with its own rate, give a sum of exponentials, not one.",
          "Slow noise gives a Gaussian envelope, as the Ramsey guide shows. Krantz and co-authors write that for 1/f noise spectra the phase decay function is itself Gaussian, written exp(−(t/Tφ)²). The lab does not model 1/f noise.",
          "Fitting the wrong shape gives a time that depends on how far out the data go.",
        ],
      },
      {
        h: "Beyond a single qubit",
        list: [
          "Neighbouring qubits can couple. Errors can then be correlated, and the idle error of two qubits is not the sum of single-qubit errors.",
          "Leakage out of the two lowest levels is not covered by T1 and T2.",
          "Measurement and reset have their own errors and times.",
        ],
      },
      {
        h: "Using the numbers honestly",
        list: [
          "Quote T1 and T2 with the date, the method and an error bar.",
          "Treat the idle-gate estimate as a floor and compare it with measured gate fidelities.",
          "If the measured gate error is far above the floor, the cause is something other than T1 and T2.",
        ],
        p: ["The Bloch ball picture in the Quantum Channels Lab and the density-matrix tools show how a single-qubit channel is described fully. T1 and T2 pick out two numbers from it for the special case of damping and dephasing."],
        callout: "T1 and T2 describe one simple model. Drift, non-exponential decay, leakage and correlated noise sit outside it.",
      },
    ],
    tryIt: [
      { label: "Lab, Fits and shot noise tab: compare the statistical spread with what you would call stable", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    ],
    faq: [
      { q: "Is the lab model wrong?", a: "It is a deliberate simplification, accurate for the exponential damping and quasi-static Gaussian wander it states, and silent about everything else." },
      { q: "Which omission matters most?", a: "I cannot rank them in general. It depends on the platform and the circuit." },
      { q: "Where can I find real values?", a: "In device papers and the providers’ calibration data. The papers guide on this page quotes the worked example in the Krantz review and the fluctuation sizes Klimov and co-authors report." },
    ],
    related: ["from-t1-and-t2-to-gate-error", "hahn-echo-and-dynamical-decoupling", "t1-t2-and-pure-dephasing"],
  },
  {
    slug: "run-a-decoherence-calculation-in-code",
    title: "Run a decoherence calculation in code",
    summary: "A NumPy program computes Tφ, builds the idle channel from Kraus operators and compares its average fidelity with the formula, checks the Ramsey envelope and fits a simulated T1 experiment. Numbers match the lab.",
    minutes: 7,
    sections: [
      {
        h: "The program",
        p: [
          "The program takes T1 = 100 µs and T2 = 80 µs, finds the pure dephasing time, builds the amplitude and phase damping Kraus operators for 50 ns of idling, computes the average fidelity as (Σ|Tr K|² + 2)/6, averages a Ramsey fringe over a Gaussian detuning and runs a simulated inversion-recovery experiment with a grid-search fit. It needs NumPy.",
        ],
        code: [{ title: "The NumPy program", code: DEMO, note: "Run on 14 December 2026 with Python 3.13 and NumPy." }],
        callout: "This script was run before publishing on 14 December 2026. Output: pure dephasing time 133.3 µs; average fidelity 0.99970842 from the Kraus operators and from the formula; error 2.916e-04 against the approximation 2.917e-04; Ramsey average 0.247514 and closed form 0.247514; fitted T1 100.2 µs from 1,000 shots. The first four agree with the lab. The fit depends on the random seed.",
      },
      {
        h: "Reading the output",
        list: [
          "1/133.3 + 1/200 = 1/80, so the relation between T1, T2 and Tφ holds.",
          "The approximation t/(3 T2) + t/(6 T1) differs from the exact error by a few parts in ten thousand of the error itself.",
          "The Gaussian average and the closed form agree to six digits.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Repeat the fit with 20 shots per point 200 times and check the spread against the lab’s table.",
          "Set T2 equal to 2 T1 and check that Tφ is infinite and the error becomes t/(3 T1).",
          "Add an echo experiment and fit T2 from it.",
          "Replace the Gaussian wander by a slow random walk and see how the envelope changes. I have not computed that case.",
        ],
        callout: "A short NumPy program reproduces the lab’s relation between T1, T2 and Tφ, the idle fidelity, the Ramsey envelope and a T1 fit.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Idle gate budget tab", href: "/decoherence-t1-t2-lab" },
      { label: "Guide: From T1 and T2 to gate error", href: "#from-t1-and-t2-to-gate-error" },
    ],
    faq: [
      { q: "Why build the channel from Kraus operators?", a: "It checks the closed formula independently, using the same channels as the Quantum Channels Lab." },
      { q: "Why does the fit use a grid?", a: "It is simple and robust for one parameter. Any least-squares routine would do." },
      { q: "Does the code need SciPy?", a: "No, only NumPy." },
    ],
    related: ["from-t1-and-t2-to-gate-error", "fits-and-shot-noise", "t1-t2-and-pure-dephasing"],
  },
  {
    slug: "check-decoherence-in-python",
    title: "Check the decoherence numbers in Python",
    summary: "Six short Python programs, run with NumPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4, check every formula and table on this page: the Tφ relation, the idle fidelity, the Ramsey envelope and T2*, the fit spread, a density-matrix echo, and the idle-error budget.",
    minutes: 12,
    sections: [
      {
        h: "Why check",
        p: [
          "Every number on this page comes from a formula or a simulation. A formula can carry a slip, and a simulation can carry a bug. These programs compute the same quantities by a second route, so a mistake would show up as a disagreement. They were run on 14 December 2026 in Python 3.13 with NumPy, Qiskit 2.6.3 and Qiskit Aer 0.18.4, and the output under each program is what it printed.",
          "The checks use Qiskit Aer’s thermal_relaxation_error, which takes T1, T2 and a time and returns a noise channel. Its documentation says that when T2 ≤ T1 the error can be written as a mixed reset and unitary error channel, and that when T1 < T2 ≤ 2 T1 it must be written as a general Kraus channel. That gives an independent implementation to compare with the formulas here.",
        ],
      },
      {
        h: "The relation and the idle fidelity",
        p: [
          "Check 1 builds amplitude damping for T1 and phase damping for Tφ, applies them to |+⟩ and compares twice the off-diagonal element with e^(−t/T2) at 31 times up to 300 µs. The gap stays at rounding level for four parameter sets, including T2 = 2 T1 where Tφ is infinite.",
          "Check 2 computes the average fidelity of 50 ns of idling with T1 = 100 µs and T2 = 80 µs from the Kraus operators, from the closed formula and from Qiskit Aer. The three agree to eight digits. It also asks Qiskit Aer for a channel with T1 = 100 µs and T2 = 250 µs, above the 2 T1 limit, and Qiskit refuses it.",
        ],
        code: [{ title: "Check 1: Tφ and the coherence of the damping channel", code: CHECK1, note: "Output:\nT1=100 T2=200 Tphi=none largest gap 1.1e-16\nT1=100 T2=80 Tphi=133.3 largest gap 1.1e-16\nT1=100 T2=40 Tphi=50.0 largest gap 8.0e-16\nT1=50 T2=30 Tphi=42.9 largest gap 1.3e-15" }, { title: "Check 2: idle fidelity three ways, with Qiskit Aer", code: CHECK2, note: "Output:\nTphi 133.3\nKraus 0.99970842 formula 0.99970842 Qiskit Aer 0.99970842\nT2 = 250 rejected: NoiseError" }],
      },
      {
        h: "Ramsey, the fit and the echo",
        p: [
          "Check 3 averages a Ramsey fringe over a Gaussian detuning numerically and compares with e^(−σ²t²/2) cos Δt, then solves t/T2 + σ²t²/2 = 1 by bisection for each σ in the Ramsey table. Every row matches the table.",
          "Check 4 runs 2,000 simulated inversion-recovery experiments for each shot count, with a dense grid fit. It uses its own random numbers, so its spreads differ a little from the lab table, which uses 200 experiments, but the means sit at 100 µs and the spreads follow the same pattern.",
          "Check 5 uses Qiskit density matrices. It evolves |1⟩ through the thermal relaxation channel and recovers e^(−t/T1). It then runs a Ramsey sequence and a Hahn echo with a fixed detuning of 0.3 rad/µs and 40 µs of waiting. The Ramsey result matches ½(1 + e^(−t/T2) cos Δt), and the echo removes the detuning and matches ½(1 + e^(−t/T2)), as the echo guide says.",
        ],
        code: [{ title: "Check 3: the Ramsey envelope and T2*", code: CHECK3, note: "Output:\nnumerical 0.247514 closed 0.247514\nsigma 0: T2* 80.0 us, ratio 1.00\nsigma 0.01: T2* 63.7 us, ratio 0.80\nsigma 0.02: T2* 46.1 us, ratio 0.58\nsigma 0.05: T2* 23.7 us, ratio 0.30\nsigma 0.1: T2* 12.9 us, ratio 0.16" }, { title: "Check 4: how a T1 fit scatters with the number of shots", code: CHECK4, note: "Output:\n20 shots: mean 100.03, spread 9.87 us\n100 shots: mean 99.90, spread 4.26 us\n1000 shots: mean 99.99, spread 1.35 us\n5000 shots: mean 100.02, spread 0.61 us" }, { title: "Check 5: T1, Ramsey and echo with Qiskit density matrices", code: CHECK5, note: "Output:\nT1 run t=0: P(1) 1.0000  exp(-t/T1) 1.0000\nT1 run t=50: P(1) 0.6065  exp(-t/T1) 0.6065\nT1 run t=100: P(1) 0.3679  exp(-t/T1) 0.3679\nT1 run t=200: P(1) 0.1353  exp(-t/T1) 0.1353\nRamsey: P(0) 0.7559\necho: P(0) 0.8033\n0.5(1+exp(-t/T2)cos(delta t)) 0.7559  0.5(1+exp(-t/T2)) 0.8033" }],
      },
      {
        h: "The idle budget",
        p: [
          "Check 6 computes the exact idle error and the approximation t/(3 T2) + t/(6 T1) for the rows of the budget table, and solves for the idle time that gives an error of 10⁻³. The exact error and the approximation differ in the third or fourth digit, and the time comes out at 172 ns, as in the table.",
        ],
        code: [{ title: "Check 6: idle error, exact and approximate", code: CHECK6, note: "Output:\nT1=100 T2=80 50 ns: exact 2.916e-04 approx 2.917e-04\nT1=100 T2=80 500 ns: exact 2.908e-03 approx 2.917e-03\nT1=20 T2=15 50 ns: exact 1.525e-03 approx 1.528e-03\nT1=300 T2=300 50 ns: exact 8.333e-05 approx 8.333e-05\nidle time for 1e-3 at T1=100, T2=80: 172 ns" }],
        callout: "Six independent checks agree with the page: the Tφ relation to about 10⁻¹⁵, the idle fidelity 0.99970842 three ways, the Ramsey table row by row, the fit pattern, the echo cancellation and the 172 ns budget.",
      },
    ],
    tryIt: [
      { label: "Lab, Idle gate budget tab: compare with check 6", href: "/decoherence-t1-t2-lab" },
      { label: "Lab, T2 tab: compare the Ramsey table with check 3", href: "/decoherence-t1-t2-lab" },
    ],
    faq: [
      { q: "Do I need a quantum computer to run these?", a: "No. They run on an ordinary computer with NumPy, Qiskit and Qiskit Aer installed." },
      { q: "Why do check 4 and the lab table differ slightly?", a: "Both are random simulations with different random numbers and different numbers of repeats. The spread of a spread estimated from 200 runs is itself several percent." },
      { q: "Why does Qiskit refuse T2 above 2 T1?", a: "Its documentation states that T2 must not exceed 2 T1, which is the same bound that follows from 1/T2 = 1/(2 T1) + 1/Tφ." },
    ],
    related: ["t1-t2-and-pure-dephasing", "from-t1-and-t2-to-gate-error", "what-the-papers-report-on-t1-and-t2"],
  },
  {
    slug: "what-the-papers-report-on-t1-and-t2",
    title: "What the papers report on T1 and T2",
    summary: "What four opened sources say about T1, T2, echoes, decoupling and drift: a review of superconducting qubits, a study of T1 fluctuations, an early dynamical decoupling paper and a paper on average gate fidelity.",
    minutes: 10,
    sections: [
      {
        h: "The review of superconducting qubits",
        p: [
          "Krantz and co-authors wrote a long review of superconducting qubits for engineers. They define the longitudinal relaxation rate Γ1 = 1/T1, the pure dephasing rate Γφ, and the transverse relaxation rate Γ2 = 1/T2 = Γ1/2 + Γφ. They state that T2 can never be larger than 2 T1, because energy decay alone contributes a factor e^(−t/(2T1)) to the coherence.",
          "Their worked example measures T1 by preparing the excited state with an Xπ pulse and waiting, and fits an exponential with T1 = 85 µs. A Ramsey experiment with a slightly detuned first pulse gives T2* of 98 µs in their text, while the figure caption says 95 µs. A Hahn echo on the same device gives T2E = 120 µs, longer than T2* because the π pulse in the middle refocuses quasi-static dephasing.",
          "From their example values, 1/120 − 1/170 gives a pure dephasing time of about 408 µs. That subtraction is my own arithmetic with their numbers, using the relation they give, and it treats the echo time as T2.",
        ],
      },
      {
        h: "Echo, CPMG and noise spectra",
        list: [
          "Krantz and co-authors extend the echo to N π pulses and call it a Carr-Purcell-Meiboom-Gill (CPMG) sequence. Their figure shows the effective T2 rising toward the 2 T1 limit as the number of pulses increases.",
          "They write that the star in T2* marks a Ramsey experiment’s sensitivity to inhomogeneous broadening.",
          "They write that for 1/f noise spectra the phase decay function is itself Gaussian, and that broadband dephasing noise tends to show a 1/f-like spectrum.",
          "They describe charge noise as often modelled by an ensemble of fluctuating two-level systems, and they mention that pumping quasiparticles away can improve T1 and reduce its variation.",
        ],
      },
      {
        h: "How much T1 drifts",
        p: [
          "Klimov and co-authors studied energy relaxation times in superconducting qubits over long periods. They report that T1 can vary by up to an order of magnitude, and that changes between extremes can happen abruptly on 15-minute timescales. They provide direct evidence that two-level-system defects are responsible for the largest fluctuations, studying 13 defects across several nominally identical qubits on the same chip, with additional T1 data on five qubits. The defect frequencies move in two ways, by discrete jumps and by continuous drift, and they describe the drift as roughly diffusive.",
          "For this page the lesson is simple. The statistical spread of a fit, a few percent in the lab’s table, can be much smaller than the real change in T1 from one hour to the next. A T1 without a date and a method says less than it seems to.",
        ],
      },
      {
        h: "Dynamical decoupling and gate fidelity",
        list: [
          "Viola and Lloyd proposed a control procedure implemented as a sequence of radio-frequency pulses that repetitively flip the state of the system. They show that decoherence is greatly suppressed provided the interval between the pulses is made comparable to the correlation time of the environment, and they trace the idea to refocusing techniques in nuclear magnetic resonance since the discovery of spin echoes in 1950.",
          "Nielsen’s paper gives a simple formula for the average fidelity between a unitary gate and a general quantum operation on a qudit, and states the relation F̄ = (d F_e + 1)/(d + 1) between the average fidelity and the entanglement fidelity, which it credits to Horodecki and co-authors. The idle-fidelity formula on this page is that relation for a qubit, with d = 2, applied to the damping channel.",
          "The Qiskit Aer documentation describes thermal_relaxation_error(t1, t2, time, excited_state_population=0) and requires T2 ≤ 2 T1. The Python checks on this page use it as an independent implementation.",
        ],
        callout: "The review gives the relation and the 2 T1 limit, a worked example with T1 = 85 µs and an echo time of 120 µs, and the CPMG trend toward 2 T1. Klimov and co-authors show that T1 can change by up to ten times, with jumps on 15-minute timescales.",
      },
    ],
    tryIt: [
      { label: "Lab, T1 tab: compare the fit spread with a tenfold drift", href: "/decoherence-t1-t2-lab" },
      { label: "Lab, T2 tab: set T1 = 85 and T2 = 120", href: "/decoherence-t1-t2-lab" },
    ],
    faq: [
      { q: "Are the review’s numbers typical of all qubits?", a: "No. They are one worked example. The review does not state a general typical range in the sections I read, and it mentions fluxonium designs reaching millisecond T1." },
      { q: "Does an echo always give T2 near 2 T1?", a: "No. In the review’s example the echo time is 120 µs against a 2 T1 limit of 170 µs. More pulses push it closer." },
      { q: "Why do defects matter so much?", a: "Klimov and co-authors give direct evidence that two-level-system defects are responsible for the largest T1 fluctuations, and they find that the defect frequencies move over time." },
    ],
    related: ["t1-t2-and-pure-dephasing", "what-t1-and-t2-do-not-capture", "check-decoherence-in-python"],
  },
];
