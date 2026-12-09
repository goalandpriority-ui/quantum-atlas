import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const josephsonJunction: DictionaryTerm = {
  slug: "josephson-junction",
  term: "Josephson Junction",
  shortDefinition: "Two superconductors separated by a very thin barrier, through which a supercurrent flows that depends on the sine of the phase difference between them. It behaves as a lossless, nonlinear inductor and is the element that makes superconducting qubits possible.",
  category: "Hardware & Errors",
  definition: "A superconductor carries current with no resistance because its electrons pair up into Cooper pairs that share a single quantum phase. If two superconductors are separated by a barrier thin enough for pairs to tunnel through, the pairs on the two sides still talk to each other, and a current can flow without any voltage. How much flows depends on the difference between the two phases, following a sine curve, up to a maximum called the critical current. If a constant voltage is applied, the phase difference winds steadily and the current oscillates at a frequency fixed by fundamental constants. These two rules make the junction act like an inductor whose inductance depends on the current through it. That nonlinearity is the key ingredient of superconducting qubits: an ordinary inductor and capacitor make a harmonic oscillator with equally spaced levels, while replacing the inductor with a junction makes the levels unequal, so the lowest two can be used as a qubit. Junctions are also the switching elements in SQUIDs, the tuning elements in tunable couplers, and the basis of voltage standards.",
  technicalDefinition: "The two Josephson relations are I = I_c sin φ and V = (ħ/2e) dφ/dt, where φ is the gauge-invariant phase difference across the junction, I_c the critical current and V the voltage. Integrating I V dt gives the stored energy −E_J cos φ with Josephson energy E_J = I_c Φ₀ / 2π, where Φ₀ = h/2e is the flux quantum. Linearising around a bias phase gives the Josephson inductance L_J(φ) = Φ₀ / (2π I_c cos φ), so L_J = Φ₀ / (2π I_c) at zero bias. A constant voltage V produces an oscillating current at frequency f = 2eV/h = K_J V, where the Josephson constant K_J = 483 597.848 4… GHz/V is exact in the SI. In a circuit, the junction's own capacitance plus any shunt capacitance C_Σ sets the charging energy E_C = e²/(2C_Σ), and the Hamiltonian H = 4E_C n² − E_J cos φ describes the transmon family of qubits.",
  analogy: "A spring that gets softer the further you stretch it. For small pulls it behaves like an ordinary spring, so a weight on it bounces at a steady rhythm. But the rhythm changes with how hard it bounces, so you can tell the first bounce from the second by their pitch. An ordinary spring cannot do that, which is why a junction, not a coil, sits at the heart of a superconducting qubit.",
  useCases: [
    "Nonlinear inductor in transmon, flux, fluxonium and charge qubits",
    "Flux-tunable elements in SQUIDs and tunable couplers",
    "Parametric amplifiers for qubit readout",
    "Voltage standards based on the exact Josephson constant",
  ],
  relatedTerms: [
    { slug: "transmon", term: "Transmon" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "squid", term: "SQUID" },
    { slug: "charge-qubit", term: "Charge Qubit" },
    { slug: "flux-qubit", term: "Flux Qubit" },
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
  ],
  misconceptions: [
    "A Josephson junction is not a resistor or a diode. Below its critical current it carries current with no voltage and no loss.",
    "The junction's 'inductance' is not from a coil. It comes from the phase dynamics of the superconductor and changes with the current through it.",
    "The qubit is not the junction alone. It is the junction together with its capacitance (and sometimes an inductance or loop), which sets the energy scales.",
    "A larger junction does not mean a 'better' qubit. Junction size sets E_J, and the useful values depend on the design's E_J/E_C ratio.",
  ],
  comparison: [
    "Linear inductor L: energy Φ²/2L, harmonic levels, equal spacing.",
    "Josephson junction: energy −E_J cos φ, nonlinear, unequal spacing; behaves like L_J for small φ.",
    "Single junction versus SQUID: a SQUID's effective E_J can be tuned with magnetic flux; a single junction's cannot.",
    "Tunnel junction (insulating barrier) versus other weak links: qubits mostly use thin-oxide tunnel junctions, whose current-phase relation is close to the ideal sine.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "DC relation", value: "I = I_c sin φ" },
    { label: "AC relation", value: "V = (ħ/2e) dφ/dt; f = (2e/h) V" },
    { label: "Josephson constant K_J = 2e/h", value: "483 597.848 4… GHz/V, exact (CODATA 2022)" },
    { label: "Flux quantum Φ₀ = h/2e", value: "2.067 833 848… × 10⁻¹⁵ Wb, exact" },
    { label: "Josephson energy", value: "E_J = I_c Φ₀ / 2π" },
  ],
  article: [
    {
      h: "From two relations to a nonlinear inductor",
      p: [
        "Krantz and collaborators' engineer's guide to superconducting qubits (Applied Physics Reviews 6, 021318, 2019) introduces the junction as a nonlinear, dissipationless circuit element and writes the two Josephson relations as I = I_c sin φ and V = (ħ/2e) dφ/dt. The critical current I_c is, in their words, the maximum supercurrent the junction can support before it switches to a resistive state with non-zero voltage.",
        "Differentiate the first relation in time and substitute the second: dI/dt = I_c cos φ · dφ/dt = I_c cos φ · (2e/ħ) V. Compare with an ordinary inductor, V = L dI/dt, and the junction looks like an inductor with L_J = ħ / (2e I_c cos φ) = Φ₀ / (2π I_c cos φ). At zero bias this is Φ₀/(2π I_c). As the current approaches I_c, cos φ falls and the inductance grows without limit. That dependence on the state of the circuit is what an ordinary coil lacks.",
        "The stored energy follows from integrating I V over time: −E_J cos φ, with E_J = I_c Φ₀ / 2π. Expanding the cosine, E_J φ²/2 is the harmonic part, the same as a linear inductor with L_J, and −E_J φ⁴/24 is the first correction. Krantz et al. point out that the negative sign of this quartic term is why the transmon's anharmonicity is negative.",
      ],
      formula: [
        "I = I_c sin φ,    V = (ħ / 2e) dφ/dt",
        "L_J(φ) = Φ₀ / (2π I_c cos φ)",
        "U(φ) = −E_J cos φ ≈ −E_J + E_J φ²/2 − E_J φ⁴/24",
        "E_J = I_c Φ₀ / 2π,   E_C = e² / (2 C_Σ)",
      ],
    },
    {
      h: "Typical numbers",
      p: [
        "The table converts critical currents in the tens of nanoamperes, the range relevant to transmon-type qubits, into Josephson inductance and Josephson energy in frequency units. The conversion uses only the exact SI values of h and e from CODATA 2022. With E_J/h around 10 GHz and a charging energy around 0.25 GHz, the ratio is about 40, close to the regime Krantz et al. describe for transmons (E_J/E_C of 50 or more, qubit frequencies of 3–6 GHz and anharmonicity of 100–300 MHz in magnitude).",
      ],
      table: {
        head: ["Critical current I_c", "L_J = Φ₀/(2π I_c)", "E_J / h"],
        rows: [
          ["10 nA", "32.9 nH", "4.97 GHz"],
          ["20 nA", "16.5 nH", "9.93 GHz"],
          ["30 nA", "11.0 nH", "14.90 GHz"],
        ],
        caption: "Computed for this page with NumPy from Φ₀ = h/2e (exact SI values, CODATA 2022). The critical currents are illustrative.",
      },
    },
    {
      h: "The AC Josephson effect and the voltage standard",
      p: [
        "If a steady voltage V sits across the junction, the second relation makes φ grow linearly in time at rate 2eV/ħ, and the first turns that into a current oscillating at f = 2eV/h. The ratio 2e/h is the Josephson constant K_J. Since the 2019 redefinition of the SI, h and e have exact values, so K_J is exact too: CODATA 2022 lists it as 483 597.848 4… × 10⁹ Hz/V. One microvolt corresponds to 483.6 MHz.",
        "Run backwards, the relation turns a frequency, which can be measured very accurately, into a voltage. That is the principle of Josephson voltage standards. For qubits, the AC effect is mostly a reminder that a junction under a DC voltage is not in its useful regime: qubits are operated with no DC voltage across the junction, as nonlinear inductors.",
      ],
    },
    {
      h: "Junctions in qubits",
      p: [
        "In a transmon, one junction (or a SQUID of two) is shunted by a large capacitor, so the charging energy is small compared with E_J. In a charge qubit the capacitor is small and E_J is comparable to E_C. A flux qubit places three or four junctions in a loop, and a fluxonium shunts a small junction with an array of many large ones that acts as a very large inductance. Krantz et al. describe all of these as variations on one theme: the choice of how junctions, capacitors and loops are combined reshapes the potential and so the qubit's properties.",
        "Junctions are also where some of the loss lives. Krantz et al. list charge traps in the junction's tunnel barrier among the sources of charge noise, which is often modelled as an ensemble of fluctuating two-level systems, and fabrication studies cited in their review deal with aluminium/aluminium-oxide/aluminium (Al/AlOx/Al) junctions. Making junctions reproducible to the precision needed for many qubits on one chip is a central fabrication problem.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Inductance and energy from a critical current",
      setup: "A junction has I_c = 20 nA. Find L_J at zero bias and E_J in frequency units.",
      steps: [
        "Φ₀ = h/2e = 2.0678 × 10⁻¹⁵ Wb, so Φ₀/2π = 3.291 × 10⁻¹⁶ Wb",
        "L_J = 3.291 × 10⁻¹⁶ / 2 × 10⁻⁸ = 1.646 × 10⁻⁸ H = 16.5 nH",
        "E_J = I_c Φ₀/2π = 2 × 10⁻⁸ × 3.291 × 10⁻¹⁶ = 6.58 × 10⁻²⁴ J",
        "E_J / h = 6.58 × 10⁻²⁴ / 6.626 × 10⁻³⁴ = 9.93 GHz",
      ],
      result: "A 20 nA junction is a 16.5 nH inductor with E_J/h ≈ 9.9 GHz. Doubling the critical current halves the inductance and doubles E_J.",
    },
    {
      title: "Two pictures, one frequency",
      setup: "Shunt that junction with a capacitance giving E_C/h = 0.25 GHz. Compare the LC resonance with √(8E_J E_C)/h.",
      steps: [
        "C_Σ = e² / (2 h × 0.25 GHz) = 77.5 fF",
        "LC resonance: 1 / (2π √(16.46 nH × 77.5 fF)) = 4.457 GHz",
        "Energy form: √(8 × 9.934 × 0.25) = 4.457 GHz",
      ],
      result: "Both give 4.457 GHz, because √(8E_J E_C)/h is exactly the LC plasma frequency written in energy units. The real qubit transition is lower by about E_C because of the quartic term, which is where the nonlinearity shows.",
    },
    {
      title: "How much does bias change the inductance?",
      setup: "A DC current flows through the junction at 25%, 50% and 90% of I_c. By how much does L_J grow compared with zero bias?",
      steps: [
        "φ = arcsin(I/I_c): 14.5°, 30.0°, 64.2°",
        "1/cos φ: 1.033, 1.155, 2.294",
      ],
      result: "At half the critical current the inductance is 15.5% larger; near the critical current it more than doubles. Parametric amplifiers and current-tuned devices use exactly this dependence.",
    },
    {
      title: "Microvolts to gigahertz",
      setup: "A steady 10 µV appears across a junction. What is the frequency of the AC supercurrent?",
      steps: [
        "K_J = 2e/h = 483 597.8 GHz/V = 0.4836 GHz/µV",
        "f = 0.4836 × 10 = 4.836 GHz",
      ],
      result: "Ten microvolts already produces a current oscillating at qubit frequencies, which is one reason qubit circuits are kept free of stray DC voltages across their junctions.",
    },
    {
      title: "Size of the first nonlinear term",
      setup: "At a phase swing of 0.5 rad, how big is the quartic term of −E_J cos φ compared with the quadratic term?",
      steps: [
        "Quadratic: E_J × 0.5² / 2 = 0.125 E_J",
        "Quartic: E_J × 0.5⁴ / 24 = 0.0026 E_J",
        "Ratio: 0.0026 / 0.125 = 2.1%",
      ],
      result: "The nonlinearity is a small correction for small swings, which is why a transmon is called a weakly anharmonic oscillator. It is small but enough to make the levels unequal and the lowest two addressable.",
    },
  ],
  practice: [
    { q: "Write the DC Josephson relation.", a: "I = I_c sin φ." },
    { q: "What is L_J for I_c = 40 nA at zero bias?", a: "Φ₀/(2π I_c) = 3.291 × 10⁻¹⁶ / 4 × 10⁻⁸ ≈ 8.2 nH." },
    { q: "Why is the Josephson constant exact in the SI?", a: "It equals 2e/h, and both e and h have exact defined values since the 2019 redefinition." },
    { q: "What frequency does 1 µV produce across a junction?", a: "About 483.6 MHz." },
    { q: "Why does replacing an inductor with a junction make a qubit possible?", a: "The cosine potential makes the energy levels unequally spaced, so the 0–1 transition can be driven without driving 1–2." },
    { q: "What sign does the transmon's anharmonicity have, and why?", a: "Negative, because the first correction to the junction's harmonic potential (−E_J φ⁴/24) is negative." },
    { q: "What happens to L_J as the current approaches I_c?", a: "It grows without limit, since cos φ → 0." },
  ],
  tryIt: [
    { label: "Transmon", href: "/dictionary/transmon" },
    { label: "SQUID", href: "/dictionary/squid" },
  ],
  sources: [
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the Josephson relations, E_J and E_C definitions, the critical-current definition and the transmon parameter ranges.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "P. Mohr, D. Newell, B. Taylor and E. Tiesinga, “CODATA Recommended Values of the Fundamental Physical Constants: 2022”", note: "arXiv abstract page and PDF opened 9 December 2026. Exact values of h, e, K_J and Φ₀.", href: "https://arxiv.org/abs/2409.03787" },
    { label: "QuantumAtlas calculation", note: "Conversions and worked examples computed with NumPy on 9 December 2026." },
  ],
};
