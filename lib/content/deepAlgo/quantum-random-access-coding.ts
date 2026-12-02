import type { DeepProfile } from "../deepTypes";

export const quantumRandomAccessCoding: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Storing many bits in few qubits",
      body: [
        "A random access code stores m classical bits in n qubits, with n much smaller than m, so that any one chosen bit can be recovered with good probability, though not all of them at once. Ambainis, Nayak, Ta-Shma and Vazirani's 'Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata' (arXiv quant-ph/9804043, 1998) studies exactly this question.",
        "The paper shows that some quantum encodings achieve this and have no classical counterpart, so quantum storage can do something classical storage cannot. It also proves that quantum encodings cannot be dramatically more compact than classical ones, which is the lower bound in the title. The famous point is that measuring any one bit disturbs the state, so you can recover only one chosen bit per copy, which is not the same as compressing the whole string.",
      ],
    },
    {
      heading: "An application: finite automata",
      body: [
        "The authors use the bound to show an exponential size gap for 1-way quantum finite automata on a family of languages that linear-sized deterministic finite automata accept. Here the quantum automata need exponentially more states. This is a case where the quantum model is worse, a useful reminder that quantum does not always mean better.",
      ],
      bullets: [
        "Possible: encode m bits in fewer qubits so that any single bit is recoverable with good probability.",
        "Impossible: dramatic compression beyond a proven lower bound.",
        "Side result: quantum 1-way automata can be exponentially larger than classical ones for some languages.",
      ],
    },
  ],
  refs: [
    { title: "Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata", url: "https://arxiv.org/abs/quant-ph/9804043", publisher: "arXiv (Ambainis, Nayak, Ta-Shma, Vazirani)", note: "Opened. Source for the possible and impossible statements and the automata gap." },
  ],
};
