import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Device parameters in the examples are illustrative.
export const qudit: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "More than two levels",
      p: [
        "A qudit is a quantum system with d distinguishable basis states, |0⟩ through |d − 1⟩, where d can be any whole number from 2 up. A qubit is the case d = 2, a qutrit has d = 3 and a ququart d = 4. Nothing in quantum mechanics prefers two levels; qubits dominate because binary logic is familiar and because many physical systems are easiest to control when only two levels are used. Most physical carriers of qubits in fact have more levels available: a transmon is a weakly anharmonic oscillator with a ladder of states, an ion has many hyperfine and Zeeman sublevels, and a photon can be sent along many paths or time bins.",
        "Using those extra levels deliberately is the idea behind qudit computing. It can reduce the number of physical devices for a given Hilbert-space size, shorten some circuits by using a level as temporary storage, and enable error-correcting codes and magic-state schemes defined over larger alphabets. The costs are harder control, more ways to go wrong, and software tools that are mostly built for qubits.",
      ],
      formula: [
        "state:  Σ_{k=0}^{d−1} a_k |k⟩,   Σ |a_k|² = 1",
        "shift:  X|k⟩ = |k + 1 mod d⟩;   clock:  Z|k⟩ = ω^k |k⟩,  ω = e^(2πi/d)",
        "commutation:  Z X = ω X Z;   X^d = Z^d = I",
        "Fourier gate:  F|j⟩ = d^(−1/2) Σ_k ω^(jk) |k⟩",
      ],
    },
    {
      h: "How qubit ideas carry over",
      table: {
        head: ["Qubit concept", "Qudit version"],
        rows: [
          ["Pauli X and Z", "Shift and clock operators; d² generalised Paulis X^a Z^b in total"],
          ["Hadamard", "The d-dimensional Fourier gate F"],
          ["CNOT", "Controlled shift: |j⟩|k⟩ → |j⟩|k + j mod d⟩"],
          ["Clifford group, stabilizer codes", "Defined for any d; best behaved when d is prime"],
          ["Bloch sphere", "No simple picture; a qutrit state needs 8 real parameters as a density matrix"],
          ["Error types", "d² − 1 non-trivial Pauli-type errors per qudit, against 3 for a qubit"],
        ],
      },
    },
    {
      h: "Platforms",
      list: [
        "Superconducting circuits: the |2⟩ level of a transmon is reached with a drive at a frequency shifted by the anharmonicity; Fedorov and colleagues used this third level to shorten a three-qubit Toffoli gate, reaching a gate fidelity of 68.5% (2012).",
        "Trapped ions: an ion's many sublevels allow qudits of several levels; Ringbauer and colleagues reported a universal trapped-ion qudit processor with local dimension up to 7 (2022).",
        "Photons: path, orbital angular momentum and time-bin encodings give high-dimensional states, used in high-dimensional QKD to carry more than one bit per photon.",
        "Molecular and nuclear spins: spins larger than ½ have 2s + 1 levels naturally.",
      ],
    },
    {
      h: "Trade-offs",
      p: [
        "A qudit does not compute faster by itself; any qudit circuit can be simulated by qubits with modest overhead, and vice versa. The real questions are engineering ones. More levels per device means fewer devices and fewer connections, but the higher levels are usually more fragile (in a transmon, the |2⟩ state decays faster than |1⟩ and is more sensitive to charge noise), the levels are closer together in frequency, and calibration multiplies. Qudit error correction is also less mature. For these reasons most commercial roadmaps still use qubits, while using extra levels in specific places, such as leakage detection, readout improvement or temporary storage inside gate decompositions.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Clock and shift for a qutrit",
      setup: "d = 3, ω = e^(2πi/3). X shifts |0⟩→|1⟩→|2⟩→|0⟩ and Z = diag(1, ω, ω²).",
      steps: [
        "ZX|0⟩ = Z|1⟩ = ω|1⟩, and XZ|0⟩ = X|0⟩ = |1⟩, so ZX = ωXZ on |0⟩; the same holds on |1⟩ and |2⟩",
        "X³ = I: three shifts return every state to itself",
        "Checked numerically on the 3 × 3 matrices",
      ],
      result: "The qubit rule ZX = −XZ is the case d = 2, where ω = −1. Many qubit proofs carry over by replacing −1 with ω.",
    },
    {
      title: "Matching the state space of 20 qubits",
      setup: "How many qutrits give at least 2²⁰ = 1,048,576 dimensions?",
      steps: [
        "3¹² = 531,441 is too small",
        "3¹³ = 1,594,323 is enough",
        "In general, n qubits need ⌈n / log₂ 3⌉ ≈ 0.63 n qutrits",
      ],
      result: "13 qutrits replace 20 qubits in raw dimension, a 35% cut in devices, provided qutrit gates and readout are good enough to make the trade worthwhile.",
    },
    {
      title: "Addressing the second transition of a transmon",
      setup: "f₀₁ = 5.0 GHz and anharmonicity α = −200 MHz (illustrative). A control pulse of length τ has a spectral width of roughly 1/τ.",
      steps: [
        "f₁₂ = f₀₁ + α = 4.8 GHz",
        "20 ns pulse: width about 50 MHz, well inside the 200 MHz separation",
        "5 ns pulse: width about 200 MHz, comparable to the separation, so it drives both transitions",
      ],
      result: "The anharmonicity sets how fast qutrit gates can be before neighbouring levels blur together. Pulse shaping (such as DRAG) pushes the limit, but the trade-off remains.",
    },
    {
      title: "Uniform superposition from the Fourier gate",
      setup: "Apply the qutrit Fourier gate F to |0⟩.",
      steps: [
        "F|0⟩ = (|0⟩ + |1⟩ + |2⟩)/√3",
        "Each outcome has probability 1/3",
        "F|1⟩ = (|0⟩ + ω|1⟩ + ω²|2⟩)/√3: same probabilities, different phases",
      ],
      result: "As with the Hadamard, the phases are invisible in one measurement but decide what happens after the next gate. A random ternary digit, something a qubit cannot produce in one shot, comes from one gate and one measurement.",
    },
    {
      title: "Counting error types",
      setup: "Depolarising error p = 0.01 per qudit, spread evenly over the non-trivial generalised Paulis.",
      steps: [
        "Qubit: 3 error types, about 0.0033 each",
        "Qutrit: 8 error types, 0.00125 each",
        "Ququart: 15 error types, about 0.00067 each",
      ],
      result: "A code for qudits must tell apart many more error types per site, which is why qudit codes need larger syndromes per qudit even when they use fewer physical carriers.",
    },
  ],
  practice: [
    { q: "How many basis states does a ququart have?", a: "Four." },
    { q: "What is ω for a qutrit?", a: "e^(2πi/3)." },
    { q: "How many qutrits are needed to match 10 qubits in dimension (2¹⁰ = 1,024)?", a: "7, since 3⁶ = 729 is too small and 3⁷ = 2,187 is enough." },
    { q: "How many real parameters describe a qutrit density matrix?", a: "3² − 1 = 8." },
    { q: "Does using qudits give a complexity-theoretic speedup over qubits?", a: "No. Each can simulate the other with modest overhead; the gains are practical, not fundamental." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" },
    { label: "Dictionary: leakage error", href: "/dictionary/leakage-error" },
    { label: "Dictionary: Hilbert space", href: "/dictionary/hilbert-space" },
  ],
  sources: [
    { label: "M. Ringbauer, M. Meth, L. Postler, R. Stricker, R. Blatt, P. Schindler and T. Monz, “A universal qudit quantum processor with trapped ions”, arXiv:2109.06903 (Nature Physics 18, 1053, 2022)", note: "Opened 12 Dec 2026. A trapped-ion processor with local Hilbert-space dimension up to 7.", href: "https://arxiv.org/abs/2109.06903" },
    { label: "Y. Wang, Z. Hu, B. C. Sanders and S. Kais, “Qudits and high-dimensional quantum computing”, arXiv:2008.00959 (Frontiers in Physics, 2020)", note: "Opened 12 Dec 2026. Review of qudit gates, qudit versions of algorithms such as the quantum Fourier transform and phase estimation, and platforms including photonics, ion traps and NMR.", href: "https://arxiv.org/abs/2008.00959" },
    { label: "D. Gottesman, “Fault-tolerant quantum computation with higher-dimensional systems”, arXiv:quant-ph/9802007 (1998)", note: "Opened 12 Dec 2026. Generalises stabilizer codes to d-dimensional systems and shows universal fault-tolerant computation is possible with them for prime d.", href: "https://arxiv.org/abs/quant-ph/9802007" },
    { label: "A. Fedorov, L. Steffen, M. Baur, M. P. da Silva and A. Wallraff, “Implementation of a Toffoli gate with superconducting circuits”, arXiv:1108.3966 (Nature, 2012)", note: "Opened 12 Dec 2026. Uses the third energy level of the transmon to cut the number of gates and the gate time; gate fidelity 68.5 ± 0.5%.", href: "https://arxiv.org/abs/1108.3966" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
