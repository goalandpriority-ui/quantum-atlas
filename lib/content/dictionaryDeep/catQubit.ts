import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const catQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "A qubit with one kind of error almost switched off",
      p: [
        "A cat qubit stores information in a microwave resonator rather than in a two-level circuit. The two logical states are coherent states of light with the same amplitude and opposite phase, |α⟩ and |−α⟩, named after Schrödinger's cat because superpositions of them are “macroscopically” distinct. A special nonlinear circuit continuously pumps pairs of photons into the resonator and removes pairs, which pins the resonator to the space spanned by these two states.",
        "The appeal is biased noise. To flip |α⟩ into |−α⟩ (a bit flip), the environment must move the state all the way across phase space, and the chance falls exponentially as the states get further apart. Phase flips, caused mainly by single-photon loss, still happen and become somewhat more frequent with more photons. A cat qubit therefore trades a little more phase-flip error for a huge reduction in bit flips (see the Mirrahimi 2014 and Lescanne 2020 research pages).",
      ],
      formula: [
        "|0_L⟩ ≈ |α⟩,  |1_L⟩ ≈ |−α⟩   (or the even/odd cat superpositions)",
        "mean photon number:  n̄ = |α|²",
        "overlap:  |⟨α|−α⟩|² = e^(−4|α|²),   amplitude overlap ⟨α|−α⟩ = e^(−2n̄)",
        "bit-flip rate ∝ e^(−2n̄),   phase-flip rate ≈ κ₁ n̄",
      ],
    },
    {
      h: "Why biased noise helps",
      p: [
        "A general qubit needs a two-dimensional code like the surface code to fight both bit and phase flips. If bit flips are rare enough to ignore, a one-dimensional repetition code that corrects only phase flips is enough. A repetition code needs far fewer qubits for a given distance and only nearest-neighbour connections in a line. Proposals for cat-qubit computers estimate large savings in qubit count compared with transmon-based surface codes (cited from memory of Alice & Bob and AWS publications; these are the makers' estimates).",
      ],
    },
    {
      h: "Challenges",
      list: [
        "Gates must preserve the bias: an ordinary CNOT would turn phase flips into bit flips. Bias-preserving gates exist for cat qubits because the phase of a coherent state can be rotated continuously.",
        "The two-photon pumping requires strong nonlinear drives that can heat or destabilise the circuit.",
        "Phase-flip rate grows with n̄, so very large cats are not free.",
        "Bit flips do not vanish; a repetition code assumes they are rare enough over the whole computation.",
      ],
    },
    {
      h: "Who is working on them",
      p: [
        "Alice & Bob (France) build cat qubits as their main platform, and Amazon Web Services announced a chip called Ocelot in 2025 that combines cat qubits with a repetition code (cited from memory; see the QuantumAtlas company and hardware pages). Academic groups at Yale, ENS Paris and elsewhere developed much of the underlying physics.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How fast bit flips are suppressed",
      setup: "Use the scaling bit-flip rate ∝ e^(−2n̄).",
      steps: [
        "n̄ = 2: e^(−4) ≈ 0.018",
        "n̄ = 4: e^(−8) ≈ 3.4 × 10⁻⁴",
        "n̄ = 8: e^(−16) ≈ 1.1 × 10⁻⁷",
      ],
      result: "Each extra photon cuts the bit-flip factor by e² ≈ 7.4. In experiments, other effects eventually limit the improvement, but the exponential trend is what makes cat qubits attractive.",
    },
    {
      title: "The phase-flip price",
      setup: "Resonator single-photon lifetime 1 ms (κ₁ = 1,000 s⁻¹). Cat size n̄ = 4.",
      steps: [
        "Phase-flip rate ≈ κ₁ n̄ = 4,000 s⁻¹",
        "Phase-flip time ≈ 0.25 ms",
      ],
      result: "Bigger cats flip phase more often, so the repetition code must work against a phase-flip rate four times the photon-loss rate.",
    },
    {
      title: "Repetition code size",
      setup: "Phase-flip probability per cycle p = 1%, repetition-code threshold p_th assumed 10%, so p/p_th = 0.1. Logical error ≈ (p/p_th)^((d+1)/2). Target 10⁻⁶ per cycle.",
      steps: [
        "d = 9: 0.1⁵ = 10⁻⁵",
        "d = 11: 0.1⁶ = 10⁻⁶",
      ],
      result: "About 11 cat qubits in a line (plus ancillas) for the target, against well over a hundred qubits for a surface code of similar distance. The numbers are illustrative; the real threshold depends on the circuit.",
    },
  ],
  practice: [
    { q: "What are the two basis states of a cat qubit?", a: "Coherent states |α⟩ and |−α⟩ of a resonator (or their even/odd superpositions)." },
    { q: "How does the bit-flip rate depend on mean photon number?", a: "It falls exponentially, roughly as e^(−2n̄)." },
    { q: "What mainly causes phase flips in a cat qubit?", a: "Single-photon loss from the resonator." },
    { q: "Why can a repetition code be enough?", a: "Bit flips are so rare that only phase flips need correcting." },
    { q: "Why must gates be bias-preserving?", a: "Otherwise they would convert frequent phase flips into bit flips, destroying the advantage." },
  ],
  tryIt: [
    { label: "Hardware: Alice & Bob cat qubit", href: "/hardware/alice-bob-cat-qubit" },
    { label: "Company: Alice & Bob", href: "/companies/alice-bob" },
    { label: "Dictionary: bit-flip code", href: "/dictionary/bit-flip-code" },
    { label: "Dictionary: superconducting qubit", href: "/dictionary/superconducting-qubit" },
  ],
  sources: [
    { label: "M. Mirrahimi et al., “Dynamically protected cat-qubits” (2014)", note: "", href: "/research/mirrahimi-dynamically-protected-cat-qubits-2014" },
    { label: "R. Lescanne et al., “Exponential suppression of bit-flips in a qubit encoded in an oscillator” (2020)", note: "", href: "/research/lescanne-exponential-bit-flip-suppression-2020" },
    { label: "J. Guillaud and M. Mirrahimi, “Repetition cat qubits for fault-tolerant quantum computation” (2019)", note: "Cited from memory." },
    { label: "AWS, Ocelot announcement (2025)", note: "Not opened for this page; cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
