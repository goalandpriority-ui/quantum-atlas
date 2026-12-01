import type { DeepProfile } from "../deepTypes";

export const quantumSupremacySampling: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What Google's 2019 experiment claimed",
      body: [
        "The paper 'Quantum supremacy using a programmable superconducting processor' (Nature, 2019) reports a 53-qubit programmable superconducting processor. According to the Google Research record opened for this page, the task was creating quantum states and sampling the probability distribution they produce, with results checked by classical simulation. The processor took about 200 seconds to draw a million samples from one circuit, and the authors' benchmarks put the classical cost on a state-of-the-art supercomputer at roughly 10,000 years.",
        "Those numbers are the authors' claims, and the classical estimate was disputed. Other groups argued that better classical algorithms and use of disk storage could simulate the circuit far faster than 10,000 years. This page did not open those rebuttals, so check the original papers before quoting a specific counter-figure.",
      ],
    },
    {
      heading: "What 'supremacy' means and does not mean",
      body: [
        "The term means a quantum device performed a defined task faster than the best available classical method. It does not mean the device is generally more powerful or can solve useful problems. Random-circuit sampling has no known application beyond testing hardware, and checking the output at full size is itself infeasible, so verification relies on smaller circuits and statistical measures such as cross-entropy benchmarking.",
        "The experiment is best read as a hardware milestone: it shows that tens of qubits could be controlled with low enough error that the output is not easily reproduced by classical simulation. The same sampling-based reasoning links to BosonSampling, where Aaronson and Arkhipov gave a complexity argument for hardness.",
      ],
      bullets: [
        "Device: 53 superconducting qubits (as reported).",
        "Task: sampling from random quantum circuits.",
        "Reported: about 200 seconds on the device versus an authors' estimate of about 10,000 years classically.",
        "Status of the classical estimate: disputed by later classical work.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Supremacy using a Programmable Superconducting Processor", url: "https://research.google/pubs/pub48651/", publisher: "Google Research", note: "Opened. Source for the 53 qubits, 200 seconds and 10,000 years figures." },
    { title: "The Computational Complexity of Linear Optics", url: "https://arxiv.org/abs/1011.3245", publisher: "arXiv (S. Aaronson, A. Arkhipov)", note: "Opened. Complexity background for sampling-based advantage." },
  ],
};
