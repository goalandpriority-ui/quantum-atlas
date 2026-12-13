import type { Reference } from "@/lib/content/gatesGuide";

export const NOISE_REVIEWED = "13 December 2026";

export type NSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "decay" | "limits" | "experiments" | "channels" | "budget" | "coherence";
  code?: { title: string; code: string; note?: string }[];
};

export type NoiseGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: NSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: Reference[] = [
  { label: "P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson and W. D. Oliver, A Quantum Engineer’s Guide to Superconducting Qubits, arXiv:1904.06560", url: "https://arxiv.org/abs/1904.06560", note: "Definitions of T1, T2 and Tφ, the relation Γ2 = Γ1/2 + Γφ, Ramsey, Hahn echo and CPMG experiments, the Bloch–Redfield assumptions and the measured example values quoted on this page." },
  { label: "J. Preskill, Quantum Computing in the NISQ era and beyond, Quantum 2, 79 (2018), arXiv:1801.00862", url: "https://arxiv.org/abs/1801.00862", note: "The paper that introduced the term NISQ and the 50 to 100 qubit scale." },
  { label: "K. Temme, S. Bravyi and J. M. Gambetta, Error mitigation for short-depth quantum circuits, arXiv:1612.02058", url: "https://arxiv.org/abs/1612.02058", note: "Zero-noise extrapolation and probabilistic error cancellation." },
  { label: "Y. Quek, D. Stilck França, S. Khatri, J. J. Meyer and J. Eisert, Exponentially tighter bounds on limitations of quantum error mitigation, arXiv:2210.11505", url: "https://arxiv.org/abs/2210.11505v3", note: "Worst-case sample costs of error mitigation." },
  { label: "L. Viola, E. Knill and S. Lloyd, Dynamical Decoupling of Open Quantum Systems, arXiv:quant-ph/9809071", url: "https://arxiv.org/abs/quant-ph/9809071", note: "The paper that introduced dynamical decoupling against decoherence." },
  { label: "D. Aharonov and M. Ben-Or, Fault-Tolerant Quantum Computation With Constant Error Rate, arXiv:quant-ph/9906129", url: "https://arxiv.org/abs/quant-ph/9906129", note: "A proof of the threshold theorem for quantum computation." },
  { label: "IBM Quantum Learning, Channel representations", url: "https://quantum.cloud.ibm.com/learning/en/courses/general-formulation-of-quantum-information/quantum-channels/representations-of-channels", note: "The Kraus representation and its completeness condition, with dephasing and completely depolarizing examples." },
  { label: "Qiskit Aer documentation, thermal_relaxation_error", url: "https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.noise.thermal_relaxation_error.html", note: "Aer’s T1 and T2 noise and its requirement that T2 ≤ 2·T1." },
  { label: "Qiskit Aer documentation, depolarizing_error", url: "https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.noise.depolarizing_error.html", note: "Aer’s definition of the depolarizing channel and its parameter λ." },
  { label: "Qiskit Aer documentation, amplitude_damping_error", url: "https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.noise.amplitude_damping_error.html", note: "Kraus operators of (generalised) amplitude damping." },
];

