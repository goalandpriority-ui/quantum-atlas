import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const machZehnderInterferometer: DictionaryTerm = {
  slug: "mach-zehnder-interferometer",
  term: "Mach–Zehnder Interferometer",
  shortDefinition: "Two beam splitters with two paths between them. Light (or a single photon, or an atom) is split, picks up a phase difference φ between the paths, and is recombined; the output probabilities depend on φ as cos²(φ/2) and sin²(φ/2). Pezzé and Smerzi call it the 'drosophila' of interferometry: the standard model for asking how precisely a phase can be measured.",
  category: "Applications",
  definition: "A Mach–Zehnder interferometer (MZI) sends an input beam into a 50:50 beam splitter, which divides it into two arms. Something in one arm, a sample, a delay or a gravitational field, shifts the phase of the light there relative to the other arm. A second 50:50 beam splitter recombines the arms, and detectors at its two outputs count the light. With no phase difference, all the light leaves by one output; with a phase of π, all of it leaves by the other; in between, it divides as cos²(φ/2) and sin²(φ/2). The same arithmetic applies to a single photon, which then exits one port or the other with those probabilities, and to atoms split and recombined by laser pulses, as in atom gravimeters, which Bidel et al. describe as Mach–Zehnder-type atom interferometers. Because almost every phase-measuring device can be reduced to this layout, the MZI is the standard test bed for quantum metrology. Fed with laser light, its precision is limited by shot noise to 1/√N for N photons. Fed with squeezed vacuum in the second input port, as Caves proposed in 1981, or with entangled states such as NOON states, it can approach the Heisenberg limit of 1/N.",
  technicalDefinition: "With mode operators a and b for the two internal paths, the MZI applies exp(−iφH) with H = (a†a − b†b)/2 between two 50:50 beam splitters (Giovannetti, Lloyd and Maccone, arXiv:1102.2318). For a single photon entering one port, the output probabilities are cos²(φ/2) and sin²(φ/2), with Fisher information 1 per photon at every φ. With coherent light of mean photon number n̄ the phase error is 1/√n̄ per measurement (shot noise). Pezzé and Smerzi (arXiv:0705.4631) show that with a coherent state |α⟩ in one input and squeezed vacuum (squeezing parameter r) in the other, the Cramér–Rao bound is Δθ = 1/√(|α|² e^{2r} + sinh² r) for every phase 0 ≤ θ ≤ π, reaching Δθ ≈ 1/n̄ at |α|² = sinh² r, where n̄ = |α|² + sinh² r. With a NOON state (|N,0⟩ + |0,N⟩)/√2 inside the arms, the phase appears multiplied by N and the bound is 1/N per measurement.",
  analogy: "Two runners leave a starting line together, run separate tracks of almost equal length and meet at a gate that lets them through one of two doors depending on who is ahead. A tiny difference in track length changes which door they take. Counting door choices over many runs tells you the length difference far more precisely than a tape measure could.",
  useCases: [
    "Phase and refractive-index measurement in optics labs and sensors",
    "Atom interferometry for gravity and acceleration, in Mach–Zehnder-type pulse sequences",
    "Analysing time-bin qubits with unbalanced MZIs, as in the frequency-conversion experiment of Ikuta et al.",
    "The standard theoretical model for quantum-enhanced phase estimation",
  ],
  relatedTerms: [
    { slug: "beam-splitter", term: "Beam Splitter" },
    { slug: "quantum-interference", term: "Quantum Interference" },
    { slug: "heisenberg-limit", term: "Heisenberg Limit" },
    { slug: "shot-noise", term: "Shot Noise" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "hong-ou-mandel-effect", term: "Hong–Ou–Mandel Effect" },
    { slug: "quantum-gravimeter", term: "Quantum Gravimeter" },
  ],
  misconceptions: [
    "A single photon does not 'choose a path' inside the interferometer. If it did, the output would be 50:50 for every phase; the cos²(φ/2) dependence shows both paths contribute.",
    "Putting squeezed light into the unused port does not mean injecting more signal. The squeezed vacuum carries few photons (sinh² r ≈ 2 for 10 dB squeezing) but reduces the noise in the measured quadrature.",
    "The best input is not always a NOON state. Pezzé and Smerzi (2005) report that the state |N/2+1⟩|N/2−1⟩ + |N/2−1⟩|N/2+1⟩ gives a 68% confidence of 2.67/N with a single measurement.",
    "Reading only the mean photon-number difference can waste information. Pezzé and Smerzi (2007) show that a Bayesian analysis using the full counting statistics reaches the Cramér–Rao bound, which the mean alone does not in general.",
  ],
  comparison: [
    "Mach–Zehnder vs Michelson: a Michelson uses one beam splitter twice with mirrors returning the light; GEO 600 is a Michelson-type detector. The phase-estimation theory is the same.",
    "Optical MZI vs Ramsey sequence: Giovannetti et al. note that the same Hamiltonian model covers both; in Ramsey spectroscopy the two 'paths' are internal states and the beam splitters are π/2 pulses.",
    "Coherent input vs coherent + squeezed input: 1/√n̄ versus 1/√(|α|²e^{2r} + sinh² r); with 10 dB squeezing and |α|² = 10⁶ the error falls by √10 ≈ 3.16 by our calculation.",
    "MZI vs Hong–Ou–Mandel interference: HOM uses one beam splitter and two photons to test indistinguishability; an MZI uses two beam splitters to measure a phase.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Output probabilities", value: "cos²(φ/2) and sin²(φ/2) for one photon in one input" },
    { label: "Effective Hamiltonian", value: "H = (a†a − b†b)/2 (Giovannetti, Lloyd and Maccone 2011)" },
    { label: "Shot-noise limit", value: "Δφ = 1/√n̄ with coherent light" },
    { label: "Coherent + squeezed vacuum", value: "Δθ = 1/√(|α|²e^{2r} + sinh² r), Heisenberg-limited at |α|² = sinh² r (Pezzé and Smerzi 2007)" },
    { label: "Proposal for squeezed input", value: "Caves 1981, as cited by Pezzé and Smerzi and by Giovannetti et al." },
  ],
  article: [
    {
      h: "One photon through two beam splitters",
      p: [
        "Model each 50:50 beam splitter as the 2 × 2 matrix (1/√2)[[1, i], [i, 1]] acting on the amplitudes of the two paths, and the phase shift as diag(e^{iφ/2}, e^{−iφ/2}). Multiplying beam splitter × phase × beam splitter and applying it to a photon entering the first port, our NumPy calculation gives output probabilities (0, 1) at φ = 0, (0.25, 0.75) at φ = π/3, (0.5, 0.5) at π/2 and (1, 0) at π. The second port's probability is cos²(φ/2).",
        "The Fisher information per photon, (dp/dφ)²/[p(1 − p)], equals 1 at every phase except the endpoints. So N photons through a perfect interferometer give at best Δφ = 1/√N, whatever the operating point, as long as they are independent. This is the shot-noise limit.",
        "The cos² law is an interference effect. If a detector in one arm recorded which path the photon took, the amplitudes would add as probabilities and the output would be 50:50 for every φ. The phase information exists only because the paths are indistinguishable, the same principle that makes imaging with undetected photons possible.",
      ],
      formula: [
        "P₂(φ) = cos²(φ/2),   P₁(φ) = sin²(φ/2)",
        "F = (dP/dφ)² / [P(1 − P)] = 1 per photon",
        "Coherent light: Δφ = 1/√n̄",
      ],
    },
    {
      h: "Going below shot noise",
      p: [
        "Pezzé and Smerzi recall that Caves showed in 1981 that non-classical light is needed to beat shot noise, using an MZI fed with coherent light in one port and squeezed vacuum in the other. The squeezed vacuum lowers the noise of the photon-number difference at the outputs.",
        "Their 2007 paper derives the ultimate sensitivity for that input, Δθ = 1/√(|α|²e^{2r} + sinh² r), independent of the true phase over 0 ≤ θ ≤ π. With no squeezing (r = 0) this is 1/|α| = 1/√n̄, shot noise. With |α|² = sinh² r, half the photons coherent and half squeezed, it reaches the Heisenberg limit ≈ 1/n̄. They show a Bayesian estimation protocol saturates the bound for any r and |α|.",
        "Giovannetti, Lloyd and Maccone describe the optimal input with a fixed photon number as a NOON state inside the arms, giving 1/(√ν N) after ν repetitions, and note that states with high fidelity to NOON states can be made by mixing squeezed vacuum and coherent light on a beam splitter. Pezzé and Smerzi (2005) report that the input |N/2+1⟩|N/2−1⟩ + |N/2−1⟩|N/2+1⟩ achieves a 68% confidence interval of 2.67/N in a single measurement.",
      ],
      table: {
        head: ["Input", "n̄ = 100", "n̄ = 10⁶, 10 dB squeezing"],
        rows: [
          ["Coherent only", "Δθ = 0.100", "Δθ = 1.0 × 10⁻³"],
          ["Coherent + squeezed vacuum", "0.0099 at optimal r = 2.65", "3.16 × 10⁻⁴ (r = 1.15)"],
          ["Heisenberg reference 1/n̄", "0.010", "1.0 × 10⁻⁶"],
        ],
        caption: "QuantumAtlas calculation from Pezzé and Smerzi's Eq. (3). Realistic squeezing with a bright coherent beam gives a constant-factor gain, not Heisenberg scaling.",
      },
    },
    {
      h: "Mach–Zehnder interferometers beyond photons",
      p: [
        "In atom interferometry the beam splitters are laser pulses. In the gravimeter of Bidel et al., described in their paper as a Mach–Zehnder-type atom interferometer, a π/2 pulse splits each atom's wavefunction into two momentum states, a π pulse swaps them, and a final π/2 pulse recombines them. The phase difference grows with gravity as k_eff g T².",
        "Unbalanced MZIs, with one arm longer than the other, analyse time-bin qubits. In Ikuta et al.'s frequency-conversion experiment, one photon of an entangled pair went to an unbalanced MZI that split H and V polarisation into short and long paths, turning polarisation entanglement into polarisation and time-bin entanglement.",
        "Giovannetti et al. point out that the same model, a unitary exp(−iφH) on two modes, includes the Ramsey sequence of atomic clocks. That is why results proved for the MZI, from shot noise to the Heisenberg limit, transfer directly to clocks and magnetometers.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Output probabilities by matrix multiplication",
      setup: "QuantumAtlas calculation. Beam splitter B = (1/√2)[[1, i], [i, 1]], phase P(φ) = diag(e^{iφ/2}, e^{−iφ/2}), input (1, 0).",
      steps: [
        "φ = 0: B·P·B·(1, 0) has |amplitudes|² = (0, 1).",
        "φ = π/3: (0.25, 0.75); cos²(π/6) = 0.75.",
        "φ = π/2: (0.5, 0.5).",
        "φ = π: (1, 0). The photon has switched ports.",
      ],
      result: "The second port's probability is cos²(φ/2). QuantumAtlas calculation.",
    },
    {
      title: "The optimum split between coherent and squeezed light",
      setup: "QuantumAtlas calculation with Pezzé and Smerzi's formula. Total n̄ = 100 photons.",
      steps: [
        "Coherent only: Δθ = 1/√100 = 0.100.",
        "Optimal: |α|² = sinh² r = 50, so r = asinh(√50) = 2.65.",
        "Δθ = 1/√(50 e^{5.31} + 50) = 0.0099, within 1% of 1/n̄ = 0.010.",
        "That is a tenfold improvement over shot noise with the same mean photon number, but needs about 23 dB of squeezing (e^{−2r} ≈ 0.005), far beyond what GEO 600 used.",
      ],
      result: "Heisenberg scaling is possible in principle with Caves' scheme, at extreme squeezing. QuantumAtlas calculation.",
    },
    {
      title: "Realistic squeezing with a bright laser",
      setup: "QuantumAtlas calculation. 10 dB squeezing means e^{−2r} = 0.1, so r = 1.151 and sinh² r = 2.03 photons. Coherent beam |α|² = 10⁶.",
      steps: [
        "Shot noise: Δθ ≈ 1/√10⁶ = 1.0 × 10⁻³.",
        "With squeezing: 1/√(10⁶ × 10 + 2.03) = 3.16 × 10⁻⁴.",
        "Gain factor √10 = 3.16, exactly the 10 dB in amplitude terms.",
        "Loss would reduce this; GEO 600 observed 3.5 dB from 10 dB injected because of an overall efficiency of 0.62.",
      ],
      result: "With a bright laser, squeezing gives a fixed factor e^r improvement. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "At what phase does a single photon leave each port with equal probability?",
      a: "φ = π/2, where cos²(π/4) = 0.5.",
    },
    {
      q: "With 10,000 independent photons, what is the shot-noise-limited phase error?",
      a: "1/√10,000 = 0.01 rad.",
    },
    {
      q: "How many photons does 10 dB squeezed vacuum contain on average?",
      a: "sinh² r with r = 1.151: about 2.03. QuantumAtlas calculation.",
    },
    {
      q: "Using Pezzé and Smerzi (2005), what single-shot 68% confidence interval is reported for N = 100?",
      a: "2.67/100 = 0.0267 rad.",
    },
    {
      q: "Why would a which-path detector in one arm destroy the phase measurement?",
      a: "It makes the paths distinguishable, so the amplitudes no longer interfere and the outputs become 50:50 independent of φ.",
    },
  ],
  tryIt: [
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Dictionary: beam splitter", href: "/dictionary/beam-splitter" },
  ],
  sources: [
    {
      label: "Giovannetti, Lloyd and Maccone, Advances in quantum metrology, arXiv:1102.2318",
      note: "arXiv abstract page and PDF opened 9 December 2026. MZI description, H = (a†a − b†b)/2, NOON-state bound, coherent-state SQL, squeezed-plus-coherent approximation, Ramsey equivalence.",
      href: "https://arxiv.org/abs/1102.2318",
    },
    {
      label: "Pezzé and Smerzi, Mach–Zehnder interferometry at the Heisenberg limit with coherent and squeezed-vacuum light, arXiv:0705.4631",
      note: "arXiv abstract page and PDF opened 9 December 2026. Caves 1981 scheme, Δθ formula, phase independence, Heisenberg limit at |α|² = sinh² r, Bayesian saturation.",
      href: "https://arxiv.org/abs/0705.4631",
    },
    {
      label: "Pezzé and Smerzi, Phase sensitivity of a Mach–Zehnder interferometer, arXiv:quant-ph/0511059",
      note: "arXiv abstract page and PDF opened 9 December 2026. 'Drosophila' description, optimal input state, 2.67/N_T confidence with one measurement.",
      href: "https://arxiv.org/abs/quant-ph/0511059",
    },
    {
      label: "Bidel et al., Compact cold atom gravimeter for field applications, arXiv:1302.1518",
      note: "arXiv abstract page and PDF opened 9 December 2026. Mach–Zehnder-type atom interferometer.",
      href: "https://arxiv.org/abs/1302.1518",
    },
    {
      label: "Ikuta et al., Wide-band quantum interface for visible-to-telecommunication wavelength conversion, arXiv:1106.1758",
      note: "arXiv abstract page and PDF opened 9 December 2026. Unbalanced MZI analysing time-bin entanglement.",
      href: "https://arxiv.org/abs/1106.1758",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Beam-splitter matrix products, per-photon Fisher information and coherent-plus-squeezed sensitivities, computed with NumPy on 9 December 2026.",
    },
  ],
};
