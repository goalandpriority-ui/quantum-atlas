import type { ResearchPaper } from "../researchTypes";

export const farhiNevenQuantumNeuralNetworks2018: ResearchPaper = {
  slug: "farhi-neven-quantum-neural-networks-2018",
  title: "Classification with Quantum Neural Networks on Near Term Processors",
  authors: "Edward Farhi, Hartmut Neven",
  institution: "Google Inc. (Venice, California); Center for Theoretical Physics, MIT",
  date: "2018",
  category: "algorithms",
  difficulty: 3,
  plainSummary: "Farhi and Neven define a quantum neural network as a chain of parameterised gates acting on data qubits and one readout qubit. Measuring a Pauli operator on the readout qubit gives a number between −1 and +1 whose sign is the predicted label. They show which Boolean labels such circuits can represent and train small examples in simulation, including downsampled handwritten digits.",
  keyFindings: [
    "Any Boolean label on n bits can be written exactly as a QNN, but some labels need exponentially long circuits.",
    "Subset parity needs at most n commuting two-qubit gates, each coupling one data qubit to the readout qubit.",
    "Subset majority is represented with expectation sin(β Σ zⱼ), β = 0.9π/n, so rounding the expectation gives no categorical error.",
    "For parity on all n bits the authors find gradients that become exponentially small, and call the approach doomed at large n.",
    "A 17-qubit simulated QNN with 96 parameters separated 4 × 4 images of the digits 3 and 6 with about two percent categorical error.",
    "The authors state they cannot make a case for any quantum advantage over classical learners.",
  ],
  realWorldImpact: "The paper fixed a template that much later work reused: encode an input, apply trainable gates, measure one qubit and read the sign as the class. Google’s TensorFlow Quantum tutorial on digit classification follows it. Its own warning about vanishing gradients for parity was generalised weeks later by McClean and co-authors as the barren plateau problem. No practical learning advantage has been shown with this design.",
  technicalAbstract: "The authors introduce a quantum neural network for binary supervised learning. A sequence of unitaries, each depending on one parameter, acts on an input state; the expectation of a Pauli operator on a readout qubit is the predicted label. For classical bit-string inputs they show that circuits of two-qubit gates can express any Boolean label, with some labels requiring exponential depth. In simulation they train circuits to separate two classes of downsampled handwritten digits, show that training also works when data arrive as superpositions of labelled strings, and learn a label defined on general quantum states. They present the work as exploratory and limited to small simulated systems.",
  venue: "arXiv preprint (v1 16 February 2018, v2 30 August 2018); the arXiv page lists no journal version",
  arxiv: "1802.06002",
  reference: "E. Farhi and H. Neven, “Classification with Quantum Neural Networks on Near Term Processors”, arXiv:1802.06002 [quant-ph] (2018).",
  lastUpdated: "December 30, 2026",
};
