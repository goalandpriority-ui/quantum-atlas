import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const nonMarkovianNoise: DictionaryTerm = {
  slug: "non-markovian-noise",
  term: "Non-Markovian Noise",
  shortDefinition: "Noise with memory: what happens to the qubit now depends on what happened earlier, because the environment or the control hardware keeps a record. In open-systems physics it means information flowing back from the environment to the qubit; in device characterisation it means any behaviour that a fixed, context-free gate model cannot explain.",
  category: "Hardware & Errors",
  definition: "Most error models used in quantum computing are Markovian. Each gate is treated as a fixed noisy operation that does the same thing every time, whatever came before it. Real hardware does not always behave like that. The qubit's frequency may wander slowly, so errors in consecutive gates are correlated. A pulse may heat the chip a little, changing the next gate. A defect in the material may absorb some of the qubit's coherence and later give it back. Noise of this kind has memory, and is called non-Markovian. The term is used in two related ways. Physicists studying open quantum systems define it precisely, for example as a temporary increase in how distinguishable two evolving states are, interpreted as information returning from the environment. People characterising quantum processors use it more broadly for any effect, such as drift, leakage or heating, that breaks the assumption that each gate is a fixed map.",
  technicalDefinition: "Breuer, Laine, Piilo and Vacchini (arXiv:1505.01385) contrast Markovian dynamics, modelled by a dynamical semigroup with a time-independent Lindblad generator, with general dynamics. A family of maps Φ_t is CP-divisible if Φ_t = Φ_(t,s)Φ_s with every intermediate Φ_(t,s) completely positive; for a time-local master equation this holds if and only if all rates γ_i(t) ≥ 0, though rates may become temporarily negative without violating complete positivity of Φ_t itself. Rivas, Huelga and Plenio (arXiv:1405.0303) take CP-divisibility as the definition of a Markovian quantum process. The BLP criterion calls a process non-Markovian if, for some pair of initial states, the trace distance D(ρ₁(t), ρ₂(t)) increases at some time, which is read as backflow of information. In gate set tomography, Nielsen et al. (arXiv:2009.07301) call any failure of the Markovian gate-set model to fit the data 'non-Markovianity', citing drift, leakage, persistent environments, pulse spillover and gate-induced heating.",
  analogy: "Footprints on a beach. If the tide washes each footprint away immediately, where you step next is not affected by where you stepped before: Markovian. If the sand stays soft where you walked, your next steps sink or slip depending on your earlier path: the ground remembers. Non-Markovian noise is a beach that remembers.",
  useCases: [
    "Deciding whether a single fixed error channel per gate is a good enough model for a device",
    "Explaining why spin echo and dynamical decoupling work against slow noise",
    "Interpreting a poor goodness-of-fit in gate set tomography as drift, leakage or other context dependence",
    "Studying engineered environments that return coherence to a system, for example in photonic experiments reviewed by Breuer et al.",
  ],
  relatedTerms: [
    { slug: "lindblad-master-equation", term: "Lindblad Master Equation" },
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "spin-echo", term: "Spin Echo" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "noise-spectroscopy", term: "Noise Spectroscopy" },
    { slug: "gate-set-tomography", term: "Gate Set Tomography" },
    { slug: "leakage-error", term: "Leakage Error" },
  ],
  misconceptions: [
    "Non-Markovian does not mean 'worse'. Memory can return coherence, and slow noise is exactly what echo sequences can undo; white Markovian noise cannot be echoed away.",
    "Echo working is not proof of BLP non-Markovianity. A Gaussian spread of static frequency offsets gives a monotonic decay of free coherence (no backflow) but is still fully refocused by an echo. See the worked example.",
    "A negative rate in a master equation does not make the dynamics unphysical. Breuer et al. note that time-dependent rates can be temporarily negative while the overall map stays completely positive.",
    "There is no single agreed measure. CP-divisibility, P-divisibility and the trace-distance criterion are different definitions, and a process can be non-Markovian by one and not another.",
  ],
  comparison: [
    "Markovian (semigroup) vs CP-divisible: a Lindblad semigroup with constant positive rates is CP-divisible; CP-divisible dynamics may have time-dependent rates as long as they stay non-negative.",
    "CP-divisible vs P-divisible: P-divisibility only requires the intermediate maps to be positive, a weaker condition; Breuer et al. relate the trace-distance criterion to it.",
    "Physics usage vs QCVV usage: in open-systems theory non-Markovianity is a property of the reduced dynamics; in gate set tomography it is any model violation caused by a hidden context variable.",
    "Non-Markovian noise vs coherent error: a fixed over-rotation is Markovian (the same map each time) though coherent; a slowly drifting over-rotation is both coherent and non-Markovian.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Markovian reference model", value: "Dynamical semigroup with time-independent Lindblad generator (Breuer et al.)" },
    { label: "Divisibility criterion", value: "CP-divisible ⇔ all rates γ_i(t) ≥ 0 for a time-local master equation" },
    { label: "BLP criterion", value: "Non-Markovian if trace distance of some state pair increases at some time" },
    { label: "QCVV usage (Nielsen et al.)", value: "Drift, leakage, persistent environments, pulse spillover, gate-induced heating" },
    { label: "Definition adopted by Rivas et al.", value: "Markovian = divisible with completely positive intermediate maps" },
  ],
  article: [
    {
      h: "The Markovian baseline",
      p: [
        "The standard model of a noisy qubit is a Lindblad master equation with constant rates, for example a fixed T1 and T2. Breuer et al. describe this as a dynamical semigroup: the evolution over time t + s is the evolution over s followed by the evolution over t, and each piece is a valid quantum channel. Information leaks steadily into the environment and never comes back. In the language of gates, each gate is one fixed channel, and a circuit's noise is the composition of those channels in order.",
        "Rivas, Huelga and Plenio make this precise for evolutions that are not semigroups: a process is Markovian (divisible) if, for every pair of times, the map between them is completely positive and the maps compose correctly. Breuer et al. show that for a time-local master equation this is equivalent to all decay rates being non-negative at all times.",
      ],
      formula: [
        "Φ_t = Φ_(t,s) ∘ Φ_s with Φ_(t,s) completely positive for all t ≥ s ≥ 0   (CP-divisibility)",
        "dρ/dt = −i[H(t), ρ] + Σ_i γ_i(t)[A_i ρ A_i† − ½{A_i†A_i, ρ}],   CP-divisible ⇔ γ_i(t) ≥ 0",
      ],
    },
    {
      h: "Information backflow",
      p: [
        "Breuer, Laine and Piilo proposed a criterion that does not need the master equation at all. Take two initial states and track their trace distance, which measures how well an observer could tell them apart. Any completely positive trace-preserving map can only shrink it, so under divisible dynamics it never increases. Breuer et al. read a decrease as information flowing from the system into the environment, and define a process as non-Markovian if for some pair of initial states the trace distance increases at some time: information flows back. They stress that this can be tested directly with state tomography at different times, without knowing the dynamical map.",
        "A measure of how non-Markovian a process is follows by adding up all the increases, maximised over initial state pairs. Breuer et al.'s review discusses experiments that control and quantify such memory effects in photonic systems.",
      ],
      formula: ["σ(t) = dD(ρ₁(t), ρ₂(t))/dt,   N = max over (ρ₁, ρ₂) of ∫_(σ>0) σ(t) dt"],
    },
    {
      h: "What it means on a quantum processor",
      p: [
        "In device characterisation the word is used more loosely. Nielsen et al. explain that the gate set tomography model can describe any set of Markovian gates on a d-dimensional system, together with state preparations and measurements. If the model fails to fit the data, some assumption has been violated, and they call all such violations non-Markovianity: the behaviour was influenced by a context variable not in the model. They list slow drift, leakage, persistent environments, pulse spillover and gate-induced heating as common examples. Blume-Kohout et al.'s GST experiment on a trapped-ion qubit listed Markovian operations among GST's assumptions.",
        "These effects matter for error correction because threshold analyses usually assume independent errors at each location. Memory produces correlations in time, and a model that ignores them can misjudge how often several errors line up.",
      ],
      table: {
        head: ["Effect", "Why it has memory", "Typical symptom"],
        rows: [
          ["Slow drift", "Parameter depends on the time since calibration", "Results change across a long experiment"],
          ["Leakage", "Population outside the qubit subspace persists", "Errors that depend on earlier gates"],
          ["Persistent environment", "A defect or bath stores coherence", "Revivals, non-exponential decay"],
          ["Pulse spillover", "One pulse's tail overlaps the next", "Gate depends on the previous gate"],
          ["Gate-induced heating", "Energy deposited by earlier gates", "Error grows with circuit density"],
        ],
        caption: "Effects named by Nielsen et al. (arXiv:2009.07301) as sources of non-Markovianity in GST; the 'why' and 'symptom' columns are QuantumAtlas explanations.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Static ±b dephasing: revivals and backflow",
      setup: "A qubit's frequency is shifted by +b or −b with equal probability, fixed for each run, with b = 2π × 0.1 MHz (illustrative). Start in |+⟩ and |−⟩ and track the trace distance of the averaged states over 20 µs.",
      steps: [
        "Each run picks up phase ±bt. Averaged over the two signs, the off-diagonal element of |+⟩⟨+| becomes ½cos(bt), so D(t) = |cos(bt)|.",
        "cos(bt) at t = 0, 1.25, 2.5, 3.75, 5 µs: 1, 0.707, 0, −0.707, −1. D falls to 0 at 2.5 µs and returns to 1 at 5 µs.",
        "Summing all increases of D over 20 µs gives 4.0: four full revivals.",
        "The corresponding time-local rate γ(t) = b·tan(bt) is +4.6 × 10⁵ s⁻¹ at 1 µs and −1.9 × 10⁶ s⁻¹ at 3 µs: negative while coherence returns.",
      ],
      result: "Distinguishability disappears and fully returns every 5 µs, which is non-Markovian by the trace-distance criterion and has negative rates. The 'environment' here is just classical knowledge of the sign, but the effect on the qubit is the same as memory. QuantumAtlas derivation and NumPy calculation.",
    },
    {
      title: "Gaussian static noise: monotone decay, yet echo works",
      setup: "Now the static frequency offset is Gaussian with standard deviation σ = 2π × 0.1 MHz (illustrative). Repeat the calculation, then ask what a spin echo does.",
      steps: [
        "Averaging e^(iδt) over a Gaussian gives exp(−σ²t²/2), so D(t) = exp(−σ²t²/2).",
        "Values at 1, 2, 3 µs: 0.82, 0.45, 0.17. The sum of increases over 20 µs is 0.",
        "The rate γ(t) = σ²t is never negative.",
        "With a π pulse at t/2, each run's phase δt/2 − δt/2 = 0, so the echo restores the state exactly.",
      ],
      result: "This process is Markovian by the trace-distance criterion (no backflow) even though the noise is perfectly correlated in time and fully reversible by an echo. 'Correlated noise' and 'BLP non-Markovian' are not the same thing. QuantumAtlas derivation and NumPy calculation.",
    },
  ],
  practice: [
    { q: "What property of trace distance makes it useful for detecting non-Markovianity?", a: "Completely positive trace-preserving maps can only decrease it, so under divisible dynamics it never increases; an increase signals backflow." },
    { q: "In a time-local master equation, what condition on the rates is equivalent to CP-divisibility?", a: "All rates γ_i(t) must be non-negative at all times." },
    { q: "List three effects Nielsen et al. classify as non-Markovianity in GST.", a: "Any three of: slow drift, leakage, persistent environments, pulse spillover, gate-induced heating." },
    { q: "For static ±b dephasing, when does the trace distance between |+⟩ and |−⟩ first return to 1?", a: "At bt = π, i.e. t = π/b; for b = 2π × 0.1 MHz that is 5 µs." },
    { q: "Why is a fixed over-rotation Markovian even though it is a coherent error?", a: "It is the same map every time the gate is applied; nothing depends on history." },
  ],
  tryIt: [
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Tomography Lab", href: "/tomography-lab" },
  ],
  sources: [
    { label: "H.-P. Breuer, E.-M. Laine, J. Piilo, B. Vacchini, “Non-Markovian dynamics in open quantum systems”, arXiv:1505.01385", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the semigroup baseline, P- and CP-divisibility, the statement on temporarily negative rates, the trace-distance (information backflow) criterion and the photonic experiments section.", href: "https://arxiv.org/abs/1505.01385" },
    { label: "Á. Rivas, S. F. Huelga, M. B. Plenio, “Quantum Non-Markovianity: Characterization, Quantification and Detection”, arXiv:1405.0303", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the definition of a Markovian (divisible) quantum process.", href: "https://arxiv.org/abs/1405.0303" },
    { label: "E. Nielsen et al., “Gate Set Tomography”, arXiv:2009.07301", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the QCVV meaning of non-Markovianity and the list of common causes (Section 6.1).", href: "https://arxiv.org/abs/2009.07301" },
    { label: "R. Blume-Kohout et al., “Demonstration of qubit operations below a rigorous fault tolerance threshold with gate set tomography”, arXiv:1605.07674", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the statement that GST assumes Markovian operations.", href: "https://arxiv.org/abs/1605.07674" },
    { label: "QuantumAtlas calculation", note: "Trace distances, revival sums and time-local rates for the ±b and Gaussian static-dephasing models computed with NumPy on 9 December 2026. Both models and their parameters are QuantumAtlas illustrations." },
  ],
};
