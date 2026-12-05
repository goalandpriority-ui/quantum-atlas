export const DECO_REVIEWED = "December 2026";

export type DSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "relation" | "ramsey" | "budget" | "fit";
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

export const references: { label: string; note: string; href?: string }[] = [
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 8", note: "Amplitude damping, phase damping and the relation between them and T1 and T2. Cited from memory." },
  { label: "E. L. Hahn, “Spin echoes,” Physical Review (1950)", note: "The original spin echo. Cited from memory." },
  { label: "N. F. Ramsey, “A new molecular beam resonance method” (1950)", note: "Origin of the separated-oscillatory-fields method behind Ramsey fringes. Cited from memory." },
  { label: "P. Krantz et al., “A quantum engineer’s guide to superconducting qubits,” Applied Physics Reviews (2019)", note: "A practical review that covers T1, T2, Ramsey and echo measurements for superconducting qubits. Cited from memory." },
  { label: "L. Viola and S. Lloyd, “Dynamical suppression of decoherence in two-state quantum systems” (1998)", note: "Early work on dynamical decoupling. Cited from memory." },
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
          "Energy relaxation also destroys coherence, at half the rate, because the amplitude of the excited state decays as e^(−t/(2T1)). Adding independent pure dephasing gives 1/T2 = 1/(2 T1) + 1/Tφ. This is the standard relation as I recall it, and the Quantum Channels Lab derives it from the damping channels. The lab checks it by building the channel from T1 and Tφ and comparing with e^(−t/T2) for three parameter sets, which agree to rounding error.",
          "Because 1/Tφ cannot be negative, T2 is at most 2 T1. The lab caps T2 at that value. The table shows examples, including the limit where no pure dephasing remains.",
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
      { label: "Quantum Noise Lab: T1 energy relaxation", href: "/quantum-noise-lab/t1-energy-relaxation" },
      { label: "Quantum Channels Lab: amplitude and phase damping", href: "/quantum-channels-lab/amplitude-and-phase-damping" },
    ],
    faq: [
      { q: "Why is T2 at most 2 T1?", a: "Because relaxation alone already makes the coherence decay at half the T1 rate, and other dephasing can only add to that." },
      { q: "Is the decay always exponential?", a: "Only in the simple model used here. Real devices can show other shapes, which the last-but-one guide mentions." },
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
          "Prepare the qubit in |0⟩, apply a π pulse to put it in |1⟩, wait a time t, and measure. Repeat many times at each t to estimate the chance of finding |1⟩. That chance follows e^(−t/T1) in the lab’s model. The lab uses 16 waiting times from zero to four times T1, and draws each point as a binomial count of shots.",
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
          "The lab fits a single decay with amplitude one and offset zero by a golden-section search on the logarithm of T1. With true T1 = 100 µs, the average fit over 200 repeats is within 0.1 µs of the true value at every shot count in the table, so the method is unbiased in this model. What changes is the spread: 10.3 percent at 20 shots per point, 4.6 percent at 100 shots, 1.3 percent at 1,000 shots and 0.6 percent at 5,000.",
        ],
        table: "fit",
      },
      {
        h: "Real experiments",
        list: [
          "Readout is imperfect, so the measured curve has a scaled amplitude and an offset. The lab’s fit fixes both, which real fits usually do not.",
          "T1 can drift between runs. Repeating the measurement over hours, as I recall many groups do, shows fluctuations beyond the statistical spread.",
          "Thermal excitation means the qubit does not decay to a pure |0⟩. The Quantum Channels Lab’s thermal damping covers that case.",
        ],
        callout: "Inversion recovery measures T1 by a decaying curve. In the lab the fit is unbiased and its spread falls roughly as one over the square root of the number of shots.",
      },
    ],
    tryIt: [
      { label: "Lab, T1 tab: set 20 shots and press New run several times", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Noise Lab: measuring T1 and T2", href: "/quantum-noise-lab/measuring-t1-and-t2-experiments" },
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
          "Suppose the true detuning differs from run to run, drawn from a Gaussian with mean Δ and standard deviation σ. Averaging cos((Δ + σ z) t) over the Gaussian gives e^(−σ²t²/2) cos Δt. The lab checks this closed form against a numerical average over the Gaussian at three parameter sets, and a NumPy run gives 0.247514 for both at Δ = 1, σ = 0.05, t = 20.",
          "The envelope falls to 1/e at the time T2* where t/T2 + σ²t²/2 = 1, which the lab solves exactly. The table shows that with T2 = 80 µs a wander of σ = 0.05 rad/µs brings T2* down to 23.7 µs, less than a third of T2. These are this page’s own calculations.",
        ],
        table: "ramsey",
      },
      {
        h: "Why it matters",
        list: [
          "T2* is what you see in a plain Ramsey experiment. It is shorter than or equal to T2.",
          "The Gaussian shape comes from slow noise that is the same during one run but different between runs. Faster noise gives an exponential instead. As I recall, real devices often show a mix.",
          "The gap between T2* and T2 says how much of the dephasing is slow enough to be cancelled by an echo, which the next guide covers.",
        ],
        callout: "A Ramsey fringe decays with T2 and an extra Gaussian factor from slow detuning wander. T2* is the 1/e time of the whole envelope.",
      },
    ],
    tryIt: [
      { label: "Lab, T2 tab: raise the wander σ and watch the fringe fade sooner", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Noise Lab: T2 and dephasing", href: "/quantum-noise-lab/t2-and-dephasing" },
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
          "Applying more π pulses can cancel faster noise. As I recall, this is called dynamical decoupling and many pulse patterns exist.",
          "Each pulse costs a small error and time, so more is not always better.",
          "Pulses can also be used in a computation to protect idle qubits, which I mention from the literature. The lab does not model pulse errors.",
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
          "The Hahn-echo version in the lab behaves similarly: in a separate 300-run test with 500 shots, T2 = 80 µs and 16 points up to 240 µs, the mean was 80.3 µs and the spread 3.2 µs.",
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
          "The lab checks this against the Kraus-operator formula in a NumPy run: at T1 = 100 µs, T2 = 80 µs and t = 50 ns both give 0.99970842.",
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
          "A gate that takes time t does not suffer the same error as an idle qubit, since the drive changes the dynamics during the pulse. The estimate is a common first approximation, as I recall it.",
          "Errors from many steps add only roughly. Coherent errors and correlated noise break the simple sum.",
        ],
        callout: "Idle error is about t/(3 T2) + t/(6 T1) for short times. It sets a floor on the error of any gate of duration t.",
      },
    ],
    tryIt: [
      { label: "Lab, Idle gate budget tab: set T1 = 100, T2 = 80, 50 ns", href: "/decoherence-t1-t2-lab" },
      { label: "Quantum Noise Lab: gate errors and the depolarizing model", href: "/quantum-noise-lab/gate-errors-and-the-depolarizing-model" },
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
          "T1 and T2 are not constants. As I recall, measurements of superconducting qubits over days show fluctuations of tens of percent, sometimes attributed to defects that move in frequency. A single T1 quoted from one run can mislead. The lab’s fit tab shows only the statistical scatter, which is smaller than such fluctuations in many reports.",
        ],
      },
      {
        h: "Shape of the decay",
        list: [
          "Several defects, each with its own rate, give a sum of exponentials, not one.",
          "Slow noise gives a Gaussian envelope, as the Ramsey guide shows. Noise with a 1/f spectrum gives other shapes. I mention this from the literature and do not model it.",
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
      { q: "Where can I find real values?", a: "In the original device papers and the providers’ calibration data. I do not quote device numbers here." },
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
        code: DEMO,
        callout: "This script was run before publishing. Output: pure dephasing time 133.3 µs; average fidelity 0.99970842 from the Kraus operators and from the formula; error 2.916e-04 against the approximation 2.917e-04; Ramsey average 0.247514 and closed form 0.247514; fitted T1 100.2 µs from 1,000 shots. The first four agree with the lab. The fit depends on the random seed.",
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
      { label: "Guide: From T1 and T2 to gate error", href: "/decoherence-t1-t2-lab/from-t1-and-t2-to-gate-error" },
    ],
    faq: [
      { q: "Why build the channel from Kraus operators?", a: "It checks the closed formula independently, using the same channels as the Quantum Channels Lab." },
      { q: "Why does the fit use a grid?", a: "It is simple and robust for one parameter. Any least-squares routine would do." },
      { q: "Does the code need SciPy?", a: "No, only NumPy." },
    ],
    related: ["from-t1-and-t2-to-gate-error", "fits-and-shot-noise", "t1-t2-and-pure-dephasing"],
  },
];