export const guides: NoiseGuide[] = [
  {
    slug: "what-is-decoherence",
    title: "What is decoherence? Why qubits lose their quantum behaviour",
    summary: "The environment is always listening. How that turns a quantum state into an ordinary random one.",
    minutes: 7,
    sections: [
      {
        h: "The problem",
        p: ["A qubit is useful only while it keeps its quantum state: a definite superposition with definite phase. But no qubit is perfectly isolated. Stray electric and magnetic fields, heat, vibrations and the control equipment itself all interact with it. These interactions gradually leak information about the qubit into the surroundings, and as that happens the delicate superposition degrades into something that looks like a classical coin flip. This process is called decoherence."],
      },
      {
        h: "Two different ways to lose information",
        list: [
          "Energy relaxation: the qubit drops from |1⟩ to |0⟩, giving its energy to the environment. Its timescale is T1.",
          "Dephasing: the relative phase between |0⟩ and |1⟩ drifts at random, so a superposition turns into a mixture without any energy being lost. Combined with relaxation, its timescale is T2.",
        ],
      },
      {
        h: "What it looks like on the Bloch sphere",
        p: ["A pure state sits on the surface of the Bloch sphere. Noise pulls the vector inside the sphere, towards the centre or towards |0⟩. A vector inside the sphere is a mixed state: the qubit’s state is no longer fully known. The first tab of the lab shows this, with the vector length and purity read out."],
      },
      {
        h: "Why it matters",
        p: ["Every algorithm in the other labs, from Grover to Shor, needs the state to stay coherent for the whole computation. The time available is set by T1 and T2, and the time each gate takes. The last guides turn this into a gate budget."],
      },
    ],
    tryIt: [{ label: "Decay of a qubit tab", href: "/quantum-noise-lab" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }, { label: "Bloch Sphere Lab", href: "/bloch-sphere" }],
    faq: [
      { q: "Is decoherence the same as measurement?", a: "Similar in effect. Measurement is deliberate extraction of information. Decoherence is unwanted information leakage to the environment." },
      { q: "Can decoherence be avoided entirely?", a: "No. It can be slowed by better isolation and materials, and corrected by error-correcting codes." },
      { q: "Does decoherence affect only superpositions?", a: "Energy relaxation affects |1⟩ too. Dephasing affects superpositions and entanglement." },
    ],
    related: ["t1-energy-relaxation", "t2-and-dephasing"],
  },
  {
    slug: "t1-energy-relaxation",
    title: "T1: energy relaxation, step by step",
    summary: "How an excited qubit decays to the ground state, the exponential law, and what the numbers look like.",
    minutes: 7,
    sections: [
      {
        h: "The law",
        p: ["If a qubit starts in |1⟩, the chance that it is still in |1⟩ after a time t is e^(−t/T1). On the Bloch sphere its height z climbs from −1 towards +1 (this lab’s |0⟩ is at the top). After one T1, about 37 percent of the excitation is left; after three, about 5 percent."],
        formula: ["P(1) = e^(−t/T1)", "z(t) = 1 + (z₀ − 1)·e^(−t/T1)"],
        table: "decay",
      },
      {
        h: "Not just |1⟩",
        p: ["Every state that has any |1⟩ part drifts towards |0⟩. A state on the equator, like |+⟩, loses height as well as coherence. That is why T2 can never be longer than twice T1: relaxation alone already destroys coherence at half the rate."],
      },
      {
        h: "Where T1 comes from",
        p: ["Physical causes include coupling to a lossy material, radiation into the control lines, and defects. It depends strongly on the qubit technology and on the quality of the device, so published values vary by orders of magnitude. This lab does not quote any, since they change as devices improve. See the research pages and the vendors’ documentation for current values."],
      },
    ],
    tryIt: [{ label: "Measure T1 and T2 tab: T1 decay", href: "/quantum-noise-lab" }],
    faq: [
      { q: "Why does the qubit fall to |0⟩ and not |1⟩?", a: "At the very low temperatures used, |0⟩ is the lower-energy state, so energy flows out of the qubit and into the environment." },
      { q: "Is T1 the time to lose all the excitation?", a: "No. It is the time constant of an exponential, after which about 37 percent remains." },
      { q: "Can T1 be measured from one run?", a: "No. Each run gives a single 0 or 1. T1 is found from many runs at different waiting times." },
    ],
    related: ["what-is-decoherence", "t2-and-dephasing"],
  },
  {
    slug: "t2-and-dephasing",
    title: "T2 and dephasing: why phase is more fragile than energy",
    summary: "The coherence time, its upper limit of 2·T1, and how pure dephasing adds to relaxation.",
    minutes: 8,
    sections: [
      {
        h: "What T2 measures",
        p: ["Take a qubit on the equator of the Bloch sphere, such as |+⟩. Its x and y components encode the phase. T2 is the time constant with which those components shrink, e^(−t/T2). The qubit’s chance of being read as 0 or 1 does not change during dephasing, but its ability to interfere does."],
      },
      {
        h: "The rule T2 ≤ 2·T1",
        p: ["Relaxation alone shrinks the equatorial components at rate 1/(2·T1). Any extra dephasing adds to that. The result is one rate formula."],
        formula: ["1/T2 = 1/(2·T1) + 1/Tφ"],
      },
      {
        h: "How much pure dephasing is there?",
        p: ["The table solves for the hidden pure-dephasing time Tφ given T1 and T2. When T2 equals 2·T1 there is none. When T2 is much smaller than 2·T1, dephasing is the main problem."],
        table: "limits",
      },
      {
        h: "Why dephasing is common",
        p: ["Many noise sources make the qubit’s frequency wander slightly. Because phase accumulates as frequency times time, even small frequency noise adds up to a large phase error. Energy loss needs a transfer of energy, which is a more specific event."],
      },
    ],
    tryIt: [{ label: "Decay of a qubit tab: set T2 above 2·T1 and watch it clamp", href: "/quantum-noise-lab" }],
    faq: [
      { q: "Why is T2* different from T2?", a: "T2* includes slow drifts that can be undone by an echo. T2 is measured with the echo and is usually longer." },
      { q: "Does dephasing destroy entanglement?", a: "Yes. Entangled states rely on phase relations, so dephasing weakens correlations in the superposition basis." },
      { q: "Is long T2 or long T1 more important?", a: "Both matter. Algorithms need coherent superpositions, and T2 can never exceed 2·T1, so the phase is lost at least as fast as the energy." },
    ],
    related: ["t1-energy-relaxation", "measuring-t1-and-t2-experiments"],
  },
  {
    slug: "measuring-t1-and-t2-experiments",
    title: "How T1 and T2 are measured: T1 decay, Ramsey, echo and Rabi",
    summary: "The four standard experiments, the formulas behind them, and how the lab fits simulated data.",
    minutes: 9,
    sections: [
      {
        h: "The four experiments",
        table: "experiments",
      },
      {
        h: "Why each is done",
        list: [
          "T1 decay measures how long energy lasts.",
          "Ramsey measures how long phase stays coherent in a single run, including slow drifts, and finds the qubit frequency from the oscillation.",
          "Spin echo cancels slow drifts and gives T2.",
          "Rabi drives are used to calibrate the pulse that makes a π or π/2 rotation.",
        ],
      },
      {
        h: "Shot noise",
        p: ["Each run ends in 0 or 1, so each data point is an average over many shots. With n shots the scatter of a probability p is about √(p(1−p)/n). The lab lets you change the shots per point and re-run to see how the fitted time scatters around the true value. In a test of 30 random seeds on the T1 experiment, 4000 shots per point gave fits within 1 percent of the true value, while 20 shots gave a typical error of about 4 percent and a worst case of about 14 percent."],
      },
      {
        h: "Fitting",
        p: ["The lab fits by trying a grid of about 600 trial decay times and keeping the one with the smallest sum of squared differences. This lab’s data are ideal, so a fit with one parameter is enough. Real readout is imperfect, so a fit of real data also needs an amplitude and an offset; the guide on checking the formulas in Python shows the difference on simulated data with readout errors."],
        callout: "The Rabi curve here is a simple decaying cosine, used as a model. Real Rabi decay can have a different shape.",
      },
    ],
    tryIt: [{ label: "Measure T1 and T2 tab", href: "/quantum-noise-lab" }],
    faq: [
      { q: "Why does the Ramsey curve oscillate?", a: "The drive is slightly off the qubit’s frequency. During the wait, the qubit’s phase advances relative to the drive, and the second π/2 pulse converts that phase into a population." },
      { q: "Why does the echo help?", a: "The π pulse in the middle reverses the phase accumulated so far, so any constant frequency error cancels at the end." },
      { q: "How many points are needed?", a: "A few dozen points spread over a few times T1 or T2 are usual. The lab uses 40." },
    ],
    related: ["t2-and-dephasing", "noise-channels-and-kraus-operators"],
  },
  {
    slug: "noise-channels-and-kraus-operators",
    title: "Noise channels and Kraus operators",
    summary: "The mathematical description of noise: five standard channels, what each does to the Bloch sphere, and how they connect to T1 and T2.",
    minutes: 9,
    sections: [
      {
        h: "A channel acts on density matrices",
        p: ["A noisy qubit is described by a density matrix ρ. A noise process is a map from ρ to a new ρ′, which can always be written as a sum over a few operators called Kraus operators Kₖ."],
        formula: ["ρ′ = Σ Kₖ ρ Kₖ†", "Σ Kₖ† Kₖ = I (probability is conserved)"],
      },
      {
        h: "Five standard channels",
        p: ["The table gives their action on the Bloch vector. The lab computes each by applying the Kraus operators to a density matrix, and a test confirms that the formulas below agree with that calculation."],
        table: "channels",
      },
      {
        h: "Connecting to T1 and T2",
        p: ["Amplitude damping with γ = 1 − e^(−t/T1) is the T1 process. Phase damping supplies whatever extra dephasing is needed to reach T2. The two channels, one after the other, reproduce the Bloch equations of the first tab exactly, as the lab’s code verifies for many combinations of T1, T2 and t."],
      },
      {
        h: "Why Pauli channels are popular",
        p: ["Depolarizing, bit flip and phase flip are made of random Pauli errors. They are easy to analyse, and they are the noise models assumed by most error-correction theory, including the lab’s error-correction page."],
      },
    ],
    tryIt: [{ label: "Noise channels tab", href: "/quantum-noise-lab" }, { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" }],
    faq: [
      { q: "Is amplitude damping a Pauli channel?", a: "No. It is not unital: it moves the centre of the Bloch ball, as the shaded shape in the lab shows." },
      { q: "Why does depolarizing noise shrink every direction equally?", a: "Because it applies X, Y and Z errors with equal probability, so no direction is favoured." },
      { q: "Do real devices have only these channels?", a: "No. Real noise is more complicated, but these five are the standard building blocks." },
    ],
    related: ["measuring-t1-and-t2-experiments", "gate-errors-and-the-depolarizing-model"],
  },
  {
    slug: "gate-errors-and-the-depolarizing-model",
    title: "Gate errors and the depolarizing model",
    summary: "A single number for the quality of a gate, how errors accumulate, and how many gates a state survives.",
    minutes: 8,
    sections: [
      {
        h: "One number per gate",
        p: ["It is convenient to describe an imperfect gate by an error rate p: with probability p something random happens, and otherwise the gate works. The depolarizing channel does that. After one gate the Bloch vector is shortened by the factor 1 − 4p/3."],
        formula: ["Bloch length after n gates = (1 − 4p/3)^n", "fidelity with the ideal pure state = (1 + length)/2"],
      },
      {
        h: "How many gates survive",
        p: ["The table inverts the formula: for each error rate, the number of gates after which the fidelity falls below 99, 90 and 75 percent. The lab’s code checks the formula against fifty applications of the Kraus operators."],
        table: "budget",
      },
      {
        h: "Reading the table",
        p: ["A hundredfold improvement in gate error gives roughly a hundredfold increase in usable depth. This is why hardware progress is reported as gate fidelity, and why long algorithms need error correction, which pushes the effective error rate far below what physical gates can reach."],
      },
      {
        h: "Cautions",
        callout: "Real errors are not purely depolarizing. Some errors are coherent, such as a small over-rotation, and add up faster than random ones. Treat the table as an optimistic, idealised budget.",
      },
    ],
    tryIt: [{ label: "Gate budget tab", href: "/quantum-noise-lab" }, { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" }, { label: "Coherence and gate error calculator", href: "/calculators/coherence-gate-error-calculator" }],
    faq: [
      { q: "Is error rate the same as infidelity?", a: "Closely related, but definitions differ. Check how a paper defines it before comparing numbers." },
      { q: "Why does fidelity stop at 50 percent?", a: "A fully mixed qubit has 50 percent overlap with any pure state, so that is the floor in this model." },
      { q: "Are two-qubit gates worse?", a: "On many devices they are, so check a device’s published error rate for each type of gate rather than using one number for all of them." },
    ],
    related: ["noise-channels-and-kraus-operators", "how-noise-limits-circuit-depth"],
  },
  {
    slug: "how-noise-limits-circuit-depth",
    title: "How noise limits circuit depth",
    summary: "Two budgets, gate error and coherence time, and what they mean for the algorithms of the other labs.",
    minutes: 8,
    sections: [
      {
        h: "Budget one: gate errors",
        p: ["Each gate adds some error, so the total error grows with the number of gates. The previous guide gave the numbers."],
      },
      {
        h: "Budget two: waiting",
        p: ["While gates run, every qubit also sits idle and decoheres. The coherence factor after a total time t is e^(−t/T2). If a gate takes time g, then n gates take n·g. The table shows how many gates fit before coherence falls to 90 percent, 50 percent and 1/e, as a function of T2 divided by gate time."],
        table: "coherence",
      },
      {
        h: "Implications",
        list: [
          "Shallow circuits give usable results on noisy machines. Deep ones do not.",
          "Algorithms with many gates, such as Shor’s algorithm at useful sizes, need error correction.",
          "Variational algorithms use short circuits for this reason, which is one motivation for the VQE and QAOA approach.",
        ],
        callout: "Gate times and coherence times vary widely between technologies and devices, so this guide uses only ratios. Look up current figures at the vendor.",
      },
      {
        h: "The NISQ idea",
        p: ["John Preskill introduced the term NISQ, for noisy intermediate-scale quantum, in a 2018 paper whose abstract speaks of quantum computers with 50 to 100 qubits and warns that noise in quantum gates will limit the size of quantum circuits that can be executed reliably. That limit is set by exactly the two budgets above. The Research page summarises the paper."],
      },
    ],
    tryIt: [{ label: "Gate budget tab: change T2 and gate time", href: "/quantum-noise-lab" }, { label: "Dictionary: NISQ", href: "/dictionary/nisq" }, { label: "Research: Preskill 2018", href: "/research/preskill-nisq-era-2018" }],
    faq: [
      { q: "Which limits depth first, gate error or T2?", a: "It depends on the device. Compare the two numbers: the gates until fidelity 90 percent against the gates until coherence 90 percent." },
      { q: "Can circuits be made shorter?", a: "Yes. Compilation and clever circuit design reduce gate count, which directly helps both budgets." },
      { q: "Does idling during measurement matter?", a: "Yes. Qubits that wait for others to finish keep decohering." },
    ],
    related: ["gate-errors-and-the-depolarizing-model", "fighting-noise-mitigation-and-correction"],
  },
  {
    slug: "fighting-noise-mitigation-and-correction",
    title: "Fighting noise: control, mitigation and correction",
    summary: "Three levels of defence against decoherence, from better pulses to full error correction.",
    minutes: 8,
    sections: [
      {
        h: "Level one: make qubits and control better",
        p: ["Better materials, shielding, and cleaner control pulses raise T1 and T2 and lower gate errors. Techniques such as dynamical decoupling apply extra pulses that cancel slow noise, just like the π pulse in the spin-echo experiment of this lab."],
      },
      {
        h: "Level two: error mitigation",
        p: ["Mitigation does not fix errors in each run. Instead it combines the results of many noisy runs to estimate what a noiseless run would have given. It costs extra circuit runs, and the cost grows quickly as circuits get larger. The site’s mitigation overhead calculator and the Research pages describe this, including limits on how far it can go."],
      },
      {
        h: "Level three: error correction",
        p: ["Error correction spreads one logical qubit across many physical qubits and repeatedly checks for errors without disturbing the stored information. If the physical error rate is low enough, the logical error rate can be made as small as needed, at the price of many qubits. The Quantum Error Correction Lab shows how this works for small codes."],
      },
      {
        h: "Which level is used when",
        list: [
          "Today’s devices use the first two levels for short circuits.",
          "Large algorithms such as Shor’s at useful sizes need the third.",
          "The three levels complement each other and are used together.",
        ],
      },
    ],
    tryIt: [{ label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" }, { label: "Error mitigation overhead calculator", href: "/calculators/error-mitigation-overhead-calculator" }, { label: "Research: Temme et al. 2017", href: "/research/temme-error-mitigation-short-depth-2017" }],
    faq: [
      { q: "Is mitigation the same as correction?", a: "No. Mitigation improves averages after many runs. Correction protects each run." },
      { q: "Can mitigation scale to large circuits?", a: "Its cost grows with circuit size, and research has studied its limits. See the Research pages." },
      { q: "What is dynamical decoupling?", a: "A sequence of pulses that refocuses slow noise, a generalisation of the spin echo." },
    ],
    related: ["how-noise-limits-circuit-depth", "what-is-decoherence"],
  },
  {
    slug: "check-the-formulas-in-python",
    title: "Check the noise formulas yourself in Python",
    minutes: 10,
    summary: "Four short programs that test the formulas of this page against independent code: Kraus operators, Qiskit Aer's noise functions and a curve fit with imperfect readout.",
    sections: [
      {
        h: "Why check with other code",
        p: [
          "The lab computes everything with its own TypeScript functions. A good habit with any simulation, including this one, is to reproduce a few numbers with code written separately, so that a mistake in one place shows up as a disagreement. The four programs below do that for the main formulas of this page. Each was run for this page on 13 December 2026 with Python 3.13, NumPy, SciPy 1.18.1, Qiskit and Qiskit Aer 0.18.4, and the output quoted under each one is the output we got. They need no account and no quantum hardware.",
          "The first program checks the claim made in the guide on noise channels: that amplitude damping followed by phase damping reproduces the T1 and T2 formulas exactly. The second asks Qiskit Aer, a widely used simulator, to build the same T1 and T2 noise and compares its numbers with the exponential laws. The third checks the depolarizing gate budget, and the fourth shows why fitting real data needs more parameters than the lab's ideal fit.",
        ],
      },
      {
        h: "Kraus operators against the Bloch formulas",
        p: [
          "Take T1 = 100 and T2 = 150 in any time unit, and a waiting time t = 40. The amplitude damping channel with strength γ = 1 − e^(−t/T1) handles energy loss. The pure dephasing time follows from 1/T2 = 1/(2·T1) + 1/Tφ, which gives Tφ = 600 here, and a phase damping channel with strength λ = 1 − e^(−2t/Tφ) supplies that extra dephasing. Applying both channels to the state |+⟩, whose Bloch vector points along x, should leave x = e^(−t/T2) and z = 1 − e^(−t/T1) in this lab's convention, where |0⟩ is at the top.",
          "The program applies the Kraus operators to the density matrix directly and prints both sets of numbers. They agree to six decimal places: x = 0.765928 and z = 0.32968. It also checks that the Kraus operators of amplitude damping satisfy the completeness condition, the sum of K†K equal to the identity, which is what guarantees that probabilities still add up to one.",
        ],
        code: [
          {
            title: "Amplitude and phase damping reproduce T1 and T2",
            code: `import numpy as np

T1, T2, t = 100.0, 150.0, 40.0
gamma = 1 - np.exp(-t / T1)                       # amplitude damping strength
Tphi = 1 / (1 / T2 - 1 / (2 * T1))                # pure dephasing time
lam = 1 - np.exp(-2 * t / Tphi)                   # phase damping strength

AD = [np.array([[1, 0], [0, np.sqrt(1 - gamma)]]), np.array([[0, np.sqrt(gamma)], [0, 0]])]
PD = [np.array([[1, 0], [0, np.sqrt(1 - lam)]]), np.array([[0, 0], [0, np.sqrt(lam)]])]

def apply(kraus, rho):
    return sum(K @ rho @ K.conj().T for K in kraus)

def bloch(rho):
    return 2 * rho[0, 1].real, 2 * rho[1, 0].imag, (rho[0, 0] - rho[1, 1]).real

plus = np.array([[0.5, 0.5], [0.5, 0.5]], dtype=complex)    # |+>, Bloch vector (1, 0, 0)
rho = apply(PD, apply(AD, plus))
x, _, z = bloch(rho)

print("Kraus:   x =", round(x, 6), " z =", round(z, 6))
print("Formula: x =", round(np.exp(-t / T2), 6), " z =", round(1 - np.exp(-t / T1), 6))
print("Kraus completeness:", np.allclose(sum(K.conj().T @ K for K in AD), np.eye(2)))
print("Tphi =", round(Tphi, 1))`,
            note: "Our run printed x = 0.765928 and z = 0.32968 from the Kraus operators and from the formulas, then True for completeness and Tφ = 600.0.",
          },
        ],
      },
      {
        h: "The same noise in Qiskit Aer",
        p: [
          "Qiskit Aer has a ready-made function, thermal_relaxation_error, that takes T1, T2 and a duration. Its documentation states that for the parameters to be valid, T1 and T2 must satisfy T2 ≤ 2·T1, and that invalid parameters raise a NoiseError. That is the same limit this lab enforces by clamping T2.",
          "Applying Aer's error to the state |1⟩ for times of 50, 100 and 300 left a probability of 0.6065, 0.3679 and 0.0498 of still reading 1, exactly e^(−t/T1) to four places. Applied to |+⟩ for t = 40, the coherence, twice the size of the off-diagonal element of the density matrix, was 0.765928, the same value as our own Kraus calculation. Asking for T1 = 100 and T2 = 250 failed with the message that T2 is greater than 2·T1. Two independent implementations, ours and Aer's, therefore agree on both the formulas and the limit.",
        ],
        code: [
          {
            title: "Qiskit Aer's thermal relaxation error",
            code: `import numpy as np
from qiskit.quantum_info import DensityMatrix
from qiskit_aer.noise import thermal_relaxation_error
from qiskit_aer.noise.noiseerror import NoiseError

T1, T2 = 100.0, 150.0
one = DensityMatrix.from_label("1")
for t in (50.0, 100.0, 300.0):
    err = thermal_relaxation_error(T1, T2, t)
    p1 = one.evolve(err).probabilities()[1]
    print(t, round(p1, 4), round(np.exp(-t / T1), 4))

plus = DensityMatrix.from_label("+")
rho = plus.evolve(thermal_relaxation_error(T1, T2, 40.0)).data
print("coherence", round(2 * abs(rho[0, 1]), 6), round(np.exp(-40.0 / T2), 6))

try:
    thermal_relaxation_error(100.0, 250.0, 10.0)   # T2 > 2*T1
except NoiseError as e:
    print("NoiseError:", e)`,
            note: "Our run printed 50.0 0.6065 0.6065, 100.0 0.3679 0.3679 and 300.0 0.0498 0.0498, then coherence 0.765928 0.765928, then the NoiseError for T2 greater than 2·T1.",
          },
        ],
      },
      {
        h: "The depolarizing gate budget",
        p: [
          "The guide on gate errors uses a depolarizing model in which each gate, with probability p, applies a random X, Y or Z error. That shortens the Bloch vector by the factor 1 − 4p/3 per gate. Qiskit Aer describes its depolarizing error differently, as E(ρ) = (1 − λ)ρ + λ·Tr[ρ]·I/2 for one qubit, so to compare the two, its parameter has to be set to λ = 4p/3. Mixing up the two conventions is a common source of factor-of-4/3 disagreements between papers and simulators, so it is worth knowing which one a tool uses.",
          "With p = 0.01, applying Aer's error repeatedly to |0⟩ gave a Bloch length of 0.986667 after one gate, 0.874389 after ten and 0.51112 after fifty, matching (1 − 4p/3)^n to six places. Counting gates until the fidelity (1 + length)/2 drops below 90 percent gave 17: after 16 gates the fidelity is still at least 90 percent, which is the number the lab's budget table reports, and the 17th takes it below.",
        ],
        code: [
          {
            title: "Depolarizing noise, gate by gate",
            code: `import numpy as np
from qiskit.quantum_info import DensityMatrix
from qiskit_aer.noise import depolarizing_error

p = 0.01                                  # chance of a random X, Y or Z per gate
err = depolarizing_error(4 * p / 3, 1)    # Qiskit Aer's parameter is lambda = 4p/3

rho = DensityMatrix.from_label("0")
for n in range(1, 51):
    rho = rho.evolve(err)
    if n in (1, 10, 50):
        z = (rho.data[0, 0] - rho.data[1, 1]).real
        print(n, round(z, 6), round((1 - 4 * p / 3) ** n, 6))

# Gates until the fidelity (1 + length) / 2 falls below 90 percent
length, n = 1.0, 0
while (1 + length) / 2 >= 0.9:
    length *= 1 - 4 * p / 3
    n += 1
print("fidelity below 0.9 after", n, "gates")`,
            note: "Our run printed 1 0.986667 0.986667, 10 0.874389 0.874389 and 50 0.51112 0.51112, then that the fidelity falls below 0.9 after 17 gates.",
          },
        ],
      },
      {
        h: "Fitting T1 when readout is imperfect",
        p: [
          "The lab fits ideal data with a single parameter, the decay time. Real readout misreads some results, so the measured curve does not start at 1 or end at 0. The fourth program simulates a T1 experiment with a true T1 of 100, 40 waiting times and 500 shots each, and a readout that reports 1 for a qubit in 0 three percent of the time and 0 for a qubit in 1 six percent of the time. It then fits the data twice, once with only the decay time and once with an amplitude and an offset as well.",
          "In our run with seed 7, the one-parameter fit gave 103.5, while the three-parameter fit gave 101.4 with a standard error of 2.5, and found an amplitude of 0.908 and an offset of 0.03, close to the 0.91 and 0.03 that the readout errors imply. The extra parameters absorb the readout errors instead of pushing them into the decay time. That is why fits of real data usually include them, and why a decay time quoted without its fitting model is hard to compare.",
        ],
        code: [
          {
            title: "A T1 fit with readout errors",
            code: `import numpy as np
from scipy.optimize import curve_fit

rng = np.random.default_rng(7)
T1_true = 100.0
waits = np.linspace(0, 400, 40)
p1 = np.exp(-waits / T1_true)

# Readout that misreads 0 as 1 with 3% chance and 1 as 0 with 6% chance
def read(p, shots):
    seen = p * (1 - 0.06) + (1 - p) * 0.03
    return rng.binomial(shots, seen) / shots

data = read(p1, 500)

def simple(t, T1):
    return np.exp(-t / T1)

def full(t, A, T1, B):
    return A * np.exp(-t / T1) + B

(T_simple,), _ = curve_fit(simple, waits, data, p0=[50])
(A, T_full, B), cov = curve_fit(full, waits, data, p0=[1, 50, 0])
print("one-parameter fit:", round(T_simple, 1))
print("three-parameter fit:", round(T_full, 1), "+/-", round(np.sqrt(cov[1, 1]), 1))
print("A, B:", round(A, 3), round(B, 3))`,
            note: "Our run printed one-parameter fit: 103.5, three-parameter fit: 101.4 +/- 2.5 and A, B: 0.908 0.03. Other seeds give slightly different numbers.",
          },
        ],
      },
    ],
    faq: [
      { q: "Do I need Qiskit for these checks?", a: "Only for the second and third programs. The first and fourth use NumPy and SciPy alone." },
      { q: "Why does Aer's depolarizing parameter differ from p?", a: "Aer defines depolarizing noise as a mix with the fully mixed state, with weight λ. Random X, Y or Z errors with total probability p give the same channel when λ = 4p/3." },
      { q: "Is a three-parameter fit always better?", a: "It is more honest about imperfect readout, but it needs enough data at long waiting times to pin down the offset. With too few points the parameters trade off against each other." },
    ],
    tryIt: [{ label: "Qiskit framework guide", href: "/frameworks/qiskit" }],
    related: ["noise-channels-and-kraus-operators", "gate-errors-and-the-depolarizing-model"],
  },
  {
    slug: "what-experiments-and-papers-report",
    title: "What experiments and papers report about noise",
    minutes: 9,
    summary: "Measured T1 and T2 values from a published review, the assumptions behind the simple decay laws, and what the research literature says about mitigation and correction.",
    sections: [
      {
        h: "Measured values in one published example",
        p: [
          "This lab deliberately uses arbitrary time units, because device numbers change quickly. It still helps to see one real example. The review by Krantz and colleagues, A Quantum Engineer's Guide to Superconducting Qubits, shows in its Figure 5 measurements on one transmon qubit. The decay of energy gave T1 = 85 microseconds. A Ramsey experiment gave T2*, quoted as 95 microseconds in the figure caption and 98 microseconds in the text, and a Hahn echo gave 120 microseconds. These are values for that device in that experiment, not typical values for any technology.",
          "Those numbers illustrate several points made in this lab's guides. The echo time is longer than the Ramsey time, because the echo cancels slow drifts. Both are below 2·T1, which is 170 microseconds here, so there is some pure dephasing. And all three are measured in the four standard experiments described in the guide on measurements. The same review says that a fluxonium qubit can be engineered to achieve a T1 of a millisecond, a reminder that values depend strongly on the type of qubit.",
        ],
      },
      {
        h: "T2 star and the echo",
        p: [
          "Krantz and colleagues explain that the star in T2* indicates that the Ramsey experiment is sensitive to inhomogeneous broadening, that is, to slow, quasi-static noise that shifts the qubit frequency differently from one run to the next. The Hahn echo adds a π pulse in the middle of the waiting period, which refocuses that quasi-static dephasing, so the echo time is less sensitive to it.",
          "Going further, dynamical decoupling sequences such as CPMG apply many equally spaced π pulses within the waiting time. The review reports an experiment in which increasing the number of CPMG pulses continues to increase the effective T2 towards the 2·T1 limit. Viola, Knill and Lloyd introduced dynamical decoupling as a general method against decoherence in open quantum systems in a 1999 paper. This lab's echo experiment is the simplest member of this family.",
        ],
      },
      {
        h: "When the simple decay laws apply",
        p: [
          "The exponential laws used in this lab come from a model in which noise sources are weakly coupled to the qubit and have short correlation times compared with its dynamics. The Krantz review states these assumptions for the Bloch–Redfield picture and notes that writing the T2 rate as the sum Γ1/2 + Γφ presumes that the individual decay functions are exponential, which happens for Lorentzian noise spectra.",
          "Real devices also suffer from 1/f noise, whose strength grows towards low frequencies, and the review notes that 1/f noise generally does not fall within the Bloch–Redfield description. Its decays need not be exponential, so a single T2 number may not describe them well. This is one reason the lab describes itself as an ideal model and quotes no device numbers.",
        ],
        formula: ["Γ1 = 1/T1", "Γ2 = 1/T2 = Γ1/2 + Γφ", "valid when the decays are exponential"],
      },
      {
        h: "The noisy intermediate-scale era",
        p: [
          "John Preskill introduced the term NISQ, for noisy intermediate-scale quantum, in a 2018 paper published in the journal Quantum. Its abstract says that quantum computers with 50 to 100 qubits may be able to perform tasks which surpass the capabilities of today's classical digital computers, but that noise in quantum gates will limit the size of quantum circuits that can be executed reliably. The two budgets in this lab, gate error and coherence time, are two ways of making that limit concrete for one qubit.",
        ],
      },
      {
        h: "Mitigation and its limits",
        p: [
          "Temme, Bravyi and Gambetta presented two error mitigation schemes for short-depth circuits in a 2017 paper in Physical Review Letters. The first extrapolates results to the zero-noise limit, using a method due to Richardson that cancels powers of the noise. The second cancels errors by resampling randomized circuits according to a quasi-probability distribution. Neither needs extra qubits, which is what makes mitigation attractive on today's machines.",
          "Mitigation has a price that grows with the circuit. Quek, Stilck França, Khatri, Meyer and Eisert showed that, in the worst case, a superpolynomial number of samples is needed to estimate noiseless expectation values even at shallow circuit depths. This is the precise sense in which this lab's guide says that the cost of mitigation grows quickly as circuits get larger.",
        ],
      },
      {
        h: "Correction and the threshold",
        p: [
          "The reason error correction can beat noise at all is the threshold theorem. Aharonov and Ben-Or showed that quantum computation can be made robust against errors and inaccuracies when the error rate is below a constant threshold. Above that threshold, adding more qubits makes things worse; below it, adding more qubits makes the logical error rate smaller. That is why the gate error rates in this lab's budget table matter so much: they decide whether a device is on the right side of the threshold for a given code.",
        ],
      },
    ],
    faq: [
      { q: "Are 85 and 120 microseconds typical values?", a: "They are the values for one transmon in one published experiment. Devices of the same type can differ widely, and the numbers change as devices improve." },
      { q: "Why can the caption and the text of a paper disagree?", a: "Small inconsistencies like 95 and 98 microseconds happen in published papers. We quote both rather than choose one." },
      { q: "Does 1/f noise mean T2 is meaningless?", a: "No, but it means a single exponential may not describe the decay well, so the fitting model should be stated with the number." },
    ],
    tryIt: [{ label: "Dictionary: dynamical decoupling", href: "/dictionary/dynamical-decoupling" }, { label: "Dictionary: threshold theorem", href: "/dictionary/threshold-theorem" }],
    related: ["measuring-t1-and-t2-experiments", "fighting-noise-mitigation-and-correction"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
