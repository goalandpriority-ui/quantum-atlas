import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fluxQubit: DictionaryTerm = {
  slug: "flux-qubit",
  term: "Flux Qubit",
  shortDefinition: "A superconducting qubit formed by a small loop interrupted by three or four Josephson junctions, whose two basis states, near half a flux quantum of applied flux, correspond to supercurrents circulating clockwise and anticlockwise around the loop.",
  category: "Hardware & Errors",
  definition: "A superconducting loop wants the magnetic flux through it to be a whole number of flux quanta. If an external field supplies exactly half a flux quantum, the loop has two equally good options: a current circulating one way that pushes the flux down to zero, or the opposite current that pushes it up to one. With Josephson junctions in the loop, those two current states can tunnel into each other, and the resulting superpositions form a qubit. This is the persistent-current or flux qubit, proposed by Orlando, Mooij and collaborators in 1999 with three small aluminium junctions in the loop. Unlike the earlier charge qubit, it does not care about stray charges in the substrate, and its states can be read out by a nearby SQUID that senses the loop's flux. Its weakness is flux noise, since the qubit is a magnetic device. Later designs added a shunt capacitor, which improved coherence a great deal, and closely related double-well physics underlies the fluxonium.",
  technicalDefinition: "Near Φ_ext = Φ₀/2 the low-energy physics reduces to the two-level Hamiltonian H = −(h/2)(ε σ_z + Δ σ_x), where the persistent-current states |↻⟩ and |↺⟩ are σ_z eigenstates, ε = 2I_p(Φ_ext − Φ₀/2)/h is the flux bias in frequency units with I_p the circulating current, and Δ is the tunnel splitting. The transition frequency is f = √(ε² + Δ²), minimised at ε = 0 (the degeneracy point), where it is first-order insensitive to flux noise. In Krantz et al.'s quasi-1D treatment, a loop with one small junction (E_J) and two larger ones (γE_J each) has H ≈ 4E_C n² − E_J cos(2φ + φ_e) − 2γE_J cos φ; for γ < 2 the potential at half flux is a double well (the persistent-current regime), while for γ ≥ 2 it is a single well, the regime of the capacitively shunted flux qubit, whose anharmonicity is positive.",
  analogy: "A ring-shaped racetrack where a runner can circle clockwise or anticlockwise at the same speed. Set things up so that both directions cost exactly the same energy, and a quantum runner does not have to pick: it can be in a superposition of both directions at once. The two directions are the qubit's 0 and 1.",
  useCases: [
    "Superconducting qubits with large anharmonicity",
    "Studying flux noise and its effect on relaxation and dephasing",
    "Strong inductive coupling between qubits",
  ],
  relatedTerms: [
    { slug: "fluxonium", term: "Fluxonium" },
    { slug: "squid", term: "SQUID" },
    { slug: "josephson-junction", term: "Josephson Junction" },
    { slug: "charge-qubit", term: "Charge Qubit" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
  ],
  misconceptions: [
    "The circulating currents are not large. With the illustrative 300 nA used on this page and a 10 pH loop, the flux they produce is about a thousandth of a flux quantum.",
    "The energy eigenstates at the degeneracy point are not the current states. They are equal superpositions of clockwise and anticlockwise.",
    "Flux qubits are not inherently short-lived. Early devices were, but redesigned ones reached T₁ above 40 µs (Yan et al. 2016).",
    "Flux qubit and fluxonium are not the same, though related: fluxonium uses a very large array inductance, the flux qubit a small loop with three or four junctions.",
  ],
  comparison: [
    "Charge qubit: states differ by a Cooper pair; sensitive to charge noise.",
    "Flux qubit: states differ by circulating current direction; insensitive to background charge, sensitive to flux noise.",
    "Transmon: weakly anharmonic oscillator; insensitive to charge, flux-tunable only with a SQUID.",
    "Capacitively shunted flux qubit: flux-qubit circuit with a large shunt capacitor; single-well potential, positive anharmonicity, better coherence.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposed", value: "Orlando et al., Phys. Rev. B 60, 15398 (1999)" },
    { label: "Circuit", value: "Three (or four) Josephson junctions in a superconducting loop" },
    { label: "Operating point", value: "Half a flux quantum (degeneracy point)" },
    { label: "Yan et al. 2016", value: "T₁ above 40 µs at the flux-insensitive point; T₂ ≈ 85 µs with dynamical decoupling (reported)" },
    { label: "Readout in the original design", value: "Flux of the circulating current sensed by a SQUID" },
  ],
  article: [
    {
      h: "The original design",
      p: [
        "Orlando and co-authors presented a superconducting qubit whose two states are circulating currents of opposite sign. Their circuit consisted of three nanoscale aluminium Josephson junctions in a superconducting loop controlled by magnetic fields. They listed three advantages in the abstract: the qubit can be made insensitive to background charges in the substrate, the flux of the two states can be detected with a SQUID, and the states can be manipulated with magnetic fields. The paper also discusses coupled qubits and sources of decoherence. (The arXiv record of this paper carries a DOI for Phys. Rev. B 60, 15398, which is the citation used here.)",
        "Krantz et al.'s review explains why three junctions matter. A loop with one junction, or a split transmon with two, has a simple cosine potential. Adding a third junction changes the circuit's topology and gives a two-dimensional potential. With two larger junctions and one smaller one, it can be treated as a particle in a quasi-1D potential that depends on the junction ratio γ and on the applied flux. At half a flux quantum the qubit spectrum reaches its minimum, the flux degeneracy point, where it is first-order insensitive to flux noise and where flux qubits tend to have their best coherence.",
      ],
      formula: [
        "H = −(h/2)(ε σ_z + Δ σ_x),   f = √(ε² + Δ²)",
        "ε = 2 I_p (Φ_ext − Φ₀/2) / h",
        "Near ε = 0: f ≈ Δ + ε²/(2Δ)",
      ],
    },
    {
      h: "Frequency against flux, computed",
      p: [
        "The table uses the two-level model with illustrative values Δ/h = 5 GHz and I_p = 300 nA. One milli-flux-quantum of detuning corresponds to ε/h = 2 × 300 nA × 2.068 × 10⁻¹⁸ Wb / h = 1.87 GHz. The frequency rises slowly at first (second order), then roughly linearly once ε exceeds Δ. The slope column is the first-order sensitivity to flux noise: zero at the degeneracy point, 70 MHz per mΦ₀ just 0.1 mΦ₀ away, and above 1 GHz per mΦ₀ at 2 mΦ₀.",
        "Compare that with a split transmon, whose slope at a quarter flux quantum is around 8 MHz per mΦ₀ for the illustrative parameters on this site's SQUID page. The circulating current makes a flux qubit's frequency far more sensitive to flux, which is why it has to sit very close to its degeneracy point.",
      ],
      table: {
        head: ["δΦ (mΦ₀)", "ε/h (GHz)", "f (GHz)", "Second-order estimate (GHz)", "Slope (MHz per mΦ₀)"],
        rows: [
          ["0", "0", "5.000", "5.000", "0"],
          ["0.1", "0.187", "5.004", "5.004", "70"],
          ["0.5", "0.936", "5.087", "5.088", "345"],
          ["1", "1.872", "5.339", "5.351", "657"],
          ["2", "3.745", "6.247", "6.402", "1,123"],
          ["5", "9.362", "10.614", "13.765", "1,652"],
        ],
        caption: "QuantumAtlas calculation, two-level model with illustrative Δ/h = 5 GHz and I_p = 300 nA; Φ₀ and h exact (CODATA 2022). The second-order estimate fails once ε is comparable to Δ.",
      },
    },
    {
      h: "The revisited flux qubit",
      p: [
        "Yan et al. (Nature Communications 7, 12964, 2016) revisited the flux qubit's design and fabrication. Their abstract reports a planar device with broad frequency tunability, strong anharmonicity, high reproducibility and relaxation times above 40 µs at the flux-insensitive point. Across 22 qubits, T₁ was matched by a single model involving resonator loss, ohmic charge noise and 1/f flux noise, the last of which had mostly been considered as a dephasing source.",
        "They also found that dephasing at the flux-insensitive point was dominated by residual thermal photons in the readout resonator. Using a dynamical decoupling protocol to mitigate that photon shot noise gave T₂ ≈ 85 µs, approximately the 2T₁ limit. The authors say their results identify photon shot noise as limiting T₂ in qubits with a transverse qubit-resonator interaction.",
        "Krantz et al. describe the capacitively shunted flux qubit (CSFQ) as the regime where the potential at half flux is a single well, with long coherence and decently high, positive anharmonicity, and attribute the improved coherence over early flux qubits to the capacitive shunt, much as the shunt turned the Cooper pair box into the transmon.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Flux bias in frequency units",
      setup: "A flux qubit has I_p = 300 nA. How much does ε/h change per milli-flux-quantum of flux detuning?",
      steps: [
        "δΦ = 10⁻³ × 2.0678 × 10⁻¹⁵ Wb = 2.0678 × 10⁻¹⁸ Wb",
        "ε = 2 I_p δΦ = 2 × 3 × 10⁻⁷ × 2.0678 × 10⁻¹⁸ = 1.241 × 10⁻²⁴ J",
        "ε/h = 1.241 × 10⁻²⁴ / 6.626 × 10⁻³⁴ = 1.87 GHz",
      ],
      result: "One thousandth of a flux quantum moves the energy bias by nearly 2 GHz. Flux qubits are extremely sensitive flux detectors, which is both their strength (easy control) and their weakness (flux noise).",
    },
    {
      title: "Dephasing slope near the sweet spot",
      setup: "With Δ/h = 5 GHz, find the first-order sensitivity df/dΦ at δΦ = 0.1 mΦ₀.",
      steps: [
        "ε/h = 0.187 GHz; f = √(0.187² + 5²) = 5.0035 GHz",
        "df/dε = ε/f = 0.0374",
        "dε/dΦ = 1.872 GHz/mΦ₀, so df/dΦ = 0.0374 × 1.872 = 0.070 GHz/mΦ₀",
      ],
      result: "Just 0.1 mΦ₀ from the sweet spot the slope is already 70 MHz per mΦ₀, about eight times a split transmon at a quarter flux quantum. Flux bias must be set and held very accurately.",
    },
    {
      title: "The flux signal that a SQUID reads",
      setup: "A circulating current of 300 nA flows in a loop of illustrative self-inductance 10 pH. What flux does it produce, in units of Φ₀?",
      steps: [
        "Φ = L I = 10 × 10⁻¹² × 3 × 10⁻⁷ = 3 × 10⁻¹⁸ Wb",
        "Φ/Φ₀ = 3 × 10⁻¹⁸ / 2.0678 × 10⁻¹⁵ = 1.45 × 10⁻³",
      ],
      result: "The two states differ by about ±1.5 mΦ₀ of flux. Small, but a SQUID responds strongly to changes of that size, which is why Orlando et al. proposed SQUID readout.",
    },
    {
      title: "Is T₂ near its limit?",
      setup: "Yan et al. report T₁ above 40 µs and, with dynamical decoupling, T₂ ≈ 85 µs. Using 1/T₂ = 1/(2T₁) + 1/T_φ with T₁ = 42.5 µs (an assumed value consistent with the abstract), find T_φ.",
      steps: [
        "2T₁ = 85 µs, so 1/(2T₁) = 1/85 µs⁻¹",
        "1/T_φ = 1/85 − 1/85 = 0",
        "With T₁ = 45 µs instead: 1/T_φ = 1/85 − 1/90 = 6.5 × 10⁻⁴ µs⁻¹, so T_φ ≈ 1,530 µs",
      ],
      result: "When T₂ is close to 2T₁, the remaining pure dephasing is weak, and small changes in T₁ swing the inferred T_φ hugely. That is why 'T₂ ≈ 2T₁' is the meaningful statement, not a precise T_φ.",
    },
  ],
  practice: [
    { q: "What are the two basis states of a flux qubit?", a: "Supercurrents circulating clockwise and anticlockwise around the loop." },
    { q: "At what applied flux is a flux qubit usually operated?", a: "Half a flux quantum, the degeneracy point." },
    { q: "In the two-level model, what is the frequency at the degeneracy point?", a: "The tunnel splitting Δ." },
    { q: "With Δ/h = 4 GHz and ε/h = 3 GHz, what is f?", a: "√(16 + 9) = 5 GHz." },
    { q: "Which advantages did Orlando et al. list for their qubit?", a: "Insensitive to background charges, the two states can be detected with a SQUID, and the states can be manipulated with magnetic fields." },
    { q: "What limited dephasing at the flux-insensitive point in Yan et al.?", a: "Residual thermal photons in the readout resonator (photon shot noise)." },
    { q: "What sign does the CSFQ's anharmonicity have?", a: "Positive, unlike the transmon's." },
  ],
  tryIt: [
    { label: "Fluxonium", href: "/dictionary/fluxonium" },
    { label: "SQUID", href: "/dictionary/squid" },
  ],
  sources: [
    { label: "T. P. Orlando, J. E. Mooij, L. Tian, C. H. van der Wal, L. S. Levitov, S. Lloyd and J. J. Mazo, “A Superconducting Persistent Current Qubit”, Phys. Rev. B 60, 15398 (1999)", note: "arXiv abstract page opened 9 December 2026. Journal citation taken from the DOI on the arXiv record.", href: "https://arxiv.org/abs/cond-mat/9908283" },
    { label: "F. Yan et al., “The flux qubit revisited to enhance coherence and reproducibility”, Nat. Commun. 7, 12964 (2016)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1508.06299" },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the three-junction Hamiltonian (Eq. 23) and the CSFQ/PCFQ discussion.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas calculation", note: "Two-level model with illustrative parameters, NumPy, 9 December 2026." },
  ],
};
