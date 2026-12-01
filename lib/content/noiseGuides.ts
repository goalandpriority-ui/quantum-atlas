export const NOISE_REVIEWED = "December 2026";

export type NSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "decay" | "limits" | "experiments" | "channels" | "budget" | "coherence";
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

export const references: { label: string; note: string; href?: string }[] = [
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 8", note: "Quantum operations, Kraus operators and the standard noise channels used in this lab." },
  { label: "J. Preskill, “Quantum computing in the NISQ era and beyond” (2018)", note: "The paper that named the noisy intermediate-scale era.", href: "/research/preskill-nisq-era-2018" },
  { label: "P. Krantz et al., “A quantum engineer’s guide to superconducting qubits” (2019)", note: "A practical account of T1, T2, Ramsey, echo and Rabi experiments." },
  { label: "Dictionary: T1 and T2 times", note: "A short definition on this site.", href: "/dictionary/t1-t2-times" },
  { label: "Coherence and gate error calculator", note: "A calculator on this site that links coherence times to gate errors.", href: "/calculators/coherence-gate-error-calculator" },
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
      { q: "Is long T2 or long T1 more important?", a: "Both matter. Algorithms need coherent superpositions, so T2 usually limits depth first." },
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
        p: ["The lab fits by trying a grid of about 600 trial decay times and keeping the one with the smallest sum of squared differences. Real labs use nonlinear least-squares fits with more parameters, including offsets and amplitude, because real readout is imperfect. This lab’s data are ideal, so the simple fit is enough."],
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
      { q: "Are two-qubit gates worse?", a: "Usually yes. Their errors are typically larger than single-qubit errors, and they limit most circuits." },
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
        p: ["John Preskill coined NISQ, for noisy intermediate-scale quantum, to describe machines with tens to hundreds of qubits and no error correction. Their useful circuit depth is limited by exactly the two budgets above. The Research page summarises the paper."],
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
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
