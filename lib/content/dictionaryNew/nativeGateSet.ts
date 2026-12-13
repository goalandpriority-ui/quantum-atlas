import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const nativeGateSet: DictionaryTerm = {
  slug: "native-gate-set",
  term: "Native Gate Set",
  shortDefinition: "The small set of operations a particular quantum processor performs directly with calibrated control pulses; every circuit must be compiled into these gates before it runs, and the choice of native gates strongly affects gate counts and fidelity.",
  category: "Gates & Circuits",
  definition: "Textbook circuits use whatever gates are convenient: Hadamards, Toffolis, controlled rotations. Real hardware only calibrates a handful of operations, chosen because they are natural for its physics. A fixed-frequency transmon chip may offer virtual Rz, √X and an echoed cross-resonance gate; tunable-coupler chips often use CZ or √iSWAP-type gates; trapped ions use single-qubit rotations plus a Mølmer–Sørensen or ZZ-type entangling gate; neutral atoms use Rydberg-based CZ gates and sometimes multi-qubit gates. The compiler (transpiler) rewrites a circuit into the native set, and that translation has a cost: a gate that is native on one machine may take two or three entangling gates on another. Comparing hardware by gate fidelity alone is therefore incomplete: what matters is the fidelity of the compiled circuit, which depends on how well the algorithm's structure fits the native gates.",
  technicalDefinition: "A native gate set is the set of operations with direct pulse-level implementations and calibration data on a device, typically a continuous family of single-qubit rotations (often with Rz implemented virtually) plus one or a few two-qubit entangling gates. Any entangling gate together with arbitrary single-qubit gates is universal, but the number of native two-qubit gates needed for a target depends on Weyl-chamber geometry (KAK coordinates): a CNOT needs one CZ, one cross-resonance or one Mølmer–Sørensen gate, and two √iSWAP gates; a general two-qubit unitary needs three CNOT-class gates. Some platforms expose parameterised entangling gates, such as R_ZZ(θ) or fractional MS gates, which implement a two-qubit rotation in one gate where CNOT-based hardware needs two CNOTs. Device documentation lists the native set, its fidelities and its connectivity; compilers use this as their target.",
  analogy: "A kitchen with only a wok and a steamer can still cook a recipe written for an oven, but it must translate every step, and some dishes come out with more steps and more chances to burn. A recipe written with the wok in mind is shorter and safer.",
  useCases: [
    "The target of transpilation for every circuit run on hardware",
    "Comparing platforms by compiled circuit cost, not just raw fidelity",
    "Designing algorithms that fit hardware (hardware-efficient ansätze)",
    "Choosing which two-qubit gates to calibrate on a new device",
  ],
  relatedTerms: [
    { slug: "transpilation", term: "Transpilation" },
    { slug: "universal-gate-set", term: "Universal Gate Set" },
    { slug: "kak-decomposition", term: "KAK Decomposition" },
    { slug: "cross-resonance-gate", term: "Cross-Resonance Gate" },
    { slug: "molmer-sorensen-gate", term: "Mølmer–Sørensen Gate" },
    { slug: "virtual-z-gate", term: "Virtual Z Gate" },
  ],
  misconceptions: [
    "A native gate set is not the same as a universal gate set in theory. Clifford+T is universal on paper but is not what NISQ hardware calibrates.",
    "Gate fidelity numbers are not directly comparable across native sets. One native gate may do the work of two on another platform.",
    "The CNOT is not native on most hardware. It is usually built from CZ, cross-resonance or MS gates plus single-qubit rotations.",
    "The native set is not fixed forever. Vendors add or change gates (for example fractional or parameterised gates) as calibration methods improve.",
  ],
  comparison: [
    "CZ-based versus cross-resonance-based sets: both need one gate per CNOT; they differ in speed, crosstalk and whether qubits need tunable frequencies.",
    "√iSWAP versus CZ: √iSWAP needs two gates per CNOT but can be more efficient for SWAP-heavy or simulation circuits.",
    "Fixed versus parameterised entangling gates: a native R_ZZ(θ) does a two-qubit rotation in one gate; a fixed CNOT set needs two plus single-qubit gates.",
    "Native set versus fault-tolerant gate set: physical native gates are continuous and calibrated; logical gate sets are discrete (Clifford + T) and built from codes.",
    "Hardware native set versus compiler basis: a compiler may expose a basis such as {Rz, √X, CX} even when the device's true pulse is an echoed cross-resonance gate; the last translation step happens in the control stack.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Usual structure", value: "Single-qubit rotations + one entangling gate" },
    { label: "CNOT cost", value: "1 CZ / CR / MS, or 2 √iSWAP" },
    { label: "General 2-qubit unitary", value: "3 CNOT-class gates" },
    { label: "Free on many platforms", value: "Rz via virtual Z" },
  ],
  article: [
    {
      h: "Why native sets differ",
      p: [
        "Each platform builds its entangling gate from the interaction it has. Fixed-frequency transmons coupled by a capacitor have a weak always-on coupling that a cross-resonance drive turns into a ZX rotation. Tunable couplers or flux-tunable qubits can bring two levels into resonance briefly, which naturally gives CZ or iSWAP-family gates. Trapped ions share motional modes, so their natural gate is a spin–spin rotation like XX or ZZ. Rydberg atoms block double excitation, which gives a controlled-phase gate and, with more atoms in range, multi-controlled phases.",
        "The KAK decomposition explains the translation costs. Gates in the same local-equivalence class as CNOT (CZ, CR, MS at the right angle) convert to CNOT with one gate. √iSWAP lies elsewhere in the Weyl chamber and needs two to make a CNOT, while three √iSWAPs are enough for any two-qubit gate (Huang et al.). No single native gate is best for every circuit.",
      ],
      formula: [
        "CNOT = (I ⊗ H) CZ (I ⊗ H)",
        "R_ZZ(θ) = CNOT (I ⊗ R_z(θ)) CNOT",
        "Compiled fidelity ≈ Π (gate fidelities)",
      ],
    },
    {
      h: "Typical native sets (from vendor documentation)",
      table: {
        head: ["Platform", "Single-qubit", "Entangling"],
        rows: [
          ["IBM Eagle (superconducting)", "Rz (virtual), √X, X", "ECR"],
          ["IBM Heron (superconducting)", "Rz (virtual), √X, X", "CZ"],
          ["Google Sycamore (superconducting)", "Arbitrary PhasedXZ rotations", "√iSWAP and the Sycamore gate"],
          ["IonQ Aria and Forte (trapped ions)", "GPi, GPi2", "MS (Aria) or ZZ (Forte)"],
          ["Neutral atoms", "Single-qubit rotations", "Rydberg-blockade controlled phase"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "A CNOT in four native sets",
      setup: "Count the native entangling gates needed for one CNOT with CZ, cross-resonance (ZX), MS(π/4) and √iSWAP as the native gate.",
      steps: [
        "CZ: 1 (plus Hadamards on the target)",
        "Cross-resonance ZX(π/2): 1 (plus single-qubit rotations)",
        "MS(π/4): 1 (its Makhlin invariants equal CNOT's: G₁ = 0, G₂ = 1)",
        "√iSWAP: 2, because its invariants (0.25, 1) are not CNOT's",
      ],
      result: "Three of the four make a CNOT in one shot; √iSWAP needs two. A √iSWAP device would need its gate error to be roughly half of a CZ device's to match CNOT-heavy circuits.",
    },
    {
      title: "QAOA with a parameterised native gate",
      setup: "One QAOA layer on a graph with 20 edges needs one R_ZZ(θ) per edge. Compare a CNOT-based set (2 CNOTs per R_ZZ) with a native R_ZZ gate, assuming 99.5% fidelity per two-qubit gate in both.",
      steps: [
        "CNOT set: 40 two-qubit gates, fidelity ≈ 0.995⁴⁰ = 0.818",
        "Native R_ZZ: 20 two-qubit gates, fidelity ≈ 0.995²⁰ = 0.905",
        "The error drops from 18% to 9.5%",
      ],
      result: "A native gate that matches the algorithm halves the two-qubit gate count. This is why trapped-ion and some superconducting vendors expose parameterised entangling gates for variational and simulation workloads.",
    },
    {
      title: "A native three-qubit gate",
      setup: "A Toffoli needs 6 CNOTs in the standard decomposition. Compare the success at 99.5% per CNOT with a hypothetical native CCZ of 98% fidelity.",
      steps: [
        "6 CNOTs: 0.995⁶ = 0.970",
        "Native CCZ: 0.98 plus two Hadamards on the target",
        "The native gate is better only if its error is below about 3%",
      ],
      result: "Native multi-qubit gates (such as Rydberg CCZ) can beat decompositions even with a higher error per gate, because they replace several gates. The break-even point is simple to compute and should be checked rather than assumed.",
    },
    {
      title: "Single-qubit gates in an {Rz, √X} set",
      setup: "How many physical pulses are needed for H, for T, and for an arbitrary U?",
      steps: [
        "T = R_z(π/4) up to phase: 0 pulses (virtual)",
        "H = R_z(π/2) √X R_z(π/2) up to phase: 1 pulse",
        "Arbitrary U = R_z(a) √X R_z(b) √X R_z(c): 2 pulses",
      ],
      result: "With virtual Rz, the cost of any single-qubit gate is 0, 1 or 2 identical √X pulses, which makes the native set easy to calibrate: one pulse shape per qubit instead of a family of rotation angles.",
    },
    {
      "title": "Comparing a CNOT across native sets by fidelity",
      "setup": "Device A has native CZ at 99.5% fidelity. Device B has native √iSWAP at 99.7%. Which gives the better compiled CNOT, ignoring single-qubit errors?",
      "steps": [
        "Device A: one CZ, so about 0.995",
        "Device B: two √iSWAPs, so about 0.997² = 0.994",
        "Device A wins slightly despite the lower headline fidelity"
      ],
      "result": "Headline two-qubit fidelities only compare fairly once each is converted into the gates an algorithm needs. The same √iSWAP device might win on a circuit full of iSWAP-like interactions."
    },
  ],
  practice: [
    { q: "How many CZ gates make a CNOT?", a: "One." },
    { q: "How many √iSWAP gates make a CNOT?", a: "Two." },
    { q: "How many CNOT-class gates does a general two-qubit unitary need?", a: "Three." },
    { q: "Fidelity of 30 two-qubit gates at 99%?", a: "0.99³⁰ ≈ 0.74." },
    { q: "Why is Rz often free?", a: "It is implemented virtually by shifting later pulse phases." },
    { q: "Name a native entangling gate for trapped ions.", a: "The Mølmer–Sørensen (XX) gate." },
    {"q": "Is the CNOT native on most hardware?", "a": "No; it is usually compiled from CZ, cross-resonance or MS gates."},
  ],
  tryIt: [
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Dictionary: KAK decomposition", href: "/dictionary/kak-decomposition" },
  ],
  sources: [
    { label: "IBM Quantum documentation, “Native gates and operations”", note: "Opened 13 Dec 2026. Heron processors: CZ with RZ, SX, X; Eagle: ECR with RZ, SX, X; QPUs only run gates in their native set by default.", href: "https://docs.quantum.ibm.com/guides/native-gates" },
    { label: "Google Quantum AI, Cirq documentation, “Devices”", note: "Opened 13 Dec 2026. Sycamore devices accept √iSWAP and the Sycamore gate (FSim(π/2, π/6)); Google devices support arbitrary one-qubit gates via PhasedXZ.", href: "https://quantumai.google/cirq/google/devices" },
    { label: "IonQ documentation, “Getting started with native gates”", note: "Opened 13 Dec 2026. Native gates are GPi and GPi2 (single-qubit) and one entangling gate: MS on Aria systems, ZZ on Forte systems.", href: "https://docs.ionq.com/guides/getting-started-with-native-gates" },
    { label: "M. Saffman, T. G. Walker and K. Mølmer, “Quantum information with Rydberg atoms”, arXiv:0909.4777 (Reviews of Modern Physics 82, 2313, 2010)", note: "Opened 13 Dec 2026. Section I.A, Fig. 2: the blockade controlled-phase gate is a π pulse on the control atom, a 2π pulse on the target and a π pulse on the control; when the control is excited, the blockade stops the target's 2π rotation and the phase it would pick up.", href: "https://arxiv.org/abs/0909.4777" },
    { label: "D. C. McKay, C. J. Wood, S. Sheldon, J. M. Chow and J. M. Gambetta, “Efficient Z-gates for quantum computing”, arXiv:1612.00858 (Physical Review A 96, 022330, 2017)", note: "Opened 11 Dec 2026. On superconducting qubits, zero-duration virtual Z gates set by the microwave drive phase, combined with two X(π/2) pulses, give any single-qubit gate.", href: "https://arxiv.org/abs/1612.00858" },
    { label: "C. Huang, T. Wang, F. Wu et al., “Quantum instruction set design for performance”, arXiv:2105.06074", note: "Opened 13 Dec 2026. Every two-qubit unitary can be written with at most 3 √iSWAP gates and single-qubit gates; two √iSWAPs reach 79% of two-qubit gates (Haar measure), a region with CNOT at a vertex.", href: "https://arxiv.org/abs/2105.06074" },
    { label: "F. Vatan and C. Williams, “Optimal quantum circuits for general two-qubit gates”, arXiv:quant-ph/0308006 (Physical Review A 69, 032315, 2004)", note: "Opened 13 Dec 2026. Any two-qubit gate needs at most 3 CNOTs and 15 one-qubit gates; purely real gates need at most 2 CNOTs and 12 one-qubit gates.", href: "https://arxiv.org/abs/quant-ph/0308006" },
    { label: "QuantumAtlas worked-example check", note: "Makhlin invariants and fidelity products computed in NumPy on 9 December 2026." },
  ],
};
