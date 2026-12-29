import type { ResearchPaper } from "../researchTypes";

export const benioffQuantumTuringMachine1980: ResearchPaper = {
  slug: "benioff-quantum-turing-machine-1980",
  title: "The computer as a physical system: A microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines",
  authors: "Paul Benioff",
  institution: "Centre de Physique Théorique, CNRS, Marseille (address as indexed by OpenAlex); Benioff was a staff scientist at Argonne National Laboratory",
  date: "1980",
  category: "theory",
  difficulty: 3,
  plainSummary:
    "Benioff asked whether a computer could be described, part by part, as a closed quantum system obeying the Schrödinger equation and still carry out a computation. He built a Hamiltonian whose evolution passes through the configurations of a chosen Turing machine, one step after another. The model computes nothing a classical machine cannot; its point was that quantum dynamics can compute at all.",
  keyFindings: [
    "For each Turing machine Q and each number of steps N, a Hamiltonian and suitable starting states exist whose evolution reproduces the machine’s first N steps.",
    "Step completions are read at fixed times, which the abstract labels t3, t6, … t3N.",
    "Model parameters can be tuned so the machine part of the state stays stationary for a chosen interval around each of those times.",
    "As Benioff recalled in 2016, the model saved a history tape instead of erasing information, so as a closed conservative system it lost no energy.",
    "It ran ordinary Turing machines and used no interference; Deutsch later called Benioff’s approach effectively classical.",
  ],
  realWorldImpact:
    "The paper answered a doubt that had to be settled before anyone could design a quantum computer: whether reversible Schrödinger dynamics can carry out a step-by-step computation at all. It moved the question from logic and thermodynamics into Hamiltonian physics, and it is the earliest of the papers that Deutsch, Feynman and later complexity theorists answered or built on. Its specific construction is rarely used today; Feynman’s 1985 clock Hamiltonian became the standard tool instead.",
  technicalAbstract:
    "The paper constructs a microscopic quantum mechanical model of a computer, with the computer represented as a Turing machine. For any Turing machine Q and any number N it gives a Hamiltonian H(N, Q) and a class of initial states such that the state Ψ(t) = exp(−iHt)Ψ(0) correctly describes, at times t3, t6, … t3N, the configurations reached after the first, second, … Nth computation step. The model’s parameters can be chosen so that, over an arbitrary time interval around each of those times, the machine component of Ψ(t) does not change. The paper sets this against the worry that an isolated system of constant energy could not model computation.",
  venue: "Journal of Statistical Physics 22(5), 563–591",
  reference:
    "Benioff, P. (1980). The computer as a physical system: A microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines. Journal of Statistical Physics, 22(5), 563–591. DOI: 10.1007/BF01011339",
  lastUpdated: "December 29, 2026",
};
