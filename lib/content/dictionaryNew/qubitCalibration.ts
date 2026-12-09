import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const qubitCalibration: DictionaryTerm = {
  slug: "qubit-calibration",
  term: "Qubit Calibration",
  shortDefinition: "The measurements and fits that find the control settings a physical qubit needs (frequency, pulse amplitude and length, readout threshold, coupler bias) and keep re-checking them as the hardware drifts. On a large processor it is organised as a graph of dependent experiments rather than a list of manual steps.",
  category: "Hardware & Errors",
  definition: "A gate on paper is an exact rotation. On hardware it is a pulse whose amplitude, length, frequency and phase have to be chosen so that the qubit actually rotates by that angle. Those numbers are not known in advance: they depend on the qubit's fabricated frequency, the attenuation of its wiring, the readout resonator, neighbouring qubits and the state of the refrigerator that day. Calibration is the set of experiments that measures them. Each experiment sweeps one setting, fits the result and writes the best value back into the control software. The settings also drift, so calibration is not done once: each value is checked again after some time and recalibrated if it has moved. Kelly et al. at Google describe the result as a directed acyclic graph of calibrations, where an experiment can only be trusted once everything it depends on is in specification.",
  technicalDefinition: "Kelly, Neill and Klimov (arXiv:1803.03226) define a calibration (\"cal\") as a scan, an analysis and a parameter update, together with a figure of merit and a tolerance, for example that a π pulse must be within 10⁻⁴ radians of π. Cals are nodes of a directed acyclic graph whose edges are dependencies; a node is in spec, out of spec or unknown (treated as out of spec), and cannot be in spec if any dependency is out of spec. Each node carries a timeout equal to its characteristic drift time. Three interaction methods of increasing cost are defined: check_state (no data), check_data (a small amount of data; outcome in spec, out of spec or bad data) and calibrate (a full scan that updates parameters). Two graph traversals, maintain and diagnose, use these methods to bring a target node back into spec while taking as little data as possible.",
  analogy: "Tuning an orchestra before a concert. You cannot tune the violins until the oboe has given an A, and you cannot rehearse the symphony until each section is in tune. Between movements players re-check a single note rather than retuning from scratch, and only if that note is off do they go back further. Calibration graphs encode the same order and the same habit of quick checks before full retuning.",
  useCases: [
    "Bringing up a new chip after cooldown: spectroscopy, readout, Rabi and Ramsey experiments in dependency order",
    "Daily and hourly maintenance on a running processor, re-checking parameters whose timeouts have expired",
    "Choosing operating frequencies for frequency-tunable qubits and couplers to avoid collisions and defects",
    "Diagnosing a failed experiment by walking back through the calibrations it depends on",
  ],
  relatedTerms: [
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "readout-error", term: "Readout Error" },
    { slug: "coherent-error", term: "Coherent Error" },
    { slug: "spam-errors", term: "SPAM Errors" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "tunable-coupler", term: "Tunable Coupler" },
  ],
  misconceptions: [
    "Calibration is not a one-off factory step. Kelly et al. attach a timeout to every calibration because parameters drift, and Klimov et al. state that a calibration system must learn parameters much faster than the system drifts.",
    "A failed calibration does not always mean that calibration is wrong. Kelly et al.'s check_data can return 'bad data', which usually means something it depends on has moved; their diagnose traversal walks back up the graph instead of refitting the failing node.",
    "Calibration does not remove all error. It removes the part of the error that comes from wrong settings; decoherence and many crosstalk effects remain, and are measured by benchmarking.",
  ],
  comparison: [
    "Qubit calibration vs benchmarking: calibration sets the control parameters; benchmarking (randomized benchmarking, cross-entropy benchmarking) measures how good the resulting gates are without changing them.",
    "Qubit calibration vs tomography: tomography reconstructs a full description of a state or process; a calibration fits only the one or two parameters it is responsible for.",
    "Manual tuning vs graph-based calibration: Kelly et al. note that manual tuning works for a handful of qubits but does not scale beyond a few dozen; the graph turns the order of experiments and the decision of what to re-run into an algorithm.",
    "Single-node calibration vs global optimisation: Klimov et al.'s Snake optimiser treats frequency placement for a whole processor as one constrained optimisation, because each qubit's best frequency depends on its neighbours'.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Unit of work (Kelly et al.)", value: "A cal = scan + analysis + parameter update, with a figure of merit and a tolerance" },
    { label: "Example tolerance (Kelly et al.)", value: "π pulse within 10⁻⁴ rad of π" },
    { label: "Node states", value: "In spec / out of spec; unknown treated as out of spec" },
    { label: "Methods, cheapest first", value: "check_state (no data) → check_data (little data) → calibrate (full scan)" },
    { label: "Frequency search (Klimov et al.)", value: "Search space k^O(N) with k ~ 10², used on a 53-qubit processor" },
  ],
  article: [
    {
      h: "What is being calibrated",
      p: [
        "Kelly et al. separate the vocabulary carefully. A parameter is a single control setting, such as the duration of a π pulse. An experiment is a fixed set of waveforms and measurements, usually repeated many times to collect statistics. A scan is a set of experiments in which one or more parameters are varied, such as a Rabi scan that steps the drive length. A figure of merit is a number extracted from a scan, and a tolerance is the threshold it must meet. Their example tolerance is a π pulse within 10⁻⁴ radians of a true π rotation.",
        "For a superconducting qubit the parameters include the qubit frequency, the drive amplitude and length for π and π/2 pulses, the readout settings and discrimination threshold, and, for two-qubit gates, the frequencies and biases at which the interaction is switched on. Klimov et al. describe the full set as a calibration stack: each layer is one class of calibration over the relevant elements, and higher layers rely on lower ones being correct.",
      ],
    },
    {
      h: "Why the order matters: a dependency graph",
      p: [
        "Calibrations are bootstrapped. Kelly et al. point out that a Rabi scan, which sets the π-pulse amplitude, needs the qubit frequency to be known, and measuring the frequency needs a working readout. If the readout threshold has drifted, the Rabi data will look like noise, and refitting the Rabi amplitude will give a wrong number with apparent confidence.",
        "They therefore arrange calibrations as nodes in a directed acyclic graph. An edge from A to B means B depends on A. Each node is in spec or out of spec, and a node whose state is unknown is assumed out of spec. By definition, a node cannot be in spec if one of its dependencies is out of spec. Each node also has a timeout: the characteristic time over which its parameter drifts, which can itself be learned from operating data. A node whose timeout has passed is treated as unverified.",
      ],
      table: {
        head: ["Method", "Data taken", "Possible outcomes", "Updates parameters?"],
        rows: [
          ["check_state", "None (bookkeeping only)", "Pass if in spec, dependencies pass and timeout not expired", "No"],
          ["check_data", "A few points of the scan", "In spec / out of spec / bad data", "No"],
          ["calibrate", "Full scan and fit", "New parameter value", "Yes"],
        ],
        caption: "The three ways of interacting with a calibration node, as defined by Kelly et al. (arXiv:1803.03226).",
      },
    },
    {
      h: "Maintain and diagnose",
      p: [
        "Kelly et al. give two traversal algorithms. Maintain is called on the node you want in spec. It walks towards the root and starts taking data only at the node closest to the root that fails check_state, because that is the least dependent calibration and fixing it first avoids redoing later work. At that node it runs check_data; depending on the result it proceeds, runs calibrate and proceeds, or hands over to diagnose.",
        "Diagnose is the strategy used when the data are bad: the fit did not just shift, it failed. Maintain assumes that its bookkeeping matches reality. Bad data shows that assumption is wrong somewhere upstream, so diagnose ignores check_state and makes decisions only from fresh data, checking dependencies experimentally until it finds the one that has actually moved. Kelly et al. present the two together as a way to minimise the time needed to bring the system back to a good state.",
      ],
    },
    {
      h: "Scaling: frequencies as an optimisation problem",
      p: [
        "Some calibrations cannot be done one qubit at a time. In frequency-tunable superconducting processors, every qubit and every pair needs an operating frequency, and each choice changes the error of its neighbours through frequency collisions, coupling to defects and crosstalk. Klimov et al. describe this as a non-convex, high-dimensional, highly constrained optimisation with an astronomical search space: O(N) dimensions with a search space of size k^O(N), where k ~ 10² is the number of frequency options per gate. They note that for this problem the search space is larger than the 2^N dimension of the processor's Hilbert space.",
        "Their Snake optimiser solves this by optimising small neighbourhoods at a time and stitching the results together. It was applied to the frequencies of a 53-qubit processor and the authors describe it as a key component of the quantum supremacy experiment. They also stress two properties that matter for maintenance: it can re-optimise a local region of the chip after drift without touching the rest, and it parallelises.",
      ],
    },
    {
      h: "How calibration errors show up",
      p: [
        "A wrong amplitude gives an over- or under-rotation, a wrong frequency gives a phase that grows during the pulse and during idle time, and a wrong readout threshold mislabels outcomes. The first two are coherent errors: they are systematic and add up in amplitude when gates are repeated, which is why calibration experiments often repeat a gate many times to amplify a small error before fitting it. The third is a measurement error. Both kinds also distort the benchmarking numbers used to judge whether calibration succeeded, which is why benchmarking protocols are designed to be insensitive to state preparation and measurement error.",
      ],
      formula: [
        "Average infidelity of an angle error δ on a single-qubit rotation: r = (2/3)·sin²(δ/2) ≈ δ²/6",
        "Phase error from a frequency offset Δf over time t: φ = 2π·Δf·t",
      ],
    },
  ],
  workedExamples: [
    {
      title: "What does a 10⁻⁴ rad tolerance buy?",
      setup: "Kelly et al. use a π pulse within 10⁻⁴ rad of π as their example tolerance. Compute the average gate infidelity of an X rotation by π + δ for δ = 10⁻⁴, 10⁻³, 10⁻² and 0.05 rad.",
      steps: [
        "For a unitary U = R_x(π + δ) compared with R_x(π), |Tr(U†V)|²/4 = cos²(δ/2), and the average fidelity is (2·cos²(δ/2) + 1)/3. The infidelity is therefore (2/3)·sin²(δ/2).",
        "δ = 10⁻⁴ rad → r = 1.67 × 10⁻⁹.",
        "δ = 10⁻³ rad → r = 1.67 × 10⁻⁷.",
        "δ = 10⁻² rad → r = 1.67 × 10⁻⁵.",
        "δ = 0.05 rad → r = 4.17 × 10⁻⁴.",
      ],
      result: "A 10⁻⁴ rad tolerance pushes the angle error down to about 10⁻⁹, so the pulse angle stops being the limiting error and other sources dominate. A 0.05 rad mistake, under 2% of π, already costs 4 × 10⁻⁴. QuantumAtlas calculation, checked against direct matrix evaluation in NumPy.",
    },
    {
      title: "A small frequency drift during a gate and during idling",
      setup: "Suppose the qubit frequency has drifted by Δf = 50 kHz since the last Ramsey calibration (illustrative value). Compute the phase error and average infidelity for a 25 ns gate and for 1 µs of idling, and repeat the idle case for 10 kHz.",
      steps: [
        "Gate: φ = 2π × 5 × 10⁴ Hz × 25 × 10⁻⁹ s = 7.85 × 10⁻³ rad → r = (2/3)sin²(φ/2) = 1.03 × 10⁻⁵.",
        "Idle 1 µs: φ = 2π × 5 × 10⁴ × 10⁻⁶ = 0.314 rad → r = 1.63 × 10⁻².",
        "Idle 1 µs at 10 kHz drift: φ = 0.0628 rad → r = 6.6 × 10⁻⁴.",
      ],
      result: "The same drift that is invisible inside one short gate becomes a percent-level error across a microsecond of idle time in a deep circuit. That is why frequency calibrations get short timeouts and why idle qubits are often protected with echo pulses. Illustrative parameters; QuantumAtlas calculation.",
    },
    {
      title: "How large is the frequency-placement search space?",
      setup: "Klimov et al. give a search space of k^O(N) with k ~ 10² options per gate. Taking the exponent as simply N (a lower-end illustration), compare with 2^N, the Hilbert-space dimension, for N = 53.",
      steps: [
        "k^N = (10²)^53 = 10¹⁰⁶.",
        "2^53 = 9.0 × 10¹⁵.",
        "Ratio: about 10⁹⁰.",
      ],
      result: "Brute-force search over every frequency assignment is impossible even for 53 qubits, which is why Klimov et al. split the problem into local neighbourhoods. QuantumAtlas arithmetic based on the scaling stated in arXiv:2006.04594.",
    },
  ],
  practice: [
    { q: "In Kelly et al.'s scheme, what three things make up a calibration?", a: "A scan, an analysis of the scan, and an update of the control parameters, with a figure of merit and tolerance to judge the result." },
    { q: "Why can a Rabi calibration not be trusted if readout is out of spec?", a: "The Rabi scan is read out through the measurement chain. If readout is wrong, the data will be distorted or look like noise, and the fitted amplitude will be wrong." },
    { q: "What does check_data returning 'bad data' tell you?", a: "That the scan did not just shift but failed to fit, which usually means a dependency is out of spec; the diagnose traversal then checks upstream nodes with fresh data." },
    { q: "Why does maintain start at the node nearest the root that fails check_state?", a: "Fixing the least dependent calibration first avoids recalibrating downstream nodes twice." },
    { q: "An X gate is over-rotated by 0.02 rad. Estimate its average infidelity.", a: "(2/3)·sin²(0.01) ≈ 6.7 × 10⁻⁵." },
  ],
  tryIt: [
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Drift and recalibration (guide)", href: "/pulse-calibration-lab/drift-and-recalibration" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
  ],
  sources: [
    { label: "J. Kelly, P. O'Malley, M. Neeley, H. Neven, J. M. Martinis, “Physical qubit calibration on a directed acyclic graph”, arXiv:1803.03226", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the definitions (parameter, scan, figure of merit, tolerance), the 10⁻⁴ rad example, the DAG and timeout formalism, the three interaction methods and the maintain/diagnose traversals.", href: "https://arxiv.org/abs/1803.03226" },
    { label: "P. V. Klimov, J. Kelly, J. M. Martinis, H. Neven, “The Snake Optimizer for Learning Quantum Processor Control Parameters”, arXiv:2006.04594", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the calibration-stack description, the k^O(N) search-space scaling with k ~ 10², the 53-qubit application and the local re-optimisation property.", href: "https://arxiv.org/abs/2006.04594" },
    { label: "QuantumAtlas calculation", note: "Rotation-error infidelities, drift phases and search-space sizes computed with NumPy on 9 December 2026. The 50 kHz and 10 kHz drifts are illustrative values." },
  ],
};
