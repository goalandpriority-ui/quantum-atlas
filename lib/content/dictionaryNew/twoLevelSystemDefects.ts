import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const twoLevelSystemDefects: DictionaryTerm = {
  slug: "two-level-system-defects",
  term: "Two-Level-System (TLS) Defects",
  shortDefinition: "Microscopic defects in the amorphous oxides and interfaces of a superconducting circuit that behave like tiny two-level quantum systems with an electric dipole. When one of them is close in frequency to a qubit, it absorbs the qubit's energy, causing dips in T₁ that move around in frequency and time.",
  category: "Hardware & Errors",
  definition: "Superconducting qubits are built from metal films on a crystal substrate, but every surface and interface has a thin layer of amorphous, glass-like material: native oxides on the metal and substrate, residues from fabrication, and the oxide barrier of the Josephson junction itself. Glasses contain defects that can switch between two nearly equal configurations, for example an atom or a charge that can sit in one of two positions. Each such defect behaves like a small two-level quantum system with its own transition frequency and an electric dipole moment. If a defect's frequency happens to lie close to the qubit's frequency, the qubit's oscillating electric field couples to the dipole and the qubit's energy leaks into the defect, which then loses it to its own environment. The result is a sharp drop in T₁ at particular qubit frequencies. Worse, the defects' frequencies drift and jump over minutes to hours, so a qubit that was fine yesterday can be poor today. TLS defects are one of the main limits on the coherence of superconducting qubits, and reducing them is mostly a materials and fabrication problem.",
  technicalDefinition: "In the standard tunnelling model of amorphous solids, defects are double-well systems with asymmetry ε and tunnelling Δ₀, giving two-level systems with energy splitting E = √(ε² + Δ₀²) and a broad distribution of E. A TLS with dipole moment p in the qubit's electric field couples with strength g; near resonance the qubit relaxes into it at a Lorentzian rate. Klimov et al. (PRL 121, 090502, 2018) fit spectroscopic relaxation data to Γ₁(f) = Σᵢ 2(gᵢ/h)²Γᵢ / [(Γᵢ/2π)² + (f − fᵢ)²] + Γ₁,Q, with coupling rates of 50–500 kHz and TLS decoherence rates of about 0.5–20 MHz. Ensemble TLS loss appears as a dielectric loss tangent tan δ, with qubit quality factor Q ∼ 1/δ for a qubit whose field lies entirely in the lossy material. Loss from TLS saturates at high drive power or temperature, which distinguishes it from ordinary resistive loss (Martinis et al., PRL 95, 210503, 2005).",
  analogy: "A tuning fork in a room full of tiny, invisible tuning forks scattered at random pitches. Most of them are far from your fork's pitch and do nothing. But if one happens to match, your fork's sound drains into it and dies quickly. And the hidden forks slowly drift in pitch, so the bad spot moves.",
  useCases: [
    "Explaining frequency-dependent and time-varying T₁ in superconducting qubits",
    "Guiding materials and fabrication choices (dielectrics, surface treatment, junction size)",
    "Choosing and recalibrating qubit operating frequencies",
    "Using qubits as spectrometers to study individual defects",
  ],
  relatedTerms: [
    { slug: "t1-t2-times", term: "T1 and T2 Times" },
    { slug: "transmon", term: "Transmon" },
    { slug: "charge-noise", term: "Charge Noise" },
    { slug: "coherence-time", term: "Coherence Time" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "frequency-collision", term: "Frequency Collision" },
  ],
  misconceptions: [
    "A qubit's T₁ is not a fixed property. With TLS defects nearby, it can vary by an order of magnitude with frequency and over minutes to hours.",
    "TLS loss does not behave like a resistor. It saturates at high power, so loss measured with strong signals underestimates what a qubit sees.",
    "Crystalline substrates are not the main problem. Martinis et al. found loss negligible in crystalline Si and sapphire; the amorphous layers dominate.",
    "Knowing the microscopic identity of TLS is not a solved problem. Müller, Cole and Lisenfeld's review describes it as still essentially open.",
  ],
  comparison: [
    "TLS defects versus quasiparticles: TLS cause frequency-specific Lorentzian T₁ dips; quasiparticles affect qubits broadly and can come in bursts.",
    "Single strongly coupled TLS versus TLS ensemble: one gives a sharp resonance; many weakly coupled ones act as a smooth background loss tangent.",
    "Electric dipole TLS versus magnetic spin defects: TLS couple to electric fields (charge noise, dielectric loss); surface spins cause flux noise.",
    "Telegraphic versus diffusive TLS: Klimov et al. saw both discrete frequency jumps and slow drifts.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Where they live", value: "Amorphous oxides, interfaces, junction tunnel barriers" },
    { label: "Coupling to qubits (Klimov et al.)", value: "50–500 kHz; TLS decoherence 0.5–20 MHz" },
    { label: "T₁ fluctuation (Klimov et al.)", value: "Up to an order of magnitude; jumps on 15-minute timescales and across 5 MHz" },
    { label: "Spectral diffusion", value: "σ(t) = 2D√t with D = 2.5 MHz per √hour (Klimov et al.)" },
    { label: "Intrinsic loss tangent of CVD SiO₂", value: "≈ 5 × 10⁻³ (Martinis et al. 2005)" },
  ],
  article: [
    {
      h: "Dielectric loss from two-level states",
      p: [
        "Martinis and co-authors (PRL 95, 210503, 2005) showed that dielectric loss from two-level states is a dominant decoherence source in superconducting qubits. Measuring an LC resonator with a 300 nm chemical-vapour-deposited SiO₂ capacitor at 25 mK and about 6 GHz, they found that the loss depends strongly on drive amplitude, unlike a conventional resistor: it is low at high amplitude but saturates at an intrinsic loss tangent δ_i ≈ 5 × 10⁻³ in the low-power, low-temperature limit where qubits operate. They contrasted this with crystalline Si and Al₂O₃, where microwave loss was negligible, and wrote that a qubit's number of coherent oscillations is Q ∼ 1/δ, so loss tangents of 10⁻⁵ or less are desired.",
        "The junction barrier itself contains TLS. In large-area junctions (186 µm²), they inferred a tunnel-barrier loss tangent of about 1.6 × 10⁻³, comparable to CVD SiO₂, and found that small-area junctions show fewer splittings in the qubit spectrum. Their conclusion was that the loss can be reduced significantly with better dielectrics and junctions of area ≲ 10 µm²; a redesigned phase qubit with low-loss dielectrics improved the energy relaxation rate by a factor of 20.",
      ],
      formula: [
        "Q ∼ 1/δ,   T₁ ≈ Q/ω = 1/(δ ω)   (field fully in the lossy dielectric)",
        "Γ₁(f) = Σᵢ 2(gᵢ/h)² Γᵢ / [(Γᵢ/2π)² + (f − fᵢ)²] + Γ₁,Q",
        "Spectral diffusion: σ(t) = 2D √t",
      ],
    },
    {
      h: "Individual defects and fluctuating T₁",
      p: [
        "Klimov et al. used qubits as spectral and temporal probes of individual TLS defects and give direct evidence that defects are responsible for the largest fluctuations in T₁. They report that T₁ can vary by up to an order of magnitude, with fluctuations between extremes happening abruptly on 15-minute timescales and across 5 MHz of qubit frequency. Most strong relaxation resonances were fitted by Lorentzians whose coupling rates of 50–500 kHz are consistent with dipole moments of about 1 eÅ coupled to fields near the capacitor or junction. Following 13 defects across several qubits, they found that defect frequencies spread roughly diffusively, σ(t) = 2D√t with D = 2.5 MHz per square-root hour, mixed with telegraphic jumps.",
        "Müller, Cole and Lisenfeld's review (Rep. Prog. Phys. 82, 124501, 2019) places this in the wider physics of glasses. The standard tunnelling model explains much of the universal low-temperature behaviour of amorphous solids, but not what the defects actually are. Superconducting circuits made from aluminium or niobium are, in their words, fundamentally limited by losses from two-level defects in the amorphous oxide layers that encase them, and the same circuits now let researchers probe individual defects, their quantum dynamics and their response to strain, field and temperature.",
      ],
    },
    {
      h: "A Lorentzian T₁ dip, computed",
      p: [
        "The table applies the single-defect Lorentzian in the form Γ = 2g²γ / (γ² + Δ²), where g is the coupling, γ the defect's linewidth (half width) and Δ the qubit–defect detuning, all in angular units. Parameters are illustrative but inside Klimov et al.'s reported ranges: g/2π = 200 kHz, γ/2π = 1 MHz, and a background T₁ of 100 µs from everything else.",
      ],
      table: {
        head: ["Detuning from defect", "T₁ limit from defect", "Total T₁ (with 100 µs background)"],
        rows: [
          ["0 MHz", "2.0 µs", "2.0 µs"],
          ["1 MHz", "4.0 µs", "3.8 µs"],
          ["2 MHz", "9.9 µs", "9.0 µs"],
          ["5 MHz", "52 µs", "34 µs"],
          ["10 MHz", "201 µs", "67 µs"],
          ["20 MHz", "798 µs", "89 µs"],
        ],
        caption: "QuantumAtlas calculation, NumPy, single-Lorentzian model with illustrative g/2π = 200 kHz and γ/2π = 1 MHz.",
      },
    },
  ],
  workedExamples: [
    {
      title: "T₁ from a loss tangent",
      setup: "A 5 GHz qubit's electric field sits partly in lossy material. With loss tangent δ and participation p (the fraction of field energy in that material), take T₁ ≈ 1/(p δ ω). Evaluate for δ = 10⁻⁵ and p = 1, 0.1 and 0.01. Then for p = 1 and δ = 5 × 10⁻³ (the CVD SiO₂ value).",
      steps: [
        "ω = 2π × 5 GHz = 3.14 × 10¹⁰ s⁻¹",
        "p = 1, δ = 10⁻⁵: T₁ = 1/(3.14 × 10⁵) = 3.2 µs",
        "p = 0.1: 32 µs; p = 0.01: 318 µs",
        "p = 1, δ = 5 × 10⁻³: T₁ = 6.4 ns",
      ],
      result: "Even a 10⁻⁵ loss tangent would allow only microseconds if all the field were in it; designs reach long T₁ by keeping most of the field out of lossy layers and by using cleaner materials. The participation factor is the page's own framing; Q ∼ 1/δ is from Martinis et al.",
    },
    {
      title: "How far does a defect drift in a day?",
      setup: "Use Klimov et al.'s σ(t) = 2D√t with D = 2.5 MHz/√hour. How wide is the spread of a defect's frequency after 15 minutes, 1 hour and 24 hours?",
      steps: [
        "15 min: 2 × 2.5 × √0.25 = 2.5 MHz",
        "1 hour: 5 MHz",
        "24 hours: 2 × 2.5 × √24 = 24.5 MHz",
      ],
      result: "Within a day a defect can wander over tens of megahertz, so a frequency that was 20 MHz away from every defect in the morning may be within a few megahertz of one by evening. This is why T₁ is re-measured and qubit frequencies are recalibrated regularly.",
    },
    {
      title: "Depth of a dip",
      setup: "From the table, by what factor does T₁ drop when a defect drifts from 20 MHz to 2 MHz away?",
      steps: [
        "At 20 MHz: 89 µs; at 2 MHz: 9.0 µs",
        "Ratio ≈ 9.9",
      ],
      result: "A tenfold drop, matching the 'up to an order of magnitude' fluctuations Klimov et al. report. Nothing about the qubit itself changed; only the defect moved.",
    },
    {
      title: "Junction area and defect count",
      setup: "Martinis et al. recommend junction areas ≲ 10 µm² and studied junctions of 186 µm². If defects are spread uniformly in the barrier, how many times fewer defects does the smaller junction contain?",
      steps: [
        "186 / 10 = 18.6",
      ],
      result: "About 19 times fewer defects, so fewer chances of a defect landing near the qubit frequency. Martinis et al. observed fewer spectral splittings in small-area qubits, though individual splittings could be larger because each defect couples more strongly to a smaller junction.",
    },
  ],
  practice: [
    { q: "Where are TLS defects found in a superconducting qubit?", a: "In amorphous oxides and interfaces, including surface oxides and the Josephson junction's tunnel barrier." },
    { q: "How does TLS loss depend on drive power?", a: "It decreases at high power because the TLS saturate; at the low powers qubits use it is largest." },
    { q: "What coupling and decoherence rates did Klimov et al. find for defects?", a: "Coupling 50–500 kHz and defect decoherence about 0.5–20 MHz." },
    { q: "With g/2π = 200 kHz and γ/2π = 1 MHz, what is the T₁ limit on resonance?", a: "Γ = 2g²/γ = 2 × (2π × 0.2 MHz)² / (2π × 1 MHz) = 5.0 × 10⁵ s⁻¹, so T₁ ≈ 2.0 µs." },
    { q: "What loss tangent did Martinis et al. measure for CVD SiO₂ at low power?", a: "About 5 × 10⁻³." },
    { q: "Why must qubit frequencies be recalibrated even on a stable fridge?", a: "Defect frequencies drift and jump, so the frequencies near strong defects change over hours." },
    { q: "Which junction areas did Martinis et al. recommend?", a: "Small junctions, ≲ 10 µm²." },
  ],
  tryIt: [
    { label: "T1 and T2 Times", href: "/dictionary/t1-t2-times" },
    { label: "Charge Noise", href: "/dictionary/charge-noise" },
  ],
  sources: [
    { label: "J. M. Martinis et al., “Decoherence in Josephson qubits from dielectric loss”, Phys. Rev. Lett. 95, 210503 (2005)", note: "arXiv abstract page and PDF opened 9 December 2026. Journal citation from the DOI on the arXiv record.", href: "https://arxiv.org/abs/cond-mat/0507622" },
    { label: "P. V. Klimov et al., “Fluctuations of energy-relaxation times in superconducting qubits”, Phys. Rev. Lett. 121, 090502 (2018)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the Lorentzian model, coupling ranges and diffusion constant.", href: "https://arxiv.org/abs/1809.01043" },
    { label: "C. Müller, J. H. Cole and J. Lisenfeld, “Towards understanding two-level-systems in amorphous solids: insights from quantum circuits”, Rep. Prog. Phys. 82, 124501 (2019)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1705.01108" },
    { label: "QuantumAtlas calculation", note: "Lorentzian T₁ dips, loss-tangent estimates and diffusion spreads computed with NumPy on 9 December 2026; illustrative parameters." },
  ],
};
