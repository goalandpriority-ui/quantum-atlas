import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumMemory: DictionaryTerm = {
  slug: "quantum-memory",
  term: "Quantum Memory",
  shortDefinition: "A device that stores a quantum state, usually the state of light, and releases it later without measuring it. Optical quantum memories are judged by fidelity, efficiency, storage time, bandwidth and how many modes they hold. They are needed for quantum repeaters and for synchronising photon sources; in 2021 a solid-state memory stored light coherently for over one hour.",
  category: "Cryptography & Communication",
  definition: "A classical memory stores bits by copying them into a stable physical form. A quantum memory cannot copy: the no-cloning theorem forbids it. Instead it must transfer the quantum state itself, for example the polarisation or time-bin qubit carried by a photon, into some long-lived material excitation, keep it isolated, and transfer it back to light on demand. Lvovsky, Sanders and Tittel describe a quantum memory as an identity quantum gate applied after a delay, and list its uses: synchronising processes inside a quantum computer, turning randomly heralded photons into photons on demand, and, most importantly, building quantum repeaters for long-distance communication. Many mechanisms exist: optical delay lines and cavities, electromagnetically induced transparency (EIT) in atomic gases, photon-echo methods such as controlled reversible inhomogeneous broadening (CRIB) and atomic frequency combs (AFC) in rare-earth-doped crystals, and off-resonant Raman or Faraday interactions. Each trades off efficiency, storage time, bandwidth and the number of modes that can be stored at once. Storage times have grown from microseconds to hours: Ma, Ma, Zhou, Li and Guo reported coherent storage of light for over one hour in a europium-doped crystal, against a previous record of about one minute.",
  technicalDefinition: "Lvovsky, Sanders and Tittel (arXiv:1002.4659) give the criteria. The ideal measure is the worst-case fidelity F(ρ) = Tr√(√ρ ρ′ √ρ) over input states, which can be found by process tomography; in practice, the state overlap ⟨ψ|ρ′|ψ⟩ (the square of F for pure inputs) or an average fidelity is reported. Efficiency η is the ratio of retrieved to stored pulse energy, which ignores added noise. Other criteria are storage time, the delay–bandwidth product (storage time divided by pulse duration) and multimode capacity. In the AFC protocol, the absorption profile is shaped into a comb of lines spaced by Δ (angular), so absorbed light rephases at t = 2π/Δ; transferring the optical coherence to a ground-state spin coherence before that time allows on-demand, long-term storage. Assuming transverse broadening, AFC efficiency can reach 100% for backward recall and 54% for forward recall. Ma et al. (arXiv:2012.14605) used spin-wave AFC in ¹⁵¹Eu³⁺:Y₂SiO₅ with a zero-first-order-Zeeman (ZEFOZ) magnetic field and dynamical decoupling.",
  analogy: "A parking garage for photons. The car (the quantum state) must be driven in, parked and driven out without anyone opening the doors to look inside. A good garage loses few cars (efficiency), returns them undamaged (fidelity), keeps them as long as needed (storage time) and has many bays (multimode capacity).",
  useCases: [
    "Quantum repeaters, where entanglement in neighbouring links must be stored until both links succeed",
    "Turning heralded single-photon sources into photons on demand",
    "Synchronising operations in photonic quantum computers",
    "Transportable or satellite-borne memories for global quantum communication",
  ],
  relatedTerms: [
    { slug: "quantum-repeater", term: "Quantum Repeater" },
    { slug: "no-cloning-theorem", term: "No-Cloning Theorem" },
    { slug: "entanglement-distribution", term: "Entanglement Distribution" },
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "dynamical-decoupling", term: "Dynamical Decoupling" },
    { slug: "coherence-time", term: "Coherence Time" },
    { slug: "quantum-money", term: "Quantum Money" },
  ],
  misconceptions: [
    "A quantum memory does not record the state. No-cloning forbids copying an unknown state, so the memory must transfer the state itself into matter and back; Lvovsky et al. describe the ideal memory as an identity quantum gate.",
    "High efficiency alone does not make a good memory. Lvovsky et al. point out that efficiency ignores noise added by the storage medium; fidelity is the more complete measure.",
    "A long spin coherence time is not the same as a long optical storage time. Ma et al. note that turning hours of spin coherence into hours of light storage was a separate challenge because of the complicated energy structure in a ZEFOZ field.",
    "The one-hour result is not yet a single-photon memory. Ma et al. say extending it to the single-photon regime needs higher efficiency and better signal-to-noise ratio.",
  ],
  comparison: [
    "EIT vs AFC memories: EIT slows and stops light by switching off a control field; AFC uses a comb-shaped absorption profile that rephases. Lvovsky et al. say AFC multimode capacity does not depend on optical depth, while EIT's scales with its square root.",
    "AFC vs CRIB: both are photon-echo methods in solids; AFC uses the optical depth better because fewer atoms are removed by optical pumping.",
    "Optical memory vs delay line: a fibre loop delays light by a fixed time and loses photons; a memory can release on demand and, in solids, hold states far longer.",
    "Quantum memory vs quantum repeater: the memory is one component; a repeater also needs entanglement generation, swapping and often distillation.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Main review used", value: "Lvovsky, Sanders and Tittel, Optical quantum memory, arXiv:1002.4659" },
    { label: "Longest optical storage cited", value: "Over 1 hour, Ma et al., ¹⁵¹Eu³⁺:Y₂SiO₅, arXiv:2012.14605" },
    { label: "Fidelity after 1 hour", value: "96.4% in a time-bin-like interference test" },
    { label: "Previous record (per Ma et al.)", value: "About 1 minute" },
    { label: "AFC efficiency limits", value: "100% backward recall, 54% forward recall (per Lvovsky et al.)" },
  ],
  article: [
    {
      h: "What makes a memory good",
      p: [
        "Lvovsky, Sanders and Tittel start from fidelity. The strictest version is the worst-case fidelity over all input states, which tells you whether error correction could cope with the memory's imperfections. Measuring it needs full process tomography, so experiments usually report the overlap ⟨ψ|ρ′|ψ⟩ between input and output states, possibly after post-selection, or an average fidelity over a set of inputs.",
        "Efficiency, the energy retrieved divided by the energy stored, is easy to measure but blind to noise. A memory that returns half the light with extra noise mixed in could still score a high efficiency on some inputs. Storage time must exceed the time the task needs, and for many uses the delay–bandwidth product, the number of pulse durations the memory can hold, is the better figure. Multimode capacity is how many separate optical modes, for example time bins, can be stored with the required performance at once.",
        "These criteria pull against each other. A cavity can be efficient but short-lived. A rare-earth crystal can be long-lived but narrowband. The right memory depends on whether it serves a repeater, a photon source or a processor.",
      ],
      table: {
        head: ["Criterion", "What it measures", "Caveat noted by Lvovsky et al."],
        rows: [
          ["Worst-case fidelity", "Closeness of output to input for the hardest input", "Needs process tomography"],
          ["State overlap or average fidelity", "Closeness for a set of test inputs", "May involve post-selection"],
          ["Efficiency η", "Retrieved energy / stored energy", "Ignores added noise"],
          ["Storage time", "How long the state survives", "Must exceed the task's delay"],
          ["Delay–bandwidth product", "Storage time / pulse duration", "Better figure for many applications"],
          ["Multimode capacity", "Number of modes stored at once", "Depends strongly on the mechanism"],
        ],
        caption: "From Lvovsky, Sanders and Tittel, arXiv:1002.4659, Section I.",
      },
    },
    {
      h: "How atomic frequency combs store light",
      p: [
        "Rare-earth ions in crystals have optical transitions that are narrow for each ion but spread across a wide band because each ion sits in a slightly different environment. The AFC protocol shapes this spread by optical pumping into a comb: narrow absorption peaks spaced by a fixed frequency. A photon absorbed by the comb excites all the teeth at once. The excitations dephase because each tooth oscillates at a different frequency, but after a time equal to one over the tooth spacing they come back into phase and the ensemble re-emits the photon as an echo.",
        "Lvovsky et al. describe the protocol, proposed in 2008, and the first experiment in neodymium-doped YVO₄, with re-emission after 250 ns fixed by the comb spacing. To store for longer and release on demand, a control pulse transfers the optical excitation to a ground-state spin coherence, where the comb is not present, and a second pulse transfers it back. AFC can in principle store many temporal modes; the review cites calculations of 100 modes at 90% efficiency in europium-doped Y₂SiO₅.",
        "Ma et al. used this spin-wave AFC scheme in ¹⁵¹Eu³⁺:Y₂SiO₅. They applied a ZEFOZ magnetic field, at which the spin transition frequency is insensitive to small magnetic-field fluctuations to first order, and dynamical decoupling pulse sequences to protect the spin coherence further. They cite Zhong et al.'s earlier six-hour spin coherence lifetime in the same material as the starting point.",
      ],
    },
    {
      h: "The one-hour result",
      p: [
        "Ma et al. report storage lifetimes of 52.9 ± 1.2 minutes with the CPMG decoupling sequence and 33.3 ± 1.1 minutes with KDDx, at a pulse spacing τ = 100 ms. These agree with spin coherence times measured at the same τ, 50.6 ± 2.0 and 38.2 ± 2.0 minutes. With τ = 20 ms, the spin coherence lifetimes were 2.68 ± 0.06 and 0.95 ± 0.03 hours.",
        "They verified that the stored light kept its phase by a time-bin-like interference experiment after one hour, with a fidelity of 96.4%. Their abstract places this against the longest optical storage demonstrated before, about one minute, and argues that hour-long memories open the way to transportable quantum memories and memory-equipped satellites as alternatives to complex repeater chains.",
        "The paper reports a time–bandwidth product of 3.6 × 10⁹. The authors also state that extending the work to the single-photon regime needs higher efficiency and better signal-to-noise ratio, and name two noise sources to suppress: coherent noise from the intense control pulse and photon noise from extra ground-state population caused by the decoupling pulses.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The AFC echo time from the comb spacing",
      setup: "QuantumAtlas simulation: a comb of 41 Gaussian teeth spaced 4 MHz apart, each 0.5 MHz wide (FWHM). The re-emitted field is proportional to the Fourier transform of the absorption profile.",
      steps: [
        "Echo time = 1/(4 MHz) = 250 ns, the value in the first AFC experiment described by Lvovsky et al.",
        "Simulated field amplitude relative to t = 0: 0.024 at 125 ns (dephased), 0.946 at 250 ns (first echo).",
        "Later echoes: 0.801 at 500 ns, 0.606 at 750 ns, 0.411 at 1,000 ns.",
        "The decay follows exp(−(2πσt)²/2) with σ the Gaussian width of a tooth: narrower teeth give stronger echoes.",
      ],
      result: "The comb spacing sets when the light comes back, and the tooth width sets how much rephases. QuantumAtlas simulation.",
    },
    {
      title: "How much survives one hour?",
      setup: "Ma et al. report 1/e lifetimes of 52.9 minutes (CPMG) and 33.3 minutes (KDDx) for the echo at τ = 100 ms. Assume exponential decay.",
      steps: [
        "CPMG after 60 minutes: e^{−60/52.9} = 0.32 of the initial echo.",
        "KDDx after 60 minutes: e^{−60/33.3} = 0.17.",
        "After 10 minutes with CPMG: e^{−10/52.9} = 0.83.",
        "So the memory loses most of its signal over the hour, but what remains still interferes with high fidelity.",
      ],
      result: "Long storage and high efficiency are different goals; this experiment targets the first. QuantumAtlas calculation.",
    },
    {
      title: "What a 96.4% overlap means",
      setup: "Illustrative model: the retrieved qubit is the input pure state with probability p and fully mixed otherwise, ρ′ = p|ψ⟩⟨ψ| + (1 − p)I/2. The overlap ⟨ψ|ρ′|ψ⟩, one of the fidelity measures in Lvovsky et al., is then p + (1 − p)/2.",
      steps: [
        "Set p + (1 − p)/2 = 0.964, so (1 + p)/2 = 0.964 and p = 0.928.",
        "So a 96.4% overlap corresponds, in this model, to keeping the state intact 92.8% of the time.",
        "The root fidelity F = √0.964 = 0.982.",
        "Different noise models give different p for the same overlap; this is why the review stresses which fidelity is reported.",
      ],
      result: "Fidelity numbers must be read with their definition. QuantumAtlas calculation with an illustrative noise model.",
    },
  ],
  practice: [
    {
      q: "An AFC has teeth spaced 2 MHz apart. When does the first echo appear?",
      a: "At 1/(2 MHz) = 500 ns.",
    },
    {
      q: "Why is efficiency not enough to characterise a quantum memory?",
      a: "It counts retrieved energy but not whether the retrieved state is the right one; added noise can leave efficiency high while fidelity falls.",
    },
    {
      q: "What two techniques did Ma et al. combine to protect spin coherence?",
      a: "A zero-first-order-Zeeman (ZEFOZ) magnetic field and dynamical decoupling pulse sequences.",
    },
    {
      q: "A memory stores pulses 1 μs long for 1 ms. What is its delay–bandwidth product?",
      a: "1 ms / 1 μs = 1,000.",
    },
    {
      q: "Why do quantum repeaters need memories?",
      a: "Entanglement in neighbouring links succeeds at random times; each link must hold its entanglement until its neighbours succeed so that swapping can join them.",
    },
  ],
  tryIt: [
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Dictionary: dynamical decoupling", href: "/dictionary/dynamical-decoupling" },
    { label: "Photonic Lab: loss, heralding and resource costs", href: "/photonic-lab/loss-heralding-and-resource-costs" },
  ],
  sources: [
    {
      label: "Lvovsky, Sanders and Tittel, Optical quantum memory, arXiv:1002.4659",
      note: "arXiv abstract page and PDF opened 9 December 2026. Uses, performance criteria, mechanisms, AFC description, efficiency limits, multimode capacity, 250 ns experiment.",
      href: "https://arxiv.org/abs/1002.4659",
    },
    {
      label: "Ma, Ma, Zhou, Li and Guo, One-hour coherent optical storage in an atomic frequency comb memory, arXiv:2012.14605",
      note: "arXiv abstract page and PDF opened 9 December 2026. ZEFOZ and dynamical decoupling, lifetimes, 96.4% fidelity, previous one-minute record, six-hour spin coherence of Zhong et al.",
      href: "https://arxiv.org/abs/2012.14605",
    },
    {
      label: "QuantumAtlas calculation",
      note: "AFC echo simulation, decay over one hour, and the fidelity model, computed with NumPy on 9 December 2026.",
    },
  ],
};
