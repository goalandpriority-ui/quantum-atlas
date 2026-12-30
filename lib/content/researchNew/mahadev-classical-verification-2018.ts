import type { ResearchPaper } from "../researchTypes";

export const mahadevClassicalVerification2018: ResearchPaper = {
  slug: "mahadev-classical-verification-2018",
  title: "Classical Verification of Quantum Computations",
  authors: "Urmila Mahadev",
  institution: "Department of Computer Science, UC Berkeley",
  date: "2018",
  category: "theory",
  difficulty: 4,
  plainSummary: "Mahadev gave the first protocol in which an ordinary classical computer can check the answer of an efficient quantum computation run by one untrusted quantum machine. The machine is forced to commit to its qubits through lattice-based functions, so it can then serve as a measuring device the verifier can trust, provided learning with errors is hard for quantum computers.",
  keyFindings: [
    "Main theorem: if an extended trapdoor claw-free function family exists, every BQP problem has an interactive argument with a purely classical verifier and one quantum prover (BQP = QPIP₀).",
    "Such a family exists if learning with errors, with a super-polynomial noise ratio, is hard for efficient quantum machines.",
    "A measurement protocol makes the prover commit to each qubit before learning the basis; injective keys give standard-basis results, claw-free keys give Hadamard-basis results.",
    "An always-accepted prover’s answers match, up to computational indistinguishability, measurements of some real n-qubit state it could prepare.",
    "Combined with the Morimae–Fitzsimons energy test, this verifies any BQP computation; Chia, Chung and Yamakawa give the single-run soundness error as 3/4.",
  ],
  realWorldImpact: "The paper answered a question Daniel Gottesman raised in 2004 and won the FOCS 2018 Best Paper and Machtey awards. It turned verification into a cryptographic question, and later papers made the protocol non-interactive, zero-knowledge and succinct. Only small, non-cryptographic versions have been run on hardware; a secure run would need a far larger quantum computer than any reported.",
  technicalAbstract: "The paper gives the first protocol that lets a classical computer interactively check the outcome of an efficient quantum computation. Its core is a measurement protocol in which a quantum prover acts as a trusted measurement device: the honest prover prepares an n-qubit state of its own choosing, measures each qubit in the standard or Hadamard basis as the verifier directs, and reports the outcomes. Soundness rests on the assumption that learning with errors is computationally hard for efficient quantum machines. Plugged into an existing reduction from BQP to single-qubit measurements of a local Hamiltonian’s ground state, it yields classical verification of all of BQP.",
  venue: "2018 IEEE 59th Annual Symposium on Foundations of Computer Science (FOCS), Paris, pages 259–267",
  arxiv: "1804.01082",
  reference: "Mahadev, U. (2018). Classical verification of quantum computations. In 2018 IEEE 59th Annual Symposium on Foundations of Computer Science (FOCS), pages 259–267. DOI 10.1109/FOCS.2018.00033. arXiv:1804.01082 (v1 3 April 2018; v3 8 December 2023).",
  lastUpdated: "December 30, 2026",
};
