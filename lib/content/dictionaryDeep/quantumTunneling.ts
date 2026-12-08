import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Device parameters in the examples are illustrative.
export const quantumTunneling: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Crossing a barrier without the energy to climb it",
      p: [
        "Quantum tunnelling is the passage of a particle through a region it could not cross classically because its energy is too low. The wavefunction does not stop at a barrier; it decays exponentially inside it, and if the barrier is thin enough a small part emerges on the other side. The probability falls roughly as e^(−2κd), where d is the barrier width and κ grows with the particle's mass and with how far below the barrier top its energy lies.",
        "The QuantumAtlas lesson on tunnelling works through the rectangular barrier, the scanning tunnelling microscope, the Sun and resonant tunnelling. This entry looks at where tunnelling is built into quantum computing hardware and algorithms.",
      ],
      formula: [
        "transmission ≈ e^(−2κd),   κ = √(2m(V − E)) / ħ",
        "double-well tunnel splitting:  energy gap Δ between symmetric and antisymmetric states",
        "quantum-dot exchange (Hubbard limit):  J ≈ 4t²/U",
      ],
    },
    {
      h: "Tunnelling inside quantum hardware",
      table: {
        head: ["Device", "What tunnels", "Role"],
        rows: [
          ["Josephson junction (transmon, flux qubit)", "Cooper pairs through a ~1–2 nm oxide", "Provides the nonlinear inductance that makes a qubit; strength set by E_J"],
          ["Quantum-dot spin qubits", "Electrons between neighbouring dots", "Tunnel coupling t sets the exchange interaction used for two-qubit gates"],
          ["Flux qubits and annealers", "Magnetic flux states through a potential barrier", "Superposition of clockwise and anticlockwise currents; tunnelling drives quantum annealing"],
          ["Single-photon detectors and readout", "Quasiparticles", "Unwanted tunnelling of quasiparticles across junctions causes errors"],
          ["Transistors in control electronics", "Electrons through thin gate oxides", "Leakage current, a design limit for CMOS"],
        ],
      },
    },
    {
      h: "Tunnelling in quantum annealing",
      p: [
        "In quantum annealing, a transverse field lets the system tunnel between configurations rather than climb over energy barriers thermally. For tall, thin barriers tunnelling can be faster than thermal hopping, because thermal escape depends on barrier height only and tunnelling depends on height and width together. D-Wave and Google published a 2016 study reporting a large speedup over simulated annealing on instances designed with tall, narrow barriers, while noting that other classical algorithms did not show the same gap (cited from memory). Whether tunnelling gives a practical advantage on real-world problems remains unsettled.",
      ],
    },
    {
      h: "Macroscopic quantum tunnelling",
      p: [
        "In the 1980s, experiments on Josephson junctions showed that the phase across a junction, a collective variable of billions of electrons, can tunnel out of a potential well. This macroscopic quantum tunnelling and the energy-level quantisation seen in the same circuits were recognised by the 2025 Nobel Prize in Physics, awarded to John Clarke, Michel Devoret and John Martinis (cited from memory). These experiments laid the groundwork for superconducting qubits.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Exchange from tunnel coupling",
      setup: "Two quantum dots with tunnel coupling t = 10 µeV and charging energy U = 1 meV (illustrative). Exchange J ≈ 4t²/U.",
      steps: [
        "J = 4 × (10 × 10⁻⁶)² / 10⁻³ eV = 4 × 10⁻⁷ eV = 0.4 µeV",
        "As a frequency: 0.4 µeV / h ≈ 97 MHz",
      ],
      result: "Doubling t quadruples J, so gate speed is controlled by gate voltages that raise or lower the tunnel barrier between the dots.",
    },
    {
      title: "Critical current of a junction",
      setup: "Ambegaokar–Baratoff relation for an aluminium junction: I_c = πΔ/(2eR_n) with Δ ≈ 180 µeV and normal resistance R_n = 10 kΩ (cited from memory, illustrative values).",
      steps: [
        "I_c = π × 180 × 10⁻⁶ V / (2 × 10⁴ Ω) ≈ 28 nA",
        "Josephson energy E_J/h = I_c / (4πe) ≈ 14 GHz",
      ],
      result: "The tunnel barrier's resistance, set by oxide thickness, fixes E_J and with it the transmon frequency. Fabrication spreads in oxide thickness are why qubit frequencies vary across a chip.",
    },
    {
      title: "Thickness sensitivity",
      setup: "Suppose κ = 10 nm⁻¹ for a barrier. Compare widths of 1.0 nm and 1.2 nm.",
      steps: [
        "Ratio of transmissions: e^(−2 × 10 × 0.2) = e^(−4) ≈ 0.018",
      ],
      result: "A 0.2 nm change, less than one atomic layer, changes tunnelling by about 55 times. Junction fabrication needs extraordinary control, and post-fabrication tuning (such as laser annealing of junctions) is used to hit target frequencies.",
    },
  ],
  practice: [
    { q: "How does tunnelling probability depend on barrier width?", a: "It falls roughly exponentially, as e^(−2κd)." },
    { q: "What tunnels in a Josephson junction?", a: "Cooper pairs." },
    { q: "In a double quantum dot, how does exchange J depend on tunnel coupling t?", a: "J ≈ 4t²/U, so it scales as t²." },
    { q: "Why can tunnelling beat thermal hopping for some barriers?", a: "Thermal escape depends only on height; tunnelling can be fast for tall but thin barriers." },
    { q: "What did the 2025 Nobel Prize in Physics recognise?", a: "Macroscopic quantum tunnelling and energy quantisation in electric circuits (cited from memory)." },
  ],
  tryIt: [
    { label: "Lesson: quantum tunnelling", href: "/learn/quantum-tunnelling" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Quantum Annealing Lab", href: "/quantum-annealing-lab" },
    { label: "Dictionary: transmon", href: "/dictionary/transmon" },
  ],
  sources: [
    { label: "V. Ambegaokar and A. Baratoff, “Tunneling between superconductors” (1963)", note: "Cited from memory." },
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots” (1998)", note: "", href: "/research/loss-divincenzo-spin-qubits-quantum-dots-1998" },
    { label: "V. S. Denchev et al., “What is the computational value of finite-range tunneling?” (2016)", note: "Cited from memory." },
    { label: "J. M. Martinis, M. H. Devoret and J. Clarke, “Energy-level quantization in the zero-voltage state of a current-biased Josephson junction” (1985)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
