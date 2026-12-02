import type { DeepProfile } from "../deepTypes";

export const googleSycamore: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The 2019 sampling experiment",
      body: [
        "Sycamore is the 53-qubit superconducting processor behind Google's 2019 paper 'Quantum supremacy using a programmable superconducting processor'. According to the Google Research record opened for this page, the task was creating quantum states and sampling the probability distribution they produce, with the results checked using classical simulation. The processor took about 200 seconds to draw a million samples from one circuit, and the authors' benchmarks put the classical cost on a state-of-the-art supercomputer at roughly 10,000 years.",
        "These are the authors' numbers. The classical estimate was disputed by other researchers who proposed faster classical simulation methods; this page did not open those rebuttals, so check them before quoting a specific counter-figure.",
      ],
    },
    {
      heading: "What Sycamore showed and what it did not",
      body: [
        "Sycamore showed that tens of superconducting qubits could be controlled with error rates low enough that the output of a random circuit was hard to reproduce classically. The task itself, random circuit sampling, has no known practical use. Verifying the output at full size is not possible classically, so the team relied on cross-entropy benchmarking and on smaller versions of the circuit.",
        "The site's own hardware table lists Sycamore's two-qubit error at about 0.6%. I did not open a primary document for that figure, so check the paper's supplementary material for the exact numbers and conditions.",
      ],
      bullets: [
        "Qubits: 53 (as reported).",
        "Task: random circuit sampling.",
        "Reported: about 200 seconds on the device versus an authors' estimate of about 10,000 years classically.",
        "Status of the classical estimate: disputed.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Supremacy using a Programmable Superconducting Processor", url: "https://research.google/pubs/pub48651/", publisher: "Google Research", note: "Opened (earlier in this research). Source for the 53 qubits, 200 seconds and 10,000 years figures." },
  ],
};
