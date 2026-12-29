import type { ResearchPaper } from "../researchTypes";

export const cleveEkertMacchiavelloMoscaAlgorithmsRevisited1998: ResearchPaper = {
  slug: "cleve-ekert-macchiavello-mosca-algorithms-revisited-1998",
  title: "Quantum algorithms revisited",
  authors: "Richard Cleve, Artur Ekert, Chiara Macchiavello, Michele Mosca",
  institution: "University of Calgary; Clarendon Laboratory and Mathematical Institute, University of Oxford; I.S.I. Foundation, Turin",
  date: "1998 (preprint 1997)",
  category: "algorithms",
  difficulty: 3,
  plainSummary: "Four authors show that the quantum algorithms known in 1997 all work like one optical interferometer: a superposition is made, a controlled operation writes a phase onto it, and a second transform makes the paths interfere. Read this way, Deutsch’s problem needs only one query with a certain answer, and Shor’s factoring circuit becomes a case of estimating an eigenvalue.",
  keyFindings: [
    "A controlled-U acting on an eigenvector of U leaves the eigenvector alone and writes its eigenvalue as a relative phase on the control qubit.",
    "Deutsch’s problem is solved with certainty from one evaluation; the 1985 version gave no answer half the time.",
    "Deutsch–Jozsa and Bernstein–Vazirani need one evaluation instead of the two their original networks used.",
    "Estimating a phase to m bits with controlled-U^(2^j) gates and an inverse Fourier transform succeeds with probability at least 4/π² ≈ 0.405.",
    "Order finding, the quantum core of Shor’s algorithm, is this phase estimation started from the easy state |1⟩; the network is identical to Shor’s.",
  ],
  realWorldImpact: "The paper set out phase estimation and the one-query Deutsch algorithm in the form this site’s lessons still use: the helper qubit prepared as |0⟩ − |1⟩, controlled powers U^(2^j), then an inverse Fourier transform. Within months, two NMR groups ran the one-query Deutsch algorithm on two-qubit molecules and cited it. Phase estimation in this form remains the standard subroutine for factoring and for energy estimation in quantum chemistry proposals.",
  technicalAbstract: "The authors argue that quantum computation is best seen as interference among many computational paths, arranged so that paths to correct answers add up and paths to wrong ones cancel. Treating a computation as multi-particle interferometry exposes a pattern shared by the known quantum algorithms. Using it, they re-derive and slightly improve several algorithms and show that each is a form of quantum phase estimation, that is, of estimating the eigenvalue of a unitary operator. They also give an explicit method for producing any desired interference pattern to arbitrary precision.",
  venue: "Proceedings of the Royal Society of London A, volume 454, issue 1969, pages 339–354 (1998)",
  arxiv: "quant-ph/9708016",
  reference: "Cleve, R., Ekert, A., Macchiavello, C., and Mosca, M. (1998). Quantum algorithms revisited. Proceedings of the Royal Society of London A, 454(1969), 339–354. DOI 10.1098/rspa.1998.0164. arXiv:quant-ph/9708016.",
  lastUpdated: "December 29, 2026",
};
