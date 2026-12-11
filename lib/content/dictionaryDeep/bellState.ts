import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const bellState: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "The four states",
      p: [
        "The Bell states are four specific two-qubit states, each maximally entangled, that together form an orthonormal basis of the two-qubit space. They are named after John Bell because they are the states that most clearly violate his inequality. Any one of them can be turned into any other by a Pauli gate on just one of the two qubits.",
      ],
      formula: [
        "|Φ⁺⟩ = (|00⟩ + |11⟩)/√2",
        "|Φ⁻⟩ = (|00⟩ − |11⟩)/√2",
        "|Ψ⁺⟩ = (|01⟩ + |10⟩)/√2",
        "|Ψ⁻⟩ = (|01⟩ − |10⟩)/√2",
        "(I⊗X)|Φ⁺⟩ = |Ψ⁺⟩,  (I⊗Z)|Φ⁺⟩ = |Φ⁻⟩,  (I⊗XZ)|Φ⁺⟩ = |Ψ⁻⟩",
      ],
    },
    {
      h: "Preparing and identifying them",
      p: [
        "The circuit H on the first qubit then CNOT maps the four input basis states to the four Bell states: |00⟩ → Φ⁺, |01⟩ → Ψ⁺, |10⟩ → Φ⁻, |11⟩ → Ψ⁻. Running the same circuit backwards, CNOT then H, maps each Bell state back to a distinct basis state, so measuring both qubits afterwards tells you which Bell state you had. This is a Bell measurement.",
        "In practice a Bell measurement is easy with gates and hard with photons alone: with only linear optics a Bell measurement that never fails is impossible, and the standard scheme succeeds half the time, a limit that matters for photonic teleportation and entanglement swapping.",
      ],
      table: {
        head: ["Bell state", "Stabilizers (eigenvalue +1)", "Bits after CNOT then H"],
        rows: [
          ["Φ⁺", "+XX, +ZZ", "00"],
          ["Ψ⁺", "+XX, −ZZ", "01"],
          ["Φ⁻", "−XX, +ZZ", "10"],
          ["Ψ⁻", "−XX, −ZZ", "11"],
        ],
      },
    },
    {
      h: "Properties that make them useful",
      list: [
        "Maximal entanglement: the reduced state of either qubit is I/2, completely random, with one bit of entanglement entropy.",
        "Perfect correlations in two bases at once: Φ⁺ gives equal results in Z and in X. No pair of classical random bits can do that for complementary measurements.",
        "Maximal CHSH violation: with the best settings the CHSH value reaches 2√2 ≈ 2.83, against a classical limit of 2.",
        "Defined by two commuting Pauli checks (XX and ZZ), which makes them the simplest example of a stabilizer state. Measuring XX and ZZ on two qubits projects them onto one of the four Bell states, which is how error-correction circuits create and check entanglement.",
        "The singlet Ψ⁻ is the same in every basis: measuring both qubits along any common axis always gives opposite results. It is the unique two-qubit state that is antisymmetric under swapping the qubits.",
      ],
    },
    {
      h: "What they are used for",
      list: [
        "Teleportation: Alice does a Bell measurement on her unknown qubit and her half of a shared Bell pair; two classical bits tell Bob which Pauli correction to apply.",
        "Superdense coding: Alice applies I, X, Z or XZ to her half and sends it; Bob's Bell measurement reads two bits.",
        "Entanglement swapping: a Bell measurement on the middle qubits of two pairs entangles the outer qubits, the basic step of quantum repeaters.",
        "Key distribution (E91, BBM92): shared Bell pairs give correlated random bits, and a CHSH test certifies that no eavesdropper is entangled with them.",
        "Benchmarking: preparing a Bell state and measuring its fidelity is a quick test of a two-qubit gate.",
      ],
    },
    {
      h: "Noisy Bell states",
      p: [
        "Real devices produce imperfect pairs. A common model is the Werner state: a Bell state with probability p and pure noise (I/4) otherwise. Its fidelity with the ideal Bell state is (1 + 3p)/4. It stays entangled for p > 1/3, but only violates the CHSH inequality for p > 1/√2 ≈ 0.707, because the CHSH value falls to 2√2·p. So 'entangled' and 'can show Bell violation' are not the same threshold, and Werner pairs with fidelity below about 0.78 cannot be used for device-independent tests.",
      ],
      formula: [
        "ρ_W = p·|Φ⁺⟩⟨Φ⁺| + (1 − p)·I/4",
        "F = (1 + 3p)/4,   S_CHSH = 2√2·p",
        "entangled ⇔ p > 1/3;   CHSH violation ⇔ p > 1/√2",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Prepare Ψ⁻ with gates",
      setup: "Start from |11⟩ and apply H to the first qubit, then CNOT (first controls second).",
      steps: [
        "H on first: |1⟩ → (|0⟩ − |1⟩)/√2, giving (|01⟩ − |11⟩)/√2",
        "CNOT flips the second qubit when the first is 1: |11⟩ → |10⟩",
        "Result: (|01⟩ − |10⟩)/√2 = |Ψ⁻⟩",
      ],
      result: "The four inputs 00, 01, 10, 11 give the four Bell states in the order Φ⁺, Ψ⁺, Φ⁻, Ψ⁻.",
    },
    {
      title: "Identify a Bell state from its stabilizers",
      setup: "An unknown Bell state has ⟨XX⟩ = −1 and ⟨ZZ⟩ = +1. Which is it?",
      steps: [
        "ZZ = +1 means the two Z results agree: the state is built from |00⟩ and |11⟩ (a Φ state)",
        "XX = −1 means the relative sign is negative",
        "So it is Φ⁻ = (|00⟩ − |11⟩)/√2",
      ],
      result: "Two parity checks identify the Bell state without disturbing it, since both commute with each other and with the state.",
    },
    {
      title: "How good must a noisy pair be?",
      setup: "Werner states with p = 0.9 and p = 0.7. Find fidelity and the best CHSH value.",
      steps: [
        "p = 0.9: F = (1 + 2.7)/4 = 0.925, S = 2√2 × 0.9 ≈ 2.55 (violates)",
        "p = 0.7: F = (1 + 2.1)/4 = 0.775, S = 2√2 × 0.7 ≈ 1.98 (does not violate)",
      ],
      result: "The p = 0.7 pair is still entangled (p > 1/3) but cannot demonstrate a Bell violation.",
    },
  ],
  practice: [
    { q: "Which single-qubit gate on the second qubit turns Φ⁺ into Ψ⁺?", a: "X. It flips the second bit: |00⟩ + |11⟩ → |01⟩ + |10⟩." },
    { q: "Measuring Ψ⁺ in the Z basis on both qubits, what can you get?", a: "01 or 10, each with probability ½. Never 00 or 11." },
    { q: "What is the reduced state of one qubit of any Bell state?", a: "I/2, the maximally mixed state, at the centre of the Bloch sphere." },
    { q: "Why can't you tell Φ⁺ from Φ⁻ by measuring both qubits in Z?", a: "Both give 00 or 11 with equal probability. They differ only in the relative sign, which shows up in the X basis (XX = +1 versus −1)." },
    { q: "A Werner state has fidelity 0.85. Is it entangled? Can it violate CHSH?", a: "p = (4F − 1)/3 = 0.8. Entangled (0.8 > 1/3) and violates CHSH (0.8 > 0.707), with S ≈ 2.26." },
  ],
  tryIt: [
    { label: "Entanglement Lab: prepare and test Bell states", href: "/entanglement-visualizer" },
    { label: "Teleportation Lab: the Bell measurement in teleportation and superdense coding", href: "/quantum-teleportation-lab" },
    { label: "Bell Inequality Lab: noise and the CHSH value", href: "/bell-inequality-lab" },
    { label: "E91 Key Distribution Lab: key from Bell pairs", href: "/e91-qkd-lab" },
    { label: "Teleportation fidelity calculator", href: "/calculators/teleportation-fidelity-calculator" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Multiple systems, “Quantum information”", note: "Opened 11 Dec 2026. Tensor products of state vectors; any state that is not a product state is entangled; the four Bell states, GHZ and W states; partial measurement and the collapse of the remaining state; the controlled-NOT, SWAP and Toffoli operations.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information" },
    { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action, “CHSH game”", note: "Opened 11 Dec 2026. CHSH stands for Clauser, Horne, Shimony and Holt (1969). Classical strategies win at most 3/4 of the time; the entangled strategy wins with probability cos²(π/8) = (2+√2)/4 ≈ 0.85, the quantum optimum first proved by Tsirelson. With S = 8p − 4 (a QuantumAtlas conversion), these are S = 2 and S = 2√2.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/chsh-game" },
    { label: "A. Fine, “The Einstein–Podolsky–Rosen argument in quantum theory”, Stanford Encyclopedia of Philosophy (Spring 2021 archive)", note: "Opened 11 Dec 2026. EPR, Physical Review 47, 777–780 (1935), argued the quantum description is incomplete; Schrödinger introduced the term entanglement in his response; Bell (1964) derived inequalities that quantum theory violates.", href: "https://plato.stanford.edu/archives/spr2021/entries/qt-epr/" },
    { label: "IBM Quantum Learning, Basics of quantum information: Entanglement in action, “Quantum teleportation”", note: "Opened 11 Dec 2026. Teleportation uses one e-bit (a shared Bell pair) and two bits of classical communication, and the e-bit is used up.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation" },
    { label: "N. Lütkenhaus, J. Calsamiglia and K.-A. Suominen, “On Bell measurements for teleportation”, arXiv:quant-ph/9809063 (Physical Review A 59, 3295, 1999)", note: "Opened 11 Dec 2026. A Bell measurement that never fails is impossible with linear optics; the Innsbruck scheme succeeds in 50% of cases.", href: "https://arxiv.org/abs/quant-ph/9809063" },
    { label: "QuantumAtlas worked-example check", note: "All states and numbers on this page were recomputed in NumPy on 8 December 2026. The Werner-state thresholds (entangled for p > 1/3 by the partial-transpose test, CHSH violation for p > 1/√2, fidelity (1 + 3p)/4) were rechecked in NumPy on 11 December 2026." },
  ],
};
