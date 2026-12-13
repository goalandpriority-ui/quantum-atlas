import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const coherentState: DictionaryTerm = {
  slug: "coherent-state",
  term: "Coherent State",
  shortDefinition: "The quantum state of an oscillator that behaves most like a classical wave: an eigenstate of the lowering operator with a Poisson photon-number distribution and minimum, equal uncertainty in both quadratures. Laser light is well described by it.",
  category: "Core Principles",
  definition: "A coherent state is what an ideal laser or a classically driven microwave resonator produces. It has a well-defined amplitude and phase, like a classical wave, plus the minimum quantum noise allowed: the same fuzz as the vacuum, just displaced. Its photon number is not fixed. Counting photons in a coherent state with mean n̄ gives a Poisson distribution, so the count fluctuates by about √n̄. This photon-number randomness matters in quantum key distribution, where attenuated laser pulses sometimes contain two photons, and in superconducting readout, where the coherent tone in a resonator dephases the qubit. Coherent states are also the building blocks of cat qubits, which are superpositions of two coherent states.",
  technicalDefinition: "For a harmonic oscillator with lowering operator a, the coherent state |α⟩ (α complex) satisfies a|α⟩ = α|α⟩. In the Fock basis, |α⟩ = e^{−|α|²/2} Σ_n αⁿ/√(n!) |n⟩, so P(n) = e^{−n̄} n̄ⁿ / n! with n̄ = |α|². It is produced from the vacuum by the displacement operator D(α) = exp(αa† − α*a). Both quadratures have the vacuum variance (½ in units where [x, p] = i), so Δx Δp = ½. Coherent states are not orthogonal: |⟨α|β⟩|² = e^{−|α−β|²}. They are overcomplete and give the Glauber–Sudarshan P and Husimi Q representations. Under linear loss with transmission η, |α⟩ → |√η α⟩, a pure state, which is why coherent states are robust to loss.",
  analogy: "Picture a ball bouncing on a spring, seen through slightly fogged glass. You can see clearly where the ball is and how it moves, with a small blur that never gets bigger or smaller. A coherent state is that steadily oscillating ball with the smallest blur nature allows.",
  useCases: [
    "Weak coherent pulses in practical quantum key distribution (with decoy states)",
    "Readout tones in superconducting-qubit resonators",
    "Cat qubits built from superpositions of |α⟩ and |−α⟩",
    "Reference beams (local oscillators) in homodyne detection",
  ],
  relatedTerms: [
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
    { slug: "fock-state", term: "Fock State" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "cat-qubit", term: "Cat Qubit" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
  ],
  misconceptions: [
    "An attenuated laser is not a single-photon source. With mean 0.1 photons per pulse, about 5% of non-empty pulses carry two or more photons.",
    "Coherent states are not orthogonal, so they cannot be perfectly distinguished, even when they look different.",
    "Coherent light is not “non-quantum”. Its noise is the vacuum noise, which is quantum; it is just the most classical-looking pure state.",
  ],
  comparison: [
    "Coherent versus Fock state: a Fock state has an exact photon number and no defined phase; a coherent state has a well-defined phase and a Poisson-distributed number.",
    "Coherent versus squeezed state: both are minimum-uncertainty Gaussian states; a coherent state has equal noise in both quadratures, a squeezed state has less in one and more in the other.",
    "Coherent versus thermal light: both have random photon numbers, but thermal light has a Bose–Einstein distribution with larger fluctuations (variance n̄² + n̄ versus n̄) and no fixed phase.",
    "Coherent state versus cat state: a cat state is a superposition of two coherent states, which is highly non-classical even though each component is not.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "a|α⟩ = α|α⟩" },
    { label: "Photon statistics", value: "Poisson, mean |α|², variance |α|²" },
    { label: "Overlap", value: "|⟨α|β⟩|² = e^{−|α−β|²}" },
    { label: "Under loss η", value: "|α⟩ → |√η α⟩ (stays pure)" },
  ],
  article: [
    {
      h: "Poisson statistics and what they imply",
      p: [
        "The photon number of a coherent state follows a Poisson distribution with mean n̄ = |α|². The standard deviation is √n̄, so the relative fluctuation 1/√n̄ shrinks for bright light; this is the shot noise that limits classical optical measurements. For dim light the discreteness matters: at n̄ = 0.1 most pulses are empty, about 9% contain one photon, and about 0.5% contain two or more.",
        "Those multiphoton pulses are the weak point of laser-based quantum key distribution. An eavesdropper could in principle split off one photon from a two-photon pulse and keep it without disturbing the other (the photon-number-splitting attack). Decoy-state protocols counter this by randomly varying n̄ and checking that the detection statistics match the expected Poisson mixture.",
      ],
      formula: [
        "|α⟩ = e^{−|α|²/2} Σ αⁿ/√(n!) |n⟩",
        "P(n) = e^{−n̄} n̄ⁿ / n!,   n̄ = |α|²",
        "Var(n) = n̄,   Δx = Δp = 1/√2",
        "|⟨α|β⟩|² = e^{−|α − β|²}",
      ],
    },
    {
      h: "Photon-number probabilities for weak pulses",
      table: {
        head: ["Mean n̄", "P(0)", "P(1)", "P(≥ 2)", "Multi-photon share of non-empty pulses"],
        rows: [
          ["0.1", "0.905", "0.090", "0.0047", "4.9%"],
          ["0.5", "0.607", "0.303", "0.090", "22.9%"],
          ["4", "0.018", "0.073", "0.908", "92.5%"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Photon counts for α = 2",
      setup: "A coherent state with α = 2 (n̄ = 4) is sent to a perfect photon counter. Find the probabilities of 0 to 8 photons.",
      steps: [
        "P(n) = e⁻⁴ 4ⁿ/n!",
        "P(0) = 0.0183, P(1) = 0.0733, P(2) = 0.1465, P(3) = 0.1954, P(4) = 0.1954",
        "P(5) = 0.1563, P(6) = 0.1042, P(7) = 0.0595, P(8) = 0.0298",
        "Variance = 4, standard deviation = 2",
      ],
      result: "The distribution peaks at 3 and 4 photons with equal probability and spreads over roughly 2 to 6. Even this modest state shows that “a coherent state with 4 photons” really means a broad spread of photon numbers.",
    },
    {
      title: "How safe are weak laser pulses for QKD?",
      setup: "Compare mean photon numbers 0.1 and 0.5 per pulse. What fraction of pulses that contain any photon have two or more?",
      steps: [
        "n̄ = 0.1: P(≥1) = 0.0952, P(≥2) = 0.00468, fraction = 4.9%",
        "n̄ = 0.5: P(≥1) = 0.393, P(≥2) = 0.0902, fraction = 22.9%",
        "Raising n̄ from 0.1 to 0.5 gives about 4 times more non-empty pulses but about 4.7 times the multiphoton share",
      ],
      result: "Without decoy states, a protocol must keep n̄ low and pay in key rate. Decoy states let n̄ be closer to 0.5 safely, because the multiphoton contribution can be bounded from measured statistics.",
    },
    {
      title: "Shot noise of a laser pointer",
      setup: "A 1 mW, 650 nm laser. Find the photon flux and the relative fluctuation in photon number within a 1 ns window.",
      steps: [
        "Photon energy hc/λ = 3.06 × 10⁻¹⁹ J",
        "Flux = 10⁻³ / 3.06 × 10⁻¹⁹ = 3.27 × 10¹⁵ photons per second",
        "In 1 ns: n̄ = 3.27 × 10⁶; relative fluctuation 1/√n̄ = 5.5 × 10⁻⁴",
      ],
      result: "Bright coherent light has tiny relative noise, which is why it looks classical. The noise is still the quantum vacuum noise, and squeezing can push it lower for precision measurements.",
    },
    {
      title: "Distinguishing two coherent states",
      setup: "Find the overlap of |α = 1⟩ and |α = −1⟩, and of |α = 0.5⟩ and |α = −0.5⟩.",
      steps: [
        "|⟨1|−1⟩|² = e^{−|2|²} = e⁻⁴ = 0.0183",
        "|⟨0.5|−0.5⟩|² = e^{−1} = 0.368",
      ],
      result: "States with α = ±1 are almost orthogonal, so a cat qubit built from them already distinguishes its two logical states fairly well; at α = ±0.5 they overlap by 37% and the encoding fails. Larger α gives better separation but more photons to lose.",
    },
    {
      "title": "Coherent versus thermal light with the same mean",
      "setup": "Compare a coherent state and a thermal state, both with n̄ = 4: photon-number variance and probability of zero photons.",
      "steps": [
        "Coherent: Var(n) = n̄ = 4; P(0) = e⁻⁴ = 0.018",
        "Thermal: Var(n) = n̄² + n̄ = 20; P(0) = 1/(1 + n̄) = 0.20"
      ],
      "result": "Thermal light is five times noisier in photon number and is empty ten times more often. The two are easy to tell apart with a photon counter even when their average brightness is identical, which is how g⁽²⁾ measurements classify light sources."
    },
    {
      "title": "A coherent state through 50 km of fibre",
      "setup": "A pulse |α = 1⟩ travels through fibre with transmission η = 0.1 (50 km at 0.2 dB/km). Find the output state and its photon statistics.",
      "steps": [
        "Loss maps |α⟩ → |√η α⟩ = |0.316⟩",
        "Mean photon number: 0.1",
        "P(0) = 0.905, P(1) = 0.090"
      ],
      "result": "The output is still a pure coherent state, only dimmer. This robustness is why continuous-variable QKD and laser-based protocols tolerate loss gracefully, although their key rates still fall with distance."
    },
  ],
  practice: [
    { q: "Mean photon number of |α = 3⟩?", a: "9." },
    { q: "P(0) for n̄ = 1?", a: "e⁻¹ ≈ 0.368." },
    { q: "What happens to |α⟩ after 50% loss?", a: "It becomes |α/√2⟩, still a coherent state." },
    { q: "Are |α⟩ and |β⟩ orthogonal for α ≠ β?", a: "No; the overlap is e^{−|α−β|²}, never exactly zero." },
    { q: "Photon-number variance of a coherent state with n̄ = 25?", a: "25." },
    { q: "Which attack do decoy states defend against?", a: "Photon-number splitting on multiphoton pulses." },
  ],
  tryIt: [
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Quantum Random Number Lab", href: "/quantum-random-number-lab" },
    { label: "Dictionary: cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Dictionary: quantum key distribution", href: "/dictionary/quantum-key-distribution" },
  ],
  sources: [
    { label: "H.-K. Lo, X. Ma and K. Chen, “Decoy state quantum key distribution”, arXiv:quant-ph/0411004 (Physical Review Letters 94, 230504, 2005)", note: "Opened 13 Dec 2026. Proposes decoy states to detect eavesdropping in practical QKD with essentially the same hardware, arguing that many earlier long-distance experiments were not fully secure because of real-world source imperfections.", href: "https://arxiv.org/abs/quant-ph/0411004" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
