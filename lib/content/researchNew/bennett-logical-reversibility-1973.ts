import type { ResearchPaper } from "../researchTypes";

export const bennettLogicalReversibility1973: ResearchPaper = {
  slug: "bennett-logical-reversibility-1973",
  title: "Logical Reversibility of Computation",
  authors: "C. H. Bennett",
  institution: "IBM Thomas J. Watson Research Center, Yorktown Heights, New York (part of the work done at Argonne National Laboratory)",
  date: "1973",
  category: "theory",
  difficulty: 3,
  plainSummary:
    "Bennett showed that any computation an ordinary Turing machine can do can also be done by a machine that never throws information away. His reversible machine runs the job while keeping a record of every step, copies the answer, then runs backwards to erase the record. The cost is extra time and temporary memory, not a minimum energy per step.",
  keyFindings: [
    "Any deterministic Turing machine can be simulated by a three-tape machine whose every step is one-to-one, so it can be run backwards.",
    "The simulation works in three stages: compute while saving a history, copy the output, then retrace the computation to erase the history.",
    "A job of n steps with an l-symbol output takes 4n + 4l + 5 reversible steps and n + 1 squares of history tape.",
    "Splitting the job into segments cuts temporary storage to about 2√(ns) squares for roughly twice the time.",
    "Only logically irreversible steps carry Landauer’s kT ln 2 cost, so a slow reversible computer could in principle dissipate far less than kT per step.",
  ],
  realWorldImpact:
    "The compute, copy, uncompute pattern from this paper is how quantum algorithms evaluate classical functions on superpositions: Shor’s modular arithmetic and Grover oracles both rely on it to clear scratch qubits. The paper also turned reversible computing into a research field on low-energy hardware, and its time and space trade-off became Bennett’s 1989 pebble game, now used to plan qubit reuse in quantum compilers.",
  technicalAbstract:
    "Ordinary general-purpose machines such as Turing machines are logically irreversible: several machine states can lead to the same next state, so the past cannot be recovered from the present. The paper shows that this is not essential. For any one-tape Turing machine there is a three-tape reversible machine, built from quadruple transitions that are one-to-one, which computes the same function. It saves a history of the transitions used, copies the output, and then retraces its steps to erase the history, ending with the input, the output and a blank history tape. The construction is efficient in steps, states and storage. Since only irreversible steps must dissipate about kT ln 2, the result supports the possibility of thermodynamically reversible computers; RNA synthesis is given as a physical example.",
  venue: "IBM Journal of Research and Development 17(6), 525–532 (November 1973)",
  reference:
    "C. H. Bennett (1973). Logical Reversibility of Computation. IBM Journal of Research and Development 17(6), 525–532. DOI: 10.1147/rd.176.0525.",
  lastUpdated: "December 29, 2026",
};
