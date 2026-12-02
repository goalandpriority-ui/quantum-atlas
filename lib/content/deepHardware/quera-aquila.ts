import type { DeepProfile } from "../deepTypes";

export const queraAquila: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "An analog machine on the cloud",
      body: [
        "The Aquila white paper (arXiv 2306.11727, 'Aquila: QuEra's 256-qubit neutral-atom quantum computer') describes a machine accessible through Amazon Braket that supports up to 256 qubits. It is built as a field-programmable qubit array and operates as an analog Hamiltonian simulator: users configure the atom array and run coherent quantum dynamics on it, instead of running gate-based circuits. The white paper covers the device's operation, performance benchmarks and five example applications ranging from single-qubit dynamics to combinatorial optimisation.",
      ],
    },
    {
      heading: "Aquila versus QuEra's gate-based work",
      body: [
        "A separate paper from a Harvard-led collaboration with QuEra, 'Logical quantum processor based on reconfigurable atom arrays' (arXiv 2312.03982), reports a programmable processor running on up to 280 physical qubits with surface codes, colour codes and three-dimensional [[8,3,2]] code blocks. Scaling the surface code from distance 3 to distance 7 improved a two-qubit logic gate, and the [[8,3,2]] blocks ran sampling circuits with up to 48 logical qubits, 228 logical two-qubit gates and 48 logical CCZ gates, beating physical-qubit fidelities on cross-entropy benchmarking.",
        "That experiment was not run on Aquila. It shows the direction the same atom-array technology is taking, from analog simulation to error-detected logical qubits, but it should not be read as a description of what Aquila can do. The site's hardware table lists Aquila's Rydberg-state coherence as tens of microseconds; I did not open a primary source for that figure.",
      ],
      bullets: [
        "Aquila: up to 256 qubits, analog Hamiltonian simulation, via Amazon Braket.",
        "Logical processor paper: up to 280 physical qubits, 48 logical qubits with error detection (different machine).",
      ],
    },
  ],
  refs: [
    { title: "Aquila: QuEra's 256-qubit neutral-atom quantum computer", url: "https://arxiv.org/abs/2306.11727v1", publisher: "arXiv (QuEra)", note: "Opened. Source for the 256 qubits, analog mode and Braket access." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/abs/2312.03982v1", publisher: "arXiv (Bluvstein et al.)", note: "Opened. Source for the 280-qubit, 48-logical-qubit results; not run on Aquila." },
  ],
};
