import type { ResearchPaper } from "../researchTypes";

export const congChoiLukinQuantumConvolutionalNetworks2019: ResearchPaper = {
  slug: "cong-choi-lukin-quantum-convolutional-networks-2019",
  title: "Quantum convolutional neural networks",
  authors: "Iris Cong, Soonwon Choi, Mikhail D. Lukin",
  institution: "Harvard University (Department of Physics); UC Berkeley (Choi)",
  date: "2019 (preprint 2018)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "The authors design a quantum circuit shaped like a convolutional neural network: shared local gates, then measurements that shrink the register, repeated until one qubit is read. They show it can recognise a hidden kind of order in spin chains with fewer repetitions than standard string measurements, and that the same structure can be trained into a small error-correcting code.",
  keyFindings: [
    "A QCNN on N qubits needs only O(log N) trainable parameters, because each layer reuses one gate set and pooling cuts the register by a fixed factor.",
    "An exact, hand-built QCNN recognises the Z₂×Z₂ symmetry-protected phase of a cluster-state chain; it runs a MERA circuit backwards and corrects isolated errors as it pools.",
    "A 15-qubit QCNN with 1,309 parameters, trained on 40 points of one line, reproduced the two-dimensional phase diagram, as the authors report.",
    "Near the phase boundary the QCNN needed fewer copies of the state than string order parameters, by a factor the authors fit as 1.73e^(0.28d) for depth d.",
    "A two-layer, nine-qubit QCNN with 126 parameters, trained as a code, matched or beat the Shor code under the noise models tested.",
  ],
  realWorldImpact: "The paper gave quantum machine learning one of its few architectures built from physics rather than hardware convenience. Later work proved that QCNNs avoid barren plateaus, ran a seven-qubit version on a superconducting chip, and then showed that on the usual benchmarks a classical computer can reproduce what QCNNs do. No practical quantum advantage from QCNNs has been shown.",
  technicalAbstract: "The authors propose a quantum circuit model for classifying quantum states, built from translation-invariant convolution layers, measurement-based pooling layers and a final fully connected unitary. With O(log N) variational parameters for N inputs it is suited to near-term devices. Its structure combines the multiscale entanglement renormalisation ansatz with quantum error correction. Two uses are worked out: recognising a one-dimensional symmetry-protected topological phase, where a QCNN trained on a few solvable points reproduces the phase diagram and an exact construction is given; and jointly optimising encoding and recovery for a given noise model, where the learned code beats known codes of similar size. Experimental routes are discussed.",
  venue: "Nature Physics, volume 15, issue 12, pages 1273–1278",
  arxiv: "1810.03787",
  reference: "Cong, I., Choi, S., & Lukin, M. D. (2019). Quantum convolutional neural networks. Nature Physics, 15(12), 1273–1278. DOI: 10.1038/s41567-019-0648-8. arXiv:1810.03787.",
  lastUpdated: "December 30, 2026",
};
