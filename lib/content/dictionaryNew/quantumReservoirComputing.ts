import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy/SciPy on 10 Dec 2026.
export const quantumReservoirComputing: DictionaryTerm = {
  slug: "quantum-reservoir-computing",
  term: "Quantum Reservoir Computing (QRC)",
  shortDefinition: "A machine-learning approach that feeds a time series into a fixed, untrained quantum system (the reservoir), lets its natural dynamics mix the inputs, and trains only a simple linear readout on measured expectation values. Because nothing inside the quantum system is optimised, it avoids gradient-based training of quantum circuits. Fujii and Nakajima's 2016 proposal reported that 5–7-qubit reservoirs, in simulation, matched classical recurrent networks of 100–500 nodes on benchmark tasks.",
  category: "Algorithms",
  definition: "Classical reservoir computing uses a fixed random dynamical system, such as a recurrent network with random weights, to turn an input stream into a rich set of internal signals; only a final linear layer is trained, usually by linear regression. Two properties make this work: fading memory, so the reservoir's state depends on recent inputs more than distant ones, and non-linearity, so the signals contain products and other functions of past inputs. Fujii and Nakajima proposed using a quantum system as the reservoir. At each time step the input value sₖ is written into one qubit as √(1 − sₖ)|0⟩ + √sₖ|1⟩, the system evolves under a fixed disordered Hamiltonian (in their examples, a fully connected transverse-field Ising model with random couplings), and the expectation values ⟨Zᵢ⟩ are read out, optionally at V intermediate times ('virtual nodes'). They argue that although quantum dynamics is linear in the density matrix, the readout signals are non-linear functions of the inputs, because correlations such as ⟨ZᵢZⱼ⟩ act as hidden nodes. Mujal and co-authors' review distinguishes QRC (with memory, for time series) from quantum extreme learning machines (no memory, for static data) and lists the main practical problem: measurements are stochastic and disturb the system, so on-line processing needs many copies, ensembles or repeated runs.",
  technicalDefinition: "Input injection (Fujii and Nakajima): ρ → ρ_{sₖ} ⊗ Tr₁[ρ] with ρ_s = |ψ_s⟩⟨ψ_s|, |ψ_s⟩ = √(1 − s)|0⟩ + √s|1⟩; then ρ → U_τ ρ U_τ†, U_τ = e^{−iHτ}, H = Σ_{ij} Jᵢⱼ XᵢXⱼ + h Σᵢ Zᵢ with Jᵢⱼ uniform in [−J/2, J/2]. Signals: xᵢ(t) = Tr[Zᵢρ(t)], sampled at t = kτ + vτ/V for v = 1…V, giving NV virtual nodes. Output: yₖ = Σᵢ wᵢ x'ₖᵢ + w₀, weights fitted by linear regression on a training window after a wash-out period. Short-term memory capacity: C_STM = Σ_d r²(y, s_{k−d}). Extreme learning machine (Mujal et al.): xₗ = f(sₗ), no dependence on earlier inputs.",
  analogy: "Dropping pebbles one at a time into a pond and watching the ripples at a few points along the shore. You never control the water; you only learn how to combine your few shore readings to work out which pebbles fell, and when. The pond does the complicated mixing for free.",
  useCases: [
    "Time-series prediction and emulation of non-linear dynamical systems",
    "Signal processing tasks needing short-term memory",
    "Using analogue quantum hardware without precise gate control or circuit training",
    "Static classification and regression with quantum extreme learning machines",
  ],
  relatedTerms: [
    { slug: "quantum-neural-network", term: "Quantum Neural Network" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
    { slug: "eigenstate-thermalization", term: "Eigenstate Thermalization" },
    { slug: "ising-model", term: "Ising Model" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "expectation-value", term: "Expectation Value" },
    { slug: "shots", term: "Shots" },
  ],
  misconceptions: [
    "The quantum system is not trained. Only the classical linear readout weights are fitted, which is the point of the approach.",
    "Linear quantum dynamics does not mean linear outputs. Fujii and Nakajima show that measured expectation values can depend non-linearly on inputs, for example (1 − 2s₁)(1 − 2s₂).",
    "Readout is not free. Each expectation value must be estimated from many measurements, and Mujal et al. note that measurement back-action disturbs the reservoir during on-line processing.",
    "Simulated comparisons are not hardware results. The '5–7 qubits vs 100–500 classical nodes' comparison comes from noiseless numerical experiments.",
  ],
  comparison: [
    "QRC vs quantum neural network: a QNN trains gate parameters inside the circuit; QRC keeps the quantum dynamics fixed and trains only a linear readout.",
    "QRC vs quantum extreme learning machine: QRC has memory of past inputs (for time series); a QELM maps each input independently (for static data).",
    "Quantum vs classical reservoir: classical reservoirs are random recurrent networks or physical systems; quantum reservoirs use the exponentially large state space, observed through a polynomial number of signals.",
    "True vs virtual nodes: true nodes are the N measured qubit signals; virtual nodes are extra samples at V intermediate times, giving NV features.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Proposed", value: "Fujii and Nakajima, arXiv:1602.08159 (2016)" },
    { label: "Reported capability", value: "5–7-qubit reservoirs comparable to 100–500-node recurrent networks (simulation)" },
    { label: "Trained part", value: "Linear readout weights only" },
    { label: "Our 5-qubit test", value: "Memory sum 2.21 (V = 1) → 5.63 (V = 10) over delays 1–6" },
    { label: "Main obstacle", value: "Measurement statistics and back-action in on-line use (Mujal et al.)" },
  ],
  article: [
    {
      h: "How the reservoir is driven and read",
      p: [
        "In Fujii and Nakajima's scheme, qubit 1 is the input port. At every time step its state is discarded and replaced by √(1 − sₖ)|0⟩ + √sₖ|1⟩ encoding the new input sₖ ∈ [0, 1]; the other qubits keep their state. The whole register then evolves for a time τ under a fixed Hamiltonian with random couplings, which spreads the new input through correlations with the older ones.",
        "The readout is the set of single-qubit averages ⟨Zᵢ⟩. Because the state is a density matrix of dimension 2ᴺ, there are 4ᴺ − 1 possible observables; the measured ⟨Zᵢ⟩ are a small window onto them. Fujii and Nakajima call the measured ones true nodes and the unmeasured correlations hidden nodes. Sampling the ⟨Zᵢ⟩ at V times during each step creates NV virtual nodes, which their benchmarks show greatly increases capacity.",
        "Their two-qubit example shows the non-linearity. Inputs s₁ and s₂ on two qubits, after a suitable circuit, give ⟨Z_out⟩ = (1 − 2s₁)(1 − 2s₂), a product of the inputs, even though every step is linear in the quantum state.",
      ],
      formula: [
        "ρ → |ψ_{sₖ}⟩⟨ψ_{sₖ}| ⊗ Tr₁[ρ],  |ψ_s⟩ = √(1 − s)|0⟩ + √s|1⟩",
        "H = Σ Jᵢⱼ XᵢXⱼ + h Σ Zᵢ,  Jᵢⱼ ∈ [−J/2, J/2]",
        "yₖ = Σᵢ wᵢ ⟨Zᵢ⟩ₖ + w₀ (trained by linear regression)",
      ],
    },
    {
      h: "A five-qubit reservoir, simulated",
      p: [
        "We simulated this protocol exactly with density matrices: N = 5 qubits, random Jᵢⱼ in [−0.5, 0.5], h = 0.5, step time τ = 1 (the scale of Fujii and Nakajima's examples), and a random input stream of 3,000 values uniform in [0, 1]. After discarding 200 steps, we fitted readout weights on steps 200–1,800 and tested on steps 1,800–3,000.",
        "For short-term memory, the readout tried to reproduce the input from d steps earlier. With V = 1 (5 features), r² was 0.863 at d = 1 but only 0.21–0.34 for d = 2–6, a memory sum of 2.21. With V = 5 (25 features) r² stayed above 0.82 up to d = 6, sum 5.36. With V = 10 (50 features), 0.988 at d = 1 and 0.884 at d = 6, sum 5.63.",
        "For a non-linear test we used the target (s_{k−1} − 0.5)(s_{k−2} − 0.5), which has no linear correlation with any single input. A linear regression on the last 10 raw inputs scored r² = 0.001. The reservoir scored 0.000 with V = 1, 0.061 with V = 5 and 0.204 with V = 10. The reservoir does produce non-linear features, but at this size and with these untuned settings only weakly. Fujii and Nakajima benchmarked 6-qubit reservoirs on timer and NARMA emulation tasks with up to 50 virtual nodes.",
      ],
      table: {
        head: ["Virtual nodes V", "Features", "r², delay 1", "r², delay 6", "Memory sum (d = 1–6)", "Product task r²"],
        rows: [
          ["1", "5", "0.863", "0.218", "2.21", "0.000"],
          ["5", "25", "0.983", "0.824", "5.36", "0.061"],
          ["10", "50", "0.988", "0.884", "5.63", "0.204"],
          ["Linear on raw inputs", "10", "—", "—", "—", "0.001"],
        ],
        caption: "QuantumAtlas exact density-matrix simulation, N = 5, J = 1, h = 0.5, τ = 1, test on 1,200 steps, 10 December 2026. Simulation with exact expectation values (no shot noise).",
      },
    },
    {
      h: "What stands between simulation and hardware",
      p: [
        "Our simulation, like the original benchmarks, used exact expectation values. On a device each ⟨Zᵢ⟩ must be estimated from repeated measurements, and measuring disturbs the quantum state that is supposed to carry the memory forward. Mujal et al. list this as one of the main drawbacks: on-line processing requires either ensembles of many identical systems (Fujii and Nakajima point to NMR spin ensembles, where bulk ensemble averages are measured with very weak disturbance), weak measurements whose back-action is accounted for, or rerunning the whole input history up to each time step.",
        "Decoherence and dissipation are the other concern. At the same time the review explains that a reservoir must be contractive: two different initial states must converge after repeated input injections, which is what gives fading memory and makes the output depend only on the input history. Disorder in the couplings is used to avoid symmetries that would reduce the useful degrees of freedom.",
        "Mujal et al. also stress the difference between QRC and quantum extreme learning machines. An ELM processes each input independently, xₗ = f(sₗ), so it suits static classification; a reservoir's state depends on previous inputs, so it suits time series.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Input state and its ⟨Z⟩",
      setup: "The input s = 0.3 is written into qubit 1. What is ⟨Z₁⟩ immediately after injection?",
      steps: [
        "|ψ⟩ = √0.7|0⟩ + √0.3|1⟩.",
        "⟨Z⟩ = 0.7 − 0.3 = 0.4 = 1 − 2s.",
      ],
      result: "⟨Z₁⟩ = 0.4. The encoding is linear in s at injection; non-linearity appears only after interaction with qubits that hold earlier inputs.",
    },
    {
      title: "Counting features",
      setup: "A 6-qubit reservoir is sampled at V = 10 intermediate times per input step. How many readout weights are trained?",
      steps: [
        "Features: N × V = 60.",
        "Plus one bias: 61 weights.",
      ],
      result: "61 weights, fitted in one linear-regression solve. No quantum parameters are trained.",
    },
    {
      title: "Shots per time step",
      setup: "To estimate each of 50 features to ±0.01 (one standard error) when ⟨Z⟩ ≈ 0, how many measurements are needed per time step?",
      steps: [
        "Var of a ±1 outcome at ⟨Z⟩ = 0 is 1, so standard error = 1/√R.",
        "1/√R = 0.01 gives R = 10,000.",
        "With independent single-qubit readouts per virtual time, about 10,000 repetitions × 10 sampling times.",
      ],
      result: "Of order 10⁵ runs per input step if the state must be re-prepared each time: this is the measurement problem Mujal et al. describe.",
    },
  ],
  practice: [
    { q: "What is trained in quantum reservoir computing?", a: "Only the linear readout weights applied to measured expectation values." },
    { q: "What are virtual nodes?", a: "Extra signals obtained by sampling ⟨Zᵢ⟩ at V intermediate times during each step, giving NV features." },
    { q: "How does QRC differ from a quantum extreme learning machine?", a: "QRC has memory of past inputs; an ELM maps each input independently." },
    { q: "Why can a linear quantum evolution give non-linear outputs?", a: "Measured averages depend on products of input amplitudes, for example (1 − 2s₁)(1 − 2s₂)." },
    { q: "What hardware problem does the Mujal et al. review stress?", a: "Measurement: averages need many shots, and measuring disturbs the reservoir during on-line processing." },
  ],
  tryIt: [
    { label: "Quantum neural networks", href: "/dictionary/quantum-neural-network" },
    { label: "Eigenstate thermalization: why disordered dynamics mixes information", href: "/dictionary/eigenstate-thermalization" },
    { label: "Shots", href: "/dictionary/shots" },
  ],
  sources: [
    {
      label: "Fujii and Nakajima, Harnessing disordered ensemble quantum dynamics for machine learning, arXiv:1602.08159",
      note: "arXiv abstract page and PDF opened 10 December 2026. Input injection, transverse-field Ising reservoir (Eq. 16), true, hidden and virtual nodes, two-qubit non-linearity example, 5–7 qubits vs 100–500-node networks.",
      href: "https://arxiv.org/abs/1602.08159",
    },
    {
      label: "Mujal et al., Opportunities in Quantum Reservoir Computing and Extreme Learning Machines, arXiv:2102.11831",
      note: "arXiv abstract page and PDF opened 10 December 2026. RC vs ELM distinction, linear-regression readout, measurement back-action and other implementation challenges.",
      href: "https://arxiv.org/abs/2102.11831",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Five-qubit reservoir simulation with exact density matrices (memory and product tasks, V = 1, 5, 10) and shot-count arithmetic, computed with NumPy and SciPy on 10 December 2026. Simulation.",
    },
  ],
};
