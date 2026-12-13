import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const crossResonanceGate: DictionaryTerm = {
  slug: "cross-resonance-gate",
  term: "Cross-Resonance Gate",
  shortDefinition: "An all-microwave two-qubit gate for fixed-frequency superconducting qubits: driving the control qubit at the target qubit's frequency produces a ZX interaction that, after echoing and single-qubit corrections, gives a CNOT.",
  category: "Gates & Circuits",
  definition: "Fixed-frequency transmons are attractive because they cannot be tuned, which removes a source of noise, but it also means you cannot bring two of them into resonance to make them interact. The cross-resonance (CR) gate gets round this with a microwave trick. Two qubits are weakly coupled through a fixed capacitor or bus. A drive applied to the control qubit at the target qubit's frequency makes the target rotate, and the direction of that rotation depends on whether the control is in |0⟩ or |1⟩. That conditional rotation is a ZX interaction, which is equivalent to a CNOT up to single-qubit gates. Proposed by Paraoanu and by Rigetti and Devoret in the 2000s and developed at IBM, it was the native two-qubit gate on IBM's fixed-frequency processors for many years, before tunable-coupler CZ gates appeared on newer chips.",
  technicalDefinition: "For two transmons with exchange coupling J, detuning Δ = ω_c − ω_t and anharmonicities α, driving the control at ω_t with amplitude Ω gives, after block-diagonalisation, an effective Hamiltonian H_CR = (ω_ZX/2) Z⊗X + (ω_IX/2) I⊗X + (ω_ZI/2) Z⊗I + smaller IY, ZY, ZZ terms. To lowest order (Magesan and Gambetta, Eq. 4.26), ω_ZX ≈ −J Ω α_c / (Δ(Δ + α_c)), so the useful rate grows with drive and coupling and depends strongly on detuning. A CNOT follows from exp(+i(π/4)Z⊗X): CNOT = e^{iπ/4} (R_z-type rotation on control)(R_x-type rotation on target) exp(iπ/4 ZX), which is exact (checked numerically). The echoed CR sequence CR(+) · X_c · CR(−) · X_c cancels the IX and ZI terms and keeps ZX.",
  analogy: "Picture two tuning forks of slightly different pitch joined by a thin wire. Hitting the first fork with a hammer at the second fork's pitch makes the second one ring. If the first fork's state flips the phase of what it passes along, the second fork rings one way or the other depending on the first. The CR gate is that conditional ringing.",
  useCases: [
    "Native two-qubit gate on fixed-frequency transmon processors",
    "Building CNOT and ECR gates with microwave-only control",
    "Studying frequency allocation and crosstalk in superconducting chips",
    "Pulse-level calibration and optimal control research",
  ],
  relatedTerms: [
    { slug: "transmon", term: "Transmon" },
    { slug: "cnot-gate", term: "CNOT Gate" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate (CZ)" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "pulse-level-control", term: "Pulse-Level Control" },
    { slug: "molmer-sorensen-gate", term: "Mølmer–Sørensen Gate" },
  ],
  misconceptions: [
    "The CR drive does not only produce ZX. It also produces IX, ZI and other terms that must be cancelled by echoes and calibration.",
    "Stronger driving does not make the gate arbitrarily fast. Beyond a point, higher-order terms, leakage and crosstalk grow faster than the useful ZX rate.",
    "Fixed-frequency does not mean free of frequency problems. If neighbouring qubits' frequencies collide in certain ways, the CR gate becomes slow or noisy, which makes frequency allocation part of chip design.",
  ],
  comparison: [
    "Cross-resonance versus tunable-coupler CZ: CR needs no flux tuning and works with fixed qubits; tunable-coupler CZ gates can be faster and turn the coupling off, but add flux lines and flux noise.",
    "CR versus iSWAP: iSWAP comes from resonant exchange between tuned qubits; CR works with detuned qubits and a microwave drive.",
    "CR versus Mølmer–Sørensen: both are microwave/laser-driven, CNOT-equivalent interactions; MS uses shared motion in ions, CR uses a fixed capacitive coupling.",
    "CR versus ECR gate: the echoed cross-resonance (ECR) gate is the CR sequence with echo pulses packaged as a native gate.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Mechanism", value: "Drive control at target frequency → Z⊗X" },
    { label: "Target rotation", value: "Direction depends on control state" },
    { label: "Echo", value: "CR(+) X_c CR(−) X_c keeps ZX, cancels IX, ZI" },
    { label: "Qubits", value: "Fixed-frequency transmons" },
  ],
  article: [
    {
      h: "Where the ZX term comes from",
      p: [
        "Because the qubits are coupled, the control qubit's eigenstates are slightly mixed with the target's. A drive on the control at the target frequency therefore leaks a small drive onto the target, and the size and sign of that leaked drive depend on the control's state (the transmon's third level makes the two cases differ). The target then rotates about X at a rate that depends on the control: the Z⊗X term. Alongside it, an unconditional target rotation (IX) and a Stark shift of the control (ZI) appear.",
        "The echo removes the unwanted terms. Flipping the drive's sign flips ZX and IX; flipping the control with an X pulse flips ZX and ZI. Doing a CR pulse, flipping the control, doing a negated CR pulse and flipping back keeps ZX (whose sign flips twice) and cancels IX and ZI to first order. Additional cancellation tones on the target remove the remaining IX and IY errors.",
      ],
      formula: [
        "H_CR ≈ (ω_ZX/2) Z⊗X + (ω_IX/2) I⊗X + (ω_ZI/2) Z⊗I",
        "ω_ZX ≈ −J Ω α / (Δ(Δ + α))  (lowest order, Magesan and Gambetta)",
        "CNOT = e^{iπ/4} R_z(π/2)_c R_x(π/2)_t exp(iπ/4 Z⊗X)",
        "Echo:  CR(+) · X_c · CR(−) · X_c = exp(−i ω_ZX t Z⊗X)",
      ],
    },
    {
      h: "Echo check (numerical)",
      table: {
        head: ["Term in H_CR", "Sign under drive flip", "Sign under control flip", "Survives echo?"],
        rows: [
          ["ZX", "−", "−", "Yes (doubled)"],
          ["IX", "−", "+", "No"],
          ["ZI", "+", "−", "No"],
        ],
        caption: "Checked by exact matrix exponentials with H = ZX + 0.3 IX + 0.2 ZI: the echoed sequence equals a pure ZX rotation of twice the angle.",
      },
    },
  ],
  workedExamples: [
    {
      title: "CNOT from a ZX rotation",
      setup: "Verify that CNOT = e^{iπ/4} · (e^{−iπ/4 Z} ⊗ I) · (I ⊗ e^{−iπ/4 X}) · e^{+iπ/4 Z⊗X}.",
      steps: [
        "Compute each factor as a 4 × 4 matrix",
        "Multiply: the product equals CNOT exactly (NumPy allclose: True)",
        "So a ZX rotation by π/2 (the exponent π/4 on Z⊗X) plus a Z rotation on the control and an X rotation on the target gives CNOT",
      ],
      result: "The CR gate only needs to deliver a clean ZX(π/2); everything else is single-qubit gates, which on IBM-style hardware includes a free virtual Z on the control.",
    },
    {
      title: "Estimating the ZX rate and gate time",
      setup: "Take J/2π = 3 MHz, drive Ω/2π = 50 MHz, detuning Δ/2π = −80 MHz and control anharmonicity α/2π = −330 MHz. Use the lowest-order formula to estimate ω_ZX and the time for a ZX(π/2).",
      steps: [
        "ω_ZX/2π ≈ −J Ω α/(Δ(Δ + α)) = −3 × 50 × (−330)/((−80)(−410)) = 1.51 MHz",
        "A ZX(π/2) needs ω_ZX t = π/2, i.e. t = 1/(4 × 1.51 MHz) = 166 ns",
        "Adding ramps and the echo structure lengthens the total gate",
      ],
      result: "CR gates sit in the hundred-nanosecond range, several times slower than single-qubit gates. The formula also shows why detuning matters: halving |Δ| roughly doubles the rate, but bringing the qubits too close risks frequency collisions.",
    },
    {
      title: "Why the echo works",
      setup: "With H = ZX + 0.3 IX + 0.2 ZI (arbitrary units), compare CR(+)·X_c·CR(−)·X_c for time t = π/8 each with a pure ZX rotation for 2t.",
      steps: [
        "CR(−) uses the drive-flipped Hamiltonian −ZX − 0.3 IX + 0.2 ZI",
        "Compute the four-step product exactly",
        "It equals exp(−i 2t ZX) up to a global phase (NumPy check: True)",
      ],
      result: "In this simplified model, the echo removes IX and ZI exactly while doubling the ZX angle. In real devices it removes them only to first order, so additional cancellation pulses are still needed.",
    },
    {
      title: "Frequency crowding on a chip",
      setup: "A CR gate needs the control–target detuning to be large enough to avoid collisions but small enough for a useful rate. If allowed detunings are between 50 and 150 MHz and frequencies must avoid a ±20 MHz window around each neighbour's frequency, how much room is there for a qubit with three neighbours?",
      steps: [
        "Usable band of 100 MHz on each side of the control",
        "Three neighbours each exclude 40 MHz windows, up to 120 MHz total if they do not overlap",
        "With fabrication spreads of tens of MHz, collisions become likely",
      ],
      result: "This illustrative arithmetic (not a real chip specification) shows why fixed-frequency architectures limit connectivity and care about fabrication precision. Lattices with fewer neighbours per qubit (such as heavy-hex layouts) ease the crowding.",
    },
  ],
  practice: [
    { q: "Which qubit is driven in a CR gate, and at what frequency?", a: "The control, at the target's frequency." },
    { q: "What is the useful interaction term?", a: "Z⊗X." },
    { q: "Which terms does the echo cancel?", a: "IX and ZI (to first order)." },
    { q: "How does a ZX(π/2) become a CNOT?", a: "With single-qubit Z rotation on the control and X rotation on the target." },
    { q: "Why are fixed-frequency transmons used?", a: "They avoid flux noise and need no flux lines." },
    { q: "If ω_ZX/2π = 2 MHz, how long is ZX(π/2)?", a: "125 ns." },
  ],
  tryIt: [
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: transmon", href: "/dictionary/transmon" },
    { label: "Dictionary: crosstalk", href: "/dictionary/crosstalk" },
    { label: "Dictionary: pulse-level control", href: "/dictionary/pulse-level-control" },
  ],
  sources: [
    { label: "C. Rigetti and M. Devoret, “Fully microwave-tunable universal gates in superconducting qubits with linear couplings and fixed transition frequencies”, Physical Review B 81, 134507 (2010)", note: "Opened 13 Dec 2026. Abstract page: driving the control qubit at the target's frequency switches on an effective coupling; the effect grows linearly in drive amplitude over detuning.", href: "https://journals.aps.org/prb/abstract/10.1103/PhysRevB.81.134507" },
    { label: "J. M. Chow, A. D. Córcoles, J. M. Gambetta et al., “A simple all-microwave entangling gate for fixed-frequency superconducting qubits”, arXiv:1106.0553 (Physical Review Letters 107, 080502, 2011)", note: "Opened 13 Dec 2026. First cross-resonance demonstration: concurrence up to 0.88 and gate fidelity 81% by process tomography.", href: "https://arxiv.org/abs/1106.0553" },
    { label: "S. Sheldon, E. Magesan, J. M. Chow and J. M. Gambetta, “Procedure for systematically tuning up cross-talk in the cross-resonance gate”, arXiv:1603.04821 (DOI 10.1103/PhysRevA.93.060302)", note: "Opened 13 Dec 2026. Measuring the full cross-resonance Hamiltonian and adding a cancellation tone on the target raised interleaved benchmarking fidelities above 99%.", href: "https://arxiv.org/abs/1603.04821" },
    { label: "E. Magesan and J. M. Gambetta, “Effective Hamiltonian models of the cross-resonance gate”, arXiv:1804.04073 (Physical Review A 101, 052308, 2020)", note: "Opened 13 Dec 2026. Eq. (4.26): to lowest order the ZX/2 coefficient is −(JΩ/Δ)·δ₁/(δ₁ + Δ), with δ₁ the control transmon's anharmonicity.", href: "https://arxiv.org/abs/1804.04073" },
    { label: "QuantumAtlas worked-example check", note: "Matrix identities and echo computed in NumPy on 9 December 2026." },
  ],
};
