import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy, Stim and PyMatching on 9 Dec 2026.
export const realTimeDecoding: DictionaryTerm = {
  slug: "real-time-decoding",
  term: "Real-Time Decoding",
  shortDefinition: "Decoding the syndrome data of an error-correcting code while the quantum computer is still running, fast enough to keep up with the measurement rounds and to return corrections before the next step that depends on them.",
  category: "Error Correction",
  definition: "A quantum error-correcting code produces a stream of check results, round after round. A decoder turns those results into a best guess of which errors happened. In a demonstration of a quantum memory, it is enough to save the results and decode them later. In a real computation that is not possible, because some operations, such as the corrections needed after a T gate implemented by teleportation, depend on what the decoder concludes about earlier rounds. Real-time decoding means doing the decoding on the fly. Two requirements follow. Throughput: on average the decoder must process a round of data at least as fast as the hardware produces one, or a backlog builds up. Latency: when the computation has to wait for an answer, the time from the last relevant measurement to the decoder's answer should be short, because the qubits keep accumulating errors while they wait. For superconducting qubits, with rounds of about a microsecond, both requirements are hard, and recent experiments have built dedicated decoders to meet them.",
  technicalDefinition: "Let t_r be the time per syndrome-extraction round and t_d the average decoder processing time per round. Throughput requires t_d < t_r; if t_d > t_r, the undecoded backlog after N rounds is N(t_d − t_r) in time units. Latency L is the delay between the end of the measurement rounds a decision depends on and the availability of the decoder's output at the control system. In a computation with feed-forward (for example a T gate by magic-state injection, where an S correction is applied conditionally), each conditional step waits about L. With t_d/t_r = f > 1 the wait before the k-th conditional step obeys W_{k+1} = (f − 1)g + f W_k for compute time g between steps, which grows geometrically: the 'backlog problem' or exponential slowdown. Practical decoders for real-time use include matching (sparse blossom in PyMatching v2, union-find, FPGA and ASIC implementations) and neural-network decoders, often run on windows of rounds with overlap.",
  analogy: "A cashier scanning items on a conveyor belt. If the cashier scans more slowly than items arrive, the pile grows without limit, however good the cashier is at avoiding mistakes. And if each customer cannot leave until their receipt is printed, the time between the last item and the receipt decides how long the queue waits.",
  useCases: [
    "Feed-forward corrections for T gates and magic-state injection",
    "Lattice surgery, where measurement outcomes decide later operations",
    "Long quantum-memory experiments that decode as they run",
    "Benchmarking decoder hardware (FPGA, ASIC, CPU, GPU)",
  ],
  relatedTerms: [
    { slug: "decoder", term: "Decoder" },
    { slug: "minimum-weight-perfect-matching", term: "Minimum-Weight Perfect Matching" },
    { slug: "union-find-decoder", term: "Union-Find Decoder" },
    { slug: "classical-feedforward", term: "Classical Feedforward" },
    { slug: "magic-state", term: "Magic State" },
    { slug: "surface-code", term: "Surface Code" },
  ],
  misconceptions: [
    "Real-time decoding is not only about accuracy. A slightly less accurate decoder that keeps up can be more useful than a perfect one that falls behind.",
    "Throughput and latency are different. A decoder can process rounds fast on average yet still take tens of microseconds to return a specific answer.",
    "Memory experiments do not need real-time decoding to be valid; computations with feed-forward do.",
    "A decoder that is fast on a workstation is not automatically fast in a control system. Moving data from the readout electronics to the decoder and back adds time.",
  ],
  comparison: [
    "Offline decoding: all syndrome data saved and decoded after the run; fine for memory benchmarks.",
    "Real-time decoding: data decoded as it arrives; required when later operations depend on the result.",
    "Throughput (t_d per round) versus latency (time to a specific answer): both are needed, and they are limited by different things.",
    "CPU matching versus FPGA/ASIC decoders: CPUs are flexible and easy to update; dedicated hardware sits closer to the control system and has more predictable timing.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Throughput condition", value: "Decoder time per round below round time" },
    { label: "Google (2024), distance 5", value: "63 µs average latency, 1.1 µs cycle, up to a million cycles (reported)" },
    { label: "Caune et al. (2024), FPGA", value: "Mean decoding time per round below 1 µs; 9.6 µs response for 9 rounds (reported)" },
    { label: "Sparse blossom (PyMatching v2)", value: "Under 1 µs per round, distance 17, 0.1% noise, both bases, one core (reported)" },
    { label: "QuantumAtlas timing, distance 17", value: "1.68 µs per round, Z basis only, on a 2.1 GHz cloud CPU" },
  ],
  article: [
    {
      h: "Why the backlog grows geometrically",
      p: [
        "Suppose a computation alternates stretches of g microseconds of ordinary operations with conditional steps that must wait until the decoder has caught up. If the decoder needs f times longer than real time to process a round (f = t_d/t_r), then during the stretch it falls behind by (f − 1)g. But the waiting time is not idle for the decoder's input: the qubits keep running error-correction rounds while they wait, and those rounds also have to be decoded before the next conditional step. A wait of W therefore adds fW of future decoding work.",
        "Putting this together, the wait before step k + 1 is W_{k+1} = (f − 1)g + f W_k. For f > 1 this grows like f^k. For f < 1 the decoder finishes each stretch early and the wait stays at the latency set by data transfer and the last few rounds. This simple recurrence, written for this page, reproduces the qualitative point made by Caune et al.: a decoder that cannot keep up causes an exponential slowdown, not just a constant one.",
      ],
      formula: [
        "Backlog after N rounds (t_d > t_r): N (t_d − t_r)",
        "Wait recurrence: W_{k+1} = (f − 1) g + f W_k,   f = t_d / t_r",
        "Latency in rounds: L / t_r",
      ],
    },
    {
      h: "What recent experiments report",
      p: [
        "Google Quantum AI's 2024 below-threshold paper (arXiv:2408.13687) ran a distance-5 surface code with a real-time decoder and reports maintaining below-threshold performance while decoding in real time, with an average decoder latency of 63 µs at distance 5 for up to a million cycles and a cycle time of 1.1 µs. So the decoder kept up with the throughput, and a feed-forward decision would have waited about 57 cycles.",
        "Caune and collaborators (arXiv:2410.05202) integrated an FPGA decoder into the control system of a superconducting processor. Their abstract reports an 8-qubit stability experiment with up to 25 decoding rounds and a mean decoding time per round below 1 µs, and a fast-feedback experiment with a decoding response time of 9.6 µs for 9 measurement rounds. They frame the work explicitly as avoiding the backlog problem.",
        "On the software side, Higgott and Gidney's sparse blossom algorithm (Quantum 9, 1600, 2025) reports processing syndrome data from both X and Z bases of distance-17 surface code circuits at 0.1% circuit-level noise in under one microsecond per round on a single core. It is released as version 2 of PyMatching.",
      ],
      table: {
        head: ["System", "Reported figure", "Setting"],
        rows: [
          ["Google Quantum AI 2024", "63 µs average latency", "Distance 5, cycle 1.1 µs, up to 10⁶ cycles"],
          ["Caune et al. 2024 (FPGA)", "< 1 µs mean decoding time per round", "8-qubit stability experiment, up to 25 rounds"],
          ["Caune et al. 2024 (FPGA)", "9.6 µs response time", "Fast-feedback experiment, 9 rounds"],
          ["Sparse blossom (PyMatching v2)", "< 1 µs per round", "Distance 17, 0.1% noise, X and Z, one core"],
        ],
        caption: "Figures as stated in each paper's abstract, opened 9 December 2026. Each is measured under different conditions and they should not be ranked against each other.",
      },
    },
    {
      h: "A timing run on this site (QuantumAtlas timing)",
      p: [
        "To give a feel for how decoding cost grows with code size, this page timed PyMatching 2.4 on rotated surface-code memory circuits generated by Stim 1.16, with d rounds, 0.1% noise on every Clifford gate, reset and measurement plus 0.1% depolarisation of each data qubit before every round, 20,000 shots, seed 2026. The machine was a 4-vCPU cloud container (Intel Xeon at 2.10 GHz), decoding with one thread through decode_batch. Only the Z-basis memory was decoded, so a full X-and-Z decode would take roughly twice as long.",
        "At distance 17 the time per round was 1.68 µs, above the sub-microsecond figure Higgott and Gidney report for both bases. Their measurement was on different hardware and timed differently, so the gap says more about the container than the algorithm. The useful pattern is the growth: the number of detection events per round rises roughly with d², and so does decoding time.",
      ],
      table: {
        head: ["Distance d", "Time per round (µs)", "Detection events per round", "Detectors per round"],
        rows: [
          ["5", "0.094", "0.29", "24"],
          ["11", "0.590", "1.88", "120"],
          ["17", "1.681", "4.85", "288"],
        ],
        caption: "QuantumAtlas timing, 9 December 2026: Stim 1.16 + PyMatching 2.4, Z-basis rotated memory, p = 0.001, single thread on a shared cloud CPU. Timings on other machines will differ.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A small throughput gap over a million rounds",
      setup: "Rounds take t_r = 1.1 µs and the decoder averages t_d = 1.2 µs per round. How far behind is it after 10⁶ rounds?",
      steps: [
        "Gap per round: 1.2 − 1.1 = 0.1 µs",
        "After 10⁶ rounds: 10⁶ × 0.1 µs = 0.1 s",
        "In rounds: 0.1 s / 1.1 µs ≈ 91,000 undecoded rounds",
      ],
      result: "A 9% shortfall leaves about 91,000 rounds undecoded after 1.1 seconds of running, and the pile keeps growing.",
    },
    {
      title: "Exponential slowdown with conditional steps",
      setup: "Use W_{k+1} = (f − 1)g + f W_k with f = 1.2 and g = 10 µs between conditional steps, starting from W₀ = 0.",
      steps: [
        "W₁ = 0.2 × 10 = 2.0 µs",
        "W₁₀ ≈ 52 µs, W₂₀ ≈ 373 µs",
        "W₅₀ ≈ 91,000 µs = 0.091 s",
        "W₁₀₀ ≈ 8.3 × 10⁸ µs ≈ 830 s",
      ],
      result: "Each wait is 1.2 times the last, so a hundred conditional steps would take minutes of waiting. With f = 0.9 the same recurrence gives no backlog wait at all. (Page's own model, computed with NumPy.)",
    },
    {
      title: "Latency in cycles",
      setup: "Google's reported average decoder latency at distance 5 is 63 µs with a 1.1 µs cycle. How many cycles does a feed-forward decision wait, and what would a million sequential decisions cost?",
      steps: [
        "63 / 1.1 ≈ 57 cycles per decision",
        "10⁶ × 63 µs = 63 s of waiting in total",
        "During those cycles the logical qubits keep running error correction",
      ],
      result: "Latency does not cause a backlog when throughput is sufficient, but it sets a floor on the time per conditional step. Cutting it is the focus of FPGA and ASIC decoders.",
    },
    {
      title: "Scaling the decoding load",
      setup: "From the QuantumAtlas timing, decoding cost per round rose from 0.094 µs at d = 5 to 1.681 µs at d = 17. Compare that growth with the number of detectors.",
      steps: [
        "Time ratio: 1.681 / 0.094 ≈ 17.9",
        "Detectors per round: 288 / 24 = 12",
        "Detection events per round: 4.85 / 0.29 ≈ 16.7",
      ],
      result: "Decoding time tracked the number of detection events more closely than the number of detectors. At fixed physical error rate, bigger codes produce more events per round, so each logical qubit needs more decoding power as d grows.",
    },
  ],
  practice: [
    { q: "What is the throughput condition for real-time decoding?", a: "The average decoding time per round must be less than the time per syndrome-extraction round." },
    { q: "Why does a memory experiment not need real-time decoding?", a: "No later operation depends on the decoder's output, so the data can be saved and decoded afterwards." },
    { q: "Google reports a 63 µs latency with a 1.1 µs cycle. About how many cycles is that?", a: "About 57." },
    { q: "If t_d = 1.5 µs and t_r = 1.0 µs, what is the backlog after 2 × 10⁶ rounds?", a: "2 × 10⁶ × 0.5 µs = 1 s." },
    { q: "What does the recurrence W_{k+1} = (f − 1)g + f W_k predict when f < 1?", a: "No growing backlog: the decoder finishes before each conditional step, leaving only the fixed latency." },
    { q: "Name one operation that needs feed-forward from the decoder.", a: "The conditional S correction after a T gate implemented by magic-state injection; lattice-surgery steps are another." },
    { q: "Why was this page's PyMatching timing slower than the sparse-blossom paper's figure?", a: "Different hardware and timing method: a shared 2.1 GHz cloud CPU through Python batch decoding, versus the authors' benchmark setup." },
  ],
  tryIt: [
    { label: "Decoder", href: "/dictionary/decoder" },
    { label: "Minimum-Weight Perfect Matching", href: "/dictionary/minimum-weight-perfect-matching" },
  ],
  sources: [
    { label: "Google Quantum AI and Collaborators, “Quantum error correction below the surface code threshold” (2024)", note: "arXiv abstract and PDF opened 9 December 2026. Source of the 63 µs latency and 1.1 µs cycle time.", href: "https://arxiv.org/abs/2408.13687" },
    { label: "L. Caune et al., “Demonstrating real-time and low-latency quantum error correction with superconducting qubits” (2024)", note: "arXiv abstract page opened 9 December 2026. Source of the FPGA figures and the backlog framing.", href: "https://arxiv.org/abs/2410.05202" },
    { label: "O. Higgott and C. Gidney, “Sparse Blossom: correcting a million errors per core second with minimum-weight matching”, Quantum 9, 1600 (2025)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2303.15933" },
    { label: "QuantumAtlas timing", note: "Stim 1.16 and PyMatching 2.4, rotated surface-code Z memory, d rounds, p = 0.001, 20,000 shots, seed 2026, 4-vCPU Intel Xeon 2.10 GHz container, run 9 December 2026. Backlog recurrence is the page's own model." },
  ],
};
