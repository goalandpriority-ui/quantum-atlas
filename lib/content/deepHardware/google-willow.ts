import type { DeepProfile } from "../deepTypes";

export const googleWillow: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What Google's error-correction paper reports",
      body: [
        "The main scientific result tied to Willow is the paper 'Quantum error correction below the surface code threshold' (arXiv 2408.13687). The abstract reports a distance-7 surface code using 101 physical qubits, with a logical error rate of 0.143% plus or minus 0.003% per error-correction cycle. Increasing the code distance by two suppressed the logical error rate by a factor of 2.14 plus or minus 0.02, which is the sign that the system operates below the error-correction threshold.",
        "The distance-7 logical memory outlasted its best physical qubit by a factor of 2.4 plus or minus 0.3, so it is beyond break-even. A distance-5 code was run with a real-time decoder whose average latency was 63 microseconds, sustained over runs of up to one million cycles, with a cycle time of 1.1 microseconds. Repetition codes were run up to distance 29, where performance was limited by rare correlated error events roughly once per hour, about 3 billion cycles.",
      ],
    },
    {
      heading: "How to read it",
      body: [
        "Below threshold means that adding more physical qubits to a code makes the logical qubit better and not worse, the basic requirement for building large fault-tolerant machines. It does not mean Willow is a fault-tolerant computer: one logical memory with a 0.143% error per cycle is still far from the error rates that long algorithms need. The correlated-error limit found in the repetition-code tests is itself an open engineering problem.",
        "This page ties the paper to the Willow chip because the site's hardware data lists Willow at 105 qubits; the abstract I opened refers to the processor used for the experiments without giving the chip name or the 105-qubit figure, so check the paper body for that mapping.",
      ],
      bullets: [
        "Distance-7 surface code: 101 physical qubits, 0.143% logical error per cycle.",
        "Error suppression: factor 2.14 per distance step of two.",
        "Real-time decoding: 63 microseconds average latency at a 1.1-microsecond cycle (distance 5).",
        "Limit seen: rare correlated errors about once per 3 billion cycles.",
      ],
    },
  ],
  refs: [
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687v1", publisher: "arXiv (Google Quantum AI)", note: "Opened. Source for every figure above." },
  ],
};
