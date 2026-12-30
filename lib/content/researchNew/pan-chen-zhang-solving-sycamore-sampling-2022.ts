import type { ResearchPaper } from "../researchTypes";

export const panChenZhangSolvingSycamoreSampling2022: ResearchPaper = {
  slug: "pan-chen-zhang-solving-sycamore-sampling-2022",
  title: "Solving the sampling problem of the Sycamore quantum circuits",
  authors: "Feng Pan, Keyang Chen, and Pan Zhang",
  institution: "Institute of Theoretical Physics, Chinese Academy of Sciences; University of Chinese Academy of Sciences; Peking University",
  date: "2022 (preprint 2021)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "Google’s 2019 Sycamore experiment drew about a million noisy samples from a 53-qubit, 20-cycle random circuit, and Google estimated a supercomputer would need 10,000 years to match it. Pan, Chen and Zhang actually did the job on 512 GPUs in about 15 hours, producing one million independent samples at an estimated fidelity of 0.0037, almost twice the chip’s.",
  keyFindings: [
    "One tensor-network contraction gave approximate amplitudes for 2²⁰ groups of 64 bitstrings each, 2²⁶ amplitudes in all, and one sample was drawn per group.",
    "Cutting 8 edges of the network kept about 2⁻⁸ of the signal; with small low-rank losses the estimated fidelity is 2⁻⁸ × 0.9565 ≈ 0.0037.",
    "The run took about 15 hours on 512 NVIDIA V100 GPUs, split into 2¹⁶ subtasks of about 427 seconds each.",
    "On 30- to 45-qubit test circuits, estimated fidelity, exact fidelity and sample XEB agreed; at 53 qubits XEB was too costly to check directly.",
    "The authors estimate a few dozen seconds on an ideal exaflop machine; this is a projection, not a measured run.",
  ],
  realWorldImpact: "The paper retired the 10,000-year figure for the 2019 task by running the simulation, not only estimating it, and it showed how a classical method can match a noisy device at the device’s own low fidelity. It did not beat the chip’s 200 seconds in practice, and it did not touch the harder experiments that followed. Later experiments were designed with this kind of attack in mind.",
  technicalAbstract: "The authors set out to produce many independent samples from the output distribution of Google’s Sycamore random circuits at a chosen fidelity, a task that had been described as out of reach for supercomputers. Their method contracts the circuit’s tensor network a single time to obtain the amplitudes of a large, structured set of bitstrings, which they argue is far cheaper than earlier approaches when many uncorrelated samples are needed. For the 53-qubit, 20-cycle circuit they report one million samples at fidelity about 0.0037 in about 15 hours on 512 GPUs, project a few dozen seconds on an efficient exaflop machine, and release their samples and code.",
  venue: "Physical Review Letters 129, 090502 (2022)",
  arxiv: "2111.03011",
  reference: "Pan, F., Chen, K., & Zhang, P. (2022). Solving the sampling problem of the Sycamore quantum circuits. Physical Review Letters, 129, 090502. DOI 10.1103/PhysRevLett.129.090502. arXiv:2111.03011.",
  lastUpdated: "December 29, 2026",
};
