import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const squid: DictionaryTerm = {
  slug: "squid",
  term: "SQUID",
  shortDefinition: "A superconducting quantum interference device: a superconducting loop containing Josephson junctions whose combined critical current, and so whose effective Josephson energy, depends on the magnetic flux through the loop. In qubits it is used as a flux-tunable junction.",
  category: "Hardware & Errors",
  definition: "Put two Josephson junctions in parallel on a superconducting loop and the pair behaves like one junction, but with a twist: the supercurrents through the two arms interfere, and the interference depends on the magnetic flux threading the loop. As the flux changes, the pair's maximum supercurrent rises and falls with a period of exactly one flux quantum. That device is a dc SQUID. Because the response to flux is so sharp, SQUIDs make sensitive magnetometers, and early flux qubits used them as readout devices. In quantum computing their main job today is different. Replacing the single junction of a transmon with a dc SQUID gives a qubit whose frequency can be tuned by a current in a nearby flux line. That tunability is used to move qubits into and out of resonance for two-qubit gates, to avoid defects, and in tunable couplers. The price is a new noise channel: flux noise in the loop now moves the qubit frequency, except at special bias points called sweet spots.",
  technicalDefinition: "For a dc SQUID with junction energies E_J1 and E_J2, fluxoid quantisation around the loop eliminates one phase and leaves an effective single junction with E_J(Φ) = E_JΣ √(cos²(πΦ/Φ₀) + d² sin²(πΦ/Φ₀)), where E_JΣ = E_J1 + E_J2 and d = (E_J1 − E_J2)/(E_J1 + E_J2) is the asymmetry (the sign convention does not matter). For a symmetric SQUID (d = 0) this is E_JΣ |cos(πΦ/Φ₀)|, which vanishes at half a flux quantum; for |d| > 0 it ranges from E_JΣ at integer flux to |d| E_JΣ at half-integer flux. The split transmon Hamiltonian is H = 4E_C n² − E_J(Φ) cos φ, so f₀₁(Φ) ≈ √(8E_J(Φ)E_C) − E_C. The sensitivity to flux noise is ∂f₀₁/∂Φ, which is zero at integer flux (and, for an asymmetric SQUID, at half-integer flux): these are the flux sweet spots. The loop's own geometric inductance is assumed small compared with the junction inductance.",
  analogy: "Two doors side by side into the same room, with a draught whose direction you can control. With the draught off, both doors help and people flow in freely. Turn the draught so it pushes one door and pulls the other and the flows cancel. The magnetic flux is that draught, and it sets how much current the pair of junctions can carry together.",
  useCases: [
    "Flux-tunable transmons (split transmons)",
    "Tunable couplers between qubits",
    "Readout of flux qubits and magnetometry",
    "Parametric amplifiers and frequency conversion",
  ],
  relatedTerms: [
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "transmon", term: "Transmon" },
    { slug: "tunable-coupler", term: "Tunable Coupler" },
    { slug: "flux-qubit", term: "Flux Qubit" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
  ],
  misconceptions: [
    "A SQUID in a transmon is not a separate qubit. It is just a junction whose E_J can be tuned.",
    "Tunability is not free. Away from sweet spots the qubit frequency follows flux noise, which shortens its dephasing time.",
    "The response is not linear in flux. It is periodic with period Φ₀, flat at the sweet spots and steepest in between.",
    "A symmetric SQUID does not tune 'down to a lower transmon frequency' at half flux. Its E_J goes to zero there, and the device stops behaving like a transmon at all.",
  ],
  comparison: [
    "Single junction: fixed E_J, no flux sensitivity, no tuning.",
    "Symmetric dc SQUID: E_J from E_JΣ down to 0, one sweet spot per period at integer flux.",
    "Asymmetric dc SQUID: E_J from E_JΣ down to |d|E_JΣ, sweet spots at both integer and half-integer flux, lower slope everywhere.",
    "rf SQUID (one junction in a loop with an inductor): a different circuit, closer to the flux qubit and fluxonium families.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Period in applied flux", value: "Φ₀ = h/2e = 2.068 × 10⁻¹⁵ Wb" },
    { label: "Symmetric SQUID", value: "E_J(Φ) = E_JΣ |cos(πΦ/Φ₀)|" },
    { label: "Asymmetric SQUID", value: "E_J(Φ) = E_JΣ √(cos² + d² sin²)" },
    { label: "Sweet spots", value: "Integer flux (and half-integer if asymmetric)" },
    { label: "Field for one Φ₀ in a 10 µm × 10 µm loop", value: "About 20.7 µT" },
  ],
  article: [
    {
      h: "Why two junctions in a loop tune",
      p: [
        "Krantz et al.'s guide to superconducting qubits explains the split transmon this way. Replacing the single junction by a loop with two junctions makes a dc SQUID. Because of interference between the two arms, the effective critical current of the pair can be reduced by applying magnetic flux through the loop. Fluxoid quantisation ties the two junction phases to the applied flux, so one phase can be eliminated and the SQUID treated as a single junction with a flux-dependent E_J. That energy has period Φ₀ in applied flux, and for identical junctions it ranges from 0 to its maximum value.",
        "The same guide notes the trade-off. The slope ∂ω/∂Φ tells you, to first order, how strongly flux noise moves the qubit frequency. It is zero at integer multiples of Φ₀, and non-zero elsewhere. Making the two junctions unequal (an asymmetric SQUID) reduces the slope across the whole tuning range at the cost of a smaller range, and Krantz et al. describe this as enough tunability to correct for fabrication spread without needless flux-noise sensitivity.",
      ],
      formula: [
        "E_J(Φ) = E_JΣ √(cos²(πΦ/Φ₀) + d² sin²(πΦ/Φ₀))",
        "d = (E_J1 − E_J2) / (E_J1 + E_J2)",
        "f₀₁(Φ) ≈ √(8 E_J(Φ) E_C) − E_C",
      ],
    },
    {
      h: "Tuning curves computed for this page",
      p: [
        "The table gives the 0→1 frequency of a split transmon with E_C/h = 0.25 GHz and E_JΣ/h = 20 GHz, from exact diagonalisation of H = 4E_C n² − E_J(Φ) cos φ in the charge basis (41 states, gate charge 0). The symmetric case has two 10 GHz junctions; the asymmetric case has 15 and 5 GHz, so d = 0.5. These parameters are illustrative, chosen to be in the transmon range Krantz et al. describe.",
        "Three patterns are visible. Both curves start at 6.06 GHz at zero flux, where they are flat. The asymmetric curve falls only to 4.21 GHz at half flux, where it is flat again. The symmetric curve keeps falling, to 1.00 GHz at half flux, which is just 4E_C: E_J has vanished and what remains is a charge-dominated box, highly sensitive to stray charge. Real designs therefore stay well away from that point.",
      ],
      table: {
        head: ["Φ/Φ₀", "Symmetric f₀₁ (GHz)", "Asymmetric d = 0.5 f₀₁ (GHz)"],
        rows: [
          ["0", "6.0635", "6.0635"],
          ["0.1", "5.9064", "5.9468"],
          ["0.2", "5.4261", "5.6056"],
          ["0.25", "5.0548", "5.3607"],
          ["0.3", "4.5838", "5.0789"],
          ["0.4", "3.2441", "4.4975"],
          ["0.5", "1.0000", "4.2056"],
        ],
        caption: "QuantumAtlas calculation (NumPy exact diagonalisation, E_C/h = 0.25 GHz, E_JΣ/h = 20 GHz, n_g = 0). Illustrative parameters, not a specific device.",
      },
    },
    {
      h: "Sweet spots and flux noise",
      p: [
        "At a sweet spot the frequency depends on flux only at second order. A small flux deviation δΦ shifts the frequency by roughly ½ f″ δΦ², while away from it the shift is f′ δΦ. With the parameters above, the slope at Φ = 0.25 Φ₀ is −8.4 MHz per milli-flux-quantum (symmetric) and −5.3 MHz/mΦ₀ (asymmetric). At zero flux, a deviation of 1 mΦ₀ moves the frequency by only −15.6 kHz (symmetric) or −11.7 kHz (asymmetric), and at the asymmetric device's second sweet spot (half flux) by +33 kHz.",
        "This is the reason to park an idle tunable qubit at a sweet spot and move it away only briefly for gates: flux noise then matters only for short stretches. Tunable couplers built from SQUIDs face the same trade-off and use the same idea.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Effective E_J of an asymmetric SQUID",
      setup: "Junctions with E_J1/h = 15 GHz and E_J2/h = 5 GHz. Find d, and E_J at Φ = 0, 0.25 Φ₀ and 0.5 Φ₀.",
      steps: [
        "E_JΣ = 20 GHz; d = (15 − 5)/20 = 0.5",
        "Φ = 0: E_J = 20 × √(1 + 0) = 20 GHz",
        "Φ = 0.25 Φ₀: cos² = sin² = 0.5, so E_J = 20 × √(0.5 + 0.125) = 15.81 GHz",
        "Φ = 0.5 Φ₀: E_J = 20 × √(0 + 0.25) = 10 GHz",
      ],
      result: "The asymmetric SQUID's E_J halves over half a flux quantum instead of vanishing, which limits both the tuning range and the flux sensitivity.",
    },
    {
      title: "Frequency jitter from flux noise",
      setup: "Suppose the flux in the loop wanders by an illustrative 10 µΦ₀. How much does f₀₁ move at Φ = 0.25 Φ₀, for the symmetric and asymmetric designs above?",
      steps: [
        "10 µΦ₀ = 0.01 mΦ₀",
        "Symmetric: 8.4 MHz/mΦ₀ × 0.01 = 84 kHz",
        "Asymmetric: 5.3 MHz/mΦ₀ × 0.01 = 53 kHz",
        "At zero flux (sweet spot) the shift is second order: about 15.6 kHz × (0.01)² ≈ 1.6 Hz",
      ],
      result: "A flux wander that is invisible at the sweet spot shifts the frequency by tens of kilohertz on the slope, and an 84 kHz offset builds up a one-radian phase error in 1/(2π × 84 kHz) ≈ 1.9 µs. The 10 µΦ₀ figure is illustrative, not a measured noise level.",
    },
    {
      title: "How much field is one flux quantum?",
      setup: "A SQUID loop is 10 µm × 10 µm. What magnetic field threads one Φ₀ through it?",
      steps: [
        "Area A = (10 × 10⁻⁶ m)² = 10⁻¹⁰ m²",
        "B = Φ₀ / A = 2.0678 × 10⁻¹⁵ / 10⁻¹⁰ = 2.07 × 10⁻⁵ T",
      ],
      result: "About 20.7 µT. A tiny field moves the SQUID through a whole period, which is why a small current in an on-chip flux line can tune it, and why stray fields have to be kept out of the qubit's surroundings.",
    },
    {
      title: "Tuning range of the two designs",
      setup: "Using the table, what tuning range does each design offer between zero and half flux?",
      steps: [
        "Symmetric: 6.06 → 1.00 GHz, but the lower part is charge-sensitive and not usable as a transmon",
        "Asymmetric: 6.06 → 4.21 GHz, about 1.86 GHz with sweet spots at both ends",
      ],
      result: "The asymmetric design trades range for stability, which suits qubits that only need to be trimmed into place. A device that must swing over a wide range has to accept a larger slope somewhere in that range.",
    },
  ],
  practice: [
    { q: "What is the period of a SQUID's response in applied flux?", a: "One flux quantum, Φ₀ = h/2e." },
    { q: "For a symmetric SQUID, where is E_J zero?", a: "At half-integer flux, Φ = (k + ½)Φ₀." },
    { q: "Where are the sweet spots of an asymmetric SQUID transmon?", a: "At integer and at half-integer flux, where ∂f/∂Φ = 0." },
    { q: "E_J1 = 12 GHz and E_J2 = 8 GHz. What is d?", a: "(12 − 8)/20 = 0.2." },
    { q: "Why do tunable transmons often idle at a sweet spot?", a: "There the frequency depends on flux only at second order, so flux noise causes much less dephasing." },
    { q: "Why can't a symmetric split transmon be operated near half flux?", a: "E_J falls to zero, the qubit loses its transmon character and becomes highly sensitive to charge." },
    { q: "Name two uses of SQUIDs in quantum processors besides tunable qubits.", a: "Tunable couplers and parametric amplifiers (also readout of flux qubits)." },
  ],
  tryIt: [
    { label: "Josephson Junction", href: "/dictionary/josephson-junction" },
    { label: "Tunable Coupler", href: "/dictionary/tunable-coupler" },
  ],
  sources: [
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the split-transmon Hamiltonians (Eqs. 21–22), the flux-noise slope argument and the asymmetric-SQUID discussion.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "T. P. Orlando et al., “A Superconducting Persistent Current Qubit” (1999)", note: "arXiv abstract page opened 9 December 2026. Describes a flux qubit read out with a SQUID.", href: "https://arxiv.org/abs/cond-mat/9908283" },
    { label: "P. Mohr, D. Newell, B. Taylor and E. Tiesinga, “CODATA Recommended Values of the Fundamental Physical Constants: 2022”", note: "arXiv abstract page and PDF opened 9 December 2026. Exact value of Φ₀.", href: "https://arxiv.org/abs/2409.03787" },
    { label: "QuantumAtlas calculation", note: "Exact diagonalisation in the charge basis with NumPy, illustrative parameters, 9 December 2026." },
  ],
};
