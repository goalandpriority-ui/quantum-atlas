import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Device parameters in the examples are illustrative.
export const quantumTunneling: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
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
        "In quantum annealing, a transverse field lets the system tunnel between configurations rather than climb over energy barriers thermally. For tall, thin barriers tunnelling can be faster than thermal hopping, because thermal escape depends on barrier height only and tunnelling depends on height and width together. A 2016 Google study by Denchev and colleagues reported that a D-Wave 2X annealer solved instances designed with tall, narrow barriers up to about 10⁸ times faster than simulated annealing on a single core, while noting that other classical heuristics could solve most such instances on a similar timescale. Whether tunnelling gives a practical advantage on real-world problems remains unsettled.",
      ],
    },
    {
      h: "Macroscopic quantum tunnelling",
      p: [
        "Experiments on Josephson junctions showed that the phase across a junction, a collective variable of billions of electrons, can tunnel out of a potential well. This macroscopic quantum tunnelling and the energy-level quantisation seen in the same circuits were recognised by the 2025 Nobel Prize in Physics, awarded to John Clarke, Michel H. Devoret and John M. Martinis “for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit”. These experiments laid the groundwork for superconducting qubits.",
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
      title: "From critical current to Josephson energy",
      setup: "A junction with critical current I_c = 28 nA (an illustrative value). Krantz et al. give E_J = I_c Φ₀/2π with Φ₀ = h/2e.",
      steps: [
        "Josephson energy E_J/h = I_c / (4πe) ≈ 14 GHz",
      ],
      result: "The junction's critical current fixes E_J and with it the transmon frequency, so small fabrication differences between junctions show up as different qubit frequencies across a chip.",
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
    { q: "What did the 2025 Nobel Prize in Physics recognise?", a: "Macroscopic quantum tunnelling and energy quantisation in an electric circuit." },
  ],
  tryIt: [
    { label: "Lesson: quantum tunnelling", href: "/learn/quantum-tunnelling" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Quantum Annealing Lab", href: "/quantum-annealing-lab" },
    { label: "Dictionary: transmon", href: "/dictionary/transmon" },
  ],
  sources: [
    { label: "V. S. Denchev et al., “What is the Computational Value of Finite Range Tunneling?”, arXiv:1512.02206 (Physical Review X 6, 031015, 2016)", note: "Opened 12 Dec 2026. On 945-variable instances the D-Wave 2X reached 99% success up to about 10⁸ times faster than simulated annealing and quantum Monte Carlo on a single core; other classical heuristics could solve most such instances on a similar timescale.", href: "https://arxiv.org/abs/1512.02206" },
    { label: "The Nobel Prize in Physics 2025, summary page (nobelprize.org)", note: "Opened 12 Dec 2026. John Clarke, Michel H. Devoret and John M. Martinis, “for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit”.", href: "https://www.nobelprize.org/prizes/physics/2025/summary/" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots” (1998)", note: "", href: "/research/loss-divincenzo-spin-qubits-quantum-dots-1998" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
