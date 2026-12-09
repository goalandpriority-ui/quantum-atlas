import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const heraldedEntanglement: DictionaryTerm = {
  slug: "heralded-entanglement",
  term: "Heralded Entanglement",
  shortDefinition: "Entanglement between distant qubits that comes with a signal (the herald) saying it worked. Usually the herald is the detection of photons emitted by both qubits. Most attempts fail because photons are lost, but every success is flagged, so the qubits can be used without checking them first. Bernien et al. used it to entangle two diamond spins 3 m apart in 2012; Hensen et al. used it over 1.3 km for a loophole-free Bell test.",
  category: "Cryptography & Communication",
  definition: "Two matter qubits in separate labs cannot interact directly, so they are linked with light. Each qubit is made to emit a photon whose presence, or polarisation, or arrival time, is entangled with the qubit's state. The two photons are sent to a beam splitter in the middle and detected. If the photons are indistinguishable, a click at a detector cannot reveal which qubit emitted it, and that missing which-path information projects the two distant qubits into an entangled state. Photon loss means the click usually does not happen. That would be fatal if you had to discover failure later, but here the click itself announces success. The experiment simply repeats until a herald arrives, then uses the entangled pair. This event-ready property is what makes heralded entanglement useful for quantum networks and repeaters: downstream steps such as swapping, distillation or a Bell test run only on pairs known to exist. The cost is rate. Photon detection probabilities are small, and schemes that need two detected photons succeed with a probability that scales as the square of that efficiency.",
  technicalDefinition: "In the Barrett–Kok scheme, as run by Bernien et al. (arXiv:1212.6136), each NV-centre electron spin is prepared in (|↑⟩ + |↓⟩)/√2 and excited by a spin-selective laser pulse, giving (|↑1⟩ + |↓0⟩)/√2 with 1 or 0 emitted photons. The photons meet on a beam splitter. With indistinguishable photons, detecting exactly one photon projects the spins toward (|↑↓⟩ ± e^{−iφ}|↓↑⟩)/√2, but a lost photon means the click is also consistent with |↑↑⟩. Both spins are therefore flipped and excited again; |↑↑⟩ becomes |↓↓⟩, which emits nothing. A click in each round heralds |ψ±⟩ = (|↑↓⟩ ± |↓↑⟩)/√2, with the sign set by whether the same or different detectors fired. The second round also turns the path-length phase φ into a global phase. If η is the probability of detecting an emitted photon, the success probability per attempt is about η²/2 by our calculation.",
  analogy: "Two lighthouses each flash or stay dark at random, and their beams are merged through a frosted window into a single sensor in the middle. When the sensor catches exactly one flash, nobody can say which lighthouse it came from. Most flashes are lost in fog, so the sensor rarely fires; but when it does, a bell rings in both lighthouses, and only then do the keepers use the link.",
  useCases: [
    "Linking distant matter qubits, such as NV centres, trapped ions or neutral atoms, into a quantum network",
    "Event-ready Bell tests that close the detection loophole, as in Hensen et al.",
    "Elementary links of a quantum repeater, followed by storage, distillation and swapping",
    "Device-independent QKD and networked quantum computing, which need entanglement known to be present before use",
  ],
  relatedTerms: [
    { slug: "entanglement-distribution", term: "Entanglement Distribution" },
    { slug: "entanglement-distillation", term: "Entanglement Distillation" },
    { slug: "entanglement-swapping", term: "Entanglement Swapping" },
    { slug: "nitrogen-vacancy-center", term: "Nitrogen-Vacancy Center" },
    { slug: "hong-ou-mandel-effect", term: "Hong–Ou–Mandel Effect" },
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
  ],
  misconceptions: [
    "Heralded does not mean perfect. The herald says an entangling event probably happened; the fidelity of the resulting state is still limited by photon distinguishability and other errors. Bernien et al. report lower bounds of 69% and 58% for their two Bell states.",
    "It is not deterministic. Bernien et al. detected a resonant NV photon with probability about 4 × 10⁻⁴ per pulse, so nearly all attempts fail. Hensen et al. report about 6.4 × 10⁻⁹ success probability per attempt over 1.3 km.",
    "One click is not enough in a lossy two-photon scheme. Our calculation shows that after only the first round, with η = 4 × 10⁻⁴, the state's fidelity with the Bell state is about 0.50, because a single click is equally likely to come from |↑↑⟩ with one photon lost. The second round removes that branch.",
    "Heralding does not need the qubits to be measured. The herald comes from measuring the photons; the spins stay unmeasured and remain usable for further operations.",
  ],
  comparison: [
    "Heralded vs post-selected entanglement: in post-selection you learn whether entanglement was present only by detecting the entangled particles themselves, which destroys them. A heralded pair is announced by a separate signal and survives for later use.",
    "Two-photon (Barrett–Kok) vs single-photon schemes: two-photon schemes succeed with probability ∝ η² but are insensitive to optical phase; single-photon schemes succeed with probability ∝ η but need the optical path length stabilised. Kalb et al. used a single-photon-mediated scheme.",
    "Heralded matter–matter vs photon-pair sources: SPDC sources produce entangled photons at random and you know you had a pair only when both are detected; heralded matter qubits store the entanglement after the herald.",
    "Short vs long links: going from 3 m (Bernien) to 1.3 km (Hensen) cut the success probability per attempt to about 6.4 × 10⁻⁹, which Hensen et al. attribute mainly to photon loss of 8 dB/km in the 1.7 km of fibre.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Protocol used", value: "Barrett–Kok two-round scheme with spin flips between rounds" },
    { label: "3 m demonstration", value: "Bernien et al., arXiv:1212.6136 (2012), NV spins in diamond" },
    { label: "Fidelity lower bounds (3 m)", value: "(69 ± 5)% for ψ−, (58 ± 6)% for ψ+" },
    { label: "1.3 km demonstration", value: "Hensen et al., arXiv:1508.05949 (2015), 245 Bell trials, S = 2.42 ± 0.20" },
    { label: "Success probability (1.3 km)", value: "About 6.4 × 10⁻⁹ per attempt, a few heralds per hour" },
  ],
  article: [
    {
      h: "How the herald is created",
      p: [
        "Each spin starts in an equal superposition. A short laser pulse excites only the |↑⟩ state, so after spontaneous emission each setup is in (|↑1⟩ + |↓0⟩)/√2: spin up with a photon, spin down without. The joint state of both setups has four branches: both spins up with two photons, both down with none, and the two mixed branches with exactly one photon.",
        "The two photon modes meet on a beam splitter. In a single-photon branch, a detector click cannot tell whether the photon came from A or B if the photons are identical in frequency, timing and polarisation. Measuring the photon in that erased basis projects the spins onto (|↑↓⟩ ± e^{−iφ}|↓↑⟩)/√2. The spins become entangled without ever having interacted.",
        "Bernien et al. needed considerable engineering to make the NV photons indistinguishable. Strain made the two centres' optical transitions differ by 3.5 GHz, more than 100 linewidths, which they tuned with an applied voltage. The measured two-photon interference visibility was (80 ± 5)%, which they call key to the success of the scheme.",
      ],
      formula: [
        "Each node: (|↑⟩ + |↓⟩)/√2  →  (|↑,1⟩ + |↓,0⟩)/√2",
        "Herald (one click per round): |ψ±⟩ = (|↑↓⟩ ± |↓↑⟩)/√2",
        "P_success ≈ η²/2  (QuantumAtlas calculation, Barrett–Kok, ideal photons)",
      ],
    },
    {
      h: "Why two rounds",
      p: [
        "Photon loss lets the |↑↑⟩ branch fake a herald: both spins emit, one photon is lost, and one click is recorded. Bernien et al. remove this by flipping both spins and exciting them again. |↑↑⟩ becomes |↓↓⟩, which emits nothing in round two, while the entangled branch emits exactly one photon again. A click in both rounds is the herald.",
        "The second round has two more benefits stated in the paper. It changes the path-length phase φ into a global phase, so the scheme does not need interferometric stability over the link. And the spin flip acts as a refocusing pulse that counteracts spin dephasing during the attempt.",
        "Bernien et al. read out the spins after each herald in Z and rotated X bases. From the correlations they derive strict lower bounds on fidelity of (69 ± 5)% for ψ− and (58 ± 6)% for ψ+, with probabilities 99.98% and 91.8% that the fidelity exceeds the classical limit of 0.5. The Fig. 3 data come from 739 heralding events.",
      ],
      table: {
        head: ["η (detection probability)", "Fidelity after round 1", "Success probability, two rounds"],
        rows: [
          ["0.5", "0.571", "0.125"],
          ["0.1", "0.513", "0.005"],
          ["4 × 10⁻⁴", "0.500", "8 × 10⁻⁸"],
        ],
        caption: "QuantumAtlas calculation: ideal indistinguishable photons, threshold detectors, no other errors. The round-1 fidelity is with the heralded Bell state; the two-round herald gives fidelity 1 in this ideal model.",
      },
    },
    {
      h: "From 3 metres to 1.3 kilometres",
      p: [
        "Hensen et al. (arXiv:1508.05949) used the same kind of heralding between NV electron spins in two labs 1,280 m apart, with photons sent to a third location for the joint measurement. The separation gives a 4.27 µs window in which the local events at the two ends are space-like separated. They describe the heralding signal as event-ready: failed distribution attempts are known and excluded before the Bell measurement settings matter, which closes the detection loophole.",
        "They ran 245 trials of the CHSH test and found S = 2.42 ± 0.20, above the local-realist limit of 2, with a null-hypothesis probability p = 0.039. From the measured two-photon interference contrast of 0.90 ± 0.06 they estimate a state fidelity of 0.92 ± 0.03 with |ψ−⟩.",
        "The price was rate. The paper reports a success probability per attempt of about 6.4 × 10⁻⁹, giving a few event-ready signals per hour, reduced from the 3 m experiment mainly by photon loss of 8 dB/km in the 1.7 km of fibre. Moving to longer links is what drives work on frequency conversion to telecom wavelengths, single-photon schemes and memory-assisted repeaters.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Success probability at 3 m",
      setup: "Bernien et al. report detecting a resonant NV photon with probability η ≈ 4 × 10⁻⁴ per pulse. Estimate the Barrett–Kok success probability per attempt.",
      steps: [
        "Round 1: the single-photon branches have total weight 1/2 and each click needs one detection, so P ≈ η/2 = 2 × 10⁻⁴.",
        "Round 2 needs another detection: multiply by η = 4 × 10⁻⁴.",
        "P_success ≈ η²/2 = 0.5 × (4 × 10⁻⁴)² = 8 × 10⁻⁸.",
        "So about 12.5 million attempts per herald on average.",
      ],
      result: "Roughly 8 × 10⁻⁸ per attempt. QuantumAtlas estimate from the paper's η, ignoring background and other losses.",
    },
    {
      title: "What 1.7 km of fibre costs",
      setup: "Illustrative QuantumAtlas calculation. Take the 3 m estimate of 8 × 10⁻⁸ and add fibre loss of 8 dB/km (Hensen et al.) on each photon, assuming each photon travels half of the 1.7 km combined length.",
      steps: [
        "Loss per photon: 8 dB/km × 0.85 km = 6.8 dB, transmission 10^(−0.68) = 0.209.",
        "The scheme needs two detected photons, so multiply by 0.209² = 0.0437.",
        "8 × 10⁻⁸ × 0.0437 ≈ 3.5 × 10⁻⁹.",
        "Hensen et al. report about 6.4 × 10⁻⁹. Our rough estimate is the same order; the two setups also differ in other ways, which this calculation ignores.",
      ],
      result: "Fibre loss alone accounts for a factor of about 20. Illustrative QuantumAtlas calculation.",
    },
    {
      title: "Why the first click alone is not enough",
      setup: "QuantumAtlas calculation, ideal photons. Before round 2, the heralded state is a mixture of the Bell state (single-photon branches, weight η/2) and |↑↑⟩ (two photons, at least one detected, weight (1 − (1 − η)²)/4).",
      steps: [
        "η = 0.5: Bell weight 0.25, |↑↑⟩ weight 0.1875, fidelity 0.25 / 0.4375 = 0.571.",
        "η = 4 × 10⁻⁴: Bell weight 2 × 10⁻⁴, |↑↑⟩ weight ≈ 2 × 10⁻⁴, fidelity ≈ 0.500.",
        "At low η the two weights are almost equal, because |↑↑⟩ has two photons and twice the chance that one is seen.",
        "After the flip, |↑↑⟩ → |↓↓⟩ emits nothing, so a second click removes it completely in this model.",
      ],
      result: "With realistic efficiency, one round gives a 50:50 mixture; two rounds give the Bell state. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "In the Bernien experiment, what decides whether the heralded state is ψ+ or ψ−?",
      a: "Whether the same detector (ψ+) or different detectors (ψ−) clicked in the two rounds.",
    },
    {
      q: "If η doubles, by what factor does the Barrett–Kok success probability change?",
      a: "It scales as η², so by a factor of 4.",
    },
    {
      q: "Why do the photons need to be indistinguishable?",
      a: "If the photons carried which-node information, a click would reveal which spin emitted, and the spins would be projected onto a product state instead of an entangled one.",
    },
    {
      q: "Hensen et al. found S = 2.42 ± 0.20. How far is that from the quantum maximum?",
      a: "The quantum maximum is 2√2 ≈ 2.83, so the measured value is about 0.41 below it, and 0.42 above the classical limit of 2.",
    },
    {
      q: "At about 6.4 × 10⁻⁹ per attempt and three heralds per hour, how many attempts per second does that imply?",
      a: "3 / 6.4 × 10⁻⁹ ≈ 4.7 × 10⁸ attempts per hour, about 130,000 per second. QuantumAtlas calculation from the paper's figures.",
    },
  ],
  tryIt: [
    { label: "Dictionary: Hong–Ou–Mandel effect", href: "/dictionary/hong-ou-mandel-effect" },
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
  ],
  sources: [
    {
      label: "Bernien et al., Heralded entanglement between solid-state qubits separated by 3 meters, arXiv:1212.6136",
      note: "arXiv abstract page and PDF opened 9 December 2026. Barrett–Kok protocol, two rounds with spin flip, η ≈ 4 × 10⁻⁴, 3.5 GHz strain offset, 80% visibility, fidelity bounds, 739 heralds.",
      href: "https://arxiv.org/abs/1212.6136",
    },
    {
      label: "Hensen et al., Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres, arXiv:1508.05949",
      note: "arXiv abstract page and PDF opened 9 December 2026. 1,280 m separation, 4.27 µs window, 245 trials, S = 2.42 ± 0.20, p = 0.039, fidelity 0.92, 6.4 × 10⁻⁹ per attempt, 8 dB/km.",
      href: "https://arxiv.org/abs/1508.05949",
    },
    {
      label: "Kalb et al., Entanglement distillation between solid-state quantum network nodes, arXiv:1703.03244",
      note: "arXiv abstract page and PDF opened 9 December 2026. Single-photon-mediated entangling, linear scaling with detection probability.",
      href: "https://arxiv.org/abs/1703.03244",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Barrett–Kok success probabilities, round-1 fidelities, fibre-loss estimate and attempt rates, computed with NumPy on 9 December 2026.",
    },
  ],
};
