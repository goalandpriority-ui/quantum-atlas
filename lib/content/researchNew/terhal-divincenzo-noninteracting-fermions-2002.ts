import type { ResearchPaper } from "../researchTypes";

export const terhalDivincenzoNoninteractingFermions2002: ResearchPaper = {
  slug: "terhal-divincenzo-noninteracting-fermions-2002",
  title: "Classical simulation of noninteracting-fermion quantum circuits",
  authors: "Barbara M. Terhal, David P. DiVincenzo",
  institution: "IBM T. J. Watson Research Center, Yorktown Heights, New York",
  date: "2002 (preprint 2001)",
  category: "theory",
  difficulty: 4,
  plainSummary:
    "Terhal and DiVincenzo showed that a family of quantum circuits Leslie Valiant had proved easy to simulate is, in physical terms, a set of fermions moving without interacting. Their amplitudes are determinants and their measurement probabilities are Pfaffians, both quick to compute, so an ordinary computer can follow these circuits even when later gates depend on earlier measurement results.",
  keyFindings: [
    "Valiant’s classically simulable matchgate circuits become, through the Jordan–Wigner transformation, nearest-neighbour quadratic Hamiltonians: noninteracting fermions on a line.",
    "For number-conserving circuits, every amplitude between occupation states equals the determinant of a submatrix of an n × n mode matrix.",
    "Probabilities of measuring any subset of modes are Pfaffians, computable in polynomial time because the square of a Pfaffian is a determinant.",
    "The result extends to quadratic couplings between any pair of modes and to gates conditioned on earlier complete measurements in the occupation basis.",
    "Noninteracting bosons behave differently: their amplitudes are permanents, and conditioned linear optics is universal, so the same method fails.",
  ],
  realWorldImpact:
    "The paper gave the standard physical reading of matchgates, which later work used to map the edge between easy and hard circuits. Free-fermion circuits are now a routine benchmark: Google’s 2020 Hartree–Fock experiment ran them on 12 qubits because their output can be checked classically. The fermion and boson contrast it drew is part of the background to boson sampling.",
  technicalAbstract:
    "The authors identify the circuits that Valiant showed to be efficiently simulable with a physical model, noninteracting fermions in one dimension, and reprove his result in fermionic language. Number-conserving circuits act on creation operators by a unitary matrix, so transition amplitudes are determinants; general parity-preserving quadratic circuits act on Majorana operators by a real orthogonal matrix, and measurement probabilities follow from Wick’s theorem as Pfaffians. The result is extended to quadratic interactions between arbitrary pairs of modes and to circuits in which gates depend on the outcomes of complete computational-basis measurements of other modes. This is contrasted with noninteracting bosons, for which outcome-conditioned linear optics allows universal quantum computation.",
  venue: "Physical Review A 65, 032325 (2002)",
  arxiv: "quant-ph/0108010",
  reference:
    "B. M. Terhal and D. P. DiVincenzo, “Classical simulation of noninteracting-fermion quantum circuits”, Physical Review A 65, 032325 (2002). DOI 10.1103/PhysRevA.65.032325. arXiv:quant-ph/0108010.",
  lastUpdated: "December 30, 2026",
};
